(function () {
  "use strict";

  var LANGS = ["pt-br", "en", "es"];
  var THEME_KEY = "theme";
  var LANG_KEY = "brasibim-lang";
  var WHATSAPP = "https://wa.me/5521999556033";
  var EMAIL = "elias@brasidata.com";

  var I18N = {
    "pt-br": {
      htmlLang: "pt-BR",
      title: "brasiBIM — Camada aberta de informação técnica para projetos IFC/openBIM",
      description:
        "O brasiBIM, da BrasiData, transforma modelos IFC e arquivos de projeto em uma camada aberta, rastreável e consultável de informação técnica — com IFC, OntoBDC, RO-Crate, Data Package e OAuth 2.0 + PKCE.",
      ogTitle: "brasiBIM — Camada aberta de informação técnica para projetos IFC/openBIM",
      ogDescription:
        "Plataforma openBIM / InfoBIM da BrasiData. Modelos IFC e documentos de projeto em formatos abertos, com rastreabilidade e consulta — sem aprisionamento.",
      skip: "Ir para o conteúdo principal",
      brandCaption: "Plataforma openBIM",
      navLabel: "Seções",
      navProblem: "O problema",
      navCapabilities: "Recursos",
      navAudience: "Para quem",
      navEcosystem: "Ecossistema",
      navContact: "Contato",
      languageLabel: "Idioma",
      themeAuto: "Alternar tema (tema atual: automático)",
      themeLight: "Alternar tema (tema atual: claro)",
      themeDark: "Alternar tema (tema atual: escuro)",
      access: "Acessar",
      heroEyebrow: "Plataforma openBIM / InfoBIM da BrasiData",
      heroTitle: "Informação técnica de projeto, aberta, rastreável e consultável.",
      heroLead:
        "O brasiBIM transforma modelos IFC e arquivos soltos em uma camada de informação técnica. Usa padrões abertos — IFC, OntoBDC, RO-Crate e Data Package — e autenticação OAuth 2.0 + PKCE. A equipe consulta o projeto sem ficar presa a uma plataforma proprietária.",
      ctaDemo: "Pedir demonstração",
      ctaAccess: "Acessar brasiBIM",
      heroNote: "Engenharia. Tecnologia. Informação.",
      archCaption:
        "Fluxo: modelos IFC, documentos e OntoBDC entram no brasiBIM e saem como InfoBIM, dDock, assistente técnico e databook auditável.",
      archInputs: "Entradas do projeto",
      archIfc: "Modelos IFC",
      archDocs: "Documentos",
      archCore: "Camada openBIM na nuvem",
      archOutputs: "Saídas consultáveis",
      archAi: "Assistente técnico",
      archBook: "Databook auditável",
      problemEyebrow: "Por que brasiBIM",
      problemTitle: "Arquivos soltos e plataformas fechadas não sustentam a operação.",
      problemLead:
        "Em engenharia, construção e operação, a informação técnica costuma viver em pastas, revisões paralelas e ferramentas que não compartilham identidade, revisão nem origem. Quando o modelo IFC, o memorial e o as-built não se ligam, a equipe reconstrói o contexto a cada consulta — e a operação herda um acervo difícil de auditar.",
      problem1Title: "Arquivos sem vínculo",
      problem1Text:
        "Modelos, desenhos e documentos circulam sem uma identidade comum. Qual revisão vale? De onde veio este PDF? A resposta depende de quem ainda lembra a pasta certa.",
      problem2Title: "Conferência manual",
      problem2Text:
        "Saber se um modelo está consistente exige abrir arquivo por arquivo. Scripts e assistentes falham quando a entrada muda sem registro.",
      problem3Title: "Aprisionamento",
      problem3Text:
        "Plataformas fechadas guardam o acervo, mas exportar o projeto inteiro vira um trabalho à parte. O dado deixa de ser da equipe e passa a ser da ferramenta.",
      solutionTitle: "Padrões abertos e rastreabilidade resolvem o que a pasta e a caixa-preta não resolvem.",
      solutionText:
        "O brasiBIM parte do que já existe. Estrutura o acervo em IFC, RDF/Turtle, JSON e RO-Crate, registra proveniência e integridade, e permite consultar o projeto como informação técnica — não como uma coleção de arquivos. Se a equipe deixar a plataforma, o acervo continua legível por qualquer ferramenta que leia esses formatos.",
      capEyebrow: "Recursos principais",
      capTitle: "O que a plataforma faz com o projeto.",
      capLead:
        "Capacidades reais do brasiBIM: estruturar, verificar, consultar e integrar informação técnica em formatos que permanecem da equipe.",
      cap1Title: "Modelos IFC e federação openBIM",
      cap1Text:
        "Estruturação e consulta de modelos IFC sem depender de software proprietário de autoria. A federação openBIM permanece no padrão, não em um visualizador fechado.",
      cap2Title: "Rastreabilidade e integridade",
      cap2Text:
        "Containers de projeto em RO-Crate, com histórico e verificação criptográfica SHA-256 dos arquivos. Cada entrega pode ser conferida, não apenas armazenada.",
      cap3Title: "Assistente técnico por projeto",
      cap3Text:
        "Consultas em linguagem natural sobre o projeto, com rastreabilidade das respostas. O assistente trabalha sobre informação já estruturada — não substitui a fonte.",
      cap4Title: "Padrões abertos e API",
      cap4Text:
        "InfoBIM, OntoBDC e OAuth 2.0 + PKCE. Integração nativa com dDock na web, a CLI infobim e os fluxos que a equipe já usa.",
      cap5Title: "Governança por organização e projeto",
      cap5Text:
        "Controle de proprietários, permissões e espaço isolado por organização. Cada projeto tem fronteira clara de acesso e responsabilidade.",
      cap6Title: "Sem aprisionamento",
      cap6Text:
        "Os dados ficam em formatos abertos: IFC, RDF/Turtle, JSON e RO-Crate. Sair da plataforma não significa perder o acervo.",
      audEyebrow: "Para quem é",
      audTitle: "Quem precisa de informação técnica que se possa conferir.",
      aud1Title: "Escritórios de engenharia e construtoras",
      aud1Text:
        "Equipes BIM e openBIM que precisam federar modelos IFC, organizar o acervo e entregar informação verificável ao cliente — sem trocar todo o ambiente de autoria.",
      aud2Title: "Gestores de informação, BIM e facilities",
      aud2Text:
        "Quem precisa achar, conferir e reutilizar o acervo técnico: revisões, origem, relações entre modelo e documento, e o que de fato foi entregue.",
      aud3Title: "Proprietários e operadores de ativos",
      aud3Text:
        "Quem recebe o empreendimento e precisa operar edifícios e infraestrutura com dados que sobrevivem à entrega da obra, em formatos que continuam acessíveis.",
      ecoEyebrow: "Ecossistema aberto",
      ecoTitle: "brasiBIM no conjunto que a BrasiData desenvolve.",
      ecoLead:
        "A plataforma em nuvem se apoia em ferramenta open source, ontologia de domínio e a operação da BrasiData. Cada peça permanece identificável e substituível.",
      ecoBimRole: "Plataforma em nuvem",
      ecoInfoRole: "Ferramenta open source · infobim.org",
      ecoOntoRole: "Ontologia do domínio da construção",
      ecoDataRole: "Desenvolvimento e operação · brasidata.com.br",
      contactEyebrow: "Demonstração e contato",
      contactTitle: "Pedir demonstração ou falar com a BrasiData.",
      contactLead:
        "Conte o tipo de projeto, o acervo atual (IFC, documentos, operação) e o que precisa ficar consultável. A conversa começa pelo WhatsApp ou pelo e-mail.",
      contactWhatsApp: "Falar no WhatsApp",
      contactEmail: "Escrever para elias@brasidata.com",
      contactLogin: "Já tem acesso? Entrar em app.brasibim.com",
      footerLegal: "BrasiData — CNPJ 16.848.588/0001-78 — Rio de Janeiro, RJ",
      footerNav: "Links",
      footerCopy: "© BrasiData. brasiBIM é um produto BrasiData.",
      waText: "Olá, gostaria de pedir uma demonstração do brasiBIM.",
      mailSubject: "Demonstração brasiBIM",
    },
    en: {
      htmlLang: "en",
      title: "brasiBIM — Open technical information layer for IFC/openBIM projects",
      description:
        "brasiBIM, by BrasiData, turns IFC models and project files into an open, traceable, queryable technical information layer — with IFC, OntoBDC, RO-Crate, Data Package, and OAuth 2.0 + PKCE.",
      ogTitle: "brasiBIM — Open technical information layer for IFC/openBIM projects",
      ogDescription:
        "BrasiData’s openBIM / InfoBIM platform. IFC models and project documents in open formats, with traceability and query — without lock-in.",
      skip: "Skip to main content",
      brandCaption: "openBIM platform",
      navLabel: "Sections",
      navProblem: "The problem",
      navCapabilities: "Capabilities",
      navAudience: "Who it is for",
      navEcosystem: "Ecosystem",
      navContact: "Contact",
      languageLabel: "Language",
      themeAuto: "Toggle theme (current theme: automatic)",
      themeLight: "Toggle theme (current theme: light)",
      themeDark: "Toggle theme (current theme: dark)",
      access: "Sign in",
      heroEyebrow: "BrasiData’s openBIM / InfoBIM platform",
      heroTitle: "Open, traceable, queryable technical project information.",
      heroLead:
        "brasiBIM turns IFC models and loose project files into a technical information layer. It uses open standards — IFC, OntoBDC, RO-Crate, and Data Package — and OAuth 2.0 + PKCE authentication. Teams query the project without being locked into a proprietary platform.",
      ctaDemo: "Request a demo",
      ctaAccess: "Open brasiBIM",
      heroNote: "Engineering. Technology. Information.",
      archCaption:
        "Flow: IFC models, documents, and OntoBDC enter brasiBIM and leave as InfoBIM, dDock, a technical assistant, and an audit-ready databook.",
      archInputs: "Project inputs",
      archIfc: "IFC models",
      archDocs: "Documents",
      archCore: "Cloud openBIM layer",
      archOutputs: "Queryable outputs",
      archAi: "Technical assistant",
      archBook: "Audit-ready databook",
      problemEyebrow: "Why brasiBIM",
      problemTitle: "Loose files and closed platforms do not hold up in operation.",
      problemLead:
        "In engineering, construction, and operations, technical information usually lives in folders, parallel revisions, and tools that do not share identity, revision, or origin. When the IFC model, the specification, and the as-built set are not linked, the team rebuilds context on every query — and operations inherits an archive that is hard to audit.",
      problem1Title: "Unlinked files",
      problem1Text:
        "Models, drawings, and documents circulate without a common identity. Which revision is current? Where did this PDF come from? The answer depends on whoever still remembers the right folder.",
      problem2Title: "Manual checking",
      problem2Text:
        "Knowing whether a model is consistent means opening file after file. Scripts and assistants fail when the input changes without a record.",
      problem3Title: "Lock-in",
      problem3Text:
        "Closed platforms store the archive, but exporting the whole project becomes a project of its own. The data stops belonging to the team and starts belonging to the tool.",
      solutionTitle: "Open standards and traceability solve what folders and black boxes do not.",
      solutionText:
        "brasiBIM starts from what already exists. It structures the archive in IFC, RDF/Turtle, JSON, and RO-Crate, records provenance and integrity, and lets the team query the project as technical information — not as a pile of files. If the team leaves the platform, the archive remains readable by any tool that reads those formats.",
      capEyebrow: "Core capabilities",
      capTitle: "What the platform does with the project.",
      capLead:
        "Real brasiBIM capabilities: structure, verify, query, and integrate technical information in formats that stay with the team.",
      cap1Title: "IFC models and openBIM federation",
      cap1Text:
        "Structure and query IFC models without depending on proprietary authoring software. openBIM federation stays in the standard, not in a closed viewer.",
      cap2Title: "Traceability and integrity",
      cap2Text:
        "Project containers in RO-Crate, with history and SHA-256 cryptographic verification of files. Each delivery can be checked, not merely stored.",
      cap3Title: "Per-project technical assistant",
      cap3Text:
        "Natural-language queries about the project, with traceable answers. The assistant works on information that has already been structured — it does not replace the source.",
      cap4Title: "Open standards and API",
      cap4Text:
        "InfoBIM, OntoBDC, and OAuth 2.0 + PKCE. Native integration with dDock on the web, the infobim CLI, and the workflows the team already uses.",
      cap5Title: "Governance by organization and project",
      cap5Text:
        "Control of owners, permissions, and isolated space per organization. Each project has a clear boundary of access and responsibility.",
      cap6Title: "Zero lock-in",
      cap6Text:
        "Data stays in open formats: IFC, RDF/Turtle, JSON, and RO-Crate. Leaving the platform does not mean losing the archive.",
      audEyebrow: "Who it is for",
      audTitle: "People who need technical information they can check.",
      aud1Title: "Engineering firms and contractors",
      aud1Text:
        "BIM and openBIM teams that need to federate IFC models, organize the archive, and deliver verifiable information to the client — without replacing the authoring environment.",
      aud2Title: "Information, BIM, and facilities managers",
      aud2Text:
        "People who need to find, check, and reuse the technical archive: revisions, origin, links between model and document, and what was actually delivered.",
      aud3Title: "Asset owners and operators",
      aud3Text:
        "Those who receive the built asset and need to operate buildings and infrastructure with data that outlasts handover, in formats that remain accessible.",
      ecoEyebrow: "Open ecosystem",
      ecoTitle: "brasiBIM in the set BrasiData develops.",
      ecoLead:
        "The cloud platform rests on an open-source tool, a domain ontology, and BrasiData’s operation. Each piece stays identifiable and replaceable.",
      ecoBimRole: "Cloud platform",
      ecoInfoRole: "Open-source tool · infobim.org",
      ecoOntoRole: "Construction domain ontology",
      ecoDataRole: "Development and operations · brasidata.com.br",
      contactEyebrow: "Demo and contact",
      contactTitle: "Request a demo or talk to BrasiData.",
      contactLead:
        "Tell us the project type, the current archive (IFC, documents, operations), and what needs to become queryable. The conversation starts on WhatsApp or email.",
      contactWhatsApp: "Talk on WhatsApp",
      contactEmail: "Write to elias@brasidata.com",
      contactLogin: "Already have access? Sign in at app.brasibim.com",
      footerLegal: "BrasiData — CNPJ 16.848.588/0001-78 — Rio de Janeiro, RJ",
      footerNav: "Links",
      footerCopy: "© BrasiData. brasiBIM is a BrasiData product.",
      waText: "Hello, I would like to request a brasiBIM demo.",
      mailSubject: "brasiBIM demo",
    },
    es: {
      htmlLang: "es",
      title: "brasiBIM — Capa abierta de información técnica para proyectos IFC/openBIM",
      description:
        "brasiBIM, de BrasiData, convierte modelos IFC y archivos de proyecto en una capa abierta, trazable y consultable de información técnica — con IFC, OntoBDC, RO-Crate, Data Package y OAuth 2.0 + PKCE.",
      ogTitle: "brasiBIM — Capa abierta de información técnica para proyectos IFC/openBIM",
      ogDescription:
        "Plataforma openBIM / InfoBIM de BrasiData. Modelos IFC y documentos de proyecto en formatos abiertos, con trazabilidad y consulta — sin aprisionamiento.",
      skip: "Ir al contenido principal",
      brandCaption: "Plataforma openBIM",
      navLabel: "Secciones",
      navProblem: "El problema",
      navCapabilities: "Recursos",
      navAudience: "Para quién",
      navEcosystem: "Ecosistema",
      navContact: "Contacto",
      languageLabel: "Idioma",
      themeAuto: "Cambiar tema (tema actual: automático)",
      themeLight: "Cambiar tema (tema actual: claro)",
      themeDark: "Cambiar tema (tema actual: oscuro)",
      access: "Acceder",
      heroEyebrow: "Plataforma openBIM / InfoBIM de BrasiData",
      heroTitle: "Información técnica de proyecto, abierta, trazable y consultable.",
      heroLead:
        "brasiBIM convierte modelos IFC y archivos sueltos en una capa de información técnica. Usa estándares abiertos — IFC, OntoBDC, RO-Crate y Data Package — y autenticación OAuth 2.0 + PKCE. El equipo consulta el proyecto sin quedar atrapado en una plataforma propietaria.",
      ctaDemo: "Pedir demostración",
      ctaAccess: "Acceder a brasiBIM",
      heroNote: "Ingeniería. Tecnología. Información.",
      archCaption:
        "Flujo: modelos IFC, documentos y OntoBDC entran en brasiBIM y salen como InfoBIM, dDock, asistente técnico y databook auditable.",
      archInputs: "Entradas del proyecto",
      archIfc: "Modelos IFC",
      archDocs: "Documentos",
      archCore: "Capa openBIM en la nube",
      archOutputs: "Salidas consultables",
      archAi: "Asistente técnico",
      archBook: "Databook auditable",
      problemEyebrow: "Por qué brasiBIM",
      problemTitle: "Los archivos sueltos y las plataformas cerradas no sostienen la operación.",
      problemLead:
        "En ingeniería, construcción y operación, la información técnica suele vivir en carpetas, revisiones paralelas y herramientas que no comparten identidad, revisión ni origen. Cuando el modelo IFC, la memoria y el as-built no se vinculan, el equipo reconstruye el contexto en cada consulta — y la operación hereda un acervo difícil de auditar.",
      problem1Title: "Archivos sin vínculo",
      problem1Text:
        "Modelos, planos y documentos circulan sin una identidad común. ¿Qué revisión vale? ¿De dónde salió este PDF? La respuesta depende de quien todavía recuerde la carpeta correcta.",
      problem2Title: "Revisión manual",
      problem2Text:
        "Saber si un modelo es consistente exige abrir archivo por archivo. Los scripts y asistentes fallan cuando la entrada cambia sin registro.",
      problem3Title: "Aprisionamiento",
      problem3Text:
        "Las plataformas cerradas guardan el acervo, pero exportar el proyecto entero se convierte en un trabajo aparte. El dato deja de ser del equipo y pasa a ser de la herramienta.",
      solutionTitle: "Los estándares abiertos y la trazabilidad resuelven lo que la carpeta y la caja negra no resuelven.",
      solutionText:
        "brasiBIM parte de lo que ya existe. Estructura el acervo en IFC, RDF/Turtle, JSON y RO-Crate, registra procedencia e integridad, y permite consultar el proyecto como información técnica — no como una colección de archivos. Si el equipo deja la plataforma, el acervo sigue siendo legible por cualquier herramienta que lea esos formatos.",
      capEyebrow: "Recursos principales",
      capTitle: "Lo que la plataforma hace con el proyecto.",
      capLead:
        "Capacidades reales de brasiBIM: estructurar, verificar, consultar e integrar información técnica en formatos que permanecen con el equipo.",
      cap1Title: "Modelos IFC y federación openBIM",
      cap1Text:
        "Estructuración y consulta de modelos IFC sin depender de software propietario de autoría. La federación openBIM permanece en el estándar, no en un visor cerrado.",
      cap2Title: "Trazabilidad e integridad",
      cap2Text:
        "Contenedores de proyecto en RO-Crate, con historial y verificación criptográfica SHA-256 de los archivos. Cada entrega puede comprobarse, no solo almacenarse.",
      cap3Title: "Asistente técnico por proyecto",
      cap3Text:
        "Consultas en lenguaje natural sobre el proyecto, con trazabilidad de las respuestas. El asistente trabaja sobre información ya estructurada — no sustituye la fuente.",
      cap4Title: "Estándares abiertos y API",
      cap4Text:
        "InfoBIM, OntoBDC y OAuth 2.0 + PKCE. Integración nativa con dDock en la web, la CLI infobim y los flujos que el equipo ya usa.",
      cap5Title: "Gobernanza por organización y proyecto",
      cap5Text:
        "Control de propietarios, permisos y espacio aislado por organización. Cada proyecto tiene un límite claro de acceso y responsabilidad.",
      cap6Title: "Sin aprisionamiento",
      cap6Text:
        "Los datos quedan en formatos abiertos: IFC, RDF/Turtle, JSON y RO-Crate. Salir de la plataforma no significa perder el acervo.",
      audEyebrow: "Para quién es",
      audTitle: "Quienes necesitan información técnica que se pueda comprobar.",
      aud1Title: "Estudios de ingeniería y constructoras",
      aud1Text:
        "Equipos BIM y openBIM que necesitan federar modelos IFC, organizar el acervo y entregar información verificable al cliente — sin cambiar todo el entorno de autoría.",
      aud2Title: "Gestores de información, BIM y facilities",
      aud2Text:
        "Quienes necesitan encontrar, comprobar y reutilizar el acervo técnico: revisiones, origen, relaciones entre modelo y documento, y lo que realmente se entregó.",
      aud3Title: "Propietarios y operadores de activos",
      aud3Text:
        "Quienes reciben el emprendimiento y necesitan operar edificios e infraestructura con datos que sobreviven a la entrega de la obra, en formatos que siguen siendo accesibles.",
      ecoEyebrow: "Ecosistema abierto",
      ecoTitle: "brasiBIM en el conjunto que desarrolla BrasiData.",
      ecoLead:
        "La plataforma en la nube se apoya en una herramienta de código abierto, una ontología de dominio y la operación de BrasiData. Cada pieza permanece identificable y sustituible.",
      ecoBimRole: "Plataforma en la nube",
      ecoInfoRole: "Herramienta de código abierto · infobim.org",
      ecoOntoRole: "Ontología del dominio de la construcción",
      ecoDataRole: "Desarrollo y operación · brasidata.com.br",
      contactEyebrow: "Demostración y contacto",
      contactTitle: "Pedir demostración o hablar con BrasiData.",
      contactLead:
        "Cuente el tipo de proyecto, el acervo actual (IFC, documentos, operación) y lo que necesita quedar consultable. La conversación empieza por WhatsApp o por correo.",
      contactWhatsApp: "Hablar por WhatsApp",
      contactEmail: "Escribir a elias@brasidata.com",
      contactLogin: "¿Ya tiene acceso? Entrar en app.brasibim.com",
      footerLegal: "BrasiData — CNPJ 16.848.588/0001-78 — Rio de Janeiro, RJ",
      footerNav: "Enlaces",
      footerCopy: "© BrasiData. brasiBIM es un producto BrasiData.",
      waText: "Hola, me gustaría pedir una demostración de brasiBIM.",
      mailSubject: "Demostración brasiBIM",
    },
  };

  function readStored(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function writeStored(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* ignore quota / private mode */
    }
  }

  function detectLanguage() {
    var stored = readStored(LANG_KEY);
    if (LANGS.indexOf(stored) !== -1) return stored;
    var list =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i] || "").toLowerCase();
      if (code.indexOf("pt") === 0) return "pt-br";
      if (code.indexOf("es") === 0) return "es";
      if (code.indexOf("en") === 0) return "en";
    }
    return "pt-br";
  }

  function currentTheme() {
    var stored = readStored(THEME_KEY);
    if (stored === "light" || stored === "dark" || stored === "auto") return stored;
    return "auto";
  }

  function resolvedTheme(mode) {
    if (mode === "light" || mode === "dark") return mode;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(mode) {
    if (mode !== "light" && mode !== "dark" && mode !== "auto") mode = "auto";
    document.documentElement.setAttribute("data-theme", mode);
    writeStored(THEME_KEY, mode);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", resolvedTheme(mode) === "dark" ? "#090d0a" : "#f5f7f5");
  }

  function cycleTheme() {
    var mode = currentTheme();
    if (mode === "auto") applyTheme("light");
    else if (mode === "light") applyTheme("dark");
    else applyTheme("auto");
  }

  function setMeta(selector, attr, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function applyLanguage(lang) {
    if (LANGS.indexOf(lang) === -1) lang = "pt-br";
    var t = I18N[lang];
    document.documentElement.lang = t.htmlLang;
    document.documentElement.setAttribute("data-lang", lang);
    document.title = t.title;
    setMeta('meta[name="description"]', "content", t.description);
    setMeta('meta[property="og:title"]', "content", t.ogTitle);
    setMeta('meta[property="og:description"]', "content", t.ogDescription);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (t[key]) el.setAttribute("aria-label", t[key]);
    });

    var select = document.getElementById("bb-language");
    if (select) select.value = lang;

    var wa = document.getElementById("whatsapp-link");
    if (wa) wa.setAttribute("href", WHATSAPP + "?text=" + encodeURIComponent(t.waText));

    var mail = document.getElementById("email-link");
    if (mail) {
      mail.setAttribute(
        "href",
        "mailto:" + EMAIL + "?subject=" + encodeURIComponent(t.mailSubject)
      );
    }

    writeStored(LANG_KEY, lang);
  }

  applyTheme(currentTheme());
  applyLanguage(detectLanguage());

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) themeBtn.addEventListener("click", cycleTheme);

  var langSelect = document.getElementById("bb-language");
  if (langSelect) {
    langSelect.addEventListener("change", function () {
      applyLanguage(langSelect.value);
    });
  }

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
    if (currentTheme() === "auto") applyTheme("auto");
  });
})();
