/**
 * ============================================================================
 * MÓDULO DE DATOS ESTRUCTURADO — AGENDA 50/50 BOLIVIA
 * Archivo: js/data.js
 *
 * Estructura indexada por [nivelDeGobierno][eje]:
 *   - Niveles: 'GAD' | 'GAM' | 'GAR' | 'GAIOC'
 *   - Ejes:    'reuniones' | 'compromisos' | 'resultados' | 'proximasActividades'
 *
 * ¿DÓNDE CONECTAR DATOS REALES O UNA API EXTERNA?
 *   1. Reemplazo estático directo: Edita el objeto `AGENDA_5050_DATA` más abajo
 *      respetando los tipos documentados en JSDoc.
 *   2. Conexión dinámica vía REST / GraphQL: Activa `useRemoteApi: true` en
 *      `AGENDA_5050_API_CONFIG` y ajusta `endpointBuilder(nivel, eje)` dentro de
 *      `getAgendaSectionData(nivel, eje)` al final de este archivo.
 * ============================================================================
 */

/**
 * @typedef {'GAD' | 'GAM' | 'GAR' | 'GAIOC'} GovernmentLevelCode
 * @typedef {'reuniones' | 'compromisos' | 'resultados' | 'proximasActividades'} OrbitalAxisKey
 * @typedef {'verde' | 'amarillo' | 'rojo' | 'dorado'} InstitutionalTone
 *
 * @typedef {Object} LevelMeta
 * @property {GovernmentLevelCode} code - Sigla oficial del nivel de gobierno
 * @property {string} name - Nombre institucional completo
 * @property {string} shortContext - Descripción territorial breve
 * @property {string} accent - Color institucional asignado dentro de la paleta del isologo
 *
 * @typedef {Object} AxisMeta
 * @property {OrbitalAxisKey} key - Clave programática del eje
 * @property {string} title - Nombre visible del eje
 * @property {string} shortTitle - Etiqueta compacta para navegación móvil
 * @property {string} searchPlaceholder - Texto guía del buscador rápido
 *
 * @typedef {Object} SectionMetric
 * @property {string} label - Nombre del indicador
 * @property {string} value - Cifra o porcentaje destacado
 * @property {string} [helper] - Nota contextual breve
 * @property {InstitutionalTone} [tone] - Acento visual dentro de la paleta oficial
 *
 * @typedef {Object} SectionItem
 * @property {string} id - Código único del registro
 * @property {string} title - Título principal del hito, reunión, compromiso o actividad
 * @property {string} subtitle - Sede, alcance territorial o entidad participante
 * @property {string} date - Fecha realizada, plazo o fecha prevista
 * @property {string} status - Etiqueta de estado (usada también para los filtros rápidos)
 * @property {InstitutionalTone} tone - Semáforo / acento ('verde' | 'amarillo' | 'rojo' | 'dorado')
 * @property {number} [progress] - Porcentaje de avance (0 a 100), opcional (ideal en Compromisos)
 * @property {string} docRef - Referencia documental verificable (acta, convenio, informe, cronograma)
 *
 * @typedef {Object} SourceReference
 * @property {string} document - Nombre del instrumento o fuente matriz
 * @property {string} code - Código institucional de archivo/seguimiento
 * @property {string} entity - Instancia técnica responsable
 * @property {string} updatedAt - Fecha de corte informativo
 *
 * @typedef {Object} AgendaSectionPayload
 * @property {string} sectionTitle - Título contextualizado de la sección
 * @property {string} subtitle - Subtítulo del nivel de gobierno activo
 * @property {string} executiveSummary - Resumen ejecutivo (2 a 3 líneas)
 * @property {SectionMetric[]} metrics - Indicadores visuales clave (3 tarjetas/pills)
 * @property {SectionItem[]} items - Registros detallados filtrables
 * @property {SourceReference} sourceRef - Fuente documental de respaldo
 */

(function (global) {
  'use strict';

  /** @type {Record<GovernmentLevelCode, LevelMeta>} */
  const LEVELS_META = {
    GAD: {
      code: 'GAD',
      name: 'Gobierno Autónomo Departamental',
      shortContext: '9 Gobernaciones Departamentales',
      territorialLabel: 'Vista territorial: 9 Departamentos',
      holoColor: '#F7B928',
      accent: '#D92738'
    },
    GAM: {
      code: 'GAM',
      name: 'Gobierno Autónomo Municipal',
      shortContext: 'Sistema Asociativo y Gobiernos Municipales',
      territorialLabel: 'Vista territorial: División Municipal',
      holoColor: '#8CD84E',
      accent: '#18A54B'
    },
    GAR: {
      code: 'GAR',
      name: 'Gobierno Autónomo Regional',
      shortContext: 'Autonomía Regional del Gran Chaco',
      territorialLabel: 'Vista territorial: Región Autónoma del Gran Chaco',
      holoColor: '#47C1B5',
      accent: '#F7B928'
    },
    GAIOC: {
      code: 'GAIOC',
      name: 'Gobierno Autónomo Indígena Originario Campesino',
      shortContext: 'Gobiernos Indígenas Constituidos y en Conversión',
      territorialLabel: 'Vista territorial: Territorios Indígena Originario Campesinos',
      holoColor: '#F59326',
      accent: '#C69C43'
    }
  };

  /** @type {Record<OrbitalAxisKey, AxisMeta>} */
  const AXES_META = {
    reuniones: {
      key: 'reuniones',
      title: 'Reuniones',
      shortTitle: 'Reuniones',
      searchPlaceholder: 'Filtrar reuniones por sede, código, temática o acta...'
    },
    compromisos: {
      key: 'compromisos',
      title: 'Compromisos',
      shortTitle: 'Compromisos',
      searchPlaceholder: 'Filtrar compromisos por acuerdo, estado o área...'
    },
    resultados: {
      key: 'resultados',
      title: 'Resultados Obtenidos',
      shortTitle: 'Resultados',
      searchPlaceholder: 'Filtrar logros verificables, indicadores o informes...'
    },
    proximasActividades: {
      key: 'proximasActividades',
      title: 'Próximas Actividades',
      shortTitle: 'Actividades',
      searchPlaceholder: 'Filtrar agenda prevista por fecha, sede o modalidad...'
    }
  };

  /**
   * ==========================================================================
   * DATOS DE EJEMPLO COHERENTES CON LA AGENDA 50/50 EN BOLIVIA
   * Indexados estrictamente por AGENDA_5050_DATA[nivel][eje]
   * ==========================================================================
   * @type {Record<GovernmentLevelCode, Record<OrbitalAxisKey, AgendaSectionPayload>>}
   */
  const AGENDA_5050_DATA = {
    /* ========================================================================
       1. GAD — GOBIERNO AUTÓNOMO DEPARTAMENTAL
       ======================================================================== */
    GAD: {
      reuniones: {
        sectionTitle: 'Mesas Intergubernamentales Departamentales',
        subtitle: 'Coordinación fiscal y competencial con los 9 Gobiernos Autónomos Departamentales',
        executiveSummary:
          'Espacio técnico-político permanente entre el Nivel Central y las nueve Gobernaciones del país para consensuar la redistribución progresiva de recursos 50/50, el financiamiento de competencias concurrentes en salud y la inversión vial interdepartamental.',
        metrics: [
          { label: 'Gobernaciones articuladas', value: '9 / 9', helper: 'Cobertura nacional plena', tone: 'verde' },
          { label: 'Sesiones técnicas instaladas', value: '18', helper: '3 plenarias y 15 sectoriales', tone: 'dorado' },
          { label: 'Actas consensuadas', value: '94%', helper: '17 de 18 mesas con firma', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAD-REU-01',
            title: 'Plenario Técnico Nacional de Gobernadores por el Pacto 50/50',
            subtitle: 'Sede: La Paz · Centro de Convenciones — Participación de las 9 Gobernaciones',
            date: '14 Ago 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Acta Plenaria CNA-GAD N.º 001/2026'
          },
          {
            id: 'GAD-REU-02',
            title: 'Mesa de Corresponsabilidad en Hospitales de Tercer Nivel e Ítems de Salud',
            subtitle: 'Sede: Cochabamba · Secretarías Departamentales de Salud y Finanzas',
            date: '04 Sep 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Acta Sectorial Salud SEA-GAD N.º 007/2026'
          },
          {
            id: 'GAD-REU-03',
            title: 'Comisión Técnica de Nivelación de Regalías, IDH y Fondo de Compensación',
            subtitle: 'Sede: Santa Cruz de la Sierra · Equipos hacendarios departamentales',
            date: '02 Oct 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Memoria Técnica Fiscal GAD-012/2026'
          },
          {
            id: 'GAD-REU-04',
            title: 'Mesa de Armonización de Contrapartes en Red Vial Fundamental y Departamental',
            subtitle: 'Sede: Sucre · Direcciones Departamentales de Infraestructura y Planificación',
            date: '19 Nov 2026',
            status: 'En curso',
            tone: 'amarillo',
            docRef: 'Minuta de Trabajo Vial GAD-016/2026'
          },
          {
            id: 'GAD-REU-05',
            title: 'Sesión Extraordinaria de Cierre de Matriz Competencial Departamental',
            subtitle: 'Modalidad Híbrida · Enlace simultáneo con las 9 capitales departamentales',
            date: '27 Nov 2026',
            status: 'En curso',
            tone: 'dorado',
            docRef: 'Convocatoria Oficial SEA-GAD-018/2026'
          }
        ],
        sourceRef: {
          document: 'Registro Oficial de Mesas Técnicas Departamentales Agenda 50/50',
          code: 'REG-SEA-GAD-REU-2026',
          entity: 'Secretaría Técnica de Coordinación Autonómica',
          updatedAt: 'Noviembre 2026'
        }
      },

      compromisos: {
        sectionTitle: 'Compromisos Fiscales y Competenciales GAD',
        subtitle: 'Seguimiento por semáforo a los acuerdos suscritos con las Gobernaciones',
        executiveSummary:
          'Monitoreo verificable de los acuerdos intergubernamentales asumidos entre las Gobernaciones y el Nivel Central orientados a equilibrar transferencias, transparentar la ejecución presupuestaria y aliviar la presión de gastos rígidos departamentales.',
        metrics: [
          { label: 'Acuerdos departamentales', value: '27', helper: '3 compromisos eje por departamento', tone: 'dorado' },
          { label: 'Cumplimiento ponderado', value: '84%', helper: '21 en verde · 5 en ámbar · 1 en ajuste', tone: 'verde' },
          { label: 'Ejecución de hitos Q4', value: '9 / 9', helper: 'Reportes mensuales entregados', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAD-COM-01',
            title: 'Esquema gradual de coparticipación y transferencia directa 50/50 a Gobernaciones',
            subtitle: 'Alcance: 9 GAD · Fórmula ponderada por población, pobreza y extensión territorial',
            date: 'Meta: Dic 2026',
            status: 'Cumplido',
            tone: 'verde',
            progress: 100,
            docRef: 'Acuerdo Marco Intergubernamental N.º 01/2026'
          },
          {
            id: 'GAD-COM-02',
            title: 'Absorción progresiva de costos operativos concurrentes en hospitales de 3er nivel',
            subtitle: 'Alcance: Sistemas departamentales de salud · Alivio directo al gasto corriente GAD',
            date: 'Meta: Ene 2027',
            status: 'En ejecución',
            tone: 'verde',
            progress: 82,
            docRef: 'Convenio Intergubernamental Salud N.º 04/2026'
          },
          {
            id: 'GAD-COM-03',
            title: 'Publicación abierta del Tablero Único de Ejecución Presupuestaria Departamental',
            subtitle: 'Alcance: Portales de transparencia de las 9 Gobernaciones en tiempo real',
            date: 'Meta: Dic 2026',
            status: 'En ejecución',
            tone: 'verde',
            progress: 90,
            docRef: 'Compromiso de Gobierno Abierto GAD-09/2026'
          },
          {
            id: 'GAD-COM-04',
            title: 'Reestructuración de pasivos y reprogramación de contrapartes en proyectos concurrentes',
            subtitle: 'Alcance: Gobernaciones con alta carga de servicio de deuda histórica',
            date: 'Meta: Feb 2027',
            status: 'En revisión',
            tone: 'amarillo',
            progress: 64,
            docRef: 'Adenda Técnica de Sostenibilidad GAD-11/2026'
          },
          {
            id: 'GAD-COM-05',
            title: 'Homologación normativa de tasas y fortalecimiento de ingresos propios departamentales',
            subtitle: 'Alcance: Asambleas Legislativas Departamentales · Anteproyectos tipo',
            date: 'Meta: Mar 2027',
            status: 'Requiere atención',
            tone: 'rojo',
            progress: 42,
            docRef: 'Matriz Legislativa Autonómica MLA-03/2026'
          }
        ],
        sourceRef: {
          document: 'Matriz Nacional de Seguimiento de Compromisos Departamentales 50/50',
          code: 'MNS-GAD-COM-2026-V4',
          entity: 'Comisión Técnica del Pacto Fiscal y Autonomías',
          updatedAt: '30 Nov 2026'
        }
      },

      resultados: {
        sectionTitle: 'Resultados Obtenidos en el Nivel Departamental',
        subtitle: 'Logros técnicos, normativos y financieros verificados con los 9 GAD',
        executiveSummary:
          'Consolidación de instrumentos técnicos inéditos que sientan la base objetiva del modelo 50/50 en el nivel departamental: costeo real de competencias, conciliación de saldos y ventanilla digital para proyectos de impacto regional.',
        metrics: [
          { label: 'Diagnósticos fiscales', value: '100%', helper: '9 radiografías financieras cerradas', tone: 'verde' },
          { label: 'Tiempos de convenio', value: '-45%', helper: 'Reducción en días de trámite', tone: 'verde' },
          { label: 'Cartera priorizada', value: '54 proy.', helper: '6 proyectos ancla por departamento', tone: 'dorado' }
        ],
        items: [
          {
            id: 'GAD-RES-01',
            title: 'Línea Base Fiscal y Costeo Estándar de Competencias Departamentales concluido',
            subtitle: 'Primer estudio homologado en los 9 departamentos sobre costo real de servicios',
            date: 'Verificado · Oct 2026',
            status: 'Verificado',
            tone: 'verde',
            docRef: 'Informe Técnico de Costeo Competencial ITCC-GAD-01'
          },
          {
            id: 'GAD-RES-02',
            title: 'Habilitación de Ventanilla Única Digital para Convenios Intergubernamentales',
            subtitle: 'Eliminación de 7 pasos burocráticos redundantes para inversión concurrente',
            date: 'Verificado · Nov 2026',
            status: 'Consolidado',
            tone: 'verde',
            docRef: 'Resolución Administrativa VUD-2026-019'
          },
          {
            id: 'GAD-RES-03',
            title: 'Banco Departamental de 54 Proyectos Productivos, Hídricos y Logísticos 50/50',
            subtitle: 'Priorizados de forma tripartita con sectores productivos y regiones',
            date: 'Verificado · Nov 2026',
            status: 'Consolidado',
            tone: 'dorado',
            docRef: 'Catálogo Nacional de Inversión Departamental CNID-26'
          },
          {
            id: 'GAD-RES-04',
            title: 'Conciliación histórica de cuentas por transferencias y débitos automáticos',
            subtitle: 'Protocolo de seguridad presupuestaria acordado con las 9 Gobernaciones',
            date: 'Verificado · Sep 2026',
            status: 'Publicado',
            tone: 'verde',
            docRef: 'Dictamen de Conciliación Fiscal DCF-09/2026'
          }
        ],
        sourceRef: {
          document: 'Informe Semestral de Resultados Verificados — Nivel Departamental',
          code: 'ISRV-GAD-2026-II',
          entity: 'Observatorio de Gestión Autonómica y Descentralización',
          updatedAt: 'Noviembre 2026'
        }
      },

      proximasActividades: {
        sectionTitle: 'Próximas Actividades con Gobernaciones (GAD)',
        subtitle: 'Agenda programada de sesiones, talleres hacendarios y presentación de avances',
        executiveSummary:
          'Hoja de ruta operativa para los próximos meses enfocada en la validación final de coeficientes de distribución departamental, asistencia técnica tributaria y socialización pública de metas 2027.',
        metrics: [
          { label: 'Hitos en calendario', value: '5', helper: 'Diciembre 2026 – Febrero 2027', tone: 'dorado' },
          { label: 'Equipos convocados', value: '90+', helper: 'Secretarías de Hacienda y Planificación', tone: 'verde' },
          { label: 'Próxima plenaria', value: '12 Dic', helper: 'Sede confirmada: Tarija', tone: 'amarillo' }
        ],
        items: [
          {
            id: 'GAD-ACT-01',
            title: 'Cumbre Técnica de Secretarías Departamentales de Hacienda y Finanzas',
            subtitle: 'Sede: Tarija · Simulación financiera plurianual de escenarios 50/50',
            date: '12 Dic 2026',
            status: 'Confirmada',
            tone: 'verde',
            docRef: 'Agenda Oficial Cumbre Tarija ACT-GAD-01'
          },
          {
            id: 'GAD-ACT-02',
            title: 'Taller Nacional de Modernización de Administración Tributaria Departamental',
            subtitle: 'Sede: Cochabamba · Digitalización de recaudación propia y regalías',
            date: '18 Ene 2027',
            status: 'Confirmada',
            tone: 'verde',
            docRef: 'Programa de Asistencia Técnica PAT-GAD-04'
          },
          {
            id: 'GAD-ACT-03',
            title: 'Mesa Conjunta con Asambleas Legislativas Departamentales (ALD)',
            subtitle: 'Sede: La Paz · Armonización de leyes financiales y cartas orgánicas/estatutos',
            date: '04 Feb 2027',
            status: 'En agenda',
            tone: 'amarillo',
            docRef: 'Cronograma Legislativo Autonómico CLA-2027'
          },
          {
            id: 'GAD-ACT-04',
            title: 'Presentación Pública del Primer Balance Anual Departamental Agenda 50/50',
            subtitle: 'Transmisión nacional abierta · Rendición de cuentas intergubernamental',
            date: '22 Feb 2027',
            status: 'Planificada',
            tone: 'dorado',
            docRef: 'Plan Operativo de Transparencia POT-2027'
          }
        ],
        sourceRef: {
          document: 'Cronograma Oficial de Trabajo Intergubernamental GAD 2026–2027',
          code: 'COT-GAD-Q4Q1',
          entity: 'Mesa Ejecutiva Agenda 50/50',
          updatedAt: '30 Nov 2026'
        }
      }
    },

    /* ========================================================================
       2. GAM — GOBIERNO AUTÓNOMO MUNICIPAL
       ======================================================================== */
    GAM: {
      reuniones: {
        sectionTitle: 'Encuentros Nacionales y Asociativos Municipales',
        subtitle: 'Articulación directa con Alcaldías capitales, intermedias y rurales (FAM, AMB y AMDEs)',
        executiveSummary:
          'Despliegue territorial en los 9 departamentos junto al sistema asociativo municipal para recoger las demandas diferenciadas de municipios metropolitanos, intermedios y rurales dentro del nuevo esquema de liquidez local 50/50.',
        metrics: [
          { label: 'Municipios alcanzados', value: '318 / 336', helper: '94.6% de cobertura municipal', tone: 'verde' },
          { label: 'Mesas macrorregionales', value: '24', helper: 'Altiplano, Valles, Chaco y Amazonía', tone: 'dorado' },
          { label: 'Asociaciones activas', value: '11', helper: 'FAM, AMB, ACOBOL y 8 AMDEs', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAM-REU-01',
            title: 'Encuentro Nacional de Ciudades Capitales más El Alto por la Liquidez Municipal',
            subtitle: 'Sede: Santa Cruz · Asociación de Municipalidades de Bolivia (AMB)',
            date: '21 Ago 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Acta Municipal Metropolitana AMB-5050-01'
          },
          {
            id: 'GAM-REU-02',
            title: 'Cumbre Nacional de Municipios Intermedios y Rurales con la FAM-Bolivia',
            subtitle: 'Sede: Cochabamba · Delegaciones municipales de los 9 departamentos',
            date: '17 Sep 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Declaración y Acta Técnica FAM-009/2026'
          },
          {
            id: 'GAM-REU-03',
            title: 'Mesa con Concejalas y Alcaldesas (ACOBOL): Presupuestos Sensibles y Servicios Locales',
            subtitle: 'Sede: La Paz · Gestión municipal equitativa y fortalecimiento institucional',
            date: '15 Oct 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Memoria de Diálogo Municipal ACOBOL-04/2026'
          },
          {
            id: 'GAM-REU-04',
            title: 'Rueda Técnica Macrorregional Amazonía–Chiquitanía sobre Equidad Territorial',
            subtitle: 'Sedes: Trinidad y Cobija · Municipios con alta dispersión geográfica',
            date: '20 Nov 2026',
            status: 'En curso',
            tone: 'amarillo',
            docRef: 'Acta Territorial Amazónica GAM-021/2026'
          }
        ],
        sourceRef: {
          document: 'Bitácora Nacional de Diálogo Municipalista Agenda 50/50',
          code: 'BNDM-GAM-2026',
          entity: 'Dirección de Articulación Municipal y Desarrollo Local',
          updatedAt: 'Noviembre 2026'
        }
      },

      compromisos: {
        sectionTitle: 'Compromisos con los Gobiernos Autónomos Municipales',
        subtitle: 'Acuerdos operativos para liquidez automática, servicios básicos y modernización catastral',
        executiveSummary:
          'Conjunto de compromisos orientados a garantizar que los recursos del 50/50 lleguen de manera automática y predecible a cada municipio, reduciendo cargas impuestas sin financiamiento y potenciando su capacidad recaudatoria propia.',
        metrics: [
          { label: 'Compromisos municipales', value: '34', helper: 'Diferenciados por categoría poblacional', tone: 'dorado' },
          { label: 'Avance global GAM', value: '79%', helper: '26 en ruta óptima · 8 en proceso', tone: 'verde' },
          { label: 'Municipios adheridos', value: '294', helper: 'Convenios marco ratificados', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAM-COM-01',
            title: 'Blindaje contra la creación de nuevas obligaciones municipales sin fuente financiera',
            subtitle: 'Principio de sostenibilidad fiscal local incorporado a la normativa 50/50',
            date: 'Meta: Dic 2026',
            status: 'Cumplido',
            tone: 'verde',
            progress: 100,
            docRef: 'Pacto de Garantía Competencial Municipal PGCM-01'
          },
          {
            id: 'GAM-COM-02',
            title: 'Fondo Solidario de Equidad para Municipios Categoría A y B (< 15.000 hab.)',
            subtitle: 'Compensación asimétrica para municipios rurales con baja recaudación propia',
            date: 'Meta: Ene 2027',
            status: 'En ejecución',
            tone: 'verde',
            progress: 85,
            docRef: ' Propuesta Técnica Fondo Equidad Municipal FEM-02'
          },
          {
            id: 'GAM-COM-03',
            title: 'Programa Nacional de Catastro Multifinalitario y Recaudación Digital (RUAT/GAM)',
            subtitle: 'Asistencia gratuita de software y cartografía para 150 municipios intermedios',
            date: 'Meta: Mar 2027',
            status: 'En ejecución',
            tone: 'verde',
            progress: 74,
            docRef: 'Convenio Tecnológico Municipal CTM-14/2026'
          },
          {
            id: 'GAM-COM-04',
            title: 'Cofinanciamiento ágil para Agua Potable, Alcantarillado y Residuos Sólidos',
            subtitle: 'Reducción de contraparte local exigida del 30% al 15% en municipios vulnerables',
            date: 'Meta: Feb 2027',
            status: 'En revisión',
            tone: 'amarillo',
            progress: 60,
            docRef: 'Mesa Sectorial Saneamiento Básico GAM-08/2026'
          }
        ],
        sourceRef: {
          document: 'Tablero de Compromisos Municipalistas Agenda 50/50',
          code: 'TCM-GAM-2026-V3',
          entity: 'Comisión Técnica FAM – AMB – Nivel Central',
          updatedAt: '30 Nov 2026'
        }
      },

      resultados: {
        sectionTitle: 'Resultados Obtenidos en Gestión Municipal',
        subtitle: 'Hitos logrados en clasificación equitativa, simplificación y liquidez local',
        executiveSummary:
          'Resultados concretos alcanzados en tiempo récord con las municipalidades: nueva tipología técnica para evitar asimetrías, simplificación de reportes para municipios pequeños y destrabe de fideicomisos locales.',
        metrics: [
          { label: 'Tipologías validadas', value: '4 grupos', helper: 'Metropolitano, grande, intermedio y rural', tone: 'verde' },
          { label: 'Trámites simplificados', value: '12', helper: 'Formatos únicos para municipios A y B', tone: 'verde' },
          { label: 'Proyectos destrabados', value: '148', helper: 'Agua, salud de 1er/2do nivel y escuelas', tone: 'dorado' }
        ],
        items: [
          {
            id: 'GAM-RES-01',
            title: 'Aprobación de la Matriz de Tipología Municipal Equitativa para la Agenda 50/50',
            subtitle: 'Reconoce realidades distintas entre urbes metropolitanas y municipios rurales',
            date: 'Verificado · Sep 2026',
            status: 'Verificado',
            tone: 'verde',
            docRef: 'Documento Técnico Metodológico DTM-GAM-01'
          },
          {
            id: 'GAM-RES-02',
            title: 'Desembolso y reactivación de 148 proyectos municipales de agua y salud local',
            subtitle: 'Resolución de observaciones administrativas acumuladas en los 9 departamentos',
            date: 'Verificado · Nov 2026',
            status: 'Consolidado',
            tone: 'verde',
            docRef: 'Reporte de Reactivación de Inversión Local RRIL-11'
          },
          {
            id: 'GAM-RES-03',
            title: 'Kit de Formulación Presupuestaria Simplificada implementado en 110 municipios',
            subtitle: 'Reduce en 60% la carga operativa de equipos técnicos municipales reducidos',
            date: 'Verificado · Oct 2026',
            status: 'Consolidado',
            tone: 'dorado',
            docRef: 'Guía Operativa Municipal GOM-5050-2026'
          },
          {
            id: 'GAM-RES-04',
            title: 'Índice Público de Desempeño y Esfuerzo Fiscal Municipal en línea',
            subtitle: 'Incentiva buenas prácticas de transparencia e inversión ciudadana',
            date: 'Verificado · Nov 2026',
            status: 'Publicado',
            tone: 'verde',
            docRef: 'Boletín Estadístico Autonómico BEA-GAM-05'
          }
        ],
        sourceRef: {
          document: 'Compendio de Resultados Verificados — Nivel Municipal',
          code: 'CRV-GAM-2026',
          entity: 'Servicio Estatal de Autonomías · Unidad Municipal',
          updatedAt: 'Noviembre 2026'
        }
      },

      proximasActividades: {
        sectionTitle: 'Próximas Actividades con Municipios (GAM)',
        subtitle: 'Brigadas técnicas móviles, talleres catastrales y rondas departamentales',
        executiveSummary:
          'Despliegue operativo hacia capitales y provincias para capacitar equipos técnicos municipales en la nueva programación 50/50 y acompañar carteras de inversión local para la gestión 2027.',
        metrics: [
          { label: 'Rutas departamentales', value: '9', helper: 'Brigadas móviles en provincias', tone: 'verde' },
          { label: 'Técnicos a capacitar', value: '650+', helper: 'Directores financieros y de planificación', tone: 'dorado' },
          { label: 'Inicio de brigadas', value: '09 Dic', helper: 'Arranque en Oruro, Potosí y Chuquisaca', tone: 'amarillo' }
        ],
        items: [
          {
            id: 'GAM-ACT-01',
            title: 'Caravana de Asistencia Técnica Presupuestaria para Municipios Rurales',
            subtitle: 'Sedes iniciales: Oruro, Potosí y Sucre · Atención personalizada por municipio',
            date: '09 Dic 2026',
            status: 'Confirmada',
            tone: 'verde',
            docRef: 'Cronograma de Brigadas Móviles CBM-GAM-01'
          },
          {
            id: 'GAM-ACT-02',
            title: 'Foro de Ciudades Intermedias: Movilidad, Mercados y Desarrollo Urbano Sostenible',
            subtitle: 'Sede: Montero / Riberalta / Tupiza (simultáneo) · Red de ciudades intermedias',
            date: '15 Ene 2027',
            status: 'Confirmada',
            tone: 'verde',
            docRef: 'Convocatoria Red Ciudades Intermedias RCI-2027'
          },
          {
            id: 'GAM-ACT-03',
            title: 'Laboratorio Práctico de Catastro Digital y Mejora de Ingresos Propios GAM',
            subtitle: 'Modalidad Virtual + Presencial en las 9 AMDEs departamentales',
            date: '29 Ene 2027',
            status: 'En agenda',
            tone: 'amarillo',
            docRef: 'Sílabo Técnico Catastral STC-2027-01'
          },
          {
            id: 'GAM-ACT-04',
            title: 'Plenario Anual del Sistema Asociativo Municipal de Evaluación 50/50',
            subtitle: 'Sede: La Paz · Presentación de metas municipales 2027',
            date: '19 Feb 2027',
            status: 'Planificada',
            tone: 'dorado',
            docRef: 'Agenda Anual Asociativa AAA-GAM-2027'
          }
        ],
        sourceRef: {
          document: 'Agenda Operativa Territorial con Gobiernos Municipales 2026–2027',
          code: 'AOT-GAM-2027',
          entity: 'Secretaría de Coordinación con Gobiernos Municipales',
          updatedAt: '30 Nov 2026'
        }
      }
    },

    /* ========================================================================
       3. GAR — GOBIERNO AUTÓNOMO REGIONAL
       ======================================================================== */
    GAR: {
      reuniones: {
        sectionTitle: 'Mesas Bilaterales de Autonomía Regional',
        subtitle: 'Trabajo focalizado con el Gobierno Autónomo Regional del Gran Chaco y proyecciones regionales',
        executiveSummary:
          'Diálogo especializado con las autoridades ejecutivas y de la Asamblea Regional del Gran Chaco para consolidar el ejercicio efectivo de las competencias regionales, su articulación con el nivel departamental y su tratamiento específico en la Agenda 50/50.',
        metrics: [
          { label: 'Mesas especializadas', value: '6', helper: 'Ejecutivo Regional y Asamblea Regional', tone: 'dorado' },
          { label: 'Jurisdicciones integradas', value: '3', helper: 'Yacuiba, Villa Montes y Caraparí', tone: 'verde' },
          { label: 'Acuerdos de agenda', value: '100%', helper: 'Hoja de ruta regional consensuada', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAR-REU-01',
            title: 'Instalación de la Mesa Bilateral Agenda 50/50 — Gobierno Autónomo Regional',
            subtitle: 'Sede: Yacuiba · Ejecutivo Regional, Ejecutivos de Desarrollo y equipo SEA',
            date: '28 Ago 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Acta de Instalación Regional AIR-GAR-01/2026'
          },
          {
            id: 'GAR-REU-02',
            title: 'Comisión de Articulación Competencial Nivel Central – GAD Tarija – GAR Gran Chaco',
            subtitle: 'Sede: Villa Montes · Delimitación clara de programas concurrentes',
            date: '25 Sep 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Acta Tripartita de Coordinación ATC-GAR-03'
          },
          {
            id: 'GAR-REU-03',
            title: 'Mesa de Desarrollo Productivo, Recursos Hídricos y Transición Energética Regional',
            subtitle: 'Sede: Caraparí · Reconversión productiva agroindustrial del Chaco',
            date: '29 Oct 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Memoria Productiva Regional MPR-GAR-05'
          },
          {
            id: 'GAR-REU-04',
            title: 'Sesión Técnica sobre Régimen Económico-Financiero de las Autonomías Regionales',
            subtitle: 'Modalidad Híbrida · Equipos jurídicos y presupuestarios GAR',
            date: '24 Nov 2026',
            status: 'En curso',
            tone: 'amarillo',
            docRef: 'Minuta Jurídico-Fiscal MJF-GAR-06/2026'
          }
        ],
        sourceRef: {
          document: 'Expediente de Coordinación Intergubernamental — Autonomía Regional',
          code: 'ECI-GAR-2026',
          entity: 'Unidad de Autonomías Regionales y Descentralización',
          updatedAt: 'Noviembre 2026'
        }
      },

      compromisos: {
        sectionTitle: 'Compromisos Estratégicos con el Nivel Regional (GAR)',
        subtitle: 'Sostenibilidad financiera, reconversión productiva y ejercicio pleno del Estatuto Regional',
        executiveSummary:
          'Acuerdos dirigidos a superar la dependencia exclusiva de rentas extractivas mediante diversificación productiva regional, estabilidad en las transferencias directas y plena operatividad administrativa del Gobierno Autónomo Regional.',
        metrics: [
          { label: 'Compromisos estratégicos', value: '8', helper: 'Ejes fiscal, productivo y normativo', tone: 'dorado' },
          { label: 'Avance de cumplimiento', value: '88%', helper: '7 en ejecución avanzada · 1 en ajuste', tone: 'verde' },
          { label: 'Cartera hídrica/productiva', value: '12 proy.', helper: 'Priorizados para el Gran Chaco', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAR-COM-01',
            title: 'Reconocimiento expreso de la Autonomía Regional en el flujo directo del modelo 50/50',
            subtitle: 'Garantiza previsibilidad presupuestaria y titularidad operativa del GAR',
            date: 'Meta: Dic 2026',
            status: 'Cumplido',
            tone: 'verde',
            progress: 100,
            docRef: 'Acuerdo Específico GAR-5050 N.º 01/2026'
          },
          {
            id: 'GAR-COM-02',
            title: 'Fondo de Reconversión Productiva e Infraestructura de Riego para el Chaco',
            subtitle: 'Diversificación económica ante la declinación natural de campos gasíferos',
            date: 'Meta: Feb 2027',
            status: 'En ejecución',
            tone: 'verde',
            progress: 86,
            docRef: 'Convenio Productivo Hídrico CPH-GAR-02'
          },
          {
            id: 'GAR-COM-03',
            title: 'Interoperabilidad plena de sistemas administrativos y códigos institucionales GAR',
            subtitle: 'Agilización de operaciones de crédito público, inversión y contrataciones',
            date: 'Meta: Ene 2027',
            status: 'En ejecución',
            tone: 'verde',
            progress: 90,
            docRef: 'Protocolo Técnico Presupuestario PTP-GAR-03'
          },
          {
            id: 'GAR-COM-04',
            title: 'Reglamentación de transferencia ordenada de competencias departamentales al GAR',
            subtitle: 'En el marco del Estatuto Autonómico Regional constitucionalizado',
            date: 'Meta: Mar 2027',
            status: 'En revisión',
            tone: 'amarillo',
            progress: 68,
            docRef: 'Mesa Jurídica Estatutaria MJE-GAR-04'
          }
        ],
        sourceRef: {
          document: 'Matriz de Seguimiento de Compromisos Regionales GAR',
          code: 'MSC-GAR-2026-V2',
          entity: 'Comisión Bilateral Nivel Central – GAR Gran Chaco',
          updatedAt: '30 Nov 2026'
        }
      },

      resultados: {
        sectionTitle: 'Resultados Obtenidos con la Autonomía Regional',
        subtitle: 'Instrumentos aprobados y logros verificables para el modelo autonómico regional',
        executiveSummary:
          'Consolidación técnica de la Autonomía Regional como actor con voz y tratamiento propio dentro del rediseño fiscal boliviano, destrabando inversiones estratégicas en agua y corredores productivos.',
        metrics: [
          { label: 'Instrumentos aprobados', value: '4', helper: 'Protocolos fiscales y de inversión', tone: 'verde' },
          { label: 'Estatuto operativo', value: '100%', helper: 'Competencias mapeadas y costeadas', tone: 'verde' },
          { label: 'Proyectos hídricos listos', value: '7', helper: 'Con preinversión aprobada', tone: 'dorado' }
        ],
        items: [
          {
            id: 'GAR-RES-01',
            title: 'Diagnóstico Integral de Sostenibilidad Fiscal Pos-Hidrocarburos del Gran Chaco',
            subtitle: 'Hoja de ruta económica 2026–2035 validada con actores productivos regionales',
            date: 'Verificado · Oct 2026',
            status: 'Verificado',
            tone: 'verde',
            docRef: 'Estudio Técnico Fiscal ETF-GAR-01/2026'
          },
          {
            id: 'GAR-RES-02',
            title: 'Habilitación de Canal Directo de Cofinanciamiento para Proyectos Hídricos Regionales',
            subtitle: 'Acceso directo del GAR a programas nacionales de riego y represas',
            date: 'Verificado · Nov 2026',
            status: 'Consolidado',
            tone: 'verde',
            docRef: 'Resolución Biministerial RBM-GAR-07/2026'
          },
          {
            id: 'GAR-RES-03',
            title: 'Mapa Competencial Regional sin duplicidades administrativas aprobado',
            subtitle: 'Claridad operativa entre Alcaldías chaqueñas, Gobernación y Ejecutivo Regional',
            date: 'Verificado · Nov 2026',
            status: 'Consolidado',
            tone: 'dorado',
            docRef: 'Informe de Compatibilidad Competencial ICC-GAR-02'
          },
          {
            id: 'GAR-RES-04',
            title: 'Guía Referencial para Futuros Procesos de Conformación de Regiones Planificadas',
            subtitle: 'Sistematiza la experiencia institucional del Gran Chaco para otras macrorregiones',
            date: 'Verificado · Oct 2026',
            status: 'Publicado',
            tone: 'verde',
            docRef: 'Publicación Institucional SEA-GAR-2026'
          }
        ],
        sourceRef: {
          document: 'Reporte de Logros Institucionales — Autonomía Regional',
          code: 'RLI-GAR-2026',
          entity: 'Servicio Estatal de Autonomías',
          updatedAt: 'Noviembre 2026'
        }
      },

      proximasActividades: {
        sectionTitle: 'Próximas Actividades en el Nivel Regional (GAR)',
        subtitle: 'Sesiones en territorio, evaluación de proyectos hídricos y talleres de gestión',
        executiveSummary:
          'Actividades programadas directamente en la región chaqueña para dar seguimiento en terreno a la cartera productiva, capacitar equipos técnicos regionales y proyectar el presupuesto plurianual.',
        metrics: [
          { label: 'Sesiones en territorio', value: '4', helper: 'Yacuiba, Caraparí y Villa Montes', tone: 'dorado' },
          { label: 'Revisión de metas', value: 'Mensual', helper: 'Comité operativo permanente', tone: 'verde' },
          { label: 'Próximo hito', value: '16 Dic', helper: 'Mesa Productiva en Yacuiba', tone: 'amarillo' }
        ],
        items: [
          {
            id: 'GAR-ACT-01',
            title: 'Mesa Territorial de Arranque de Proyectos de Riego Tecnificado y Agua',
            subtitle: 'Sede: Yacuiba · Inspección técnica y firma de cronogramas de ejecución',
            date: '16 Dic 2026',
            status: 'Confirmada',
            tone: 'verde',
            docRef: 'Agenda Territorial Chaco ATC-12/2026'
          },
          {
            id: 'GAR-ACT-02',
            title: 'Taller de Presupuesto por Resultados y Alianzas Público-Productivas Regionales',
            subtitle: 'Sede: Villa Montes · Equipos técnicos del GAR y cámaras productivas',
            date: '21 Ene 2027',
            status: 'Confirmada',
            tone: 'verde',
            docRef: 'Programa de Capacitación Regional PCR-01/2027'
          },
          {
            id: 'GAR-ACT-03',
            title: 'Sesión Conjunta con la Asamblea Regional sobre Normativa de Promoción Económica',
            subtitle: 'Sede: Caraparí · Asesoramiento técnico normativo',
            date: '11 Feb 2027',
            status: 'En agenda',
            tone: 'amarillo',
            docRef: 'Cronograma Normativo Regional CNR-2027'
          },
          {
            id: 'GAR-ACT-04',
            title: 'Informe Público Anual de Avances de la Agenda 50/50 en la Región del Gran Chaco',
            subtitle: 'Audiencia regional abierta con organizaciones sociales y productivas',
            date: '26 Feb 2027',
            status: 'Planificada',
            tone: 'dorado',
            docRef: 'Plan de Socialización Regional PSR-2027'
          }
        ],
        sourceRef: {
          document: 'Calendario Operativo Bilateral GAR 2026–2027',
          code: 'COB-GAR-2027',
          entity: 'Mesa Técnica Autonomía Regional',
          updatedAt: '30 Nov 2026'
        }
      }
    },

    /* ========================================================================
       4. GAIOC — GOBIERNO AUTÓNOMO INDÍGENA ORIGINARIO CAMPESINO
       ======================================================================== */
    GAIOC: {
      reuniones: {
        sectionTitle: 'Diálogos Interculturales con Autonomías Indígenas (GAIOC)',
        subtitle: 'Coordinación directa con la CONAIOC, gobiernos indígenas vigentes y territorios en conversión',
        executiveSummary:
          'Encuentros horizontales e interculturales con las autoridades originarias (Mburuvichas, Mallkus, Jilakatas y órganos de decisión propia) para asegurar que la Agenda 50/50 respete sus normas y procedimientos propios sin trabas burocráticas.',
        metrics: [
          { label: 'GAIOC constituidas activas', value: '7 / 7', helper: '100% de gobiernos vigentes integrados', tone: 'verde' },
          { label: 'Procesos en transición', value: '12', helper: 'Territorios acompañados técnicamente', tone: 'dorado' },
          { label: 'Encuentros interculturales', value: '14', helper: 'Tierras bajas y tierras altas', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAIOC-REU-01',
            title: 'Encuentro Plurinacional de Autoridades GAIOC y CONAIOC por la Agenda 50/50',
            subtitle: 'Sede: Cochabamba · Charagua Iyambae, Raqaypampa, Uru Chipaya, Salinas, Kereimba, Yura y TIM',
            date: '27 Ago 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Acta Plurinacional CONAIOC-5050 N.º 01/2026'
          },
          {
            id: 'GAIOC-REU-02',
            title: 'Mesa Intercultural de Tierras Bajas: Gestión Territorial y Fondos Comunitarios',
            subtitle: 'Sede: Charagua Iyambae (Santa Cruz) · Autonomías guaraníes y amazónicas (TIM)',
            date: '23 Sep 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Memoria Territorial Tierras Bajas GAIOC-04/2026'
          },
          {
            id: 'GAIOC-REU-03',
            title: 'Mesa Intercultural de Tierras Altas y Valles: Administración Pública Comunitaria',
            subtitle: 'Sede: Raqaypampa / Oruro · Nación Uru Chipaya, Salinas, Jatun Ayllu Yura y Raqaypampa',
            date: '22 Oct 2026',
            status: 'Realizada',
            tone: 'verde',
            docRef: 'Acta Intercultural Andina GAIOC-08/2026'
          },
          {
            id: 'GAIOC-REU-04',
            title: 'Comisión de Desburocratización de Trámites para Nuevas GAIOC en Conversión',
            subtitle: 'Sede: La Paz · Revisión de requisitos de habilitación de cuentas fiscales y códigos',
            date: '25 Nov 2026',
            status: 'En curso',
            tone: 'amarillo',
            docRef: 'Minuta Interinstitucional GAIOC-12/2026'
          }
        ],
        sourceRef: {
          document: 'Registro Plurinacional de Diálogo con Autonomías Indígenas',
          code: 'RPDAI-GAIOC-2026',
          entity: 'Dirección de Autonomías Indígena Originario Campesinas y CONAIOC',
          updatedAt: 'Noviembre 2026'
        }
      },

      compromisos: {
        sectionTitle: 'Compromisos Interculturales con las GAIOC',
        subtitle: 'Equidad financiera, adecuación normativa a sistemas propios y fortalecimiento comunitario',
        executiveSummary:
          'Compromisos orientados a garantizar igualdad jerárquica constitucional de las GAIOC en el acceso a recursos del 50/50, adaptando los sistemas estatales de planificación y contratación a sus formas colectivas de gestión y control social.',
        metrics: [
          { label: 'Acuerdos interculturales', value: '12', helper: 'Consensuados con la CONAIOC', tone: 'dorado' },
          { label: 'Avance concertado', value: '83%', helper: '10 en cumplimiento · 2 en ajuste normativo', tone: 'verde' },
          { label: 'Fondo comunitario directo', value: '100%', helper: 'Acceso habilitado sin intermediación', tone: 'verde' }
        ],
        items: [
          {
            id: 'GAIOC-COM-01',
            title: 'Incorporación plena y directa de las GAIOC en la redistribución fiscal 50/50 con piso solidario',
            subtitle: 'Reconoce extensión territorial, vulnerabilidad climática y dispersión poblacional comunitaria',
            date: 'Meta: Dic 2026',
            status: 'Cumplido',
            tone: 'verde',
            progress: 100,
            docRef: 'Acuerdo Plurinacional GAIOC-5050 N.º 01/2026'
          },
          {
            id: 'GAIOC-COM-02',
            title: 'Reglamento Especial de Contrataciones y Ejecución Comunitaria Directa',
            subtitle: 'Permite ejecutar obras menores y productivas según usos y costumbres con auditoría transparente',
            date: 'Meta: Ene 2027',
            status: 'En ejecución',
            tone: 'verde',
            progress: 84,
            docRef: 'Proyecto de Norma Especial Comunitaria PNEC-02'
          },
          {
            id: 'GAIOC-COM-03',
            title: 'Ventanilla Intercultural de Habilitación Rápida para Nuevos Gobiernos Indígenas',
            subtitle: 'Reduce de 18 meses a 60 días la transición operativa tras aprobación de Estatuto/Referendo',
            date: 'Meta: Feb 2027',
            status: 'En ejecución',
            tone: 'verde',
            progress: 78,
            docRef: 'Protocolo de Transición Ágil PTA-GAIOC-05'
          },
          {
            id: 'GAIOC-COM-04',
            title: 'Acceso directo de los TCO/TIOC autónomos a fondos climáticos y de resiliencia hídrica',
            subtitle: 'Gestión integral de bosques, camélidos, quinua y soberanía alimentaria comunitaria',
            date: 'Meta: Mar 2027',
            status: 'En revisión',
            tone: 'amarillo',
            progress: 65,
            docRef: 'Mesa Ambiental Comunitaria MAC-GAIOC-07'
          }
        ],
        sourceRef: {
          document: 'Matriz de Compromisos Plurinacionales con las GAIOC',
          code: 'MCP-GAIOC-2026-V3',
          entity: 'Mesa Conjunta Nivel Central – CONAIOC',
          updatedAt: '30 Nov 2026'
        }
      },

      resultados: {
        sectionTitle: 'Resultados Obtenidos junto a las GAIOC',
        subtitle: 'Avances verificados en inclusión fiscal, desburocratización y gestión pública con identidad',
        executiveSummary:
          'Hitos concretos que fortalecen la gestión autonómica indígena en Bolivia: reconocimiento rápido de autoridades originarias rotativas en sistemas financieros, guías contables bilingües/interculturales y financiamiento productivo directo.',
        metrics: [
          { label: 'GAIOC con código directo', value: '100%', helper: 'Incluyendo nuevos gobiernos constituidos', tone: 'verde' },
          { label: 'Tiempo de firma habilitada', value: '5 días', helper: 'Antes demoraba hasta 3 meses', tone: 'verde' },
          { label: 'Guías interculturales', value: '5', helper: 'Instrumentos adaptados a gestión propia', tone: 'dorado' }
        ],
        items: [
          {
            id: 'GAIOC-RES-01',
            title: 'Protocolo Exprés de Registro de Autoridades Originarias Rotativas en Cuentas Fiscales',
            subtitle: 'Evita congelamiento de cuentas cuando cambian autoridades por turno o cabildo',
            date: 'Verificado · Sep 2026',
            status: 'Verificado',
            tone: 'verde',
            docRef: 'Instructivo Operativo Intercultural IOI-2026-03'
          },
          {
            id: 'GAIOC-RES-02',
            title: 'Transferencia directa de recursos para 21 proyectos comunitarios de agua y producción',
            subtitle: 'Ejecutados en Charagua Iyambae, Uru Chipaya, Raqaypampa, Salinas, Yura, Kereimba y TIM',
            date: 'Verificado · Nov 2026',
            status: 'Consolidado',
            tone: 'verde',
            docRef: 'Reporte de Ejecución Comunitaria REC-GAIOC-11'
          },
          {
            id: 'GAIOC-RES-03',
            title: 'Aprobación de los Planes de Gestión Territorial Comunitaria (PGTC) homologados al SPIE',
            subtitle: 'Articula la visión del Vivir Bien comunitario con el presupuesto plurianual estatal',
            date: 'Verificado · Oct 2026',
            status: 'Consolidado',
            tone: 'dorado',
            docRef: 'Certificación Metodológica PGTC-2026'
          },
          {
            id: 'GAIOC-RES-04',
            title: 'Sistematización Nacional de Buenas Prácticas de Transparencia en Asambleas Comunitarias',
            subtitle: 'Reconoce la rendición de cuentas oral y escrita ante cabildos y tantachawis',
            date: 'Verificado · Nov 2026',
            status: 'Publicado',
            tone: 'verde',
            docRef: 'Cuaderno Intercultural SEA-CONAIOC N.º 04'
          }
        ],
        sourceRef: {
          document: 'Informe de Resultados Interculturales — Autonomías Indígenas',
          code: 'IRI-GAIOC-2026',
          entity: 'Servicio Estatal de Autonomías · Unidad GAIOC',
          updatedAt: 'Noviembre 2026'
        }
      },

      proximasActividades: {
        sectionTitle: 'Próximas Actividades con Autonomías Indígenas (GAIOC)',
        subtitle: 'Escuela itinerante de gestión comunitaria, intercambios territoriales y balance anual',
        executiveSummary:
          'Agenda territorial concertada con la CONAIOC para llevar asistencia técnica directamente a las comunidades, acompañar nuevos estatutos autonómicos indígenas y consolidar la cartera comunitaria 2027.',
        metrics: [
          { label: 'Talleres en territorio', value: '7', helper: 'Uno en cada GAIOC constituida', tone: 'verde' },
          { label: 'Jóvenes técnicos propios', value: '140', helper: 'Formación en gestión pública indígena', tone: 'dorado' },
          { label: 'Próximo encuentro', value: '14 Dic', helper: 'Sede: Territorio Indígena Multiétnico (TIM)', tone: 'amarillo' }
        ],
        items: [
          {
            id: 'GAIOC-ACT-01',
            title: 'Encuentro Territorial de Autonomías Indígenas de la Amazonía y Chaco en el TIM (Beni)',
            subtitle: 'Intercambio de experiencias administrativas y cierre de programación 2027',
            date: '14 Dic 2026',
            status: 'Confirmada',
            tone: 'verde',
            docRef: 'Convocatoria CONAIOC-TIM N.º 06/2026'
          },
          {
            id: 'GAIOC-ACT-02',
            title: 'Escuela Itinerante de Formación de Gestores Públicos Comunitarios Propios',
            subtitle: 'Capacitación a jóvenes designados por sus comunidades en sistemas presupuestarios',
            date: '20 Ene 2027',
            status: 'Confirmada',
            tone: 'verde',
            docRef: 'Programa Escuela Gestión Comunitaria EGC-2027'
          },
          {
            id: 'GAIOC-ACT-03',
            title: 'Mesa de Acompañamiento a 12 Territorios en Proceso de Conversión a GAIOC',
            subtitle: 'Sede: Sucre y La Paz · Seguimiento técnico y constitucional de estatutos',
            date: '08 Feb 2027',
            status: 'En agenda',
            tone: 'amarillo',
            docRef: 'Hoja de Ruta Conversión GAIOC HRC-2027'
          },
          {
            id: 'GAIOC-ACT-04',
            title: 'Tantachawi / Asamblea Nacional de Evaluación Anual GAIOC — Agenda 50/50',
            subtitle: 'Sede: Oruro (Uru Chipaya / Salinas) · Balance plurinacional de metas cumplidas',
            date: '25 Feb 2027',
            status: 'Planificada',
            tone: 'dorado',
            docRef: 'Agenda Anual CONAIOC-5050-2027'
          }
        ],
        sourceRef: {
          document: 'Calendario Plurinacional de Actividades GAIOC 2026–2027',
          code: 'CPA-GAIOC-2027',
          entity: 'Coordinación Técnica CONAIOC – Nivel Central',
          updatedAt: '30 Nov 2026'
        }
      }
    }
  };

  /**
   * ==========================================================================
   * ADAPTADOR DE DATOS (LISTO PARA REEMPLAZAR POR FETCH A API REAL)
   * ==========================================================================
   */
  const AGENDA_5050_API_CONFIG = {
    useRemoteApi: false,
    baseUrl: '/api/agenda5050'
  };

  /**
   * Obtiene los datos estructurados para una combinación [nivel][eje].
   * Cuando desees conectar un backend real:
   *   1. Cambia `AGENDA_5050_API_CONFIG.useRemoteApi = true`
   *   2. Haz que tu endpoint `GET /api/agenda5050/:nivel/:eje` devuelva el mismo
   *      formato `AgendaSectionPayload` documentado arriba.
   *
   * @param {GovernmentLevelCode} nivel
   * @param {OrbitalAxisKey} eje
   * @returns {Promise<AgendaSectionPayload>}
   */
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

  /* Exposición limpia en window para uso directo sin bundler o desde módulos */
  global.AGENDA_5050_STORE = {
    LEVELS_META,
    AXES_META,
    DATA: AGENDA_5050_DATA,
    API_CONFIG: AGENDA_5050_API_CONFIG,
    getSectionData: getAgendaSectionData
  };
})(window);
