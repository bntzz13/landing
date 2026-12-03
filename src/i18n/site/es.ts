/**
 * Corporate website copy — Spanish (reference language).
 * Rules: no invented clients, testimonials, statistics, certifications or awards.
 * Do not promise results that have not been demonstrated.
 */
const es = {
  meta: {
    siteTitle: "ANTEBIC — Technology & Business Systems",
    home: {
      title: "ANTEBIC — Gestión de procesos administrativos y facturación B2B",
      description:
        "ANTEBIC organiza la documentación, detecta incidencias y prepara el seguimiento de facturas para empresas de mantenimiento industrial y servicios técnicos que trabajan con grandes clientes.",
    },
    solutions: {
      title: "Soluciones — Gestión documental y control de facturación B2B | ANTEBIC",
      description:
        "Gestión documental, control de facturación B2B, detección de incidencias, seguimiento de aceptación y organización de procesos administrativos con supervisión humana.",
    },
    howItWorks: {
      title: "Cómo funciona — Nuestro proceso de trabajo | ANTEBIC",
      description:
        "Analizamos cómo trabaja su empresa, identificamos los puntos problemáticos, organizamos la documentación, registramos incidencias, preparamos seguimientos y medimos resultados.",
    },
    demo: {
      title: "Demostración — Panel ANTEBIC Operations | ANTEBIC",
      description:
        "Conozca ANTEBIC Operations, el panel de operaciones con el que organizamos facturas, documentación, incidencias y seguimientos. Demostración con datos ficticios.",
    },
    contact: {
      title: "Contacto — Solicite una consulta | ANTEBIC",
      description:
        "Cuéntenos cómo gestiona hoy su facturación y documentación con grandes clientes. Analizaremos si ANTEBIC encaja con su empresa.",
    },
    privacy: {
      title: "Privacidad y estado del prototipo | ANTEBIC",
      description: "Información sobre el tratamiento de datos en esta versión preliminar del sitio web de ANTEBIC.",
    },
    pilot: {
      title: "Piloto de servicio — Empiece con un alcance acotado | ANTEBIC",
      description: "Un piloto acotado para comprobar si ANTEBIC encaja con su empresa: alcance por escrito, supervisión humana y revisión conjunta de resultados. Qué incluye y qué no incluye.",
    },
    cookies: {
      title: "Política de cookies | ANTEBIC",
      description: "Esta web no utiliza cookies. Información sobre el almacenamiento local de la demostración.",
    },
    legal: {
      title: "Aviso legal | ANTEBIC",
      description: "Datos identificativos del titular del sitio web de ANTEBIC y condiciones de uso.",
    },
  },

  common: {
    skipToContent: "Saltar al contenido",
    language: "Idioma",
    menu: "Menú",
    close: "Cerrar",
    demoData: "Datos ficticios de demostración",
    prototypeBadge: "Versión preliminar",
    learnMore: "Saber más",
    available: "Disponible",
    inDevelopment: "En desarrollo",
  },

  nav: {
    home: "Inicio",
    solutions: "Soluciones",
    howItWorks: "Cómo funciona",
    pilot: "Piloto",
    demo: "Demostración",
    contact: "Contacto",
    cta: "Solicitar una consulta",
    openDemo: "Abrir la demo",
  },

  home: {
    hero: {
      title: "Your business. Better connected.",
      subtitle:
        "Transformamos procesos empresariales complejos en operaciones más claras, organizadas y eficientes.",
      primary: "Descubrir ANTEBIC",
      secondary: "Solicitar una consulta",
      strip: ["Gestión|documental", "Control|de facturación", "Detección|de incidencias", "Seguimiento|administrativo", "Organización|de procesos"],
      stripLabel: "Servicios",
    },
    problems: {
      eyebrow: "El problema",
      title: "La facturación a grandes clientes no falla por el trabajo. Falla por los detalles.",
      intro:
        "Las empresas de mantenimiento industrial, instalaciones eléctricas, frío industrial y servicios técnicos realizan el trabajo, pero la factura queda bloqueada en procesos administrativos que consumen tiempo y atención.",
      items: [
        { title: "Documentación incompleta", text: "Falta un parte firmado, un albarán o un justificante y el expediente no puede avanzar." },
        { title: "Referencias de pedido incorrectas", text: "Un número de pedido erróneo o ausente basta para que la factura no se procese." },
        { title: "Partes de trabajo pendientes", text: "Trabajos terminados cuya documentación sigue sin recopilar, firmar o enviar." },
        { title: "Facturas rechazadas", text: "Rechazos que obligan a corregir, volver a presentar y empezar de nuevo el ciclo." },
        { title: "Incidencias administrativas", text: "Discrepancias de importes, datos fiscales o centros de coste que nadie tiene asignadas." },
        { title: "Aceptación sin seguimiento", text: "Facturas presentadas de las que no se conoce el estado real ni la próxima acción." },
        { title: "Canales y portales dispersos", text: "Cada cliente con su portal, su formato y su interlocutor. La información queda fragmentada." },
      ],
    },
    how: {
      eyebrow: "Cómo funciona",
      title: "Un servicio gestionado, apoyado en un sistema propio.",
      intro:
        "ANTEBIC combina un equipo que gestiona sus procesos administrativos con un panel de operaciones donde cada factura, documento e incidencia tiene un estado y un responsable.",
      steps: [
        { title: "Recibimos y registramos", text: "Cada factura y su documentación entran en un expediente único con su estado." },
        { title: "Revisamos y detectamos", text: "Comprobamos referencias, documentos requeridos y datos antes de que el cliente los rechace." },
        { title: "Corregimos y presentamos", text: "Preparamos las correcciones necesarias y las validamos con su equipo antes de actuar." },
        { title: "Seguimos hasta la aceptación", text: "Registramos cada contacto, programamos el siguiente y mantenemos el estado actualizado." },
      ],
      cta: "Ver el proceso completo",
    },
    benefits: {
      eyebrow: "Beneficios operativos",
      title: "Lo que cambia en el día a día.",
      items: [
        { title: "Visibilidad de cada expediente", text: "Saber en qué estado está cada factura y qué falta para que avance." },
        { title: "Menos trabajo repetido", text: "Las incidencias se registran una vez, con su causa y su próxima acción." },
        { title: "Un único punto de control", text: "Información de distintos clientes y portales organizada con un mismo criterio." },
        { title: "Decisiones con supervisión humana", text: "Nada se envía ni se corrige sin revisión. La tecnología ordena; las personas deciden." },
        { title: "Seguimiento con fechas", text: "Cada factura presentada tiene un último contacto y una próxima fecha de seguimiento." },
        { title: "Base para mejorar", text: "Datos sobre tipos de incidencia y tiempos de resolución para corregir el origen de los problemas." },
      ],
    },
    panel: {
      eyebrow: "Panel de operaciones",
      title: "ANTEBIC Operations",
      text:
        "El panel donde organizamos facturas, documentación, incidencias y seguimientos. Cada movimiento queda registrado en el historial del expediente.",
      bullets: [
        "Estados claros para cada factura",
        "Documentación asociada a cada expediente",
        "Registro de incidencias con responsable y próxima acción",
        "Seguimiento de aceptación con fechas",
      ],
      cta: "Explorar la demostración",
      note: "La demostración utiliza exclusivamente datos ficticios.",
    },
    method: {
      eyebrow: "Nuestro método",
      title: "Principios con los que trabajamos.",
      items: [
        { title: "Primero entender", text: "Antes de proponer cambios, analizamos cómo trabaja hoy su empresa y con qué clientes." },
        { title: "Orden antes que automatización", text: "Automatizar un proceso desordenado solo acelera el desorden. Primero estructuramos." },
        { title: "Supervisión humana", text: "Cada corrección y cada comunicación relevante se revisa antes de ejecutarse." },
        { title: "Transparencia", text: "Usted ve lo mismo que nosotros: estados, incidencias, historial y próximas acciones." },
        { title: "Medir para mejorar", text: "Definimos con usted qué indicadores importan y los revisamos de forma periódica." },
      ],
    },
    cta: {
      title: "Hablemos de cómo gestiona hoy su facturación.",
      text: "Una primera conversación para entender su situación y valorar si ANTEBIC puede ayudarle. Sin compromiso.",
      primary: "Solicitar una consulta",
      secondary: "Ver la demostración",
    },
  },

  solutions: {
    eyebrow: "Soluciones",
    title: "Servicios para ordenar, controlar y seguir sus procesos administrativos.",
    intro:
      "Empezamos por donde más tiempo se pierde: la documentación y la facturación con grandes clientes. Cada servicio se presta con supervisión humana y se apoya en el panel ANTEBIC Operations.",
    includesLabel: "Incluye",
    services: [
      {
        id: "documental",
        title: "Gestión documental",
        summary: "Cada factura con su expediente completo: pedido, partes de trabajo, albaranes y justificantes.",
        includes: ["Clasificación de documentos por tipo y expediente", "Control de documentos pendientes y validados", "Reglas documentales por cliente"],
        status: "available",
      },
      {
        id: "facturacion",
        title: "Control de facturación B2B",
        summary: "Revisión de cada factura antes de su presentación para reducir errores evitables.",
        includes: ["Comprobación de números de pedido y referencias", "Verificación de importes y datos del cliente", "Registro del estado de cada factura"],
        status: "available",
      },
      {
        id: "incidencias",
        title: "Detección de incidencias",
        summary: "Identificación y registro de las incidencias que bloquean una factura.",
        includes: ["Clasificación por tipo y prioridad", "Responsable y próxima acción definidos", "Preparación de correcciones para su validación"],
        status: "available",
      },
      {
        id: "seguimiento",
        title: "Seguimiento de aceptación",
        summary: "Seguimiento administrativo de las facturas presentadas hasta conocer su estado final.",
        includes: ["Registro de cada contacto realizado", "Próxima fecha de seguimiento programada", "Observaciones y acciones pendientes"],
        status: "available",
      },
      {
        id: "procesos",
        title: "Organización de procesos administrativos",
        summary: "Definición de un flujo claro: quién hace qué, con qué documentación y en qué momento.",
        includes: ["Mapa del proceso actual", "Estados y criterios comunes", "Recomendaciones de mejora"],
        status: "available",
      },
      {
        id: "automatizacion",
        title: "Automatización de tareas repetitivas",
        summary:
          "Automatización progresiva de tareas concretas una vez el proceso está ordenado. Se evalúa caso a caso y siempre con supervisión humana.",
        includes: ["Identificación de tareas candidatas", "Diseño de la automatización con su equipo", "Implantación por fases"],
        status: "inDevelopment",
      },
    ],
    scope: {
      title: "Qué no somos",
      text: "Para evitar confusiones, conviene dejarlo claro desde el principio. ANTEBIC no es:",
      items: ["Un banco", "Una empresa de financiación", "Un programa de contabilidad", "Una empresa de recobro jurídico", "Una plataforma que garantice el cobro de facturas"],
    },
    audience: {
      title: "Para quién trabajamos",
      text: "Empresas españolas proveedoras de grandes compañías, especialmente en:",
      items: ["Mantenimiento industrial", "Instalaciones eléctricas", "Frío industrial", "Servicios técnicos"],
    },
  },

  howItWorks: {
    eyebrow: "Cómo funciona",
    title: "Un proceso en seis pasos, de la situación actual a los resultados medidos.",
    intro: "Cada empresa trabaja de forma distinta. Por eso el servicio empieza con un análisis y se adapta a sus clientes, sus portales y su volumen.",
    anchorPrefix: "paso-",
    doLabel: "Qué hacemos",
    outputLabel: "Resultado",
    steps: [
      {
        title: "Analizamos cómo trabaja la empresa",
        text: "Revisamos con su equipo el circuito actual: clientes, canales, portales, tipos de documentación y personas implicadas.",
        output: "Mapa del proceso actual",
      },
      {
        title: "Identificamos los puntos problemáticos",
        text: "Localizamos dónde se bloquean las facturas: documentación, referencias, plazos o comunicación con el cliente.",
        output: "Lista priorizada de problemas",
      },
      {
        title: "Organizamos la documentación",
        text: "Definimos qué documentos exige cada cliente y asociamos cada uno a su expediente en el panel.",
        output: "Reglas documentales y expedientes ordenados",
      },
      {
        title: "Registramos y clasificamos incidencias",
        text: "Cada incidencia queda registrada con tipo, prioridad, responsable, estado y próxima acción.",
        output: "Registro de incidencias trazable",
      },
      {
        title: "Preparamos seguimientos y acciones",
        text: "Preparamos correcciones y comunicaciones, las validamos con su equipo y programamos los seguimientos.",
        output: "Agenda de seguimiento con fechas",
      },
      {
        title: "Medimos resultados",
        text: "Revisamos periódicamente los indicadores acordados: incidencias por tipo, tiempos de resolución y estado de aceptación.",
        output: "Informe periódico y propuestas de mejora",
      },
    ],
    needs: {
      title: "Qué necesitamos de su empresa",
      items: [
        "Una persona de referencia en administración",
        "Visión de los clientes y canales con los que trabaja",
        "Acceso acordado a la documentación necesaria, en las condiciones de seguridad que se definan",
      ],
    },
  },

  demo: {
    eyebrow: "Demostración",
    title: "ANTEBIC Operations, el panel donde ocurre el trabajo.",
    intro:
      "Una demostración interactiva del panel de operaciones. Puede navegar, filtrar, abrir facturas, cambiar estados, registrar incidencias y exportar datos.",
    cta: "Acceder a la demo",
    disclaimerTitle: "Sobre esta demostración",
    disclaimer: [
      "Todos los datos son ficticios: empresas, facturas, importes y personas.",
      "Los cambios se guardan solo en su navegador y puede restablecerlos en cualquier momento.",
      "No hay conexión con portales de clientes, correo electrónico ni sistemas de facturación.",
      "No suba ni introduzca información real.",
    ],
    modulesTitle: "Qué puede explorar",
    modules: [
      { title: "Dashboard", text: "Indicadores, evolución mensual, distribución de estados y actividad reciente." },
      { title: "Facturas", text: "Búsqueda, filtros, orden, detalle, historial y cambios de estado." },
      { title: "Documentación", text: "Documentos de cada expediente, clasificación y validación." },
      { title: "Incidencias", text: "Registro con tipo, prioridad, responsable y próxima acción." },
      { title: "Seguimiento", text: "Facturas pendientes de aceptación, contactos y próximas fechas." },
      { title: "Informes", text: "Métricas de incidencias, tiempos de resolución y actividad." },
    ],
  },

  contact: {
    eyebrow: "Contacto",
    title: "Solicite una consulta.",
    intro: "Cuéntenos brevemente cómo gestiona hoy su facturación con grandes clientes. Revisaremos su caso y le responderemos para valorar si podemos ayudarle.",
    nextTitle: "Qué ocurre después",
    next: [
      "Revisamos la información que nos envía.",
      "Le contactamos para una primera conversación.",
      "Si encaja, proponemos un análisis inicial de su proceso.",
    ],
    form: {
      name: "Nombre",
      company: "Empresa",
      email: "Correo electrónico",
      phone: "Teléfono",
      optional: "opcional",
      volume: "Facturas mensuales aproximadas",
      volumePlaceholder: "Seleccione un rango",
      volumes: { lt50: "Menos de 50", "50-200": "Entre 50 y 200", "200-500": "Entre 200 y 500", gt500: "Más de 500" },
      interest: "Me interesa",
      interests: { consulta: "Una consulta general", piloto: "Un piloto de servicio", demo: "Una demostración guiada del panel" },
      problem: "Describa el problema",
      problemPlaceholder: "Por ejemplo: rechazos por número de pedido, partes pendientes, portales de varios clientes…",
      consent: "He leído la información sobre privacidad y acepto que se utilicen estos datos para responder a mi solicitud.",
      privacyLink: "Información sobre privacidad",
      submit: "Enviar solicitud",
      sending: "Enviando…",
      noRealDocs: "No adjunte ni incluya facturas o documentos reales en este formulario.",
    },
    errors: {
      required: "Este campo es obligatorio.",
      email: "Introduzca un correo electrónico válido.",
      phone: "Introduzca un teléfono válido.",
      minProblem: "Describa el problema con al menos 20 caracteres.",
      maxLength: "El texto es demasiado largo.",
      consent: "Debe aceptar para poder enviar la solicitud.",
      generic: "No se ha podido enviar la solicitud. Revise los datos e inténtelo de nuevo.",
      summary: "Revise los campos marcados.",
      rateLimited: "Ha enviado varias solicitudes seguidas. Espere unos minutos e inténtelo de nuevo.",
      delivery: "No se ha podido enviar la solicitud por un problema técnico. Inténtelo de nuevo en unos minutos.",
    },
    success: {
      title: "Solicitud recibida",
      text: "Gracias. Hemos recibido su solicitud y la revisaremos.",
      prototype:
        "Versión preliminar: el formulario valida los datos, pero todavía no está conectado a ningún buzón ni base de datos. La solicitud no se almacena.",
      again: "Enviar otra solicitud",
    },
  },

  privacy: {
    eyebrow: "Privacidad",
    title: "Privacidad",
    updated: "Versión preliminar · pendiente de revisión profesional",
    sections: [
      {
        title: "Estado de este texto",
        text: "ANTEBIC está en fase de lanzamiento. Este texto describe con exactitud cómo funciona hoy la web, pero la política de privacidad definitiva está pendiente de revisión profesional y se publicará antes del inicio de la actividad comercial.",
      },
      {
        title: "Responsable del tratamiento",
        text: "Los datos identificativos completos del responsable (nombre o razón social, NIF y domicilio) se publicarán en el aviso legal antes del inicio de la actividad comercial. Mientras tanto, puede dirigirse a ANTEBIC a través del formulario de contacto.",
      },
      {
        title: "Qué datos tratamos",
        text: "Solo los que usted escribe en el formulario de contacto: nombre, empresa, correo electrónico, teléfono (opcional), volumen aproximado de facturas, motivo de contacto y la descripción de su caso. No pedimos datos de categorías especiales. Junto con la solicitud se registran la fecha y hora de envío y la versión de este texto que usted aceptó. Le rogamos que no incluya información confidencial ni documentos reales.",
      },
      {
        title: "Para qué y con qué base jurídica",
        text: "Para responder a su solicitud y, si usted lo pide, preparar una propuesta. La base jurídica es su consentimiento al enviar el formulario y la aplicación, a petición suya, de medidas precontractuales (artículo 6.1.a y 6.1.b del RGPD). Puede retirar su consentimiento en cualquier momento.",
      },
      {
        title: "Quién trata los datos",
        text: "En esta versión el formulario valida los datos, pero no los envía a ningún buzón ni los guarda en ninguna base de datos.",
        textConnected:
          "Los datos del formulario se envían por correo electrónico al equipo de ANTEBIC. El envío lo realiza Resend (Plus Five Five, Inc.), proveedor de correo con sede en EE. UU.; según su documentación, las transferencias se amparan en las cláusulas contractuales tipo de la Comisión Europea y en el Marco de Privacidad de Datos UE-EE. UU. La web se aloja en Vercel. Esta web no guarda los datos en ninguna base de datos ni los cede a terceros con otros fines.",
      },
      {
        title: "Cuánto tiempo se conservan",
        text: "Según su documentación, Resend conserva los registros de envío durante 30 días. El correo recibido se conserva el tiempo necesario para atender su solicitud; el plazo concreto se fijará en la política definitiva.",
      },
      {
        title: "Sus derechos",
        text: "Puede solicitar el acceso, la rectificación, la supresión, la oposición, la limitación del tratamiento y la portabilidad de sus datos, así como retirar su consentimiento, escribiendo a través del formulario de contacto. Si considera que sus derechos no se han respetado, puede presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es).",
      },
      {
        title: "Demostración del panel",
        text: "La demostración de ANTEBIC Operations funciona solo con datos ficticios. Los cambios que realice se guardan en el almacenamiento local de su navegador y puede eliminarlos desde la propia demo. No introduzca datos reales.",
      },
      {
        title: "Cookies",
        text: "Esta web no utiliza cookies. Encontrará el detalle en la política de cookies.",
      },
    ],
  },


  supervision: {
    eyebrow: "Supervisión humana",
    title: "Qué hace el sistema y qué hace una persona.",
    intro: "ANTEBIC combina un panel de operaciones con un equipo que lo gestiona. La tecnología ordena, avisa y registra. Las decisiones las toma siempre una persona.",
    systemTitle: "El sistema",
    system: [
      "Organiza cada factura con su expediente y su estado",
      "Comprueba qué documentos faltan según las reglas de cada cliente",
      "Avisa de seguimientos y plazos próximos",
      "Registra cada cambio en el historial",
    ],
    personTitle: "Una persona del equipo ANTEBIC",
    person: [
      "Revisa la documentación y decide si está completa",
      "Prepara las correcciones y las valida con su equipo",
      "Decide y redacta cualquier comunicación con sus clientes",
      "Resuelve las incidencias y cierra cada caso",
    ],
    rulesTitle: "Reglas que no se saltan",
    rules: [
      "Nada se envía a sus clientes sin la revisión de una persona.",
      "No se presenta ninguna factura ni documento en un portal sin su autorización expresa.",
      "Cada acción queda registrada con fecha y responsable.",
      "Las automatizaciones, cuando existan, proponen; no deciden.",
    ],
  },

  pilot: {
    eyebrow: "Piloto de servicio",
    title: "Un piloto acotado para comprobar si ANTEBIC encaja con su empresa.",
    intro: "Antes de un compromiso mayor, proponemos trabajar durante un periodo limitado sobre una parte concreta de su facturación. Así ambas partes valoran el servicio con su propio caso.",
    cta: "Solicitar un piloto",
    ctaSecondary: "Ver la demostración",
    forWhoTitle: "Para quién tiene sentido",
    forWho: [
      "Empresas de mantenimiento industrial, instalaciones eléctricas, frío industrial o servicios técnicos",
      "Que facturan a grandes empresas a través de portales o procesos de validación",
      "Con facturas que se retrasan o se rechazan por documentación o referencias",
      "Con una persona de administración que pueda dedicar tiempo al piloto",
    ],
    phasesTitle: "Cómo es el piloto",
    phases: [
      { title: "Conversación inicial", text: "Nos cuenta su situación y valoramos juntos si el piloto tiene sentido para su empresa." },
      { title: "Alcance por escrito", text: "Acordamos qué clientes, qué volumen de facturas, qué duración, qué indicadores y qué condiciones. Todo queda por escrito antes de empezar." },
      { title: "Puesta en marcha", text: "Firmado el acuerdo de protección de datos, configuramos las reglas documentales de sus clientes y preparamos el panel con su información." },
      { title: "Operación supervisada", text: "Gestionamos las facturas del alcance: revisamos documentación, registramos incidencias, preparamos correcciones y seguimos la aceptación." },
      { title: "Revisión conjunta", text: "Analizamos con usted los indicadores acordados y decidimos juntos si continuar, ajustar el alcance o terminar." },
    ],
    phasesNote: "La duración, el volumen y las condiciones económicas del piloto se detallan en una propuesta escrita adaptada a cada empresa.",
    includesTitle: "Qué incluye",
    includes: [
      "Análisis del circuito actual de facturación con los clientes del alcance",
      "Definición de reglas documentales por cliente",
      "Revisión de la documentación de cada factura antes de su presentación",
      "Registro y seguimiento de incidencias con responsable y próxima acción",
      "Seguimiento de la aceptación de las facturas presentadas",
      "Revisiones periódicas con su equipo y un informe final",
    ],
    excludesTitle: "Qué no incluye",
    excludes: [
      "Financiación, anticipo o garantía de cobro de facturas",
      "Contabilidad, asesoría fiscal ni presentación de impuestos",
      "Reclamación judicial o recobro de deudas",
      "Envíos automáticos a portales o a sus clientes sin revisión",
      "Acceso a portales o sistemas sin su autorización expresa por escrito",
      "Promesas de resultados: los indicadores se miden durante el piloto",
    ],
    measureTitle: "Qué medimos",
    measureText: "Los indicadores se acuerdan al inicio. Algunos habituales:",
    measure: [
      "Facturas con documentación incompleta",
      "Incidencias por tipo y tiempo de resolución",
      "Tiempo que pasa cada factura en cada estado",
      "Facturas aceptadas, rechazadas y pendientes",
    ],
    measureNote: "No partimos de cifras prometidas: medimos su situación al inicio y su evolución durante el piloto.",
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿Tiene coste el piloto?", a: "Las condiciones económicas se indican en la propuesta escrita, antes de empezar. Solicitar información no supone ningún compromiso." },
      { q: "¿Qué pasa con nuestros datos?", a: "Antes de tratar documentación real se firma un contrato de encargado del tratamiento que fija qué datos se usan, con qué medidas de seguridad y durante cuánto tiempo. La demostración pública nunca utiliza datos reales." },
      { q: "¿Tienen que acceder a nuestros portales?", a: "Solo si usted lo autoriza expresamente y por escrito, y en las condiciones que se acuerden. Ninguna presentación se hace sin su conformidad." },
      { q: "¿Sustituye a nuestro equipo de administración?", a: "No. Trabajamos con su equipo: nos encargamos del orden y del seguimiento, y las decisiones se toman con ustedes." },
      { q: "¿Qué ocurre al terminar?", a: "Revisamos juntos los indicadores medidos. Si decide no continuar, le entregamos la información de su caso y los datos se eliminan según lo acordado." },
    ],
    teaser: {
      eyebrow: "Piloto de servicio",
      title: "Empiece con un piloto acotado.",
      text: "Trabajamos durante un periodo limitado sobre una parte concreta de su facturación. El alcance, los indicadores y las condiciones se acuerdan por escrito antes de empezar.",
      bullets: ["Alcance limitado a los clientes que usted elija", "Supervisión humana en cada paso", "Revisión conjunta de resultados al final"],
      primary: "Solicitar un piloto",
      secondary: "Cómo es el piloto",
    },
  },

  cookies: {
    eyebrow: "Legal",
    title: "Política de cookies",
    updated: "Versión preliminar · pendiente de revisión profesional",
    sections: [
      { title: "Cookies en esta web", text: "Esta web no utiliza cookies propias ni de terceros: no hay analítica, publicidad ni redes sociales integradas. Por eso no se muestra un aviso de cookies." },
      { title: "Almacenamiento local de la demostración", text: "La demostración de ANTEBIC Operations guarda los datos ficticios y sus cambios en el almacenamiento local de su navegador (localStorage), solo para que la demo funcione mientras usted la usa. Esos datos no se envían a ningún servidor. Puede borrarlos con «Restablecer datos de demo» o desde la configuración de su navegador." },
      { title: "Idioma", text: "El idioma se elige a partir de la configuración de su navegador y de la dirección de la página (/es o /en). No se guarda en ninguna cookie." },
      { title: "Alojamiento", text: "La web está alojada en Vercel. Como cualquier servidor web, puede registrar datos técnicos de las peticiones (por ejemplo, la dirección IP) por seguridad y funcionamiento, sin instalar cookies en su navegador." },
      { title: "Cambios", text: "Si en el futuro se incorporan cookies no necesarias, como las de analítica, se pedirá su consentimiento previo y se actualizará esta página." },
    ],
  },

  legal: {
    eyebrow: "Legal",
    title: "Aviso legal",
    ownerTitle: "Titular del sitio web",
    ownerIntro: "En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:",
    fields: { name: "Titular", nameCompany: "Razón social", taxId: "NIF", taxIdCompany: "CIF", address: "Domicilio", email: "Correo electrónico", phone: "Teléfono", registry: "Datos registrales" },
    sections: [
      { title: "Objeto", text: "Este sitio web presenta los servicios de ANTEBIC y ofrece una demostración del panel ANTEBIC Operations con datos ficticios. El acceso y la navegación implican la aceptación de este aviso legal." },
      { title: "Uso del sitio", text: "La persona usuaria se compromete a hacer un uso adecuado del sitio y de sus contenidos, a no introducir información real o confidencial en la demostración y a no utilizar el sitio para fines ilícitos o que perjudiquen a terceros." },
      { title: "Propiedad intelectual e industrial", text: "Los textos, el diseño, el logotipo y el código de este sitio pertenecen a su titular o se utilizan con autorización. No se permite su reproducción o distribución sin consentimiento previo, salvo para uso personal y privado." },
      { title: "Responsabilidad", text: "El titular procura que la información sea correcta y esté actualizada, pero no garantiza la ausencia de errores ni la disponibilidad continua del sitio. La demostración tiene carácter ilustrativo y no constituye un servicio contratado." },
      { title: "Protección de datos", text: "El tratamiento de los datos enviados a través del formulario de contacto se describe en la página de privacidad." },
      { title: "Legislación aplicable", text: "Este aviso legal se rige por la legislación española." },
    ],
  },

  footer: {
    tagline: "Tecnología y sistemas para procesos empresariales mejor conectados.",
    company: "Compañía",
    product: "Producto",
    legal: "Legal",
    privacy: "Privacidad",
    legalNotice: "Aviso legal",
    cookies: "Cookies",
    rights: "Todos los derechos reservados.",
    prototype: "Versión preliminar. La demostración utiliza datos ficticios.",
  },

  notFound: {
    title: "Página no encontrada",
    text: "La página que busca no existe o ha cambiado de dirección.",
    back: "Volver al inicio",
  },

  preview: {
    // labels used inside the panel preview on marketing pages
    window: "ANTEBIC Operations · demo",
    kpis: ["Facturas registradas", "Incidencias abiertas", "Pendientes de aceptación"],
    statusTitle: "Estado de facturas",
    activityTitle: "Actividad reciente",
    activity: ["Factura marcada como presentada", "Incidencia registrada: pedido incorrecto", "Parte de trabajo validado"],
    statuses: ["Aceptada", "Presentada", "En revisión", "Incidencia"],
  },
};

export default es;
export type SiteDictionary = typeof es;
