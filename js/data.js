/**
 * ============================================================================
 * MÓDULO DE DATOS REALES — AGENDA 50/50 BOLIVIA
 * Archivo: js/data.js
 *
 * Fuente matriz de Compromisos: Compromisos.docx (56 compromisos oficiales en 6 tablas)
 *   1. Nivel Central del Estado (NCE) con participación ETA — 32 compromisos
 *   2. Gobiernos Autónomos Departamentales (GAD) — 4 compromisos directos
 *   3. AMB (9 GAM capitales + El Alto) — FAM Bolivia — AMDE — 11 compromisos directos
 *   4. Coordinadora Nacional de Autonomías Indígena Originario Campesinas (CONAIOC) — 4 compromisos directos
 *   5. 2.6 Gobierno Autónomo Regional del Gran Chaco (GAR) — 3 compromisos directos
 *   6. Compromisos conjuntos — 2 compromisos
 *
 * Columnas respetadas literalmente de Compromisos.docx:
 *   - tematica:     "Temática"
 *   - title:        "¿Qué debe hacerse? ¿Qué debe entregarse?"
 *   - responsible:  "¿Quién(es)?"
 *   - status:       "Estado"
 * ============================================================================
 */

(function (global) {
  'use strict';

  const LEVELS_META = {
    NCE: {
      code: 'NCE',
      name: 'Nivel Central del Estado',
      shortContext: 'Órgano Ejecutivo Nacional y Ministerios · Articulación con ETA',
      territorialLabel: 'Vista territorial: Nivel Central del Estado · Alcance Nacional',
      holoColor: '#C69C43',
      accent: '#C69C43'
    },
    GAD: {
      code: 'GAD',
      name: 'Gobierno Autónomo Departamental',
      shortContext: '9 Gobernaciones Departamentales · Acuerdo N° 001/2026',
      territorialLabel: 'Vista territorial: 9 Departamentos',
      holoColor: '#F7B928',
      accent: '#D92738'
    },
    GAM: {
      code: 'GAM',
      name: 'Gobierno Autónomo Municipal',
      shortContext: 'AMB (9 GAM capitales + El Alto) — FAM Bolivia — AMDE',
      territorialLabel: 'Vista territorial: División Municipal',
      holoColor: '#8CD84E',
      accent: '#18A54B'
    },
    GAR: {
      code: 'GAR',
      name: 'Gobierno Autónomo Regional',
      shortContext: 'Gobierno Autónomo Regional del Gran Chaco (GAR)',
      territorialLabel: 'Vista territorial: Región Autónoma del Gran Chaco',
      holoColor: '#47C1B5',
      accent: '#F7B928'
    },
    GAIOC: {
      code: 'GAIOC',
      name: 'Gobierno Autónomo Indígena Originario Campesino',
      shortContext: 'Coordinadora Nacional de Autonomías Indígena Originario Campesinas (CONAIOC)',
      territorialLabel: 'Vista territorial: Territorios Indígena Originario Campesinos',
      holoColor: '#F59326',
      accent: '#F59326'
    }
  };

  const AXES_META = {
    reuniones: {
      key: 'reuniones',
      title: 'Reuniones',
      shortTitle: 'Reuniones',
      searchPlaceholder: 'Filtrar por sede, fecha, acta o participantes...'
    },
    compromisos: {
      key: 'compromisos',
      title: 'Compromisos',
      shortTitle: 'Compromisos',
      searchPlaceholder: 'Filtrar por temática, entregable, ¿quién(es)? o estado...'
    },
    resultados: {
      key: 'resultados',
      title: 'Resultados Obtenidos',
      shortTitle: 'Resultados',
      searchPlaceholder: 'Filtrar por Ley, Decreto Supremo, diagnóstico o logro...'
    },
    proximasActividades: {
      key: 'proximasActividades',
      title: 'Próximas Actividades',
      shortTitle: 'Actividades',
      searchPlaceholder: 'Filtrar mesas programadas, convocatorias o hitos...'
    }
  };

  /**
   * ==========================================================================
   * TRANSCRIPCIÓN ÍNTEGRA Y LITERAL DE `Compromisos.docx` (56 FILAS EN 6 TABLAS)
   * ==========================================================================
   */
  const COMMITMENTS_DOCX = {
    NCE: [
      {
        num: 1,
        tematica: 'Ley N° 767 de Fondo de Promoción a la Inversión en Exploración y Explotación Hidrocarburífera (FPIEEH)',
        entregable: 'Informe técnico de viabilidad para suspender, devolver o aplicar progresivamente el 12% del FPIEEH a los GAM.',
        quienes: 'Min. Hidrocarburos + MEFP',
        estado: 'En proceso',
        tone: 'amarillo',
        levels: ['GAM']
      },
      {
        num: 2,
        tematica: 'Ley N° 767 de Fondo de Promoción a la Inversión en Exploración y Explotación Hidrocarburífera (FPIEEH)',
        entregable: 'Que en el presupuesto de la gestión 2027 no se aplique el débito del 12%.',
        quienes: 'Min. Hidrocarburos + MEFP',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAM']
      },
      {
        num: 3,
        tematica: 'Ley N° 767 de Fondo de Promoción a la Inversión en Exploración y Explotación Hidrocarburífera (FPIEEH)',
        entregable: 'Que a partir de la gestión 2027 se inicie la devolución de la retención del 12% del FPIEEH.',
        quienes: 'Min. Hidrocarburos + MEFP',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAM']
      },
      {
        num: 4,
        tematica: 'Ley N° 767 de Fondo de Promoción a la Inversión en Exploración y Explotación Hidrocarburífera (FPIEEH)',
        entregable: 'Elaborar la norma que viabilice la devolución de los recursos de la gestión 2026 esta misma gestión.',
        quienes: 'MEFP',
        estado: 'En proceso',
        tone: 'amarillo',
        levels: ['GAM']
      },
      {
        num: 5,
        tematica: 'Ley N° 767 de Fondo de Promoción a la Inversión en Exploración y Explotación Hidrocarburífera (FPIEEH)',
        entregable: 'Propuesta de modificación de la Ley para mejorar sus balances fiscales y fortalecer su capacidad de acceder a financiamiento multilateral.',
        quienes: 'Min. Hidrocarburos',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAM']
      },
      {
        num: 6,
        tematica: 'Ley N° 154',
        entregable: 'Proyecto de Ley que permita a los GAD y GAM crear y modificar impuestos propios.',
        quienes: 'MEFP + SEA + GAD + GAM',
        estado: 'Cumplido',
        tone: 'verde',
        progress: 100,
        levels: ['GAD', 'GAM']
      },
      {
        num: 7,
        tematica: 'Información fiscal',
        entregable: 'Centro de Datos, sistematización de diagnósticos y reportes periódicos de transferencias, ejecución presupuestaria y techos fiscales para que los GAD y GAM planifiquen.',
        quienes: 'MEFP + SEA',
        estado: 'Continuo',
        tone: 'dorado',
        levels: ['GAD', 'GAM']
      },
      {
        num: 8,
        tematica: 'Cronograma de encuentros',
        entregable: 'Calendario público de reuniones con ETA',
        quienes: 'Min. Presidencia / SEA',
        estado: 'Continuo',
        tone: 'dorado',
        levels: ['GAD', 'GAM', 'GAR', 'GAIOC']
      },
      {
        num: 9,
        tematica: 'Reporte único',
        entregable: 'Norma que elimine la obligación de pedir autorización previa al NCE para que los GAM ejecuten su presupuesto; se reemplaza por reporte de información.',
        quienes: 'MEFP + GAM',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAM']
      },
      {
        num: 10,
        tematica: 'Ley de Alianzas Público Privadas (APP)',
        entregable: 'Proyecto de Ley que permita a GAD y GAM asociarse con empresas privadas para obras públicas.',
        quienes: 'MEFP + Min. Planificación + GAD + GAM',
        estado: 'En proceso',
        tone: 'amarillo',
        levels: ['GAD', 'GAM']
      },
      {
        num: 11,
        tematica: 'Ley N° 699',
        entregable: 'Proyecto de Ley que reemplace la Ley N° 699 para que las ETA puedan acceder a cooperación internacional y financiamiento externo sin tanta burocracia.',
        quienes: 'Min. RREE + SEA + GAD + GAM',
        estado: 'Cumplido',
        tone: 'verde',
        progress: 100,
        levels: ['GAD', 'GAM', 'GAR', 'GAIOC']
      },
      {
        num: 12,
        tematica: 'Ley N° 1178',
        entregable: 'Propuesta para simplificar los procedimientos administrativos y reducir la burocracia que frena la inversión pública municipal.',
        quienes: 'MEFP + Contraloría + GAM',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAM']
      },
      {
        num: 13,
        tematica: 'Auditoría coparticipación',
        entregable: 'Informe de auditoría que muestre si los recursos de coparticipación tributaria transferidos a los GAM en los últimos años corresponden a lo que establece la ley.',
        quienes: 'MEFP + GAM',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAM']
      },
      {
        num: 14,
        tematica: 'Distribución fiscal',
        entregable: 'Estudio con nueva fórmula que considere población, capacidad fiscal, esfuerzo recaudatorio, NBI, IDH y costos reales de servicios urbanos.',
        quienes: 'MEFP + GAM',
        estado: 'En proceso',
        tone: 'amarillo',
        levels: ['GAM']
      },
      {
        num: 15,
        tematica: 'Financiamiento modular',
        entregable: 'Propuesta de instrumentos financieros optativos para que cada GAM acceda según su perfil crediticio.',
        quienes: 'MEFP + GAM',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAM']
      },
      {
        num: 16,
        tematica: 'Programa de Readecuación Financiera Territorial (PRFT)',
        entregable: 'Reglamento y esquema de reprogramación de deudas y saneamiento fiscal para GAD y GAM.',
        quienes: 'MEFP',
        estado: 'Cumplido',
        tone: 'verde',
        progress: 100,
        levels: ['GAD', 'GAM']
      },
      {
        num: 17,
        tematica: 'Programa de Readecuación Financiera Territorial (PRFT)',
        entregable: 'Remisión de la información a la FAM de los GAM que solicitaron acceso al PRFT y el estado de situación de cada uno.',
        quienes: 'MEFP',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAM']
      },
      {
        num: 18,
        tematica: 'Condicionalidades de gasto',
        entregable: 'Informe que identifique todas las leyes nacionales que obligan a los GAD y GAM a gastar en competencias que no les corresponden.',
        quienes: 'Min. Presidencia + SEA + GAD + GAM',
        estado: 'Cumplido',
        tone: 'verde',
        progress: 100,
        levels: ['GAD', 'GAM']
      },
      {
        num: 19,
        tematica: 'Condicionalidades de gasto',
        entregable: 'Normativa que elimine las obligaciones de gasto que financian competencias del nivel central o instituciones que ya no existen.',
        quienes: 'NCE + GAD',
        estado: 'En proceso',
        tone: 'amarillo',
        levels: ['GAD']
      },
      {
        num: 20,
        tematica: 'LMAD',
        entregable: 'Proyecto de Ley de modificación de la Ley Marco de Autonomías para fortalecer el régimen autonómico.',
        quienes: 'VAT + ETA',
        estado: 'En proceso',
        tone: 'amarillo',
        levels: ['GAD', 'GAM', 'GAR', 'GAIOC']
      },
      {
        num: 21,
        tematica: 'Incremento techo presupuestario gestión 2027',
        entregable: 'Efectuar incremento de un presupuesto adicional a cada uno de los GAMs y Universidades.',
        quienes: 'NCE',
        estado: 'Cumplido',
        tone: 'verde',
        progress: 100,
        levels: ['GAM']
      },
      {
        num: 22,
        tematica: 'Fondos de Compensación',
        entregable: 'Estudio para crear Fondos de Compensación.',
        quienes: 'MEFP + GAD + GAR',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAD', 'GAR']
      },
      {
        num: 23,
        tematica: 'Transferencia de instituciones',
        entregable: 'Diagnóstico sobre qué instituciones públicas podrían pasar a administración de los GAD.',
        quienes: 'NCE + GAD',
        estado: 'En proceso',
        tone: 'amarillo',
        levels: ['GAD']
      },
      {
        num: 24,
        tematica: 'Proyecto de Ley de Coparticipación Tributaria',
        entregable: 'Instalación de mesa técnica para elaborar el Proyecto de Ley Especial de Coparticipación y Distribución de Recursos Fiscales.',
        quienes: 'NCE + GAD + GAM + CONAIOC + GAR',
        estado: 'En proceso',
        tone: 'amarillo',
        levels: ['GAD', 'GAM', 'GAR', 'GAIOC']
      },
      {
        num: 25,
        tematica: 'Marco laboral',
        entregable: 'Propuesta de reforma del régimen laboral municipal.',
        quienes: 'Min. Trabajo + AMB',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAM']
      },
      {
        num: 26,
        tematica: 'Diésel',
        entregable: 'Normativa que mitigue el impacto del incremento del precio del diésel en GAM y obras públicas',
        quienes: 'NCE',
        estado: 'Cumplido',
        tone: 'verde',
        progress: 100,
        levels: ['GAM']
      },
      {
        num: 27,
        tematica: 'Salud',
        entregable: 'Remisión al Sistema Asociativo Municipal del estado de situación sobre deudas con las Cajas de Salud.',
        quienes: 'Min. Salud',
        estado: 'Noviembre 2026',
        tone: 'dorado',
        levels: ['GAM']
      },
      {
        num: 28,
        tematica: 'Salud',
        entregable: 'Instalación mesa técnica de análisis sobre distribución de ítems en coordinación con GAM.',
        quienes: 'Min Salud + GAM',
        estado: 'Noviembre 2026',
        tone: 'dorado',
        levels: ['GAM']
      },
      {
        num: 29,
        tematica: 'Salud',
        entregable: 'Mesa técnica y análisis de sostenibilidad del SUS.',
        quienes: 'Min Salud',
        estado: 'Noviembre 2026',
        tone: 'dorado',
        levels: ['GAM']
      },
      {
        num: 30,
        tematica: 'Seguridad Ciudadana',
        entregable: 'Mesa técnica y análisis sobre seguridad ciudadana e inspección técnica vehicular.',
        quienes: 'Min. Gobierno',
        estado: 'Noviembre 2026',
        tone: 'dorado',
        levels: ['GAM']
      },
      {
        num: 31,
        tematica: 'Consejo Nacional de Autonomías (CNA)',
        entregable: 'Convocatoria al CNA como instancia institucional para incorporar formalmente el tratamiento de la Agenda 50/50 y encaminar los acuerdos alcanzados hacia decisiones de cumplimiento efectivo.',
        quienes: 'NCE',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAD', 'GAM', 'GAR', 'GAIOC']
      },
      {
        num: 32,
        tematica: 'Marco normativo Agenda 50/50',
        entregable: 'Desarrollar y aprobar el instrumento normativo que otorgue respaldo jurídico a la Agenda 50/50',
        quienes: 'NCE',
        estado: 'Sin plazo',
        tone: 'neutro',
        levels: ['GAD', 'GAM', 'GAR', 'GAIOC']
      }
    ],

    GAD: [
      {
        num: 33,
        tematica: 'Propuestas tributarias',
        entregable: 'Propuestas para ampliar dominio tributario, crear sobretasas, aplicar impuesto ambiental, reclasificar al menos una base imponible del nivel central.',
        quienes: 'Cada GAD',
        estado: 'En proceso (4 GAD)',
        tone: 'amarillo'
      },
      {
        num: 34,
        tematica: 'Información al SEA',
        entregable: 'Datos económicos y fiscales de cada departamento para la nueva distribución de ingresos.',
        quienes: 'Cada GAD',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 35,
        tematica: 'Relación presupuestaria',
        entregable: 'Estudio para que el NCE solo controle los agregados fiscales y los GAD decidan su presupuesto.',
        quienes: 'Cada GAD',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 36,
        tematica: 'Transferencias fiscales',
        entregable: 'Estudio para adecuar las transferencias del NCE a las competencias reales de cada GAD.',
        quienes: 'Cada GAD',
        estado: 'Sin plazo',
        tone: 'neutro'
      }
    ],

    GAM: [
      {
        num: 37,
        tematica: 'Salud',
        entregable: 'Plan municipal que asegure que los hospitales de primer y segundo nivel tengan infraestructura, equipamiento, medicamentos y financiamiento suficiente.',
        quienes: 'Cada GAM',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 38,
        tematica: 'Brechas operativas',
        entregable: 'Diagnóstico que cuantifique cuántos recursos les falta a cada GAM para prestar adecuadamente servicios, como seguridad ciudadana, educación, residuos, movilidad e infraestructura. Tomar en cuenta las externalidades en GAM de regiones metropolitanas.',
        quienes: 'AMB + FAM',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 39,
        tematica: 'Gobernanza metropolitana',
        entregable: 'Esquema de coordinación entre municipios conurbados para compartir infraestructura y servicios.',
        quienes: 'GAM conurbados',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 40,
        tematica: 'Reporte único',
        entregable: 'Medida para que los GAM reporten información al NCE una sola vez, en un solo formato y por un solo canal.',
        quienes: 'Cada GAM',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 41,
        tematica: 'Cartas Orgánicas',
        entregable: 'Medidas para agilizar la aprobación y vigencia de las Cartas Orgánicas Municipales.',
        quienes: 'Cada GAM + VAT',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 42,
        tematica: 'Diagnóstico conjunto',
        entregable: 'Diagnóstico consolidado de los 10 GAM sobre la situación municipal',
        quienes: 'AMB',
        estado: 'Cumplido',
        tone: 'verde',
        progress: 100
      },
      {
        num: 43,
        tematica: 'Metodología municipal Agenda 50/50',
        entregable: 'Propuesta metodológica de la Agenda 50/50 para GAM',
        quienes: 'AMB',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 44,
        tematica: 'Normativa priorizada',
        entregable: 'Lista de normas que deben modificarse para fortalecer la autonomía municipal',
        quienes: 'AMB',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 45,
        tematica: 'Condicionalidad del gasto',
        entregable: 'Análisis de las 25 condicionalidades que pesan sobre los GAM (9 rígidas y 16 flexibles)',
        quienes: 'AMB',
        estado: 'Entregado',
        tone: 'verde',
        progress: 100
      },
      {
        num: 46,
        tematica: 'Sistematización diagnósticos GAD',
        entregable: 'Documento que ordena las propuestas que enviaron los GAD al SEA',
        quienes: 'AMB',
        estado: 'En curso',
        tone: 'amarillo'
      },
      {
        num: 47,
        tematica: 'Socialización PRFT',
        entregable: 'Jornadas de socialización del reglamento del PRFT entre los 10 GAM',
        quienes: 'AMB',
        estado: 'Sin plazo',
        tone: 'neutro'
      }
    ],

    GAIOC: [
      {
        num: 48,
        tematica: 'Conformación de Consejo Asesor Permanente',
        entregable: 'Analizar instrumentos que permitan operativizar de manera más ágil los procedimientos de consolidación de las AIOC y la modificación de la normativa que acompañe adecuadamente el desarrollo de las autonomías.',
        quienes: 'NCE + VAT + SEA + CONAIOC',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 49,
        tematica: 'Asistencia Técnica',
        entregable: 'Sobre Sub Sistemas de Administración y otros temas, dirigidos al personal técnico administrativo de los 9 GAIOCs.',
        quienes: 'MEFP + SEA',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 50,
        tematica: 'Recuperación de Fondos',
        entregable: 'Recuperación de fondos que estaban destinados a los pueblos indígenas, apertura de regalías para las AIOCs y otras fuentes de financiamiento.',
        quienes: 'VAT + SEA',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 51,
        tematica: 'Ley de Gestión Pública',
        entregable: 'Coadyuvar en el tratamiento de la propuesta de Ley de Gestión Pública para los GAIOCs',
        quienes: 'VAT + SEA',
        estado: 'Sin plazo',
        tone: 'neutro'
      }
    ],

    GAR: [
      {
        num: 52,
        tematica: 'Red Vial Fundamental',
        entregable: 'Examinar mecanismos de asignación de recursos para la Red Vial Fundamental en favor del GARGCH.',
        quienes: 'GAR',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 53,
        tematica: 'Salud y Educación',
        entregable: 'Identificar las necesidades de financiamiento y coordinación intergubernamental en salud y educación.',
        quienes: 'GAR',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 54,
        tematica: 'Transferencia directa recursos',
        entregable: 'Analizar viabilidad técnica, financiera y jurídica de los mecanismos de transferencia directa de recursos.',
        quienes: 'GAR',
        estado: 'Sin plazo',
        tone: 'neutro'
      }
    ],

    CONJUNTOS: [
      {
        num: 55,
        tematica: 'Consejo de Coordinación Técnica',
        entregable: 'Convocatoria formal al Consejo que articulará el Gran Acuerdo Nacional',
        quienes: 'NCE',
        estado: 'Sin plazo',
        tone: 'neutro'
      },
      {
        num: 56,
        tematica: 'Gran Acuerdo Nacional',
        entregable: 'Acuerdo final que integre el conjunto de acuerdos entre el NCE y las ETA en un solo instrumento',
        quienes: 'Todos',
        estado: 'Sin plazo',
        tone: 'neutro'
      }
    ]
  };

  /**
   * Construye la lista ordenada de compromisos para un nivel ('GAD' | 'GAM' | 'GAR' | 'GAIOC')
   * ubicando primero los compromisos de su tabla propia en Compromisos.docx, seguidos de
   * los compromisos del Nivel Central del Estado (NCE) vinculados a ese nivel y los Conjuntos.
   */
  function buildLevelCommitments(levelCode, ownBlockLabel) {
    const directRows = (COMMITMENTS_DOCX[levelCode] || []).map((r) => ({
      id: `#${String(r.num).padStart(2, '0')} · ${r.tematica}`,
      tematica: r.tematica,
      title: r.entregable,
      subtitle: `Temática: ${r.tematica}`,
      responsible: r.quienes,
      date: ownBlockLabel,
      status: r.estado,
      tone: r.tone,
      progress: r.progress,
      docRef: `Compromisos.docx · Tabla ${levelCode}`
    }));

    const nceRows =
      levelCode === 'NCE'
        ? []
        : COMMITMENTS_DOCX.NCE.filter((r) => r.levels.includes(levelCode)).map((r) => ({
            id: `#${String(r.num).padStart(2, '0')} · ${r.tematica}`,
            tematica: r.tematica,
            title: r.entregable,
            subtitle: `Temática: ${r.tematica}`,
            responsible: r.quienes,
            date: 'Nivel Central del Estado (NCE ↔ ETA)',
            status: r.estado,
            tone: r.tone,
            progress: r.progress,
            docRef: 'Compromisos.docx · Tabla NCE'
          }));

    const jointRows = COMMITMENTS_DOCX.CONJUNTOS.map((r) => ({
      id: `#${String(r.num).padStart(2, '0')} · ${r.tematica}`,
      tematica: r.tematica,
      title: r.entregable,
      subtitle: `Temática: ${r.tematica}`,
      responsible: r.quienes,
      date: 'Compromisos conjuntos (NCE + ETA)',
      status: r.estado,
      tone: r.tone,
      progress: r.progress,
      docRef: 'Compromisos.docx · Tabla Conjuntos'
    }));

    return [...directRows, ...nceRows, ...jointRows];
  }

  const nceCommitments = buildLevelCommitments('NCE', 'Compromiso directo · Tabla NCE');
  const gadCommitments = buildLevelCommitments('GAD', 'Compromiso directo · Tabla GAD');
  const gamCommitments = buildLevelCommitments('GAM', 'Compromiso directo · Tabla AMB / FAM / AMDE');
  const garCommitments = buildLevelCommitments('GAR', 'Compromiso directo · Tabla 2.6 GAR Gran Chaco');
  const gaiocCommitments = buildLevelCommitments('GAIOC', 'Compromiso directo · Tabla CONAIOC');

  const AGENDA_5050_DATA = {
    /* ========================================================================
       0. NCE — NIVEL CENTRAL DEL ESTADO
       ======================================================================== */
    NCE: {
      reuniones: {
        sectionTitle: 'Encuentros Nacionales Conducidos por el Nivel Central del Estado',
        subtitle: 'Articulación del Órgano Ejecutivo y Ministerios con todas las Entidades Territoriales Autónomas',
        executiveSummary:
          'Despliegue de diálogo nacional liderado por la Presidencia del Estado, Ministerio de la Presidencia, MEFP, Viceministerio de Autonomías y Tierras y el SEA con las 9 Gobernaciones, el Sistema Asociativo Municipal, la CONAIOC y el GAR Gran Chaco.',
        metrics: [
          { label: 'Acuerdos nacionales', value: '001 y 002', helper: 'Sucre (GAD) y Capitales + El Alto (GAM)', tone: 'verde' },
          { label: 'Mesas con todas las ETA', value: '9 hitos', helper: 'Sucre, La Paz, Vinto, Cobija y Yacuiba', tone: 'dorado' },
          { label: 'Cronograma público', value: 'Continuo', helper: 'Compromiso #08 activo con las ETA', tone: 'verde' }
        ],
        items: [
          {
            id: 'NCE-REU-01',
            title: 'Firma del Acuerdo N° 001/2026 en la Casa de la Libertad (Sucre) con los 9 Gobernadores',
            subtitle: 'Apertura histórica de la Agenda 50/50 sobre autonomía fiscal, alivio financiero y competencias',
            responsible: 'Presidente Rodrigo Paz Pereira + Gabinete Ministerial + 9 GAD',
            date: '05/08/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acuerdo N° 001/2026 - Agenda 50/50'
          },
          {
            id: 'NCE-REU-02',
            title: 'Encuentros y Mesas Técnicas del Ejecutivo Nacional con la FAM-Bolivia y las AMDEs',
            subtitle: 'Sesiones en La Paz y Casa Grande del Pueblo sobre ejes autonómico, económico e hidrocarburífero',
            responsible: 'Presidente del Estado + Min. Presidencia + MEFP + VAT + SEA + FAM',
            date: '27/08, 09/09 y 23/09/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Actas SAM – Gobierno Nacional (Ago–Sep 2026)'
          },
          {
            id: 'NCE-REU-03',
            title: 'Encuentro Técnico entre el Viceministerio de Autonomías y Tierras, el SEA y la CONAIOC en Vinto',
            subtitle: 'Construcción de hoja de ruta con los 9 GAIOC consolidados y territorios en conversión',
            responsible: 'Viceministerio de Autonomías y Tierras + SEA + CONAIOC',
            date: '12/09/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acta Oficial VAT – CONAIOC (12/09/2026)'
          },
          {
            id: 'NCE-REU-04',
            title: 'Firma del Acuerdo N° 002/2026 con Alcaldes de Ciudades Capitales y El Alto (AMB)',
            subtitle: 'Pacto de tres ejes estratégicos para modernizar la gestión y finanzas municipales',
            responsible: 'Presidente del Estado + Min. Presidencia + Alcaldes AMB',
            date: '29/09/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acuerdo N° 002/2026 - Agenda 50/50'
          },
          {
            id: 'NCE-REU-05',
            title: 'Plenarias Territoriales de Seguimiento: Cobija (GAD), Yacuiba (GAR Gran Chaco) y La Paz (SAM)',
            subtitle: 'Evaluación de avances del Acuerdo 001, propuesta de 4 ejes del GAR y acta de 4 pilares municipales',
            responsible: 'Min. Presidencia + MEFP + Min. Hidrocarburos + VAT + SEA + ETA',
            date: '12/10, 06/11 y 16/11/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Actas de Cobija, Yacuiba y SAM (Oct–Nov 2026)'
          }
        ],
        sourceRef: {
          document: 'Registro Nacional de Actas y Acuerdos Intergubernamentales 2026',
          code: 'REG-NCE-5050',
          entity: 'Ministerio de la Presidencia · Viceministerio de Autonomías · SEA',
          updatedAt: 'Noviembre 2026'
        }
      },

      compromisos: {
        sectionTitle: 'Compromisos Oficiales — Nivel Central del Estado (NCE)',
        subtitle: '32 compromisos directos de la Tabla NCE + 2 Compromisos Conjuntos (Compromisos.docx)',
        executiveSummary:
          'Transcripción literal e íntegra de los 32 compromisos de la primera tabla de Compromisos.docx ("Nivel Central del Estado (NCE). Algunos compromisos involucran la participación de las Entidades Territoriales Autónomas (ETA)") más los 2 compromisos conjuntos.',
        metrics: [
          { label: 'Tabla NCE (directos)', value: '32', helper: '6 cumplidos · 8 en proceso · 6 prog./cont. · 12 sin plazo', tone: 'dorado' },
          { label: 'Compromisos cumplidos', value: '6', helper: 'Ley 154, Ley 699, PRFT, Condic., Techo 2027, Diésel', tone: 'verde' },
          { label: 'Total vista NCE', value: String(nceCommitments.length), helper: '32 Tabla NCE + 2 Conjuntos', tone: 'amarillo' }
        ],
        items: nceCommitments,
        sourceRef: {
          document: 'Compromisos.docx — Tabla Nivel Central del Estado (NCE) y Conjuntos',
          code: 'COMPROMISOS-DOCX-NCE',
          entity: 'Presidencia · MEFP · Min. Hidrocarburos · Min. Salud · Min. Gobierno · VAT · SEA',
          updatedAt: 'Noviembre 2026'
        }
      },

      resultados: {
        sectionTitle: 'Resultados Obtenidos y Normativa Nacional Promulgada (NCE)',
        subtitle: 'Leyes, Decretos Supremos, anteproyectos concluidos y plataformas de datos abiertos',
        executiveSummary:
          'Entregables ya cumplidos por el Nivel Central del Estado: promulgación de las Leyes N° 1755, 1763 y 1771, aprobación de los Decretos Supremos N° 5686 (PRFT), 5716 (mitigación diésel) y 5738 (bachiller digital), anteproyectos de Ley 154 y 699, y puesta en línea del CEDIA.',
        metrics: [
          { label: 'Leyes y DS vigentes', value: '6 normas', helper: 'Leyes 1755, 1763, 1771 · DS 5686, 5716, 5738', tone: 'verde' },
          { label: 'Compromisos cumplidos NCE', value: '6 / 32', helper: 'Filas #6, #11, #16, #18, #21 y #26', tone: 'verde' },
          { label: 'Datos abiertos', value: '3 portales', helper: 'Agenda 50/50, CEDIA y Presupuesto Abierto', tone: 'dorado' }
        ],
        items: [
          {
            id: 'LEYES-1755-1763-1771',
            title: 'Promulgación de las Leyes N° 1755 (PGE 2026), N° 1763 (Reforma Ley 492) y N° 1771 (Obligaciones Públicas)',
            subtitle: 'Inyección de liquidez a ETAs, destrabe de convenios concurrentes y absorción nacional de Bs. 228M en prediarios y vacunación',
            responsible: 'Órgano Ejecutivo + Asamblea Legislativa Plurinacional',
            date: 'Jul – Sep 2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Gaceta Oficial de Bolivia (Leyes 1755, 1763 y 1771)'
          },
          {
            id: 'DS-5686-5738-5716',
            title: 'Aprobación de los D.S. N° 5686 (PRFT), D.S. N° 5738 (Diploma Digital) y Normativa de Mitigación Diésel (#26)',
            subtitle: 'Saneamiento financiero territorial, ahorro de Bs. 48M a gobernaciones y protección de obras públicas municipales',
            responsible: 'Órgano Ejecutivo + MEFP',
            date: 'Ago – Oct 2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Compromisos.docx #16 y #26 · D.S. 5686 y 5738'
          },
          {
            id: 'PL-154-699-COND',
            title: 'Proyectos de Ley N° 154 (#6) y Ley N° 699 (#11), Informe de Condicionalidades (#18) e Incremento Techo 2027 (#21)',
            subtitle: 'Cuatro hitos estructurales de la tabla NCE concluidos junto a las entidades autonómicas',
            responsible: 'MEFP + Min. RREE + Min. Presidencia + SEA + ETA',
            date: 'Cumplidos · 2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Compromisos.docx · Filas #6, #11, #18 y #21'
          },
          {
            id: 'CEDIA-PORTALES',
            title: 'Puesta en marcha del Centro de Datos Autonómicos (CEDIA) y Reportes Fiscales Periódicos (#7)',
            subtitle: 'Portales activos: agenda50-50.sea.gob.bo, cedia.sea.gob.bo y abierto.economiayfinanzas.gob.bo',
            responsible: 'MEFP + Servicio Estatal de Autonomías (SEA)',
            date: 'Continuo · 2026',
            status: 'Continuo',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Fila #7'
          }
        ],
        sourceRef: {
          document: 'Trazabilidad Ejecutiva del Nivel Central — Compromisos.docx',
          code: 'RES-NCE-DOCX',
          entity: 'Ministerio de la Presidencia · MEFP · SEA',
          updatedAt: 'Noviembre 2026'
        }
      },

      proximasActividades: {
        sectionTitle: 'Próximas Actividades y Agenda Ministerial (NCE)',
        subtitle: 'Mesas sectoriales programadas, proyectos de ley en proceso y convocatoria al CNA',
        executiveSummary:
          'Hoja de ruta ejecutiva del Nivel Central: conducción de las mesas de Salud (#27–#29) y Seguridad Ciudadana (#30), cierre técnico sobre devolución FPIEEH (#1, #4), redacción de la Ley Especial de Coparticipación (#24), respaldo jurídico a la Agenda 50/50 (#32) y convocatoria al CNA (#31).',
        metrics: [
          { label: 'Compromisos en proceso', value: '8', helper: 'FPIEEH, APP, Fórmula, Gasto, LMAD, Inst., Pacto', tone: 'amarillo' },
          { label: 'Mesas Noviembre 2026', value: '4 mesas', helper: 'Min. Salud (#27-#29) y Min. Gobierno (#30)', tone: 'dorado' },
          { label: 'Vigencia régimen 50/50', value: '01/01/2027', helper: 'Meta estructural gestión 2027', tone: 'verde' }
        ],
        items: [
          {
            id: 'NCE-ACT-01',
            title: 'Mesas Ministeriales de Salud (Cajas #27, Ítems #28, SUS #29) y Seguridad Ciudadana / ITV (#30)',
            subtitle: 'Ejecución de las cuatro mesas sectoriales programadas con el Sistema Asociativo Municipal',
            responsible: 'Min. Salud + Min. Gobierno + GAM',
            date: 'Noviembre 2026',
            status: 'Noviembre 2026',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Filas #27, #28, #29 y #30'
          },
          {
            id: 'NCE-ACT-02',
            title: 'Conducción de las 8 Mesas Normativas y Fiscales en Proceso (FPIEEH, Ley APP, Fórmula Fiscal, LMAD y Ley de Coparticipación)',
            subtitle: 'Articulación técnica interministerial junto a GAD, GAM, CONAIOC y GAR',
            responsible: 'MEFP + Min. Hidrocarburos + Min. Planificación + VAT + SEA',
            date: 'En proceso · 2026',
            status: 'En proceso',
            tone: 'amarillo',
            docRef: 'Compromisos.docx · Filas #1, #4, #10, #14, #19, #20, #23 y #24'
          },
          {
            id: 'NCE-ACT-03',
            title: 'Convocatoria al Consejo Nacional de Autonomías (#31), Consejo Técnico (#55), Marco Jurídico 50/50 (#32) y Gran Acuerdo Nacional (#56)',
            subtitle: 'Institucionalización plena de los consensos alcanzados entre el NCE y las ETA',
            responsible: 'Nivel Central del Estado (NCE) + Todas las ETA',
            date: 'Hitos institucionales',
            status: 'Programado',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Filas #31, #32, #55 y #56'
          },
          {
            id: 'NCE-ACT-04',
            title: 'Entrada en Vigencia de la Gestión Fiscal 50/50',
            subtitle: 'Inicio de aplicación progresiva del nuevo esquema de corresponsabilidad y equilibrio fiscal',
            responsible: 'Estado Plurinacional de Bolivia',
            date: '01/01/2027',
            status: 'Meta 2027',
            tone: 'verde',
            docRef: 'Hito Meta Oficial Agenda 50/50'
          }
        ],
        sourceRef: {
          document: 'Compromisos.docx — Nivel Central del Estado (NCE)',
          code: 'ACT-NCE-DOCX',
          entity: 'Órgano Ejecutivo Nacional · SEA',
          updatedAt: 'Noviembre 2026'
        }
      }
    },

    /* ========================================================================
       1. GAD — GOBIERNOS AUTÓNOMOS DEPARTAMENTALES
       ======================================================================== */
    GAD: {
      reuniones: {
        sectionTitle: 'Encuentros y Mesas Técnicas Departamentales',
        subtitle: 'Ruta del Acuerdo N° 001/2026 suscrito con las 9 Gobernaciones del país',
        executiveSummary:
          'Proceso de co-construcción iniciado con el diagnóstico demográfico-fiscal pos-Censo 2024, sellado en la Casa de la Libertad de Sucre (Acuerdo N° 001/2026) y profundizado en las mesas técnicas de La Paz y Cobija entre el Nivel Central y los 9 Gobernadores.',
        metrics: [
          { label: 'Gobernaciones adheridas', value: '9 / 9', helper: 'Adhesión plena el 05/08/2026', tone: 'verde' },
          { label: 'Pilares del Acuerdo 001', value: '11 ejes', helper: 'Fiscal, competencial y alivio', tone: 'dorado' },
          { label: 'Plenarias nacionales', value: 'Sucre · Cobija', helper: 'Acuerdo 001 y Conclusiones', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAD-REU-01',
            title: 'Consolidación del Diagnóstico Técnico Demográfico y Financiero Censo 2024',
            subtitle: 'Base de datos compartida sobre finanzas departamentales',
            responsible: 'MEFP + Viceministerio de Autonomías + Técnicos de 9 GAD',
            date: 'Ene – Jul 2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Base Consolidada MEFP – 9 GAD'
          },
          {
            id: 'GAD-REU-02',
            title: 'Firma Histórica del Acuerdo N° 001/2026 en la Casa de la Libertad (Sucre)',
            subtitle: 'Sede: Sucre, Chuquisaca · 11 pilares de autonomía tributaria, alivio fiscal y competencias',
            responsible: 'Presidente Rodrigo Paz Pereira + 9 Gobernadores Departamentales',
            date: '05/08/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acuerdo N° 001/2026 - Agenda 50/50'
          },
          {
            id: 'GAD-REU-03',
            title: 'Instalación de la Mesa Técnica para la Reforma Prioritaria de la Ley N° 154',
            subtitle: 'Sede: La Paz · Revisión del catálogo tributario subnacional (plazo de 90 días)',
            responsible: 'Comisión Jurídica-Fiscal (MEFP + SEA + 9 GAD)',
            date: '12/08/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Borrador Anteproyecto Ley N° 154'
          },
          {
            id: 'GAD-REU-04',
            title: 'Reunión Intergubernamental de Cobija: Seguimiento al Acuerdo N° 001/2026',
            subtitle: 'Sede: Cobija, Pando · Evaluación de avances normativos, fiscales y competenciales',
            responsible: 'Gobernadoras y Gobernadores GAD + Ministerios del NCE + SEA',
            date: '12/10/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Conclusiones – Reunión de Cobija, Pando (12/10/2026)'
          }
        ],
        sourceRef: {
          document: 'Acuerdo N° 001/2026 (Sucre) y Conclusiones de Cobija',
          code: 'ACU-001-2026 / COBIJA',
          entity: 'Servicio Estatal de Autonomías (SEA)',
          updatedAt: 'Noviembre 2026'
        }
      },

      compromisos: {
        sectionTitle: 'Compromisos Oficiales — Gobiernos Autónomos Departamentales (GAD)',
        subtitle: '4 compromisos directos GAD + 14 del Nivel Central (NCE ↔ GAD) + 2 Conjuntos (Compromisos.docx)',
        executiveSummary:
          'Transcripción íntegra de los compromisos de la tabla Gobiernos Autónomos Departamentales (GAD) de Compromisos.docx junto con los compromisos del Nivel Central del Estado (NCE) que involucran a las gobernaciones y los compromisos conjuntos.',
        metrics: [
          { label: 'Propios Tabla GAD', value: '4', helper: '1 en proceso (4 GAD) · 3 sin plazo', tone: 'dorado' },
          { label: 'Cumplidos (NCE ↔ GAD)', value: '4', helper: 'Ley 154, Ley 699, PRFT y Condicionalidades', tone: 'verde' },
          { label: 'Total vinculados GAD', value: String(gadCommitments.length), helper: '4 directos + 14 NCE + 2 conjuntos', tone: 'amarillo' }
        ],
        items: gadCommitments,
        sourceRef: {
          document: 'Compromisos.docx — Tablas GAD, NCE y Compromisos Conjuntos',
          code: 'COMPROMISOS-DOCX-GAD',
          entity: 'SEA · MEFP · Min. Presidencia · 9 GAD',
          updatedAt: 'Noviembre 2026'
        }
      },

      resultados: {
        sectionTitle: 'Resultados Obtenidos y Normas Promulgadas (GAD)',
        subtitle: 'Leyes y Decretos Supremos en vigencia que liberan recursos a las Gobernaciones',
        executiveSummary:
          'Resultados concretos del proceso con los 9 GAD: liberación de Bs. 276 millones anuales en cargas impropias (Ley N° 1771 y D.S. N° 5738), creación del PRFT (D.S. N° 5686), reforma a convenios (Ley N° 1763) y anteproyectos cumplidos de Ley N° 154 y Ley N° 699.',
        metrics: [
          { label: 'Alivio directo anual GAD', value: 'Bs 276 M', helper: 'Bs 228M (Ley 1771) + Bs 48M (DS 5738)', tone: 'verde' },
          { label: 'Normas promulgadas', value: '5 vigentes', helper: 'Leyes 1755, 1763, 1771 · DS 5686, 5738', tone: 'verde' },
          { label: 'Anteproyectos cumplidos', value: 'Ley 154 y 699', helper: 'Impuestos propios y cooperación externa', tone: 'dorado' }
        ],
        items: [
          {
            id: 'LEY-1771',
            title: 'Ley N° 1771 de Adecuación del Financiamiento de Obligaciones Públicas',
            subtitle: 'Libera a las Gobernaciones del pago de Bs. 228 millones por prediarios penitenciarios y bonos de vacunación, asumidos por el NCE',
            responsible: 'Órgano Ejecutivo + ALP + 9 GAD',
            date: 'Promulgada · 30/09/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Ley N° 1771 · Gaceta Oficial'
          },
          {
            id: 'DS-5738',
            title: 'Decreto Supremo N° 5738 — Diploma de Bachiller Digital y Gratuito',
            subtitle: 'Libera a las Gobernaciones del pago de títulos de bachiller por Bs. 48 millones, asumido por el NCE',
            responsible: 'Órgano Ejecutivo (NCE)',
            date: 'Aprobado · 05/10/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Decreto Supremo N° 5738'
          },
          {
            id: 'DS-5686',
            title: 'Decreto Supremo N° 5686 — Crea el Programa de Readecuación Financiera Territorial (PRFT)',
            subtitle: 'Reglamento y esquema de reprogramación de deudas y saneamiento fiscal para GAD y GAM',
            responsible: 'MEFP',
            date: 'Aprobado · 31/08/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Compromisos.docx #16 · D.S. N° 5686'
          },
          {
            id: 'LEY-1755-1763',
            title: 'Leyes N° 1755 (Modificaciones PGE 2026) y N° 1763 (Modificaciones a la Ley N° 492)',
            subtitle: 'Flexibilidad financiera e inyección de recursos a las ETA y destrabe de proyectos concurrentes',
            responsible: 'Órgano Ejecutivo + ALP',
            date: 'Promulgadas · 30/07 y 17/09/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Leyes N° 1755 y N° 1763'
          },
          {
            id: 'COMP-06-11-18',
            title: 'Proyectos de Ley N° 154 (#6) y Ley N° 699 (#11) e Informe de Condicionalidades de Gasto (#18)',
            subtitle: 'Hitos cumplidos de la tabla NCE con participación directa de GAD y GAM',
            responsible: 'MEFP + Min. RREE + Min. Presidencia + SEA + GAD + GAM',
            date: 'Cumplidos · 2026',
            status: 'Cumplido',
            tone: 'dorado',
            docRef: 'Compromisos.docx #6, #11 y #18'
          }
        ],
        sourceRef: {
          document: 'Gaceta Oficial y Trazabilidad Normativa de Compromisos.docx',
          code: 'RES-NORM-GAD-2026',
          entity: 'SEA · MEFP · Min. Presidencia',
          updatedAt: 'Noviembre 2026'
        }
      },

      proximasActividades: {
        sectionTitle: 'Próximas Actividades e Hitos en Proceso (GAD)',
        subtitle: 'Mesas técnicas activas, estudios departamentales y vigencia de la Gestión 50/50',
        executiveSummary:
          'Acciones inmediatas derivadas de Compromisos.docx: completar las propuestas tributarias y remisión de datos fiscales de los 9 GAD al SEA, avanzar en las leyes APP, LMAD y Coparticipación Tributaria, y convocar al CNA.',
        metrics: [
          { label: 'Propuestas tributarias', value: '4 / 9 GAD', helper: 'Completar entrega de los GAD restantes', tone: 'amarillo' },
          { label: 'Leyes en elaboración', value: '4 mesas', helper: 'APP, LMAD, Coparticipación y Gasto', tone: 'dorado' },
          { label: 'Vigencia fiscal 50/50', value: '01/01/2027', helper: 'Meta de aplicación gestión 2027', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAD-ACT-01',
            title: 'Consolidación de Propuestas Tributarias (#33) y Remisión de Información Económica y Fiscal al SEA (#34)',
            subtitle: 'Insumos departamentales para ampliar dominio tributario y estructurar la nueva distribución de ingresos',
            responsible: 'Cada GAD + SEA',
            date: 'En proceso',
            status: 'En proceso',
            tone: 'amarillo',
            docRef: 'Compromisos.docx #33 y #34'
          },
          {
            id: 'GAD-ACT-02',
            title: 'Mesa Técnica del Proyecto de Ley Especial de Coparticipación y Distribución de Recursos Fiscales (#24)',
            subtitle: 'Trabajo conjunto multinivel hacia la gestión fiscal 2027',
            responsible: 'NCE + GAD + GAM + CONAIOC + GAR',
            date: 'En proceso',
            status: 'En proceso',
            tone: 'amarillo',
            docRef: 'Compromisos.docx #24'
          },
          {
            id: 'GAD-ACT-03',
            title: 'Convocatoria al Consejo Nacional de Autonomías (#31) y Consejo de Coordinación Técnica (#55)',
            subtitle: 'Instancias formales para articular el Gran Acuerdo Nacional (#56)',
            responsible: 'NCE + Todos los niveles',
            date: 'Por convocar',
            status: 'Programado',
            tone: 'dorado',
            docRef: 'Compromisos.docx #31, #55 y #56'
          },
          {
            id: 'GAD-ACT-04',
            title: 'Aplicación de la Gestión Fiscal 50/50',
            subtitle: 'Entrada en vigencia progresiva del nuevo régimen de coparticipación, alivio financiero y autonomía presupuestaria',
            responsible: 'Estado Plurinacional de Bolivia',
            date: '01/01/2027',
            status: 'Meta 2027',
            tone: 'verde',
            docRef: 'Línea de Tiempo Oficial Agenda 50/50'
          }
        ],
        sourceRef: {
          document: 'Seguimiento Operativo Compromisos.docx — Nivel Departamental',
          code: 'ACT-GAD-2026-2027',
          entity: 'Servicio Estatal de Autonomías (SEA)',
          updatedAt: 'Noviembre 2026'
        }
      }
    },

    /* ========================================================================
       2. GAM — SISTEMA ASOCIATIVO MUNICIPAL (AMB / FAM BOLIVIA / AMDE)
       ======================================================================== */
    GAM: {
      reuniones: {
        sectionTitle: 'Encuentros con AMB (9 Capitales + El Alto), FAM-Bolivia y AMDEs',
        subtitle: 'Acuerdo N° 002/2026 y Actas Oficiales con el Sistema Asociativo Municipal',
        executiveSummary:
          'Espacios formales de diálogo y concertación entre el Presidente del Estado, Ministerios y la representación municipal (AMB, FAM-Bolivia, AMDEs, ACOBOL y AMM) para estructurar reformas fiscales, normativas, de salud y alivio financiero.',
        metrics: [
          { label: 'Encuentros nacionales', value: '5 hitos', helper: 'Ago – Nov 2026 en La Paz y capitales', tone: 'verde' },
          { label: 'Acuerdo Capitales + El Alto', value: 'N° 002/2026', helper: 'Firmado el 29/09/2026', tone: 'dorado' },
          { label: 'Última Acta SAM', value: '16/11/2026', helper: '4 pilares y mesas de salud/seguridad', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAM-REU-01',
            title: 'Encuentro del Presidente Rodrigo Paz con la FAM-Bolivia en La Paz',
            subtitle: 'Apertura de la agenda municipalista de 6 puntos priorizando la propuesta 50/50 hacia el Presupuesto 2027',
            responsible: 'Presidente del Estado + MEFP + Min. Presidencia + FAM-Bolivia',
            date: '27/08/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Memoria Oficial Encuentro 27/08/2026'
          },
          {
            id: 'GAM-REU-02',
            title: 'Instalación de Mesas Técnicas entre el Gobierno Nacional y Asociaciones Municipales (FAM-Bolivia)',
            subtitle: 'Casa Grande del Pueblo · Mesas en los ejes autonómico, económico e hidrocarburífero',
            responsible: 'Viceministerio de Autonomías + SEA + FAM-Bolivia',
            date: '09/09/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acta Instalación Mesas Técnicas (09/09/2026)'
          },
          {
            id: 'GAM-REU-03',
            title: 'Reunión Informativa, Evaluación y Determinación de la FAM-Bolivia, AMDEs y Gobierno Nacional',
            subtitle: 'Acuerdos sobre PRFT (D.S. 5686), Cajas de Salud, 12% FPIEEH y medidas de mitigación por diésel',
            responsible: 'FAM-Bolivia + AMDEs + Gobierno Nacional',
            date: '23/09/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acta Reunión SAM – Gobierno (23/09/2026)'
          },
          {
            id: 'GAM-REU-04',
            title: 'Firma del Acuerdo N° 002/2026 con Alcaldes de Ciudades Capitales y El Alto (AMB)',
            subtitle: 'Tres ejes: libertades y eficiencia autonómica, reformas normativas, y acuerdos fiscales y financiamiento',
            responsible: 'Presidente del Estado + Alcaldes Capitales y El Alto (AMB)',
            date: '29/09/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acuerdo N° 002/2026 - Agenda 50/50'
          },
          {
            id: 'GAM-REU-05',
            title: 'Reunión del Gobierno Nacional y el Sistema Asociativo Municipal bajo Cuatro Pilares',
            subtitle: 'Transparencia de cifras, eficiencia en gestión, fortalecimiento de ingresos propios y diálogo sin bloqueos',
            responsible: 'Min. Presidencia + MEFP + Min. Hidrocarburos + FAM + AMB + ACOBOL + AMM + AGAMDEPAZ',
            date: '16/11/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acta Reunión con el Sistema Asociativo Municipal (16/11/2026)'
          }
        ],
        sourceRef: {
          document: 'Acuerdo N° 002/2026 y Actas Oficiales SAM – Gobierno Nacional',
          code: 'ACU-002-2026 / ACTA-SAM',
          entity: 'AMB · FAM-Bolivia · AMDE · Min. Presidencia · SEA',
          updatedAt: 'Noviembre 2026'
        }
      },

      compromisos: {
        sectionTitle: 'Compromisos Oficiales — AMB (9 GAM Capitales + El Alto), FAM Bolivia y AMDE',
        subtitle: '11 compromisos directos AMB/FAM/AMDE + 29 del Nivel Central (NCE ↔ GAM) + 2 Conjuntos (Compromisos.docx)',
        executiveSummary:
          'Listado íntegro sin fusiones ni omisiones de los 11 compromisos de la tabla municipal (AMB / FAM Bolivia / AMDE) en Compromisos.docx, seguidos de los compromisos del Nivel Central del Estado con impacto municipal (FPIEEH, Salud, Seguridad, PRFT, Ley 154, Techo 2027 y Diésel).',
        metrics: [
          { label: 'Propios AMB / FAM / AMDE', value: '11', helper: '2 cumplidos/entregados · 1 en curso · 8 sin plazo', tone: 'dorado' },
          { label: 'Cumplidos / Entregados', value: '8', helper: 'Diagnóstico 10 GAM, 25 Condic., Techo 2027, Diésel...', tone: 'verde' },
          { label: 'Total vinculados GAM', value: String(gamCommitments.length), helper: '11 directos + 29 NCE + 2 conjuntos', tone: 'amarillo' }
        ],
        items: gamCommitments,
        sourceRef: {
          document: 'Compromisos.docx — Tabla AMB / FAM Bolivia / AMDE, Tabla NCE y Conjuntos',
          code: 'COMPROMISOS-DOCX-GAM',
          entity: 'AMB · FAM-Bolivia · AMDE · MEFP · Min. Salud · SEA',
          updatedAt: 'Noviembre 2026'
        }
      },

      resultados: {
        sectionTitle: 'Resultados Obtenidos para el Nivel Municipal (GAM)',
        subtitle: 'Compromisos cumplidos y entregados de Compromisos.docx y normas en vigencia',
        executiveSummary:
          'Hitos municipales ya materializados: incremento de presupuesto adicional 2027 (#21), normativa de mitigación del precio del diésel (#26), diagnóstico consolidado de los 10 GAM (#42), análisis de las 25 condicionalidades del gasto (#45), PRFT (#16) y anteproyectos de Ley N° 154 (#6) y Ley N° 699 (#11).',
        metrics: [
          { label: 'Hitos cumplidos NCE↔GAM', value: '6', helper: 'Compromisos #6, #11, #16, #18, #21 y #26', tone: 'verde' },
          { label: 'Entregables AMB listos', value: '2', helper: 'Diagnóstico 10 GAM (#42) y 25 Condic. (#45)', tone: 'verde' },
          { label: 'Reportes continuos', value: 'CEDIA activo', helper: 'Centro de Datos e información fiscal (#7)', tone: 'dorado' }
        ],
        items: [
          {
            id: 'COMP-21 · CUMPLIDO',
            title: 'Incremento techo presupuestario gestión 2027 para cada uno de los GAMs y Universidades',
            subtitle: 'Efectúa incremento de presupuesto adicional directo para la gestión 2027',
            responsible: 'NCE',
            date: 'Estado: Cumplido',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Compromisos.docx · Fila #21 (Tabla NCE)'
          },
          {
            id: 'COMP-26 · CUMPLIDO',
            title: 'Normativa que mitiga el impacto del incremento del precio del diésel en GAM y obras públicas',
            subtitle: 'Protección a la continuidad de inversión pública y operaciones municipales',
            responsible: 'NCE',
            date: 'Estado: Cumplido',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Compromisos.docx · Fila #26 (Tabla NCE)'
          },
          {
            id: 'COMP-42 · CUMPLIDO',
            title: 'Diagnóstico consolidado de los 10 GAM (9 capitales + El Alto) sobre la situación municipal',
            subtitle: 'Línea base integral elaborada por la Asociación de Municipalidades de Bolivia',
            responsible: 'AMB',
            date: 'Estado: Cumplido',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Compromisos.docx · Fila #6 (Tabla AMB/FAM/AMDE)'
          },
          {
            id: 'COMP-45 · ENTREGADO',
            title: 'Análisis de las 25 condicionalidades que pesan sobre los GAM (9 rígidas y 16 flexibles)',
            subtitle: 'Insumo técnico entregado para eliminar rigideces al gasto autonómico municipal',
            responsible: 'AMB',
            date: 'Estado: Entregado',
            status: 'Entregado',
            tone: 'verde',
            docRef: 'Compromisos.docx · Fila #9 (Tabla AMB/FAM/AMDE)'
          },
          {
            id: 'COMP-06-11-16-18',
            title: 'Proyectos de Ley N° 154 (#6) y Ley N° 699 (#11), Reglamento PRFT (#16) e Informe de Condicionalidades (#18)',
            subtitle: 'Cuatro compromisos transversales cumplidos en beneficio directo de los municipios',
            responsible: 'MEFP + Min. RREE + Min. Presidencia + SEA + GAD + GAM',
            date: 'Estado: Cumplido',
            status: 'Cumplido',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Filas #6, #11, #16 y #18'
          }
        ],
        sourceRef: {
          document: 'Compromisos Cumplidos y Entregados — Compromisos.docx',
          code: 'RES-GAM-DOCX',
          entity: 'NCE · AMB · FAM-Bolivia · SEA',
          updatedAt: 'Noviembre 2026'
        }
      },

      proximasActividades: {
        sectionTitle: 'Próximas Actividades y Mesas Programadas (GAM)',
        subtitle: 'Compromisos agendados para Noviembre 2026 y mesas técnicas en proceso',
        executiveSummary:
          'Seguimiento directo a los compromisos programados de Salud (Cajas de Salud, distribución de ítems y sostenibilidad del SUS), Seguridad Ciudadana e ITV, viabilidad y norma de devolución 2026 del 12% FPIEEH y nueva fórmula de distribución fiscal.',
        metrics: [
          { label: 'Mesas Salud y Seguridad', value: '4 agendadas', helper: 'Filas #27, #28, #29 y #30 (Nov 2026)', tone: 'dorado' },
          { label: 'Procesos técnicos activos', value: '6 en curso', helper: 'FPIEEH (#1, #4), Fórmula (#14), APP, Sist. GAD', tone: 'amarillo' },
          { label: 'Meta vigencia 50/50', value: '01/01/2027', helper: 'Nuevo régimen fiscal municipal', tone: 'verde' }
        ],
        items: [
          {
            id: 'SALUD-27-28-29',
            title: 'Salud Municipal: Estado de deudas con Cajas de Salud (#27), Mesa de distribución de ítems (#28) y Sostenibilidad del SUS (#29)',
            subtitle: 'Tres compromisos programados con el Ministerio de Salud y los GAM',
            responsible: 'Min. Salud + GAM',
            date: 'Noviembre 2026',
            status: 'Noviembre 2026',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Filas #27, #28 y #29'
          },
          {
            id: 'SEG-30',
            title: 'Mesa técnica y análisis sobre Seguridad Ciudadana e Inspección Técnica Vehicular (ITV)',
            subtitle: 'Coordinación intergubernamental sobre seguridad y recursos municipales',
            responsible: 'Min. Gobierno',
            date: 'Noviembre 2026',
            status: 'Noviembre 2026',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Fila #30'
          },
          {
            id: 'FPIEEH-01-04',
            title: 'Ley N° 767 (FPIEEH): Informe de viabilidad del 12% (#1) y Norma de devolución de recursos gestión 2026 (#4)',
            subtitle: 'Avance técnico hacia la suspensión y restitución de retenciones a los GAM',
            responsible: 'Min. Hidrocarburos + MEFP',
            date: 'En proceso',
            status: 'En proceso',
            tone: 'amarillo',
            docRef: 'Compromisos.docx · Filas #1 y #4'
          },
          {
            id: 'FISC-14-46',
            title: 'Estudio de nueva fórmula de distribución fiscal (#14) y Sistematización de diagnósticos GAD por la AMB (#46)',
            subtitle: 'Considera población, capacidad fiscal, esfuerzo recaudatorio, NBI, IDH y costos reales urbanos',
            responsible: 'MEFP + GAM + AMB',
            date: 'En proceso / En curso',
            status: 'En proceso',
            tone: 'amarillo',
            docRef: 'Compromisos.docx · Filas #14 y #46'
          }
        ],
        sourceRef: {
          document: 'Compromisos.docx — Hitos Programados y En Proceso (GAM)',
          code: 'ACT-GAM-DOCX',
          entity: 'Min. Salud · Min. Gobierno · MEFP · AMB · FAM',
          updatedAt: 'Noviembre 2026'
        }
      }
    },

    /* ========================================================================
       3. GAR — 2.6 GOBIERNO AUTÓNOMO REGIONAL DEL GRAN CHACO
       ======================================================================== */
    GAR: {
      reuniones: {
        sectionTitle: 'Mesas Técnicas — Gobierno Autónomo Regional del Gran Chaco (GAR)',
        subtitle: 'Encuentro intergubernamental en Yacuiba y diagnóstico técnico de cuatro ejes',
        executiveSummary:
          'En el marco de la co-construcción de la Agenda 50/50, el Gobierno Autónomo Regional del Gran Chaco remitió su diagnóstico al SEA y desarrolló en Yacuiba la reunión técnica con el Viceministerio de Autonomías.',
        metrics: [
          { label: 'Sede reunión técnica', value: 'Yacuiba', helper: 'Realizada el 06/11/2026', tone: 'verde' },
          { label: 'Propuesta regional', value: '4 ejes', helper: 'Finanzas, transferencias, servicios y ley', tone: 'dorado' },
          { label: 'Tabla 2.6 GAR', value: '3 compromisos', helper: 'Red Vial, Salud/Educación y Transferencia', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAR-REU-01',
            title: 'Presentación del Diagnóstico Técnico del Gobierno Autónomo Regional del Gran Chaco al SEA',
            subtitle: 'Propuestas organizadas en cuatro ejes temáticos para fortalecer su autonomía financiera y gestión de servicios',
            responsible: 'Gobierno Autónomo Regional del Gran Chaco + SEA',
            date: 'Previo a mesa técnica',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Diagnóstico Técnico GARGCH – SEA'
          },
          {
            id: 'GAR-REU-02',
            title: 'Mesa Técnica sobre el Pacto Fiscal 50/50 en Yacuiba entre el Nivel Central y el GAR Gran Chaco',
            subtitle: 'Participaron el Viceministro Adrián Oliva, Ejecutivo Regional David Rojas, Ejecutivos de Villa Montes y Caraparí y Asamblea Regional',
            responsible: 'Viceministerio de Autonomías + SEA + GAR Gran Chaco + ALD Tarija',
            date: '06/11/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acta de Reunión Técnica GAR Gran Chaco – NCE (06/11/2026)'
          }
        ],
        sourceRef: {
          document: 'Acta de Reunión Técnica GAR Gran Chaco – Nivel Central del Estado',
          code: 'ACTA-GAR-0611',
          entity: 'Viceministerio de Autonomías · SEA · GAR Gran Chaco',
          updatedAt: 'Noviembre 2026'
        }
      },

      compromisos: {
        sectionTitle: 'Compromisos Oficiales — 2.6 Gobierno Autónomo Regional del Gran Chaco (GAR)',
        subtitle: '3 compromisos directos GAR + 7 del Nivel Central (NCE ↔ GAR) + 2 Conjuntos (Compromisos.docx)',
        executiveSummary:
          'Transcripción literal de la sección "2.6 Gobierno Autónomo Regional del Gran Chaco (GAR)" de Compromisos.docx (Red Vial Fundamental, Salud y Educación, y Transferencia directa de recursos), articulada con los compromisos nacionales en los que participa el GAR.',
        metrics: [
          { label: 'Propios Tabla 2.6 GAR', value: '3', helper: 'Red Vial, Salud/Educación y Transf. directa', tone: 'dorado' },
          { label: 'En proceso / Continuos', value: '3', helper: 'Ley Coparticipación (#24), LMAD (#20), Cronograma', tone: 'amarillo' },
          { label: 'Total vinculados GAR', value: String(garCommitments.length), helper: '3 directos + 7 NCE + 2 conjuntos', tone: 'verde' }
        ],
        items: garCommitments,
        sourceRef: {
          document: 'Compromisos.docx — Sección 2.6 GAR Gran Chaco, NCE y Conjuntos',
          code: 'COMPROMISOS-DOCX-GAR',
          entity: 'GAR Gran Chaco · MEFP · VAT · SEA',
          updatedAt: 'Noviembre 2026'
        }
      },

      resultados: {
        sectionTitle: 'Resultados Obtenidos en la Autonomía Regional (GAR)',
        subtitle: 'Acta Técnica de Yacuiba e incorporación expresa del GAR en el Pacto Fiscal',
        executiveSummary:
          'Incorporación expresa del GAR en la Mesa Técnica de la Ley Especial de Coparticipación Tributaria (#24) y en el Estudio de Fondos de Compensación (#22), junto con la suscripción del Acta de Yacuiba y el reemplazo de la Ley N° 699 (#11).',
        metrics: [
          { label: 'Mesa Coparticipación', value: 'Incorporado', helper: 'NCE + GAD + GAM + CONAIOC + GAR (#24)', tone: 'verde' },
          { label: 'Acta Técnica Regional', value: 'Suscrita', helper: 'Yacuiba, 06/11/2026', tone: 'verde' },
          { label: 'Cooperación Externa', value: 'Cumplido', helper: 'Proyecto reemplazo Ley N° 699 (#11)', tone: 'dorado' }
        ],
        items: [
          {
            id: 'GAR-RES-01',
            title: 'Suscripción del Acta de Reunión Técnica Agenda 50/50 — GAR Gran Chaco y Nivel Central',
            subtitle: 'Formaliza los compromisos sobre Red Vial Fundamental, Salud y Educación, y Transferencia directa de recursos',
            responsible: 'GAR Gran Chaco + Viceministerio de Autonomías + SEA',
            date: '06/11/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acta Técnica GAR Gran Chaco (06/11/2026)'
          },
          {
            id: 'GAR-RES-02',
            title: 'Participación formal del GAR en la Ley Especial de Coparticipación (#24) y Fondos de Compensación (#22)',
            subtitle: 'Reconocimiento expreso en la matriz oficial de Compromisos.docx',
            responsible: 'NCE + GAD + GAM + CONAIOC + GAR',
            date: 'Vigente · 2026',
            status: 'En proceso',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Filas #22 y #24'
          },
          {
            id: 'GAR-RES-03',
            title: 'Proyecto de reemplazo de Ley N° 699 (#11) y vigencia de Leyes N° 1755 y N° 1763 para las ETA',
            subtitle: 'Acceso ágil a cooperación internacional y destrabe de convenios intergubernativos',
            responsible: 'Min. RREE + SEA + Órgano Ejecutivo + ALP',
            date: 'Cumplido · 2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Compromisos.docx #11 · Leyes 1755 y 1763'
          }
        ],
        sourceRef: {
          document: 'Acta Técnica GAR Gran Chaco y Compromisos.docx',
          code: 'RES-GAR-DOCX',
          entity: 'SEA · Viceministerio de Autonomías · GAR',
          updatedAt: 'Noviembre 2026'
        }
      },

      proximasActividades: {
        sectionTitle: 'Próximas Actividades — Gobierno Autónomo Regional (GAR)',
        subtitle: 'Desarrollo técnico de los tres compromisos directos de la sección 2.6',
        executiveSummary:
          'Ejecución técnica de los tres compromisos directos del GAR en Compromisos.docx: examinar asignación de recursos para la Red Vial Fundamental, identificar necesidades en salud y educación, y analizar viabilidad de transferencia directa.',
        metrics: [
          { label: 'Estudios propios GAR', value: '3 estudios', helper: 'Filas #52, #53 y #54 de Compromisos.docx', tone: 'dorado' },
          { label: 'Mesas nacionales activas', value: '2 en proceso', helper: 'Ley Coparticipación (#24) y LMAD (#20)', tone: 'amarillo' },
          { label: 'Meta vigencia 50/50', value: '01/01/2027', helper: 'Aplicación progresiva gestión 2027', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAR-ACT-01',
            title: 'Análisis de viabilidad técnica, financiera y jurídica de mecanismos de transferencia directa de recursos',
            subtitle: 'Desarrollo del compromiso directo de autonomía financiera regional',
            responsible: 'GAR',
            date: 'Compromisos.docx · Tabla 2.6',
            status: 'En agenda',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Fila #54'
          },
          {
            id: 'GAR-ACT-02',
            title: 'Examinar mecanismos para la Red Vial Fundamental (#52) e identificar necesidades en Salud y Educación (#53)',
            subtitle: 'Coordinación intergubernamental sectorial en favor del GARGCH',
            responsible: 'GAR',
            date: 'Compromisos.docx · Tabla 2.6',
            status: 'En agenda',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Filas #52 y #53'
          },
          {
            id: 'GAR-ACT-03',
            title: 'Trabajo en la Mesa de la Ley Especial de Coparticipación (#24) y Estudio de Fondos de Compensación (#22)',
            subtitle: 'Articulación fiscal nacional con participación directa del GAR',
            responsible: 'MEFP + GAD + GAM + CONAIOC + GAR',
            date: 'En proceso',
            status: 'En proceso',
            tone: 'amarillo',
            docRef: 'Compromisos.docx · Filas #22 y #24'
          }
        ],
        sourceRef: {
          document: 'Compromisos.docx — Sección 2.6 GAR Gran Chaco',
          code: 'ACT-GAR-DOCX',
          entity: 'GAR Gran Chaco · SEA · MEFP',
          updatedAt: 'Noviembre 2026'
        }
      }
    },

    /* ========================================================================
       4. GAIOC — COORDINADORA NACIONAL DE AUTONOMÍAS INDÍGENA ORIGINARIO CAMPESINAS (CONAIOC)
       ======================================================================== */
    GAIOC: {
      reuniones: {
        sectionTitle: 'Encuentros con la CONAIOC y los 9 GAIOC Consolidados',
        subtitle: 'Jornadas técnicas de Cochabamba y Vinto junto al Viceministerio de Autonomías y Tierras y el SEA',
        executiveSummary:
          'Articulación nacional convocada por la CONAIOC con participación de Charagua Iyambae, Uru Chipaya, Kereimba Iyambae, Salinas, Raqaypampa, Jatun Ayllu Yura, Territorio Indígena Multiétnico (TIM), Challa y Lomerío, más territorios en conversión.',
        metrics: [
          { label: 'GAIOC consolidados', value: '9 gobiernos', helper: 'Representación nacional plena', tone: 'verde' },
          { label: 'Encuentro nacional', value: '11–12 Sep', helper: 'Cochabamba y Vinto (Acta oficial)', tone: 'verde' },
          { label: 'Tabla CONAIOC', value: '4 compromisos', helper: 'Consejo Asesor, Asistencia, Fondos y Ley', tone: 'dorado' }
        ],
        items: [
          {
            id: 'GAIOC-REU-01',
            title: 'Reunión Técnica de la CONAIOC y los 9 GAIOC Consolidados en Cochabamba',
            subtitle: 'Construcción de posición conjunta sobre LMAD, gestión pública indígena, financiamiento y consulta previa',
            responsible: 'CONAIOC + 9 GAIOCs + Organizaciones en proceso autonómico',
            date: '11/09/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Posición Conjunta CONAIOC (11/09/2026)'
          },
          {
            id: 'GAIOC-REU-02',
            title: 'Encuentro Oficial entre el Viceministerio de Autonomías y Tierras, el SEA y la CONAIOC en Vinto',
            subtitle: 'Estructuración de la hoja de ruta de la Agenda 50/50 para superar cuellos de botella administrativos y financieros',
            responsible: 'Viceministerio de Autonomías y Tierras + SEA + CONAIOC',
            date: '12/09/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acta de Reunión VAT – CONAIOC (12/09/2026)'
          }
        ],
        sourceRef: {
          document: 'Acta de Reunión entre el Viceministerio de Autonomías y Tierras con la CONAIOC',
          code: 'ACTA-CONAIOC-1209',
          entity: 'CONAIOC · Viceministerio de Autonomías y Tierras · SEA',
          updatedAt: 'Noviembre 2026'
        }
      },

      compromisos: {
        sectionTitle: 'Compromisos Oficiales — CONAIOC / Gobiernos Indígenas (GAIOC)',
        subtitle: '4 compromisos directos CONAIOC + 6 del Nivel Central (NCE ↔ CONAIOC) + 2 Conjuntos (Compromisos.docx)',
        executiveSummary:
          'Transcripción literal de la tabla "Coordinadora Nacional de Autonomías Indígena Originario Campesinas (CONAIOC)" de Compromisos.docx (Consejo Asesor Permanente, Asistencia Técnica a los 9 GAIOCs, Recuperación de Fondos y Ley de Gestión Pública), más los compromisos nacionales vinculados.',
        metrics: [
          { label: 'Propios Tabla CONAIOC', value: '4', helper: 'Filas #48, #49, #50 y #51', tone: 'dorado' },
          { label: 'Alcance técnico directo', value: '9 GAIOCs', helper: 'Asistencia en Subsistemas de Administración', tone: 'verde' },
          { label: 'Total vinculados GAIOC', value: String(gaiocCommitments.length), helper: '4 directos + 6 NCE + 2 conjuntos', tone: 'amarillo' }
        ],
        items: gaiocCommitments,
        sourceRef: {
          document: 'Compromisos.docx — Tabla CONAIOC, Tabla NCE y Compromisos Conjuntos',
          code: 'COMPROMISOS-DOCX-CONAIOC',
          entity: 'CONAIOC · NCE · VAT · SEA · MEFP',
          updatedAt: 'Noviembre 2026'
        }
      },

      resultados: {
        sectionTitle: 'Resultados Obtenidos junto a la CONAIOC y los GAIOC',
        subtitle: 'Acta de Vinto, inclusión en la Ley Especial de Coparticipación y normas habilitantes',
        executiveSummary:
          'Consolidación de una agenda única plurinacional de los 9 GAIOC consolidados, participación directa de la CONAIOC en la mesa redactora de la Ley Especial de Coparticipación Tributaria (#24) y acceso al nuevo marco de relacionamiento internacional (#11).',
        metrics: [
          { label: 'Agenda única indígena', value: '9 GAIOCs', helper: 'Consensuada con CONAIOC en Vinto', tone: 'verde' },
          { label: 'Mesa Coparticipación', value: 'Integrada', helper: 'CONAIOC en Compromiso #24', tone: 'verde' },
          { label: 'Cooperación Externa', value: 'Cumplido', helper: 'Proyecto reemplazo Ley N° 699 (#11)', tone: 'dorado' }
        ],
        items: [
          {
            id: 'GAIOC-RES-01',
            title: 'Suscripción del Acta de Reunión Técnica entre el Viceministerio de Autonomías y Tierras y la CONAIOC',
            subtitle: 'Priorización conjunta de reformas a la Ley N° 031 (LMAD), Ley de Gestión Pública GAIOC y financiamiento indígena',
            responsible: 'VAT + SEA + CONAIOC + 9 GAIOCs',
            date: '12/09/2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Acta VAT – CONAIOC (12/09/2026)'
          },
          {
            id: 'GAIOC-RES-02',
            title: 'Inclusión expresa de la CONAIOC en la Mesa Técnica de la Ley Especial de Coparticipación Tributaria (#24)',
            subtitle: 'Garantiza presencia directa de las autonomías indígenas en el rediseño fiscal 50/50',
            responsible: 'NCE + GAD + GAM + CONAIOC + GAR',
            date: 'En proceso · 2026',
            status: 'En proceso',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Fila #24'
          },
          {
            id: 'GAIOC-RES-03',
            title: 'Proyecto de reemplazo de la Ley N° 699 (#11) y vigencia de las Leyes N° 1755 y N° 1763',
            subtitle: 'Facilita acceso de las ETA indígenas a cooperación internacional y agiliza acuerdos intergubernativos',
            responsible: 'Min. RREE + SEA + Órgano Ejecutivo + ALP',
            date: 'Cumplido · 2026',
            status: 'Cumplido',
            tone: 'verde',
            docRef: 'Compromisos.docx #11 · Leyes 1755 y 1763'
          }
        ],
        sourceRef: {
          document: 'Acta VAT – CONAIOC y Compromisos.docx',
          code: 'RES-CONAIOC-DOCX',
          entity: 'CONAIOC · VAT · SEA',
          updatedAt: 'Noviembre 2026'
        }
      },

      proximasActividades: {
        sectionTitle: 'Próximas Actividades — CONAIOC y 9 GAIOCs',
        subtitle: 'Operativización de los cuatro compromisos directos de la tabla CONAIOC',
        executiveSummary:
          'Acciones previstas en Compromisos.docx: conformar el Consejo Asesor Permanente, desplegar asistencia técnica en Subsistemas de Administración para el personal de los 9 GAIOCs, gestionar la recuperación de fondos/regalías y tratar la Ley de Gestión Pública GAIOC.',
        metrics: [
          { label: 'Compromisos CONAIOC', value: '4 líneas', helper: 'Filas #48, #49, #50 y #51', tone: 'dorado' },
          { label: 'Reforma LMAD y Pacto', value: 'En proceso', helper: 'Filas #20 y #24 con VAT y NCE', tone: 'amarillo' },
          { label: 'Meta vigencia 50/50', value: '01/01/2027', helper: 'Nuevo régimen fiscal autonómico', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAIOC-ACT-01',
            title: 'Conformación del Consejo Asesor Permanente para agilizar procedimientos de consolidación AIOC y ajustes normativos',
            subtitle: 'Coordinación interinstitucional entre el Ejecutivo y el movimiento autonómico indígena',
            responsible: 'NCE + VAT + SEA + CONAIOC',
            date: 'Compromisos.docx · Tabla CONAIOC',
            status: 'En agenda',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Fila #48'
          },
          {
            id: 'GAIOC-ACT-02',
            title: 'Asistencia Técnica sobre Sub Sistemas de Administración y otros temas para el personal de los 9 GAIOCs',
            subtitle: 'Dirigida a los equipos técnico-administrativos de los gobiernos indígenas constituidos',
            responsible: 'MEFP + SEA',
            date: 'Compromisos.docx · Tabla CONAIOC',
            status: 'En agenda',
            tone: 'dorado',
            docRef: 'Compromisos.docx · Fila #49'
          },
          {
            id: 'GAIOC-ACT-03',
            title: 'Gestión sobre Recuperación de Fondos Indígenas y apertura de regalías (#50) y propuesta de Ley de Gestión Pública (#51)',
            subtitle: 'Trabajo normativo y financiero conjunto entre el Viceministerio de Autonomías y Tierras y el SEA',
            responsible: 'VAT + SEA',
            date: 'Compromisos.docx · Tabla CONAIOC',
            status: 'En agenda',
            tone: 'amarillo',
            docRef: 'Compromisos.docx · Filas #50 y #51'
          }
        ],
        sourceRef: {
          document: 'Compromisos.docx — Tabla CONAIOC',
          code: 'ACT-CONAIOC-DOCX',
          entity: 'CONAIOC · VAT · SEA · MEFP',
          updatedAt: 'Noviembre 2026'
        }
      }
    }
  };

  const AGENDA_5050_API_CONFIG = {
    useRemoteApi: false,
    baseUrl: '/api/agenda5050'
  };

  async function getAgendaSectionData(nivel, eje) {
    if (AGENDA_5050_API_CONFIG.useRemoteApi) {
      const url = `${AGENDA_5050_API_CONFIG.baseUrl}/${encodeURIComponent(nivel)}/${encodeURIComponent(eje)}`;
      const response = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status} al consultar ${url}`);
      }
      return await response.json();
    }

    const levelData = AGENDA_5050_DATA[nivel];
    if (!levelData || !levelData[eje]) {
      throw new Error(`No existe configuración de datos para [${nivel}][${eje}]`);
    }
    return levelData[eje];
  }

  global.AGENDA_5050_STORE = {
    LEVELS_META,
    AXES_META,
    COMMITMENTS_DOCX,
    DATA: AGENDA_5050_DATA,
    API_CONFIG: AGENDA_5050_API_CONFIG,
    getSectionData: getAgendaSectionData
  };
})(window);
