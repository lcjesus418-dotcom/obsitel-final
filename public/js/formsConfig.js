/* ════════════════════════════════════════════════════════
   formsConfig.js  –  Configuración centralizada de formularios
   
   Para agregar un nuevo formulario en el futuro:
   1. Copia un bloque completo (ej. "descuentos")
   2. Cambia la url, los entries y las reglas
   3. Dale un nombre nuevo (ej. "reportes")
   4. ¡Listo! No hay que tocar el motor (googleFormsEngine.js)
   ════════════════════════════════════════════════════════ */

/* ════════════════════════════════════════════════════════
   Opciones de los desplegables de Google Forms
   (deben coincidir EXACTO con las opciones del formulario)
   ════════════════════════════════════════════════════════ */

// Formulario NO VENTA
const OPCIONES_NV_TIPO_OFRECIMIENTO = [
  'Captura', 'Reno', 'Mis In (Migración de Prepago a Postpago)', 'Upselling'
];

const OPCIONES_NV_ASESOR = [
  'SBU_AAPEREZ','SBU_AARRUNATEGU','SBU_ADELACRUZ','SBU_AHERNANDEZ','SBU_AHIDALGOC','SBU_AMARROQUINM',
  'SBU_AQUEVEDOV','SBU_AREYESP','SBU_ARIVERAV','SBU_AROMEROD','SBU_BCAJAC','SBU_BCUEVAP','SBU_BMAMANIH',
  'SBU_BVILCAG','SBU_CAMOGOLLON','SBU_CBROLRZOVIP','SBU_CCOLANA','SBU_CDOMADORA','SBU_CRENGIFOF',
  'SBU_CSALCEDOQ','SBU_CVARGAS','SBU_DCABALLEROC','SBU_DFLORESC','SBU_DMEZAM','SBU_DPENALOZAC','SBU_DROJASC',
  'SBU_ECHAVEZT','SBU_EDELGADOV','SBU_EQUEVEDOV','SBU_ERIVASP','SBU_EUMURENTER','SBU_EURBANO','SBU_FCCORIHUAMA',
  'SBU_GCASHPAR','SBU_GCUBASV','SBU_GDELACRUZH','SBU_GFRANCISCOA','SBU_GLAZOCRUZAE','SBU_GPRETTOC','SBU_GRUIZC',
  'SBU_IFLORESI','SBU_IVILCAM','SBU_JBEJARANOO','SBU_JCOZA','SBU_JCRUZD','SBU_JFRETELJ','SBU_JGJIMENEZ',
  'SBU_JGONZALESC','SBU_JLEONP','SBU_JLORENZOP','SBU_JLUCEROC','SBU_JMARIND','SBU_JORDONEZD','SBU_JSIESQUENH',
  'SBU_JSILVAM','SBU_JUGAZH','SBU_JVALENZUELM','SBU_KAGUILARA','SBU_KALARCONC','SBU_KCONOPUMAA','SBU_KHERRERAM',
  'SBU_KMVERTIZM','SBU_KROMEROP','SBU_LCAMACHOL','SBU_LCAMARENAC','SBU_LCARRASCOL','SBU_LCORDEROQ','SBU_LMARRUFOP',
  'SBU_LMEDINA','SBU_MALVAM','SBU_MAPAJE','SBU_MAVILAA','SBU_MBERNILLA','SBU_MCISNEROSV','SBU_MFRANCISCOA',
  'SBU_MGONIM','SBU_MLIENDOH','SBU_MMIRANDAV','SBU_MPAJEA','SBU_MROJASL','SBU_MTASAYCOZ','SBU_MVALENCIAT',
  'SBU_MZUTA','SBU_NRODRIGUEZC','SBU_PAYALAS','SBU_PGARCIAV','SBU_PGONZALESH','SBU_PPBARROSL','SBU_PSANTOSM',
  'SBU_RGAMBOAB','SBU_RLEGUAJ','SBU_RPINCHEV','SBU_SAMESP','SBU_SBRIONESC','SBU_SDEZAS','SBU_SMARING',
  'SBU_SMARQUEZM','SBU_SPEREZF','SBU_SRUIZS','SBU_SSIMONN','SBU_SUGAZL','SBU_TSALASD','SBU_VARISMENDI',
  'SBU_VCAMUSS','SBU_VHILARIO','SBU_VLOZANOL','SBU_YALVITEZH','SBU_YESPINOZAR','SBU_YLYARANGON','SBU_YPFARFANA',
  'SBU_YRAMIREZL','SBU_YSAAVEDRAA','SBU_YSANCHEZ','SBU_ZSATURNOG'
];

const OPCIONES_NV_CONSULTA_INICIAL = [
  'Facturación',
  'Servicio VAS',
  'Falla de servicio (Internet, datos o SMS)',
  'Solicitud de mis out, bajas o dowselling',
  'Consulta venta (Captura, Reno, Upselling o Mis In)',
  'Consulta por su línea Prepago (Recarda, Prestaluca, etc)',
  'Renovación y/o captura'
];

const OPCIONES_NV_MOTIVO = [
  'No responde al ofrecimiento',
  'No califica',
  'Por temas económicos',
  'Sin stock de equipo',
  'Mala experiencia de señal con Entel',
  'Cliente desea financiar con Entel (Cuotas), pero califica al contado',
  'Cliente no responde o abandonado chat',
  'No está interesado en la oferta',
  'Suspendido por deuda',
  'No tiene a quien entregar la línea adicional',
  'No quiere perder el descuento 34.90',
  'No es el titular de la línea',
  'Posee planes menores a 39.90',
  'La competencia le brinda mayores beneficios',
  'Le ofrecen mayores descuentos en otro canal (Televentas o web)',
  'Deuda en ex operador',
  'Solicita ser agendado'
];

// Formulario UPSELLING
const OPCIONES_UPSELLING_USUARIO = [
  'SBU_MCISNEROSV','SBU_AAPEREZ','SBU_AARRUNATEGU','SBU_ADELACRUZ','SBU_AHERNANDEZ','SBU_AHIDALGOC','SBU_AHIDALGOF',
  'SBU_AMARROQUINM','SBU_AQUEVEDOV','SBU_AREYESP','SBU_ARIVERAV','SBU_AROMEROD','SBU_BCAJAC','SBU_BCUEVAP',
  'SBU_BMAMANIH','SBU_BVILCAG','SBU_CAMOGOLLON','SBU_CBROLRZOVIP','SBU_CCOLANA','SBU_CDOMADORA','SBU_CRENGIFOF',
  'SBU_CSALCEDOQ','SBU_CVARGAS','SBU_DCABALLEROC','SBU_DFLORESC','SBU_DMEZAM','SBU_DPENALOZAC','SBU_DROJASC',
  'SBU_ECHAVEZT','SBU_EDELGADOV','SBU_EQUEVEDOV','SBU_ERIVASP','SBU_EUMURENTER','SBU_EURBANO','SBU_FCCORIHUAMA',
  'SBU_GCASHPAR','SBU_GCUBASV','SBU_GDELACRUZH','SBU_GFRANCISCOA','SBU_GLAZOCRUZAE','SBU_GPRETTOC','SBU_GRUIZC',
  'SBU_IFLORESI','SBU_IVILCAM','SBU_JABENEDETTI','SBU_JBEJARANOO','SBU_JCOZA','SBU_JCRUZD','SBU_JCURIHUAMAN',
  'SBU_JFRETELJ','SBU_JGJIMENEZ','SBU_JGONZALESC','SBU_JHUAMANCHAR','SBU_JLASTRA','SBU_JLEONP','SBU_JLORENZOP',
  'SBU_JLUCEROC','SBU_JMARIND','SBU_JORDONEZD','SBU_JSIESQUENH','SBU_JSILVAM','SBU_JUGAZH','SBU_JVALENZUELM',
  'SBU_KAGUILARA','SBU_KALARCONC','SBU_KCONOPUMAA','SBU_KHERRERAM','SBU_KMVERTIZM','SBU_KROJASB','SBU_KROMEROP',
  'SBU_LCAMACHOL','SBU_LCAMARENAC','SBU_LCARRASCOL','SBU_LCORDEROQ','SBU_LMARRUFOP','SBU_LMEDINA','SBU_MALVAM',
  'SBU_MAPAJE','SBU_MAVILAA','SBU_MBERNILLA','SBU_MFRANCISCOA','SBU_MGONIM','SBU_MLIENDOH','SBU_MMIRANDAV',
  'SBU_MPAJEA','SBU_MROJASL','SBU_MTASAYCOZ','SBU_MVALENCIAT','SBU_MZUTA','SBU_NRODRIGUEZC','SBU_PAYALAS',
  'SBU_PGARCIAV','SBU_PGONZALESH','SBU_PPBARROSL','SBU_PSANTOSM','SBU_RGAMBOAB','SBU_RLEGUAJ','SBU_RPINCHEV',
  'SBU_SAMESP','SBU_SBRIONESC','SBU_SDEZAS','SBU_SMARING','SBU_SMARQUEZM','SBU_SPEREZF','SBU_SRUIZS','SBU_SSIMONN',
  'SBU_SUGAZL','SBU_TGALARZAF','SBU_TSALASD','SBU_VARISMENDI','SBU_VCAMUSS','SBU_VHILARIO','SBU_VLOZANOL',
  'SBU_YALVITEZH','SBU_YESPINOZAR','SBU_YLYARANGON','SBU_YPFARFANA','SBU_YRAMIREZL','SBU_YSAAVEDRAA','SBU_YSANCHEZ',
  'SBU_ZSATURNOG','SBU_SSALVADORC','SBU_LCALVOG','SBU_FMAYTAR','SBU_YFABIANA','SBU_DAGUILARS','SBU_DMAGALLANEE',
  'SBU_GRAMIREZO','SBU_JGUTIERREZT','SBU_FALARCONA','SBU_YRIVERAN','SBU_GFALCONT','SBU_LVIZAC','SBU_WAGUILARM',
  'SBU_JBARRETOS','SBU_KBUSTAMANTC','SBU_SCALISTROR','SBU_CLAINESN','SBU_FMUNOZN','SBU_ATORRESJ'
];

const FORMS_CONFIG = {

  /* ──────────────────────────────────────────────────────
     FORMULARIO: DESCUENTOS (Obsitel)
     ────────────────────────────────────────────────────── */
  descuentos: {
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSey7MiTjSTNtl0H1pP39cZLQIvtQZlPtVN4gykdzeiVzDPfTQ/viewform',

    entries: {
      link:      'entry.710025431',
      modalidad: 'entry.692017987',
      motivo:    'entry.679986135',
      monto:     'entry.471539355',
      nc:        'entry.1673361831',
      asesor:    'entry.1628070971'
    },

    camposObligatorios: ['link', 'modalidad', 'motivo', 'monto'],

    opcionesValidas: {
      modalidad: ['NC', 'OCC', 'DEVOLUCIÓN DE SALDO']
    },

    reglas: {
      modalidad: (valor) => normalizarTexto(valor).toUpperCase(),
      motivo:    (valor) => normalizarTexto(valor).toUpperCase(),
      link:      (valor) => asegurarProtocolo(valor),
      asesor:    (valor, voucher, config) => config.asesorDescuentos || ''
    }
  },

  /* ──────────────────────────────────────────────────────
     FORMULARIO: VENTAS (Tienda + Delivery)
     Una sola URL compartida. El campo "operadorLogistico"
     decide qué sección ve Google Forms (Tienda o Logixtal).
     ────────────────────────────────────────────────────── */
  ventas: {
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSc3Do1gjNqAjComOWaag63Ktv-l1v3V1jWPbnsiKgO4RSfZhw/viewform',

    entries: {
      // ── Primera página (compartida Tienda / Delivery) ──
      link:              'entry.430850105',
      dni:               'entry.1802650898',
      orden:             'entry.1831883',
      tipo_venta:        'entry.522329256',
      fecha:             'entry.1644009475',
      horario:           'entry.756982391',
      operadorLogistico: 'entry.2107675316',

      // ── Segunda página (solo Tienda) ──
      supervisor:        'entry.284304021',
      usuarioSiebel:     'entry.233648853',

      // ── Última página (compartida) ──
      sku:               'entry.1620499627',
      accesorio:         'entry.919354596',
      promoLLAA:         'entry.695687517'
    },

    camposObligatorios: ['link', 'dni', 'orden', 'tipo_venta', 'fecha'],

    opcionesValidas: {
      tipo_venta: [
        'Reno - Financiado con Entel-Oferta regular',
        'Reno - Oferta tarjeta de crédito sin intereses',
        'Porta - Línea Nueva',
        'Porta - Línea Adicional',
        'Venta Regular - Línea Nueva',
        'Venta Regular - Línea Adicional',
        'Accesorio'
      ],
      accesorio: ['Sí', 'No']
    },

    reglas: {
      dni:        (valor) => normalizarTexto(valor),
      tipo_venta: (valor) => normalizarTexto(valor),
      link:       (valor) => asegurarProtocolo(valor),

      // Google Forms usa fecha nativa (aaaa-mm-dd). Nuestro voucher
      // guarda dd/mm/aaaa (a veces con hora pegada), hay que convertir.
      fecha: (valor) => convertirFechaParaGoogleForms(valor),

      // Horario: en Delivery viene de un campo propio (Rango de horario).
      // En Tienda no existe campo separado — se extrae la hora directamente
      // del campo Fecha y hora (ej: "10/07/2026 08:00" -> "08:00").
      horario: (valor, voucher) => {
        if (voucher._seccion === 'delivery') return normalizarTexto(valor);
        const match = String(voucher.fecha || '').match(/(\d{2}):(\d{2})/);
        return match ? match[0] : '';
      },

      // Operador Logístico depende del ORIGEN del voucher (tienda o delivery)
      operadorLogistico: (valor, voucher) => {
        return voucher._seccion === 'delivery' ? 'Logixtal' : 'Tienda';
      },

      // Usuario Siebel y Supervisor SIEMPRE vienen de Configuración
      usuarioSiebel: (valor, voucher, config) => config.usuarioSiebel || '',
      supervisor:    (valor, voucher, config) => config.supervisor || ''
    }
  },

  /* ──────────────────────────────────────────────────────
     FORMULARIO: NO VENTA
     ────────────────────────────────────────────────────── */
  noventa: {
    url: 'https://docs.google.com/forms/d/e/1FAIpQLScechFZlD3l2FsQkiq6abGSnlhPgw4AFxjha2g2mloL-jFCgQ/viewform',

    entries: {
      link:             'entry.982597186',
      tipoOfrecimiento: 'entry.1946724449',
      asesor:           'entry.272012369',
      consultaInicial:  'entry.873250678',
      motivoNoVenta:    'entry.2116547095',
      fecha:            'entry.1287644785'
    },

    // "fecha" es opcional: solo aplica si el cliente fue agendado
    camposObligatorios: ['link', 'tipoOfrecimiento', 'consultaInicial', 'motivoNoVenta'],

    opcionesValidas: {
      tipoOfrecimiento: OPCIONES_NV_TIPO_OFRECIMIENTO,
      consultaInicial:  OPCIONES_NV_CONSULTA_INICIAL,
      motivoNoVenta:    OPCIONES_NV_MOTIVO
    },

    reglas: {
      link:    (valor) => asegurarProtocolo(valor),
      fecha:   (valor) => convertirFechaParaGoogleForms(valor),
      // El asesor no se pide en la web: se toma de Configuración (Asesor Venta)
      asesor:  (valor, voucher, config) => config.usuarioSiebel || ''
    }
  },

  /* ──────────────────────────────────────────────────────
     FORMULARIO: UPSELLING
     ────────────────────────────────────────────────────── */
  upselling: {
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSeGvG2qHLIN_U6Hed2M3EL0FN0O6VxPrBoPuzDdcJIntbbR0A/viewform',

    entries: {
      orden:          'entry.1623133381',
      usuarioSiebel:  'entry.1560679556'
    },

    camposObligatorios: ['orden'],

    // El usuario Siebel no se pide en la web: se toma de Configuración (Asesor Venta)
    reglas: {
      usuarioSiebel: (valor, voucher, config) => config.usuarioSiebel || ''
    }
  }

};

/* ════════════════════════════════════════════════════════
   Helpers de limpieza / normalización de texto
   ════════════════════════════════════════════════════════ */

function normalizarTexto(texto) {
  if (!texto) return '';
  return String(texto)
    .trim()
    .replace(/\s+/g, ' ');
}

function asegurarProtocolo(url) {
  if (!url) return '';
  url = normalizarTexto(url);
  if (!/^https?:\/\//i.test(url)) {
    return 'https://' + url;
  }
  return url;
}

/**
 * Convierte "10/07/2026" o "10/07/2026 08:00" (nuestro formato)
 * al formato "2026-07-10" que Google Forms necesita para
 * autocompletar un campo de fecha nativo.
 */
function convertirFechaParaGoogleForms(valor) {
  if (!valor) return '';
  const match = String(valor).match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (!match) return valor; // si no coincide el formato, se envía tal cual
  const [, dd, mm, yyyy] = match;
  return `${yyyy}-${mm}-${dd}`;
}
