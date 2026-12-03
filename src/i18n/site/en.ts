import type { SiteDictionary } from "./es";

/** Corporate website copy — English. Must mirror the shape of es.ts. */
const en: SiteDictionary = {
  meta: {
    siteTitle: "ANTEBIC — Technology & Business Systems",
    home: {
      title: "ANTEBIC — Administrative process and B2B invoicing management",
      description:
        "ANTEBIC organises documentation, detects issues and prepares invoice follow-up for industrial maintenance and technical service companies that work with large clients.",
    },
    solutions: {
      title: "Solutions — Document management and B2B invoice control | ANTEBIC",
      description:
        "Document management, B2B invoice control, issue detection, acceptance follow-up and administrative process organisation, always with human oversight.",
    },
    howItWorks: {
      title: "How it works — Our working process | ANTEBIC",
      description:
        "We analyse how your company works, identify problem areas, organise documentation, log issues, prepare follow-ups and measure results.",
    },
    demo: {
      title: "Demo — ANTEBIC Operations panel | ANTEBIC",
      description:
        "Discover ANTEBIC Operations, the operations panel we use to organise invoices, documentation, issues and follow-ups. Demo with fictitious data.",
    },
    contact: {
      title: "Contact — Request a consultation | ANTEBIC",
      description: "Tell us how you currently manage invoicing and documentation with large clients. We will assess whether ANTEBIC is a good fit.",
    },
    privacy: {
      title: "Privacy and prototype status | ANTEBIC",
      description: "Information about data handling in this preliminary version of the ANTEBIC website.",
    },
    pilot: {
      title: "Service pilot — Start with a limited scope | ANTEBIC",
      description: "A scoped pilot to check whether ANTEBIC fits your company: scope in writing, human oversight and a joint review of results. What it includes and what it does not.",
    },
    cookies: {
      title: "Cookie policy | ANTEBIC",
      description: "This website does not use cookies. Information about the demo's local storage.",
    },
    legal: {
      title: "Legal notice | ANTEBIC",
      description: "Identification details of the owner of the ANTEBIC website and terms of use.",
    },
  },

  common: {
    skipToContent: "Skip to content",
    language: "Language",
    menu: "Menu",
    close: "Close",
    demoData: "Fictitious demo data",
    prototypeBadge: "Preview version",
    learnMore: "Learn more",
    available: "Available",
    inDevelopment: "In development",
  },

  nav: {
    home: "Home",
    solutions: "Solutions",
    howItWorks: "How it works",
    pilot: "Pilot",
    demo: "Demo",
    contact: "Contact",
    cta: "Request a consultation",
    openDemo: "Open the demo",
  },

  home: {
    hero: {
      title: "Your business. Better connected.",
      subtitle: "We turn complex business processes into clearer, better organised and more efficient operations.",
      primary: "Discover ANTEBIC",
      secondary: "Request a consultation",
      strip: ["Document|management", "Invoicing|control", "Issue|detection", "Administrative|follow-up", "Process|organisation"],
      stripLabel: "Services",
    },
    problems: {
      eyebrow: "The problem",
      title: "Invoicing large clients rarely fails because of the work. It fails on the details.",
      intro:
        "Industrial maintenance, electrical installation, industrial refrigeration and technical service companies deliver the work, yet the invoice gets stuck in administrative processes that drain time and attention.",
      items: [
        { title: "Incomplete documentation", text: "A missing signed work report, delivery note or receipt, and the file cannot move forward." },
        { title: "Wrong purchase order references", text: "A wrong or missing PO number is enough for the invoice not to be processed." },
        { title: "Pending work reports", text: "Finished jobs whose paperwork is still to be collected, signed or sent." },
        { title: "Rejected invoices", text: "Rejections that force you to correct, resubmit and restart the whole cycle." },
        { title: "Administrative issues", text: "Discrepancies in amounts, tax details or cost centres that nobody owns." },
        { title: "Acceptance without follow-up", text: "Submitted invoices with no clear status and no defined next action." },
        { title: "Scattered channels and portals", text: "Each client has its own portal, format and contact person. Information ends up fragmented." },
      ],
    },
    how: {
      eyebrow: "How it works",
      title: "A managed service, backed by our own system.",
      intro:
        "ANTEBIC combines a team that manages your administrative processes with an operations panel where every invoice, document and issue has a status and an owner.",
      steps: [
        { title: "We receive and register", text: "Each invoice and its documents go into a single file with a clear status." },
        { title: "We review and detect", text: "We check references, required documents and details before the client rejects them." },
        { title: "We correct and submit", text: "We prepare the necessary corrections and confirm them with your team before acting." },
        { title: "We follow up until acceptance", text: "We log every contact, schedule the next one and keep the status up to date." },
      ],
      cta: "See the full process",
    },
    benefits: {
      eyebrow: "Operational benefits",
      title: "What changes day to day.",
      items: [
        { title: "Visibility of every file", text: "Know the status of each invoice and what is missing for it to move forward." },
        { title: "Less repeated work", text: "Issues are logged once, with their cause and next action." },
        { title: "A single point of control", text: "Information from different clients and portals organised under the same criteria." },
        { title: "Decisions with human oversight", text: "Nothing is sent or corrected without review. Technology organises; people decide." },
        { title: "Dated follow-up", text: "Every submitted invoice has a last contact and a next follow-up date." },
        { title: "A basis for improvement", text: "Data on issue types and resolution times to fix problems at their source." },
      ],
    },
    panel: {
      eyebrow: "Operations panel",
      title: "ANTEBIC Operations",
      text: "The panel where we organise invoices, documentation, issues and follow-ups. Every change is recorded in the file history.",
      bullets: [
        "Clear statuses for every invoice",
        "Documentation linked to each file",
        "Issue log with owner and next action",
        "Acceptance follow-up with dates",
      ],
      cta: "Explore the demo",
      note: "The demo uses fictitious data only.",
    },
    method: {
      eyebrow: "Our method",
      title: "The principles we work by.",
      items: [
        { title: "Understand first", text: "Before proposing changes, we analyse how your company works today and with which clients." },
        { title: "Order before automation", text: "Automating a messy process only speeds up the mess. We structure first." },
        { title: "Human oversight", text: "Every correction and every relevant communication is reviewed before it is carried out." },
        { title: "Transparency", text: "You see what we see: statuses, issues, history and next actions." },
        { title: "Measure to improve", text: "We agree with you which indicators matter and review them regularly." },
      ],
    },
    cta: {
      title: "Let’s talk about how you handle invoicing today.",
      text: "A first conversation to understand your situation and assess whether ANTEBIC can help. No commitment.",
      primary: "Request a consultation",
      secondary: "See the demo",
    },
  },

  solutions: {
    eyebrow: "Solutions",
    title: "Services to organise, control and follow up your administrative processes.",
    intro:
      "We start where most time is lost: documentation and invoicing with large clients. Every service is delivered with human oversight and supported by the ANTEBIC Operations panel.",
    includesLabel: "Includes",
    services: [
      {
        id: "documental",
        title: "Document management",
        summary: "Every invoice with its complete file: purchase order, work reports, delivery notes and receipts.",
        includes: ["Documents classified by type and file", "Tracking of pending and validated documents", "Document rules per client"],
        status: "available",
      },
      {
        id: "facturacion",
        title: "B2B invoice control",
        summary: "Each invoice reviewed before submission to reduce avoidable errors.",
        includes: ["Check of PO numbers and references", "Verification of amounts and client details", "Status tracking for every invoice"],
        status: "available",
      },
      {
        id: "incidencias",
        title: "Issue detection",
        summary: "Identifying and logging the issues that block an invoice.",
        includes: ["Classification by type and priority", "Defined owner and next action", "Corrections prepared for your approval"],
        status: "available",
      },
      {
        id: "seguimiento",
        title: "Acceptance follow-up",
        summary: "Administrative follow-up of submitted invoices until their final status is known.",
        includes: ["Log of every contact made", "Scheduled next follow-up date", "Notes and pending actions"],
        status: "available",
      },
      {
        id: "procesos",
        title: "Administrative process organisation",
        summary: "A clear flow: who does what, with which documents and when.",
        includes: ["Map of the current process", "Shared statuses and criteria", "Improvement recommendations"],
        status: "available",
      },
      {
        id: "automatizacion",
        title: "Automation of repetitive tasks",
        summary: "Gradual automation of specific tasks once the process is in order. Assessed case by case and always with human oversight.",
        includes: ["Identification of candidate tasks", "Automation designed with your team", "Phased rollout"],
        status: "inDevelopment",
      },
    ],
    scope: {
      title: "What we are not",
      text: "To avoid any confusion, it is worth being clear from the start. ANTEBIC is not:",
      items: ["A bank", "A financing company", "Accounting software", "A legal debt collection agency", "A platform that guarantees invoice payment"],
    },
    audience: {
      title: "Who we work with",
      text: "Spanish companies that supply large corporations, particularly in:",
      items: ["Industrial maintenance", "Electrical installations", "Industrial refrigeration", "Technical services"],
    },
  },

  howItWorks: {
    eyebrow: "How it works",
    title: "A six-step process, from your current situation to measured results.",
    intro: "Every company works differently. That is why the service starts with an analysis and adapts to your clients, portals and volume.",
    anchorPrefix: "step-",
    doLabel: "What we do",
    outputLabel: "Outcome",
    steps: [
      {
        title: "We analyse how your company works",
        text: "We review the current workflow with your team: clients, channels, portals, document types and the people involved.",
        output: "Map of the current process",
      },
      {
        title: "We identify the problem areas",
        text: "We pinpoint where invoices get stuck: documentation, references, deadlines or communication with the client.",
        output: "Prioritised list of problems",
      },
      {
        title: "We organise the documentation",
        text: "We define which documents each client requires and link each one to its file in the panel.",
        output: "Document rules and organised files",
      },
      {
        title: "We log and classify issues",
        text: "Each issue is recorded with type, priority, owner, status and next action.",
        output: "Traceable issue log",
      },
      {
        title: "We prepare follow-ups and actions",
        text: "We prepare corrections and communications, confirm them with your team and schedule follow-ups.",
        output: "Follow-up schedule with dates",
      },
      {
        title: "We measure results",
        text: "We regularly review the agreed indicators: issues by type, resolution times and acceptance status.",
        output: "Periodic report and improvement proposals",
      },
    ],
    needs: {
      title: "What we need from your company",
      items: [
        "A contact person in your administration team",
        "An overview of the clients and channels you work with",
        "Agreed access to the necessary documentation, under the security conditions we define together",
      ],
    },
  },

  demo: {
    eyebrow: "Demo",
    title: "ANTEBIC Operations, the panel where the work happens.",
    intro:
      "An interactive demo of the operations panel. You can browse, filter, open invoices, change statuses, log issues and export data.",
    cta: "Open the demo",
    disclaimerTitle: "About this demo",
    disclaimer: [
      "All data is fictitious: companies, invoices, amounts and people.",
      "Changes are saved only in your browser and can be reset at any time.",
      "There is no connection to client portals, email or invoicing systems.",
      "Do not upload or enter real information.",
    ],
    modulesTitle: "What you can explore",
    modules: [
      { title: "Dashboard", text: "Indicators, monthly trends, status distribution and recent activity." },
      { title: "Invoices", text: "Search, filters, sorting, detail view, history and status changes." },
      { title: "Documentation", text: "Documents for each file, classification and validation." },
      { title: "Issues", text: "Logging with type, priority, owner and next action." },
      { title: "Follow-up", text: "Invoices pending acceptance, contacts and next dates." },
      { title: "Reports", text: "Metrics on issues, resolution times and activity." },
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "Request a consultation.",
    intro: "Briefly tell us how you currently handle invoicing with large clients. We will review your case and get back to you to see whether we can help.",
    nextTitle: "What happens next",
    next: ["We review the information you send us.", "We contact you for a first conversation.", "If it is a good fit, we propose an initial analysis of your process."],
    form: {
      name: "Name",
      company: "Company",
      email: "Email",
      phone: "Phone",
      optional: "optional",
      volume: "Approximate monthly invoices",
      volumePlaceholder: "Select a range",
      volumes: { lt50: "Fewer than 50", "50-200": "50 to 200", "200-500": "200 to 500", gt500: "More than 500" },
      interest: "I'm interested in",
      interests: { consulta: "A general consultation", piloto: "A service pilot", demo: "A guided demo of the panel" },
      problem: "Describe the problem",
      problemPlaceholder: "For example: rejections due to PO numbers, pending work reports, several client portals…",
      consent: "I have read the privacy information and agree to these details being used to answer my request.",
      privacyLink: "Privacy information",
      submit: "Send request",
      sending: "Sending…",
      noRealDocs: "Do not attach or include real invoices or documents in this form.",
    },
    errors: {
      required: "This field is required.",
      email: "Enter a valid email address.",
      phone: "Enter a valid phone number.",
      minProblem: "Describe the problem in at least 20 characters.",
      maxLength: "The text is too long.",
      consent: "You must agree in order to send the request.",
      generic: "The request could not be sent. Please check the details and try again.",
      summary: "Please review the highlighted fields.",
      rateLimited: "You have sent several requests in a row. Please wait a few minutes and try again.",
      delivery: "Your request could not be sent due to a technical problem. Please try again in a few minutes.",
    },
    success: {
      title: "Request received",
      text: "Thank you. We have received your request and will review it.",
      prototype:
        "Preview version: the form validates your details but is not yet connected to any mailbox or database. The request is not stored.",
      again: "Send another request",
    },
  },

  privacy: {
    eyebrow: "Privacy",
    title: "Privacy",
    updated: "Preliminary version · pending professional review",
    sections: [
      {
        title: "Status of this text",
        text: "ANTEBIC is in its launch phase. This text accurately describes how the website works today, but the final privacy policy is pending professional review and will be published before commercial activity begins.",
      },
      {
        title: "Data controller",
        text: "The controller's full identification details (name or company name, tax ID and address) will be published in the legal notice before commercial activity begins. In the meantime, you can contact ANTEBIC through the contact form.",
      },
      {
        title: "What data we process",
        text: "Only what you enter in the contact form: name, company, email, phone (optional), approximate invoice volume, reason for contact and the description of your case. We do not ask for special categories of data. The date and time of submission and the version of this text you accepted are recorded with the request. Please do not include confidential information or real documents.",
      },
      {
        title: "Purpose and legal basis",
        text: "To reply to your request and, if you ask, prepare a proposal. The legal basis is your consent when you submit the form and, at your request, pre-contractual measures (article 6.1.a and 6.1.b GDPR). You can withdraw your consent at any time.",
      },
      {
        title: "Who processes the data",
        text: "In this version the form validates the details but does not send them to any mailbox or store them in any database.",
        textConnected:
          "Form data is emailed to the ANTEBIC team. Sending is handled by Resend (Plus Five Five, Inc.), an email provider based in the USA; according to its documentation, transfers rely on the European Commission's standard contractual clauses and the EU-U.S. Data Privacy Framework. The website is hosted on Vercel. This website does not store the data in any database or share it with third parties for other purposes.",
      },
      {
        title: "How long data is kept",
        text: "According to its documentation, Resend keeps sending logs for 30 days. The email received is kept for as long as needed to handle your request; the exact period will be set in the final policy.",
      },
      {
        title: "Your rights",
        text: "You can request access, rectification, erasure, objection, restriction of processing and portability of your data, and withdraw your consent, by writing through the contact form. If you believe your rights have not been respected, you can lodge a complaint with the Spanish Data Protection Agency (aepd.es).",
      },
      {
        title: "Panel demo",
        text: "The ANTEBIC Operations demo works only with fictitious data. Your changes are stored in your browser's local storage and you can delete them from the demo itself. Do not enter real data.",
      },
      {
        title: "Cookies",
        text: "This website does not use cookies. Details are in the cookie policy.",
      },
    ],
  },


  supervision: {
    eyebrow: "Human oversight",
    title: "What the system does and what a person does.",
    intro: "ANTEBIC combines an operations panel with a team that runs it. Technology organises, alerts and records. Decisions are always made by a person.",
    systemTitle: "The system",
    system: [
      "Organises each invoice with its file and status",
      "Checks which documents are missing under each client's rules",
      "Flags upcoming follow-ups and deadlines",
      "Records every change in the history",
    ],
    personTitle: "A person on the ANTEBIC team",
    person: [
      "Reviews the documentation and decides whether it is complete",
      "Prepares corrections and validates them with your team",
      "Decides on and writes any communication with your clients",
      "Resolves issues and closes each case",
    ],
    rulesTitle: "Rules we never skip",
    rules: [
      "Nothing is sent to your clients without a person reviewing it.",
      "No invoice or document is submitted to a portal without your express authorisation.",
      "Every action is recorded with a date and an owner.",
      "Automations, when they exist, suggest; they do not decide.",
    ],
  },

  pilot: {
    eyebrow: "Service pilot",
    title: "A scoped pilot to check whether ANTEBIC fits your company.",
    intro: "Before any larger commitment, we propose working for a limited period on a specific part of your invoicing. That way both sides can assess the service using your own case.",
    cta: "Request a pilot",
    ctaSecondary: "See the demo",
    forWhoTitle: "Who it makes sense for",
    forWho: [
      "Industrial maintenance, electrical installation, industrial refrigeration or technical service companies",
      "That invoice large companies through portals or approval processes",
      "Whose invoices are delayed or rejected because of documentation or references",
      "With someone in administration who can dedicate time to the pilot",
    ],
    phasesTitle: "How the pilot works",
    phases: [
      { title: "Initial conversation", text: "You tell us about your situation and we assess together whether a pilot makes sense for your company." },
      { title: "Scope in writing", text: "We agree which clients, invoice volume, duration, indicators and terms. Everything is put in writing before we start." },
      { title: "Set-up", text: "Once the data processing agreement is signed, we configure your clients' document rules and prepare the panel with your information." },
      { title: "Supervised operation", text: "We manage the invoices in scope: we review documentation, log issues, prepare corrections and follow acceptance." },
      { title: "Joint review", text: "We go through the agreed indicators with you and decide together whether to continue, adjust the scope or stop." },
    ],
    phasesNote: "The pilot's duration, volume and pricing are set out in a written proposal tailored to each company.",
    includesTitle: "What it includes",
    includes: [
      "Analysis of the current invoicing workflow with the clients in scope",
      "Document rules defined per client",
      "Review of each invoice's documentation before submission",
      "Issue logging and follow-up with an owner and next action",
      "Follow-up of acceptance for submitted invoices",
      "Regular reviews with your team and a final report",
    ],
    excludesTitle: "What it does not include",
    excludes: [
      "Financing, advances or guaranteed payment of invoices",
      "Accounting, tax advice or tax filings",
      "Legal claims or debt collection",
      "Automatic submissions to portals or to your clients without review",
      "Access to portals or systems without your express written authorisation",
      "Promised results: indicators are measured during the pilot",
    ],
    measureTitle: "What we measure",
    measureText: "Indicators are agreed at the start. Some common ones:",
    measure: [
      "Invoices with incomplete documentation",
      "Issues by type and time to resolution",
      "Time each invoice spends in each status",
      "Accepted, rejected and pending invoices",
    ],
    measureNote: "We don't start from promised figures: we measure your situation at the start and how it evolves during the pilot.",
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "Does the pilot have a cost?", a: "Pricing is set out in the written proposal, before we start. Asking for information involves no commitment." },
      { q: "What happens to our data?", a: "Before any real documentation is processed, a data processing agreement is signed that sets out which data is used, the security measures and for how long. The public demo never uses real data." },
      { q: "Do you need access to our portals?", a: "Only if you expressly authorise it in writing, and under the conditions agreed. Nothing is submitted without your approval." },
      { q: "Does it replace our administration team?", a: "No. We work with your team: we take care of order and follow-up, and decisions are made with you." },
      { q: "What happens at the end?", a: "We review the measured indicators together. If you decide not to continue, we hand over your case information and the data is deleted as agreed." },
    ],
    teaser: {
      eyebrow: "Service pilot",
      title: "Start with a scoped pilot.",
      text: "We work for a limited period on a specific part of your invoicing. Scope, indicators and terms are agreed in writing before we start.",
      bullets: ["Scope limited to the clients you choose", "Human oversight at every step", "Joint review of results at the end"],
      primary: "Request a pilot",
      secondary: "How the pilot works",
    },
  },

  cookies: {
    eyebrow: "Legal",
    title: "Cookie policy",
    updated: "Preliminary version · pending professional review",
    sections: [
      { title: "Cookies on this website", text: "This website does not use its own or third-party cookies: there is no analytics, advertising or embedded social media. That is why no cookie banner is shown." },
      { title: "Local storage for the demo", text: "The ANTEBIC Operations demo stores its fictitious data and your changes in your browser's local storage (localStorage), only so the demo works while you use it. That data is not sent to any server. You can delete it with “Reset demo data” or from your browser settings." },
      { title: "Language", text: "The language is chosen from your browser settings and the page address (/es or /en). It is not stored in any cookie." },
      { title: "Hosting", text: "The website is hosted on Vercel. Like any web server, it may log technical request data (such as the IP address) for security and operation, without placing cookies in your browser." },
      { title: "Changes", text: "If non-essential cookies, such as analytics, are added in the future, your prior consent will be requested and this page will be updated." },
    ],
  },

  legal: {
    eyebrow: "Legal",
    title: "Legal notice",
    ownerTitle: "Website owner",
    ownerIntro: "In compliance with article 10 of Spanish Law 34/2002 on information society services and electronic commerce (LSSI-CE), the details of the owner of this website are as follows:",
    fields: { name: "Owner", nameCompany: "Company name", taxId: "Tax ID (NIF)", taxIdCompany: "Tax ID (CIF)", address: "Address", email: "Email", phone: "Phone", registry: "Registration details" },
    sections: [
      { title: "Purpose", text: "This website presents ANTEBIC's services and offers a demo of the ANTEBIC Operations panel with fictitious data. Accessing and browsing the site implies acceptance of this legal notice." },
      { title: "Use of the site", text: "Users agree to make appropriate use of the site and its content, not to enter real or confidential information in the demo, and not to use the site for unlawful purposes or in ways that harm third parties." },
      { title: "Intellectual and industrial property", text: "The texts, design, logo and code of this site belong to its owner or are used with permission. Reproduction or distribution without prior consent is not permitted, except for personal and private use." },
      { title: "Liability", text: "The owner strives to keep the information accurate and up to date but does not guarantee it is error-free or that the site is always available. The demo is illustrative and does not constitute a contracted service." },
      { title: "Data protection", text: "The processing of data sent through the contact form is described on the privacy page." },
      { title: "Applicable law", text: "This legal notice is governed by Spanish law." },
    ],
  },

  footer: {
    tagline: "Technology and systems for better connected business processes.",
    company: "Company",
    product: "Product",
    legal: "Legal",
    privacy: "Privacy",
    legalNotice: "Legal notice",
    cookies: "Cookies",
    rights: "All rights reserved.",
    prototype: "Preview version. The demo uses fictitious data.",
  },

  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved.",
    back: "Back to home",
  },

  preview: {
    window: "ANTEBIC Operations · demo",
    kpis: ["Registered invoices", "Open issues", "Pending acceptance"],
    statusTitle: "Invoice status",
    activityTitle: "Recent activity",
    activity: ["Invoice marked as submitted", "Issue logged: wrong purchase order", "Work report validated"],
    statuses: ["Accepted", "Submitted", "In review", "Issue"],
  },
};

export default en;
