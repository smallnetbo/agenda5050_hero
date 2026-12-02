#!/usr/bin/env python3
"""
Sincronizador Automático — Agenda 50/50 (seamovil.com/agenda5050)
=================================================================
Lee en modo solo-lectura el Repositorio Documental Oficial (/www/wwwroot/sea/5050/prisma/dev.db
y /www/wwwroot/sea/5050/public/uploads/), además de cualquier archivo colocado directamente en
/www/wwwroot/seamovil.com/agenda5050/docs/ o actualizaciones de Compromisos.docx.

Acciones automáticas ante cualquier cambio:
  1. Copia los PDFs nuevos o actualizados hacia /www/wwwroot/seamovil.com/agenda5050/docs/
     con nombres limpios y permisos de lectura web (0644).
  2. Clasifica cada documento por Categoría, Nivel(es) de Gobierno (NCE, GAD, GAM, GAR, GAIOC)
     y Eje (Reuniones / Resultados), extrayendo síntesis ejecutiva desde el índice OCR si la
     descripción cargada coincide con el título.
  3. Vincula automáticamente los nuevos PDFs con los compromisos e hitos relacionados por
     palabras clave temáticas (ej. Seguridad Ciudadana, ITV, Régimen Laboral, Contrataciones,
     Salud, FPIEEH, PRFT, Ley 154, Coparticipación, CONAIOC, Gran Chaco).
  4. Genera atómicamente:
       - /www/wwwroot/seamovil.com/agenda5050/data/live-sync.json (consumido sin caché en vivo)
       - Actualiza el bloque @AUTO-SYNC dentro de /www/wwwroot/seamovil.com/agenda5050/js/data.js
"""

import datetime
import hashlib
import json
import os
import re
import shutil
import sqlite3
import sys
import unicodedata

SEA_ROOT = '/www/wwwroot/sea/5050'
SEA_DB = os.path.join(SEA_ROOT, 'prisma', 'dev.db')
SEA_PUBLIC = os.path.join(SEA_ROOT, 'public')

APP_ROOT = '/www/wwwroot/seamovil.com/agenda5050'
DOCS_DIR = os.path.join(APP_ROOT, 'docs')
DATA_DIR = os.path.join(APP_ROOT, 'data')
DATA_JS_PATH = os.path.join(APP_ROOT, 'js', 'data.js')
DOCX_PATH = os.path.join(APP_ROOT, 'Compromisos.docx')
LIVE_JSON_PATH = os.path.join(DATA_DIR, 'live-sync.json')
STATE_FILE = os.path.join(DATA_DIR, '.sync-state.json')

# Mapeo canónico de archivos conocidos para preservar URLs limpias estables
CANONICAL_FILENAME_BY_ID = {
    'doc-1': 'Acuerdo-001-2026-Sucre-GAD.pdf',
    'doc-2': 'Acuerdo-002-2026-Capitales-El-Alto-GAM.pdf',
    'cmwl6ipxf0001itilg3ifuqw0': 'Acta-SAM-Gobierno-16-11-2026.pdf',
    'cmwl6bpfd0000itil4vh9awka': 'Acta-Tecnica-GAR-Gran-Chaco-06-11-2026.pdf',
    'cmv5qsmn900019rjpk9ung5dm': 'Conclusiones-Reunion-Cobija-GAD-12-10-2026.pdf',
    'cmuzjj5mu0000dpvbiyb6hjhh': 'Acta-FAM-AMDEs-Gobierno-23-09-2026.pdf',
    'cmv5pp52u00009rjp1di5qodv': 'Acta-VAT-CONAIOC-12-09-2026.pdf',
}

# IDs del repositorio que ya cuentan con tarjeta propia en el dataset base de js/data.js
BASE_COVERED_DB_IDS = set(CANONICAL_FILENAME_BY_ID.keys())

# Mapeo canónico de IDs de catálogo para preservar referencias existentes en js/data.js
CANONICAL_CATALOG_ID_BY_DB_ID = {
    'doc-1': 'DOC-ACUERDO-001',
    'doc-2': 'DOC-ACUERDO-002',
    'cmwl6ipxf0001itilg3ifuqw0': 'DOC-ACTA-SAM-1611',
    'cmwl6bpfd0000itil4vh9awka': 'DOC-ACTA-GAR-0611',
    'cmv5qsmn900019rjpk9ung5dm': 'DOC-ACTA-COBIJA-1210',
    'cmuzjj5mu0000dpvbiyb6hjhh': 'DOC-ACTA-FAM-2309',
    'cmv5pp52u00009rjp1di5qodv': 'DOC-ACTA-CONAIOC-1209',
}

# Normas base de Gaceta Oficial y Portales Oficiales (siempre presentes en el catálogo)
STATIC_NORMATIVE_AND_PORTAL_SOURCES = [
    {
        'id': 'DOC-LEY-1771',
        'category': 'Leyes y Decretos',
        'code': 'LEY-1771',
        'shortLabel': 'Ley N° 1771 (PDF)',
        'title': 'Ley N° 1771 — Adecuación del Financiamiento de Obligaciones Públicas',
        'subtitle': 'Gaceta Oficial de Bolivia · Libera Bs. 228 millones anuales a las Gobernaciones',
        'date': '30/09/2026',
        'entity': 'Asamblea Legislativa Plurinacional · Órgano Ejecutivo',
        'levels': ['NCE', 'GAD'],
        'fileType': 'pdf',
        'fileSize': '764 KB',
        'srcRel': 'uploads/timeline/l17712108ncpp-1791818186397-1795463201854.pdf',
        'dstName': 'Ley-1771-Financiamiento-Obligaciones-Publicas.pdf',
        'description': 'El Nivel Central del Estado asume el financiamiento de prediarios penitenciarios y bonos de vacunación, liberando recursos directos a los 9 GAD.'
    },
    {
        'id': 'DOC-DS-5738',
        'category': 'Leyes y Decretos',
        'code': 'DS-5738',
        'shortLabel': 'D.S. N° 5738 (PDF)',
        'title': 'Decreto Supremo N° 5738 — Diploma de Bachiller en Formato Digital y Gratuito',
        'subtitle': 'Gaceta Oficial de Bolivia · Libera Bs. 48 millones anuales a las Gobernaciones',
        'date': '05/10/2026',
        'entity': 'Órgano Ejecutivo Nacional',
        'levels': ['NCE', 'GAD'],
        'fileType': 'pdf',
        'fileSize': '811 KB',
        'srcRel': 'uploads/timeline/ds57382111ncpp-1791820635763-1795463519728.pdf',
        'dstName': 'DS-5738-Diploma-Bachiller-Digital.pdf',
        'description': 'Regula la emisión digital gratuita con código QR del Diploma de Bachiller, liberando a las Gobernaciones del pago de Bs. 48 millones.'
    },
    {
        'id': 'DOC-LEY-1763',
        'category': 'Leyes y Decretos',
        'code': 'LEY-1763',
        'shortLabel': 'Ley N° 1763 (PDF)',
        'title': 'Ley N° 1763 — Modificaciones a la Ley N° 492 de Acuerdos y Convenios Intergubernativos',
        'subtitle': 'Gaceta Oficial de Bolivia · Destrabe y optimización de inversión concurrente NCE – ETA',
        'date': '17/09/2026',
        'entity': 'Asamblea Legislativa Plurinacional · Órgano Ejecutivo',
        'levels': ['NCE', 'GAD', 'GAM', 'GAR', 'GAIOC'],
        'fileType': 'pdf',
        'fileSize': '1.0 MB',
        'srcRel': 'uploads/timeline/l17632099ncpp-1791820165032.pdf',
        'dstName': 'Ley-1763-Modificaciones-Ley-492.pdf',
        'description': 'Introduce reformas clave orientadas a destrabar, ordenar y optimizar la suscripción y ejecución de proyectos concurrentes entre niveles de gobierno.'
    },
    {
        'id': 'DOC-DS-5686',
        'category': 'Leyes y Decretos',
        'code': 'DS-5686',
        'shortLabel': 'D.S. N° 5686 PRFT (PDF)',
        'title': 'Decreto Supremo N° 5686 — Programa de Readecuación Financiera Territorial (PRFT)',
        'subtitle': 'Gaceta Oficial de Bolivia · Reprogramación de obligaciones y saneamiento fiscal subnacional',
        'date': '31/08/2026',
        'entity': 'Ministerio de Economía y Finanzas Públicas (MEFP)',
        'levels': ['NCE', 'GAD', 'GAM'],
        'fileType': 'pdf',
        'fileSize': '806 KB',
        'srcRel': 'uploads/timeline/ds56862091ncpp-1791820824168.pdf',
        'dstName': 'DS-5686-Programa-Readecuacion-Financiera-PRFT.pdf',
        'description': 'Crea el PRFT para permitir a gobernaciones y municipios con iliquidez reprogramar obligaciones financieras y ordenar sus balances fiscales.'
    },
    {
        'id': 'DOC-LEY-1755',
        'category': 'Leyes y Decretos',
        'code': 'LEY-1755',
        'shortLabel': 'Ley N° 1755 PGE (PDF)',
        'title': 'Ley N° 1755 — Modificaciones al Presupuesto General del Estado (Gestión 2026)',
        'subtitle': 'Gaceta Oficial de Bolivia · Flexibilidad presupuestaria e inyección de recursos a las ETA',
        'date': '30/07/2026',
        'entity': 'Asamblea Legislativa Plurinacional · MEFP',
        'levels': ['NCE', 'GAD', 'GAM', 'GAR', 'GAIOC'],
        'fileType': 'pdf',
        'fileSize': '988 KB',
        'srcRel': 'uploads/timeline/l17552078ncpp-1791820399991.pdf',
        'dstName': 'Ley-1755-Modificaciones-PGE-2026.pdf',
        'description': 'Otorga flexibilidad financiera e inyección de liquidez a las Entidades Territoriales Autónomas en el PGE Reformulado 2026.'
    },
    {
        'id': 'PORTAL-AGENDA5050',
        'category': 'Portales Oficiales',
        'code': 'PORTAL-5050',
        'shortLabel': 'agenda50-50.sea.gob.bo',
        'title': 'Portal Oficial Agenda 50/50 — Servicio Estatal de Autonomías',
        'subtitle': 'https://agenda50-50.sea.gob.bo · Plataforma institucional de monitoreo, pilares y repositorio documental',
        'date': 'Activo · 2026',
        'entity': 'Servicio Estatal de Autonomías (SEA)',
        'levels': ['NCE', 'GAD', 'GAM', 'GAR', 'GAIOC'],
        'fileType': 'portal',
        'externalUrl': 'https://agenda50-50.sea.gob.bo',
        'description': 'Portal oficial del proceso de co-construcción 50/50 con cronología verificada, acuerdos, actas, trazabilidad normativa y cobertura territorial.'
    },
    {
        'id': 'PORTAL-CEDIA',
        'category': 'Portales Oficiales',
        'code': 'CEDIA-SEA',
        'shortLabel': 'cedia.sea.gob.bo',
        'title': 'Centro de Datos e Información Autonómica (CEDIA)',
        'subtitle': 'https://cedia.sea.gob.bo · Cumplimiento del Compromiso #07 de Información Fiscal y Diagnósticos ETA',
        'date': 'Continuo · 2026',
        'entity': 'Servicio Estatal de Autonomías (SEA) · MEFP',
        'levels': ['NCE', 'GAD', 'GAM', 'GAR', 'GAIOC'],
        'fileType': 'portal',
        'externalUrl': 'https://cedia.sea.gob.bo',
        'description': 'Plataforma abierta con sistematización de diagnósticos, reportes periódicos de transferencias, ejecución presupuestaria y datos territoriales.'
    },
    {
        'id': 'PORTAL-MEFP',
        'category': 'Portales Oficiales',
        'code': 'PRESUPUESTO-MEFP',
        'shortLabel': 'Presupuesto Abierto MEFP',
        'title': 'Portal de Presupuesto Abierto y Finanzas Territoriales',
        'subtitle': 'https://abierto.economiayfinanzas.gob.bo · Datos fiscales abiertos del Ministerio de Economía',
        'date': 'Continuo · 2026',
        'entity': 'Ministerio de Economía y Finanzas Públicas (MEFP)',
        'levels': ['NCE', 'GAD', 'GAM', 'GAR', 'GAIOC'],
        'fileType': 'portal',
        'externalUrl': 'https://abierto.economiayfinanzas.gob.bo',
        'description': 'Consulta pública de presupuestos institucionales, techos fiscales, coparticipación tributaria y transferencias intergubernamentales.'
    }
]


def strip_accents(text: str) -> str:
    if not text:
        return ''
    return ''.join(
        c for c in unicodedata.normalize('NFD', text)
        if unicodedata.category(c) != 'Mn'
    ).upper()


def slugify_filename(title: str, date_str: str, ext: str = '.pdf') -> str:
    clean = strip_accents(title).lower()
    clean = re.sub(r'[^a-z0-9]+', '-', clean).strip('-')[:68]
    date_part = ''
    m = re.match(r'^(\d{1,2})/(\d{1,2})/(\d{4})$', (date_str or '').strip())
    if m:
        d, mo, y = m.groups()
        date_part = f'{y}-{int(mo):02d}-{int(d):02d}-'
    return f'{date_part}{clean}{ext}'


def format_size(num_bytes: int) -> str:
    kb = num_bytes / 1024.0
    if kb >= 1024.0:
        return f'{kb / 1024.0:.1f} MB'
    return f'{kb:.0f} KB'


def compute_input_fingerprint(managed_docs: set) -> str:
    h = hashlib.sha256()

    # 1. Base de datos SQLite y WAL
    for p in [SEA_DB, SEA_DB + '-wal']:
        if os.path.exists(p):
            st = os.stat(p)
            h.update(f'db:{p}:{st.st_size}:{int(st.st_mtime_ns)}\n'.encode())

    # 2. Carpetas de subidas del Repositorio Oficial
    for sub in ['uploads/documents', 'uploads/timeline']:
        d = os.path.join(SEA_PUBLIC, sub)
        if os.path.isdir(d):
            for fn in sorted(os.listdir(d)):
                fp = os.path.join(d, fn)
                if os.path.isfile(fp):
                    st = os.stat(fp)
                    h.update(f'up:{sub}/{fn}:{st.st_size}:{int(st.st_mtime)}\n'.encode())

    # 3. Compromisos.docx
    if os.path.exists(DOCX_PATH):
        st = os.stat(DOCX_PATH)
        h.update(f'docx:{st.st_size}:{int(st.st_mtime)}\n'.encode())

    # 4. Archivos manuales colocados directamente en agenda5050/docs/ (excluyendo copias gestionadas)
    if os.path.isdir(DOCS_DIR):
        for fn in sorted(os.listdir(DOCS_DIR)):
            if fn in managed_docs or fn.startswith('.'):
                continue
            fp = os.path.join(DOCS_DIR, fn)
            if os.path.isfile(fp):
                st = os.stat(fp)
                h.update(f'manual:{fn}:{st.st_size}:{int(st.st_mtime)}\n'.encode())

    return h.hexdigest()


def map_category(raw_cat: str, norm_title: str) -> str:
    cat_u = strip_accents(raw_cat or '')
    if 'ACUERDO' in cat_u or 'ACUERDO' in norm_title:
        return 'Acuerdos'
    if 'LEY' in cat_u or 'DECRETO' in cat_u or re.search(r'\b(LEY|DECRETO|D\.S\.)\b', norm_title):
        return 'Leyes y Decretos'
    if 'ACTA' in cat_u or 'ACTA' in norm_title or 'CONCLUSION' in norm_title:
        return 'Actas'
    if 'PRESENTA' in cat_u or 'ANEXO' in cat_u:
        return 'Presentaciones y Anexos'
    return 'Actas'


def infer_levels(norm_haystack: str, norm_title: str) -> list:
    levels = ['NCE']
    # Priorizar el título para precisión territorial
    check_str = norm_title + ' ' + norm_haystack[:350]
    if any(k in check_str for k in ['SAM', 'FAM', 'AMB', 'AMDE', 'ACOBOL', 'MUNICIP', 'ALCALD', 'EL ALTO', 'GAM']):
        levels.append('GAM')
    if any(k in check_str for k in ['GOBERNADOR', 'GOBERNACION', 'DEPARTAMENT', 'COBIJA', 'ACUERDO N° 001', 'ACUERDO 001', '9 GAD']):
        levels.append('GAD')
    if any(k in check_str for k in ['GRAN CHACO', 'YACUIBA', 'AUTONOMO REGIONAL', 'GAR ']):
        levels.append('GAR')
    if any(k in check_str for k in ['CONAIOC', 'GAIOC', 'INDIGENA', 'ORIGINARI', 'VINTO']):
        levels.append('GAIOC')

    if len(levels) == 1:
        # Si es general/nacional, vincular a todos los niveles
        return ['NCE', 'GAD', 'GAM', 'GAR', 'GAIOC']
    return levels


def infer_entity(norm_title: str, levels: list, dept: str) -> str:
    if 'SAM' in norm_title:
        if 'SEGURIDAD CIUDADANA' in norm_title:
            return 'Sistema Asociativo Municipal (FAM · AMB · ACOBOL · AMDEs) · Min. Gobierno · SEA'
        if 'REGIMEN LABORAL' in norm_title:
            return 'Sistema Asociativo Municipal (FAM · AMB · ACOBOL · AMDEs) · Min. Trabajo · SEA'
        if 'INSPECCION TECNICA' in norm_title:
            return 'Sistema Asociativo Municipal (FAM · AMB · ACOBOL · AMDEs) · Min. Gobierno · SEA'
        if 'CONTRATACIONES' in norm_title:
            return 'Sistema Asociativo Municipal (SAM) · MEFP · ABC · SEA'
        return 'Min. Presidencia · MEFP · Sistema Asociativo Municipal (FAM · AMB · ACOBOL · AMM)'
    if 'CONAIOC' in norm_title or 'GAIOC' in levels:
        return 'Viceministerio de Autonomías y Tierras (VAT) · SEA · CONAIOC · 9 GAIOCs'
    if 'GRAN CHACO' in norm_title or 'GAR' in levels:
        return 'Viceministerio de Autonomías · SEA · GAR Gran Chaco'
    if 'COBIJA' in norm_title or 'GAD' in levels:
        return 'Presidencia · Ministerios del NCE · 9 Gobiernos Autónomos Departamentales · SEA'
    if 'GAM' in levels:
        return 'Gobierno Nacional · AMB · FAM-Bolivia · AMDEs · SEA'
    return f'Servicio Estatal de Autonomías (SEA){" · " + dept if dept else ""}'


def clean_ocr_summary(title: str, raw_desc: str, ocr_pages: list) -> tuple[str, str]:
    """Devuelve (subtitle, description) enriquecidos a partir de la descripción u OCR."""
    norm_t = strip_accents(title).strip()
    norm_d = strip_accents(raw_desc or '').strip()

    # Si el administrador escribió una descripción real distinta del título, respetarla
    if raw_desc and len(raw_desc.strip()) > len(title.strip()) + 18 and norm_d != norm_t:
        clean_desc = re.sub(r'\s+', ' ', raw_desc).strip()
        first_sentence = clean_desc.split('.')[0][:135].strip()
        subtitle = first_sentence if len(first_sentence) > 25 else 'Documento oficial registrado en el Repositorio Agenda 50/50'
        return subtitle, clean_desc

    # Síntesis curadas o extraídas limpiamente del texto OCR indexado
    joined_ocr = ' '.join(ocr_pages)
    joined_norm = strip_accents(joined_ocr)

    if 'SEGURIDAD CIUDADANA' in norm_t and 'SAM' in norm_t:
        return (
            'Mesas Técnicas 50/50 SAM · Condicionalidad IDH, alcance competencial y Consejo Sectorial',
            'Acuerdos temáticos entre el Sistema Asociativo Municipal y el Nivel Central para evaluar la condicionalidad de gasto en seguridad ciudadana financiada con IDH, delimitar competencias concurrentes y reactivar el Consejo de Coordinación Sectorial de Seguridad Ciudadana.'
        )
    if 'REGIMEN LABORAL' in norm_t and 'SAM' in norm_t:
        return (
            'Mesas Técnicas 50/50 SAM · Anteproyecto de Ley del Servidor Público Municipal',
            'Acuerdos técnicos para precisar jurisdicciones con el Ministerio de Trabajo y desarrollar el Anteproyecto de Ley del Servidor Público Municipal bajo un régimen laboral municipal único y sostenible.'
        )
    if 'INSPECCION TECNICA VEHICULAR' in norm_t and 'SAM' in norm_t:
        return (
            'Mesas Técnicas 50/50 SAM · Coexistencia institucional GAM – Policía y Certificado Nacional (Roseta)',
            'Evalúa la participación operativa y ambiental de los GAM junto a la Policía Boliviana en la Inspección Técnica Vehicular (ITV), relevamiento de centros municipales y Certificado Nacional interoperable bajo la Ley N° 165.'
        )
    if 'CONTRATACIONES PUBLICAS' in norm_t and 'SAM' in norm_t:
        return (
            'Mesas Técnicas 50/50 SAM · Alcances de los D.S. N° 5772 y N° 5775 y nueva norma autonómica',
            'Socialización de los D.S. N° 5772 (empresas públicas subnacionales) y D.S. N° 5775 (ajuste de precios y continuidad de obras públicas) con MEFP y ABC, y hoja de ruta hacia una nueva norma de contrataciones adecuada al régimen autonómico.'
        )

    # Extracción automática genérica para futuros PDFs nuevos subidos sin descripción extensa
    if joined_ocr:
        cleaned = re.sub(r'[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9,.;:()°/\-\s%]', ' ', joined_ocr)
        cleaned = re.sub(r'\s+', ' ', cleaned).strip()
        # Buscar sección de antecedentes, elementos o acuerdos
        m = re.search(r'(?:ANTECEDENTES|ELEMENTOS ABORDADOS|ACUERDOS TEMATICOS|OBJETO|CONSIDERANDO|EN FECHA)\s*[:.-]?\s*(.{60,360})', cleaned, flags=re.IGNORECASE)
        snippet = m.group(1).strip() if m else cleaned[80:360].strip()
        if len(snippet) > 45:
            return (
                'Documento oficial sincronizado desde el Repositorio Documental Agenda 50/50',
                snippet.rstrip('.,; ') + '.'
            )

    return (
        'Documento oficial sincronizado desde el Repositorio Documental Agenda 50/50',
        f'{title.strip()} — Incorporado automáticamente desde el Repositorio Documental Oficial.'
    )


def build_short_label(title: str, date_str: str, category: str) -> str:
    norm_t = strip_accents(title)
    if 'ACUERDO' in norm_t and '001' in norm_t:
        return 'Acuerdo N° 001/2026 (PDF)'
    if 'ACUERDO' in norm_t and '002' in norm_t:
        return 'Acuerdo N° 002/2026 (PDF)'
    if 'SEGURIDAD CIUDADANA' in norm_t and 'SAM' in norm_t:
        return 'Acta SAM Seguridad (PDF)'
    if 'REGIMEN LABORAL' in norm_t and 'SAM' in norm_t:
        return 'Acta SAM Laboral (PDF)'
    if 'INSPECCION TECNICA' in norm_t and 'SAM' in norm_t:
        return 'Acta SAM ITV (PDF)'
    if 'CONTRATACIONES' in norm_t and 'SAM' in norm_t:
        return 'Acta SAM Contrataciones (PDF)'
    if 'SISTEMA ASOCIATIVO MUNICIPAL' in norm_t and '16/11' in (date_str or ''):
        return 'Acta SAM 16/11/2026 (PDF)'
    if 'GRAN CHACO' in norm_t:
        return 'Acta GAR Gran Chaco (PDF)'
    if 'COBIJA' in norm_t:
        return 'Conclusiones Cobija (PDF)'
    if 'FAM-BOLIVIA' in norm_t or '23/09' in (date_str or ''):
        return 'Acta FAM-AMDEs 23/09 (PDF)'
    if 'CONAIOC' in norm_t:
        return 'Acta VAT – CONAIOC (PDF)'

    words = [w for w in re.split(r'\s+', title.strip()) if len(w) > 2][:4]
    short = ' '.join(words)
    if len(short) > 28:
        short = short[:26].rstrip() + '…'
    return f'{short} (PDF)'


def match_doc_to_existing_targets(doc_id: str, norm_title: str, norm_desc: str) -> dict:
    """
    Devuelve {'commitmentNums': [...], 'itemIds': [...]} para enlazar automáticamente
    nuevos PDFs a las tarjetas de compromisos, resultados o actividades relacionadas.
    """
    c_nums = set()
    item_ids = set()
    text = norm_title + ' ' + norm_desc[:240]

    if 'SEGURIDAD CIUDADANA' in norm_title:
        c_nums.update([30, 37])
        item_ids.update(['SEG-30', 'NCE-ACT-01'])
    if 'INSPECCION TECNICA' in norm_title or 'ITV' in norm_title:
        c_nums.update([30])
        item_ids.update(['SEG-30', 'NCE-ACT-01'])
    if 'REGIMEN LABORAL' in norm_title:
        c_nums.update([44])
    if 'CONTRATACIONES' in norm_title or '5775' in text:
        c_nums.update([26, 43])
        item_ids.update(['COMP-26 · CUMPLIDO', 'DS-5686-5738-5716'])
    if 'FPIEEH' in norm_title or '767' in norm_title:
        c_nums.update([1, 2, 3, 4, 5])
        item_ids.update(['FPIEEH-01-04'])
    if 'CAJAS DE SALUD' in norm_title or 'ITEMS DE SALUD' in norm_title or 'SALUD' in norm_title:
        c_nums.update([27, 28, 29])
        item_ids.update(['SALUD-27-28-29', 'NCE-ACT-01'])
    if '154' in norm_title:
        c_nums.update([6, 33])
    if '699' in norm_title:
        c_nums.update([11])
    if 'COPARTICIPACION' in norm_title:
        c_nums.update([24])
    if 'ALIANZAS PUBLICO' in norm_title or ' LEY APP' in norm_title:
        c_nums.update([10])

    return {
        'commitmentNums': sorted(c_nums),
        'itemIds': sorted(item_ids)
    }


def copy_if_changed(src_path: str, dst_path: str) -> bool:
    if not os.path.isfile(src_path):
        return False
    need_copy = True
    if os.path.isfile(dst_path):
        s_stat = os.stat(src_path)
        d_stat = os.stat(dst_path)
        if s_stat.st_size == d_stat.st_size and int(s_stat.st_mtime) <= int(d_stat.st_mtime):
            need_copy = False
    if need_copy:
        shutil.copy2(src_path, dst_path)
        os.chmod(dst_path, 0o644)
    return need_copy


def main(force: bool = False) -> int:
    os.makedirs(DOCS_DIR, exist_ok=True)
    os.makedirs(DATA_DIR, exist_ok=True)

    prev_state = {}
    if os.path.isfile(STATE_FILE):
        try:
            with open(STATE_FILE, 'r', encoding='utf-8') as f:
                prev_state = json.load(f)
        except Exception:
            prev_state = {}

    managed_docs = set(prev_state.get('managedDocs', []))
    for st_doc in STATIC_NORMATIVE_AND_PORTAL_SOURCES:
        if 'dstName' in st_doc:
            managed_docs.add(st_doc['dstName'])
    managed_docs.update(CANONICAL_FILENAME_BY_ID.values())

    fingerprint = compute_input_fingerprint(managed_docs)
    if not force and prev_state.get('fingerprint') == fingerprint and os.path.isfile(LIVE_JSON_PATH):
        return 0

    catalog = []
    dynamic_items = {
        lv: {'reuniones': [], 'compromisos': [], 'resultados': [], 'proximasActividades': []}
        for lv in ['NCE', 'GAD', 'GAM', 'GAR', 'GAIOC']
    }
    commitment_extra_docs = {}  # str(num) -> [docId, ...]
    item_extra_docs = {}        # itemId -> [docId, ...]
    new_managed_docs = set()

    # 1. Matriz Base Compromisos.docx
    docx_size = format_size(os.path.getsize(DOCX_PATH)) if os.path.isfile(DOCX_PATH) else '29 KB'
    docx_mtime = (
        datetime.datetime.fromtimestamp(os.path.getmtime(DOCX_PATH)).strftime('%d/%m/%Y')
        if os.path.isfile(DOCX_PATH)
        else '18/11/2026'
    )
    catalog.append({
        'id': 'DOC-COMPROMISOS-DOCX',
        'category': 'Matriz Base',
        'code': 'COMPROMISOS-DOCX',
        'shortLabel': 'Matriz Compromisos.docx',
        'title': 'Matriz Oficial de Seguimiento — Compromisos Agenda 50/50 (Compromisos.docx)',
        'subtitle': '56 compromisos desagregados en 6 tablas: NCE (32), GAD (4), AMB/FAM/AMDE (11), CONAIOC (4), GAR Gran Chaco (3) y Conjuntos (2)',
        'date': docx_mtime,
        'entity': 'Servicio Estatal de Autonomías (SEA) · Ministerio de la Presidencia · MEFP',
        'levels': ['NCE', 'GAD', 'GAM', 'GAR', 'GAIOC'],
        'fileType': 'docx',
        'fileSize': docx_size,
        'fileUrl': 'Compromisos.docx',
        'downloadName': 'Compromisos-Agenda-5050.docx',
        'description': 'Fuente matriz íntegra que estructura literalmente las columnas Temática, ¿Qué debe hacerse / entregarse?, ¿Quién(es)? y Estado para los cinco niveles.'
    })

    # 2. Leer DocumentItem + OCR desde /www/wwwroot/sea/5050/prisma/dev.db (modo solo lectura)
    db_docs = []
    ocr_by_doc = {}
    if os.path.isfile(SEA_DB):
        conn = sqlite3.connect(f'file:{SEA_DB}?mode=ro', uri=True)
        cur = conn.cursor()
        try:
            cur.execute('''
                SELECT id, title, category, department, date, fileUrl, fileSize, description, "order", createdAt
                FROM "DocumentItem"
                ORDER BY COALESCE("order", 9999) ASC, createdAt DESC
            ''')
        except sqlite3.OperationalError:
            cur.execute('''
                SELECT id, title, category, department, date, fileUrl, fileSize, description, 0 AS "order", createdAt
                FROM "DocumentItem"
                ORDER BY createdAt DESC
            ''')
        db_docs = cur.fetchall()

        try:
            cur.execute('SELECT documentId, pageNumber, contentRaw FROM "DocumentPageIndex" ORDER BY pageNumber ASC')
            for doc_id, _pnum, content_raw in cur.fetchall():
                ocr_by_doc.setdefault(doc_id, []).append(content_raw or '')
        except sqlite3.OperationalError:
            pass
        conn.close()

    # Procesar cada documento del Repositorio Documental Oficial
    for row in db_docs:
        db_id, title, raw_cat, dept, date_str, file_url, file_size, raw_desc, _ord, _created = row
        if not file_url:
            continue

        rel_src = file_url.lstrip('/')
        src_full = os.path.join(SEA_PUBLIC, rel_src)
        if not os.path.isfile(src_full):
            continue

        ext = os.path.splitext(src_full)[1].lower() or '.pdf'
        if ext not in ['.pdf', '.docx', '.xlsx', '.pptx']:
            ext = '.pdf'

        dst_filename = CANONICAL_FILENAME_BY_ID.get(db_id) or slugify_filename(title, date_str, ext)
        dst_full = os.path.join(DOCS_DIR, dst_filename)
        copy_if_changed(src_full, dst_full)
        new_managed_docs.add(dst_filename)

        actual_size = format_size(os.path.getsize(dst_full))
        ocr_pages = ocr_by_doc.get(db_id, [])
        norm_title = strip_accents(title)
        subtitle, clean_desc = clean_ocr_summary(title, raw_desc, ocr_pages)
        category = map_category(raw_cat, norm_title)
        levels = infer_levels(strip_accents(clean_desc + ' ' + ' '.join(ocr_pages[:2])), norm_title)
        entity = infer_entity(norm_title, levels, dept)

        cat_id = CANONICAL_CATALOG_ID_BY_DB_ID.get(db_id) or f'DOC-REPO-{db_id[-8:].upper()}'
        code_prefix = 'ACU' if category == 'Acuerdos' else ('NORM' if category == 'Leyes y Decretos' else 'ACTA')
        code = (
            'ACU-001/2026' if cat_id == 'DOC-ACUERDO-001'
            else 'ACU-002/2026' if cat_id == 'DOC-ACUERDO-002'
            else f'{code_prefix}-{date_str or "2026"}'
        )
        short_label = build_short_label(title, date_str, category)

        doc_entry = {
            'id': cat_id,
            'repoId': db_id,
            'category': category,
            'code': code,
            'shortLabel': short_label,
            'title': title.strip(),
            'subtitle': subtitle,
            'date': date_str or '2026',
            'entity': entity,
            'levels': levels,
            'fileType': 'docx' if ext == '.docx' else 'pdf',
            'fileSize': actual_size or file_size or 'PDF',
            'fileUrl': f'docs/{dst_filename}',
            'downloadName': dst_filename,
            'description': clean_desc,
            'isRecentRepoUpload': db_id not in BASE_COVERED_DB_IDS
        }
        catalog.append(doc_entry)

        # Si es un documento nuevo (no cubierto aún por las tarjetas base), inyectarlo en las vistas de nivel/eje
        if db_id not in BASE_COVERED_DB_IDS:
            target_axis = 'resultados' if category in ['Leyes y Decretos', 'Presentaciones y Anexos'] else 'reuniones'
            dyn_item = {
                'id': f'REPO · {date_str or "NUEVO"}',
                'title': title.strip(),
                'subtitle': clean_desc,
                'responsible': entity,
                'date': date_str or 'Actualizado 2026',
                'status': 'Cumplido',
                'tone': 'verde',
                'docRef': f'{category} · Repositorio Oficial ({actual_size})',
                'docIds': [cat_id],
                'isDynamicRepoItem': True
            }
            for lv in levels:
                if lv in dynamic_items:
                    dynamic_items[lv][target_axis].append(dyn_item)

            # Cruce automático con compromisos e ítems existentes
            links = match_doc_to_existing_targets(cat_id, norm_title, strip_accents(clean_desc))
            for cnum in links['commitmentNums']:
                commitment_extra_docs.setdefault(str(cnum), []).append(cat_id)
            for iid in links['itemIds']:
                item_extra_docs.setdefault(iid, []).append(cat_id)

    # 3. Incorporar Leyes/Decretos de Gaceta Oficial y Portales Oficiales
    existing_ids = {c['id'] for c in catalog}
    for st_source in STATIC_NORMATIVE_AND_PORTAL_SOURCES:
        if st_source['id'] in existing_ids:
            continue
        entry = dict(st_source)
        src_rel = entry.pop('srcRel', None)
        dst_name = entry.pop('dstName', None)
        if src_rel and dst_name:
            src_full = os.path.join(SEA_PUBLIC, src_rel)
            dst_full = os.path.join(DOCS_DIR, dst_name)
            copy_if_changed(src_full, dst_full)
            new_managed_docs.add(dst_name)
            entry['fileUrl'] = f'docs/{dst_name}'
            entry['downloadName'] = dst_name
            if os.path.isfile(dst_full):
                entry['fileSize'] = format_size(os.path.getsize(dst_full))
        catalog.append(entry)

    # 4. Detectar cualquier PDF/DOCX colocado manualmente directo en /agenda5050/docs/
    known_files = {os.path.basename(c.get('fileUrl', '')) for c in catalog if c.get('fileUrl')}
    for fn in sorted(os.listdir(DOCS_DIR)):
        if fn in known_files or fn.startswith('.'):
            continue
        fp = os.path.join(DOCS_DIR, fn)
        if not os.path.isfile(fp):
            continue
        ext = os.path.splitext(fn)[1].lower()
        if ext not in ['.pdf', '.docx']:
            continue
        st = os.stat(fp)
        dt_human = datetime.datetime.fromtimestamp(st.st_mtime).strftime('%d/%m/%Y')
        pretty_name = re.sub(r'[-_]+', ' ', os.path.splitext(fn)[0]).strip().title()
        norm_fn = strip_accents(pretty_name)
        levels = infer_levels(norm_fn, norm_fn)
        category = map_category('', norm_fn)
        cat_id = 'DOC-LOCAL-' + hashlib.md5(fn.encode()).hexdigest()[:8].upper()

        catalog.append({
            'id': cat_id,
            'category': category,
            'code': f'DOC-{dt_human}',
            'shortLabel': f'{pretty_name[:22]} ({ext.upper().lstrip(".")})',
            'title': pretty_name,
            'subtitle': f'Archivo incorporado directamente en /agenda5050/docs/{fn}',
            'date': dt_human,
            'entity': 'Servicio Estatal de Autonomías (SEA)',
            'levels': levels,
            'fileType': 'docx' if ext == '.docx' else 'pdf',
            'fileSize': format_size(st.st_size),
            'fileUrl': f'docs/{fn}',
            'downloadName': fn,
            'description': f'Documento disponible directamente desde la carpeta documental local ({fn}).',
            'isRecentRepoUpload': True
        })

        target_axis = 'resultados' if category == 'Leyes y Decretos' else 'reuniones'
        dyn_item = {
            'id': f'DOC · {dt_human}',
            'title': pretty_name,
            'subtitle': f'Documento incorporado en carpeta local ({format_size(st.st_size)})',
            'responsible': 'Servicio Estatal de Autonomías (SEA)',
            'date': dt_human,
            'status': 'Cumplido',
            'tone': 'verde',
            'docRef': fn,
            'docIds': [cat_id],
            'isDynamicRepoItem': True
        }
        for lv in levels:
            if lv in dynamic_items:
                dynamic_items[lv][target_axis].append(dyn_item)

    now_iso = datetime.datetime.now().isoformat(timespec='seconds')
    now_human = datetime.datetime.now().strftime('%d/%m/%Y %H:%M')

    live_payload = {
        'version': fingerprint[:12],
        'syncedAt': now_iso,
        'syncedAtHuman': now_human,
        'totalSources': len(catalog),
        'sourcesCatalog': catalog,
        'dynamicItems': dynamic_items,
        'commitmentExtraDocs': commitment_extra_docs,
        'itemExtraDocs': item_extra_docs
    }

    # Escritura atómica de data/live-sync.json
    tmp_json = LIVE_JSON_PATH + '.tmp'
    with open(tmp_json, 'w', encoding='utf-8') as f:
        json.dump(live_payload, f, ensure_ascii=False, indent=2)
    os.chmod(tmp_json, 0o644)
    os.replace(tmp_json, LIVE_JSON_PATH)

    # Actualizar también el bloque @AUTO-SYNC-PAYLOAD en js/data.js para que incluso sin fetch tenga el último snapshot
    if os.path.isfile(DATA_JS_PATH):
        with open(DATA_JS_PATH, 'r', encoding='utf-8') as f:
            js_content = f.read()

        marker_regex = re.compile(
            r'(/\* @AUTO-SYNC-START \*/\s*const AUTO_SYNC_SNAPSHOT = )[\s\S]*?(;\s*/\* @AUTO-SYNC-END \*/)'
        )
        if marker_regex.search(js_content):
            snapshot_json = json.dumps(live_payload, ensure_ascii=False, indent=2)
            # Indentar limpiamente a 2 espacios
            indented_json = '\n'.join('  ' + line if i > 0 else line for i, line in enumerate(snapshot_json.splitlines()))
            updated_js = marker_regex.sub(lambda m: m.group(1) + indented_json + m.group(2), js_content, count=1)
            if updated_js != js_content:
                tmp_js = DATA_JS_PATH + '.tmp'
                with open(tmp_js, 'w', encoding='utf-8') as f:
                    f.write(updated_js)
                os.chmod(tmp_js, 0o644)
                os.replace(tmp_js, DATA_JS_PATH)

    # Guardar huella de estado (recalculada tras copiar archivos gestionados)
    final_fp = compute_input_fingerprint(new_managed_docs)
    with open(STATE_FILE, 'w', encoding='utf-8') as f:
        json.dump({
            'fingerprint': final_fp,
            'syncedAt': now_iso,
            'managedDocs': sorted(new_managed_docs),
            'totalSources': len(catalog)
        }, f, ensure_ascii=False, indent=2)
    os.chmod(STATE_FILE, 0o644)

    print(f'[sync_agenda5050] OK ({now_human}) — {len(catalog)} fuentes sincronizadas (hash {final_fp[:10]}).')
    return 0


if __name__ == '__main__':
    force_flag = '--force' in sys.argv
    sys.exit(main(force=force_flag))
