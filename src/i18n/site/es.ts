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
    human: {
      title: "Supervisión humana en cada paso",
      text: "La tecnología nos ayuda a ordenar y detectar. Las decisiones, las correcciones y las comunicaciones con sus clientes se revisan siempre por una persona.",
    },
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
    title: "Privacidad y estado de esta versión",
    updated: "Versión preliminar del sitio web",
    sections: [
      {
        title: "Estado del sitio",
        text: "Este sitio web es una versión preliminar de ANTEBIC. Algunos elementos legales, como el aviso legal completo y la política de privacidad definitiva, están pendientes de redacción y revisión profesional antes de la publicación oficial.",
      },
      {
        title: "Formulario de contacto",
        text: "En esta versión, el formulario valida los datos introducidos, pero no los envía a ningún buzón ni los guarda en ninguna base de datos. No introduzca información confidencial ni documentos reales.",
        textConnected:
          "Los datos del formulario se envían por correo electrónico al equipo de ANTEBIC para responder a su solicitud. El envío se realiza a través de Resend, Inc. (proveedor de correo electrónico con sede en EE. UU.). Esta web no guarda los datos en ninguna base de datos. No introduzca información confidencial ni documentos reales.",
      },
      {
        title: "Demostración del panel",
        text: "La demostración de ANTEBIC Operations funciona con datos ficticios. Los cambios que realice se guardan únicamente en el almacenamiento local de su navegador y puede eliminarlos desde la propia demo.",
      },
      {
        title: "Cookies y terceros",
        text: "Este sitio no utiliza cookies de analítica ni publicidad y no carga scripts ni fuentes de terceros. Las fuentes tipográficas se sirven desde el propio sitio.",
      },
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
