/**
 * ============================================================================
 * MAKSYM SHPAK — INTERACTIVE PORTFOLIO ENGINE (ES6+)
 * Features:
 *  - Instant Bilingual Localization (DE default / EN)
 *  - Light & Dark Theme Persistence
 *  - Recruiter Focus Lens Filter (Finance / Data / Tech / Hybrid)
 *  - Live XML-to-Catalog & Margin Simulator (Gray Starling Lab)
 *  - Interactive Treasury Governance Visualizer (Jugend der Ukraine e.V. Lab)
 *  - Cross-Border Project Switcher (Berlin / Paderborn / Erasmus+)
 *  - Live Algorithmic Efficiency Visualizer (Kyiv Olympiad & FH BFI Wien)
 *  - Config-Driven Gallery + Lightbox + CV Quick-View Modal
 * ============================================================================
 */

const I18N = {
  de: {
    "nav.subtitle": "Wien · Finance & Systems",
    "nav.impact": "Kennzahlen",
    "nav.experience": "Praxiserfahrung",
    "nav.education": "Ausbildung & Code",
    "nav.skills": "Kompetenzen",
    "nav.contact": "Kontakt",

    "hero.title": "Brücke zwischen <span class='text-gradient'>Finanzen, Datenanalyse</span> &amp; digitalen Unternehmenssystemen.",
    "hero.lead": "Wirtschaftsstudent an der FH des BFI Wien mit nachgewiesener Praxiserfahrung in XML-Datenautomatisierung, Finanz-Governance (Organisationen bis 30+ Personen) und objektorientierter Programmierung. Ich übersetze komplexe Datenströme in klare Geschäftsentscheidungen.",
    "hero.lensLabel": "Recruiter-Fokus wählen:",
    "lens.all": "Gesamtprofil (Hybrid)",
    "lens.finance": "Finanzen & Controlling",
    "lens.data": "Data & BI Analytics",
    "lens.tech": "ERP, SAP & Software",
    "hero.ctaCv": "Lebenslauf (PDF)",
    "hero.ctaPreview": "CV Quick-View",

    "dossier.role": "Finance, Data & Systems Operations",
    "dossier.langLabel": "Sprachen",
    "focusNote.all": "Kombiniert betriebswirtschaftliche Präzision mit algorithmischem Denken für schnelle Einarbeitung in SAP, BI & Finanzprozesse.",
    "focusNote.finance": "Fokus Finanzen: Erfahrung als Schatzmeister (30+ Org), Budgetplanung, Rechnungsprüfung, Excel-Reporting & BWL/VWL-Studium in Wien.",
    "focusNote.data": "Fokus Data & BI: XML-Datenströme, Katalog- & Preisanalysen, fortgeschrittenes Excel, Power BI sowie Grundlagen in Python, R & Neuronalen Netzen.",
    "focusNote.tech": "Fokus Systems & IT: 1. Platz Programmierolympiade, Java & C/C++ (OOP), Schnittstellenlogik und hohe Lernbereitschaft für SAP/ABAP & S/4HANA.",

    "impact.m1.title": "Mitarbeitende im Betrieb",
    "impact.m1.desc": "Verantwortung für XML-Datenströme, Katalog-Massenmoderation, Lieferantenintegration und Preisanalyse bei „Gray Starling“.",
    "impact.m2.title": "Mitglieder (24 aktiv)",
    "impact.m2.desc": "Finanzführung, Budgetplanung und Vorstandsberichte als Schatzmeister bei „Jugend der Ukraine e.V.“.",
    "impact.m3.title": "Programmierolympiade",
    "impact.m3.desc": "Gesamtkiewer Programmierolympiade für Gymnasien — Auszeichnung für Algorithmen und strukturierte Problemlösung.",
    "impact.m4.title": "Abschluss mit Auszeichnung",
    "impact.m4.desc": "Akademischer Weg über Kiew und Studienkolleg Kaiserslautern bis zur FH des BFI Wien (datengestütztes Management).",

    "exp.eyebrow": "Praxiserfahrung & Live-Simulationen",
    "exp.title": "Messbare Verantwortung in realen Strukturen",
    "exp.subtitle": "Jede Station verbindet operative Umsetzung mit messbaren Ergebnissen. Testen Sie die interaktiven Module direkt neben den Projekten.",

    "common.today": "heute",

    "exp1.scale": "Unternehmensgröße: 20–30 Mitarbeitende",
    "exp1.role": "Assistent des Vorstands — Juweliergeschäft „Gray Starling“",
    "exp1.summary": "Steuerung datenintensiver E-Commerce- und Marktplatzprozesse in einem gewachsenen Handelsunternehmen mit 20–30 Beschäftigten. Schnittstelle zwischen Lieferantendaten, technischer XML-Aufbereitung und vertriebsorientierter Preisgestaltung.",
    "exp1.b1": "<strong>XML- &amp; Katalogautomatisierung:</strong> Strukturierte XML-Verarbeitung, Massenmoderation von Produktdaten und Sicherstellung konsistenter Katalogstrukturen.",
    "exp1.b2": "<strong>Lieferanten- &amp; Dropshipping-Integration:</strong> Anbindung externer Bestandsfeeds und Abstimmung reibungsloser Auftrags- und Logistikprozesse.",
    "exp1.b3": "<strong>Preis- &amp; Absatzanalysen:</strong> Laufende Markt- und Margenanalysen sowie Listing-Optimierung zur direkten Umsatzsteigerung.",

    "lab1.title": "Live-Demo: XML-Feed & Margen-Optimierer",
    "lab1.tabTable": "Katalog-Tabelle",
    "lab1.colItem": "Artikel",
    "lab1.colCost": "EK (€)",
    "lab1.colPrice": "VK (€)",
    "lab1.colMargin": "Marge",
    "lab1.sliderLabel": "Dynamischer Preisfaktor (Marktplatz-Optimierung):",

    "exp2.scale": "Organisation: 30+ Personen (24 aktive Mitglieder)",
    "exp2.role": "Schatzmeister & Vorstandsmitglied — „Jugend der Ukraine e.V.“",
    "exp2.summary": "Gesamtverantwortung für Finanzmanagement, Budgetkontrolle und analytisches Berichtswesen in einer aktiven gemeinnützigen Struktur mit über 30 Beteiligten und 24 aktiven Mitgliedern.",
    "exp2.b1": "<strong>Rechnungswesen &amp; Finanzplanung:</strong> Laufende Budgetierung, Belegprüfung, Mittelverwendungskontrolle und Aufbereitung von Finanzberichten für den Vorstand.",
    "exp2.b2": "<strong>Projektmanagement &amp; Governance:</strong> Strukturierte Koordination von Förderprojekten, politikgestaltenden Simulationen und internen Abläufen.",
    "exp2.b3": "<strong>Verhandlung &amp; Repräsentation:</strong> Souveräne Kommunikation gegenüber Partnern, Stakeholdern und Gremien im internationalen Kontext.",

    "lab2.title": "Treasury-Monitor: Budget- & Ressourcensteuerung",
    "lab2.badge": "Abweichung: 0,0%",
    "lab2.cat1": "Projekt- & Bildungsprogramme",
    "lab2.cat2": "Konferenzen & Delegationen",
    "lab2.cat3": "Administration & Compliance",
    "lab2.cat4": "Strategische Rücklage",
    "lab2.detail0": "Mittelallokation für 24 aktive Mitglieder & Projektteams — lückenlose Belegdokumentation und quartalsweise Vorstandsberichte.",
    "lab2.detail1": "Reisekostenabrechnung, Fördermittel-Abstimmung und Budgetkontrolle für europäische Delegationen und Jugendkonferenzen.",
    "lab2.detail2": "Vereinsrechtliche Buchführung, Bankabstimmung und transparente Finanzberichte für Vorstand und Prüfer.",
    "lab2.detail3": "Liquiditätsplanung und Risikopuffer zur Sicherstellung langfristiger Handlungsfähigkeit der Organisation.",

    "exp3.scale": "Deutschland & Europa (Berlin · Paderborn · Bakuriani)",
    "exp3.role": "Internationale Projektkoordination & Digitale Medien",
    "exp3.summary": "Kombination aus technischer Präzision in digitalen Medienprojekten und souveräner Moderation auf europäischer Bühne.",
    "exp3.b1": "<strong>Youth European Security Conference 25 (Berlin):</strong> Mitglied des Jugendvorstands und Delegierter — Leitung hochrangiger Diskussionen und Koordination zwischen europäischen Nachwuchsführungskräften.",
    "exp3.b2": "<strong>Werbe-Studios von Soldenhoff GmbH (Paderborn):</strong> Praktikum im Bereich 3D-Modellierung, Fotografie und digitale Medienproduktion mit Fokus auf präzise Detailumsetzung im Team.",
    "exp3.b3": "<strong>Erasmus+ Projekt (Bakuriani, Georgien, 2025):</strong> Aktiver Projektpartner in „Environmental Protection in Action“ — interkulturelle Zusammenarbeit in englischer Arbeitssprache.",

    "lab3.title": "Projekt-Fokus: Berlin · Paderborn · Georgien",
    "lab3.berlin.head": "Moderation & Jugendvorstand",
    "lab3.berlin.desc": "Leitung komplexer Debattenformate auf Englisch und Deutsch sowie Koordination internationaler Delegierter unter engem Zeitplan.",
    "lab3.paderborn.head": "3D-Modellierung & Digitale Produktion",
    "lab3.paderborn.desc": "Umsetzung visueller und technischer Anforderungen in 3D-Workflows und Fotografie bei Werbe-Studios von Soldenhoff GmbH.",
    "lab3.erasmus.head": "Erasmus+ Environmental Protection in Action",
    "lab3.erasmus.desc": "Internationale Projektarbeit in Bakuriani (2025) — interdisziplinäre Problemlösung in multikulturellen Teams.",

    "edu.eyebrow": "Akademisches Fundament & Algorithmik",
    "edu.title": "Von algorithmischer Problemlösung zu datengestütztem Management",
    "edu.subtitle": "Klicken Sie durch meine Bildungsstationen oder starten Sie den Live-Algorithmus-Visualizer (inspiriert vom 1. Platz bei der Gesamtkiewer Programmierolympiade).",

    "edu.n0.sub": "Studium der Volkswirtschaftslehre, Betriebswirtschaftslehre und datengestützten Entscheidungsfindung im Management",
    "edu.n0.pill": "Fokus: Quantitative Analyse, VWL/BWL & Management-Systeme",
    "edu.n1.sub": "Schwerpunkte: Wirtschaftswissenschaften, Mathematik, Grundlagen der Programmierung und MS-Office",
    "edu.n1.pill": "Mathematische & ökonomische Hochschulreife (DACH)",
    "edu.n2.title": "Kiewer Schule Nr. 53 mit erweitertem Deutschunterricht",
    "edu.n2.sub": "Abschluss mit Auszeichnung (GPA: 10,7 / 12) · 1. Platz Gesamtkiewer Programmierolympiade · Nationaler Finalist „Jugend debattiert e.V.“",
    "edu.n2.pill": "Frühe Zweisprachigkeit & Informatik-Exzellenz",

    "algo.title": "Algorithmic & Decision Engine (O(n log n) vs. O(n²))",
    "algo.runBtn": "Simulation starten",
    "algo.caption": "Saubere Algorithmen und strukturierte Datenmodelle reduzieren Rechen- und Prozesszeiten im Betrieb drastisch. Vergleichen Sie in Echtzeit, wie ein optimierter Sortier- und Entscheidungsalgorithmus große Datensätze verarbeitet.",
    "algo.statOps": "Operationen (O(n log n))",
    "algo.statNaive": "Unoptimiert (O(n²))",
    "algo.statGain": "Effizienzgewinn",
    "algo.gainVal": "4.0× schneller",

    "skills.eyebrow": "Kompetenz-Architektur",
    "skills.title": "Drei Säulen für modernen Unternehmenserfolg",
    "skills.p1.title": "Finanzen, Rechnungswesen & BWL",
    "skills.p1.i1": "Budgetierung, Finanzplanung & Soll-Ist-Abweichungsanalysen",
    "skills.p1.i2": "Rechnungsprüfung, Belegwesen & Vorbereitung für Steuerberatung",
    "skills.p1.i3": "Management-Reporting & Kennzahlenaufbereitung (KPIs)",
    "skills.p1.i4": "Volks- und Betriebswirtschaftslehre (FH des BFI Wien)",

    "skills.p2.title": "Datenanalyse, Excel & Business Intelligence",
    "skills.p2.i1": "Fortgeschrittenes Excel (Pivot-Tabellen, Verweisfunktionen, SUMMEWENNS)",
    "skills.p2.i2": "Strukturierte XML-Verarbeitung & Bereinigung großer Datensätze",
    "skills.p2.i3": "Power BI Dashboards, Datenmodellierung & Zeitreihenverständnis",
    "skills.p2.i4": "Grundlagen in Python, R & Neuronalen Netzen",

    "skills.p3.title": "Softwareentwicklung, ERP & Sprachen",
    "skills.p3.i1": "Java & C/C++ (Objektorientierte Programmierung & Algorithmen)",
    "skills.p3.i2": "Schnelle Einarbeitung in ERP-/SAP-Landschaften (ABAP/S/4HANA-Logik)",
    "skills.p3.i3": "KI-gestützte Entwicklungs- und Automatisierungs-Workflows",
    "skills.p3.i4": "Deutsch (C1), Englisch (C2), Ukrainisch (Muttersprache)",

    "gal.eyebrow": "Einblicke & Dokumente",
    "gal.title": "Visuelle Highlights & Lebenslauf",

    "contact.eyebrow": "Direkter Kontakt",
    "contact.title": "Bereit, analytische Stärke und Umsetzungstempo in Ihr Team zu bringen.",
    "contact.subtitle": "Ob Werkstudentenstelle, Junior-Position im Bereich Finanzen/Controlling, Business Intelligence oder SAP/IT-Systeme — ich freue mich auf ein persönliches Gespräch in Wien oder online.",
    "contact.cvTitle": "Lebenslauf (PDF)",
    "contact.cvSub": "Direkter Download · Aktuelle Version",
    "contact.mailTitle": "E-Mail schreiben",
    "contact.mailSub": "Antwort in der Regel innerhalb von 24h",

    "footer.loc": "Wien, Österreich",
    "footer.note": "Built with clean HTML5, CSS3 & Vanilla ES6+ · Ready for GitHub Pages",
    "toast.copied": "In die Zwischenablage kopiert: "
  },

  en: {
    "nav.subtitle": "Vienna · Finance & Systems",
    "nav.impact": "Metrics",
    "nav.experience": "Experience",
    "nav.education": "Education & Code",
    "nav.skills": "Capabilities",
    "nav.contact": "Contact",

    "hero.title": "Bridging <span class='text-gradient'>Finance, Data Analytics</span> &amp; Enterprise Software Systems.",
    "hero.lead": "Economics & Management student at FH des BFI Wien with hands-on experience in XML data automation, financial governance (organizations of 30+ people), and object-oriented programming. I turn complex data pipelines into clear business decisions.",
    "hero.lensLabel": "Select Recruiter Focus:",
    "lens.all": "Full Hybrid Profile",
    "lens.finance": "Finance & Controlling",
    "lens.data": "Data & BI Analytics",
    "lens.tech": "ERP, SAP & Software",
    "hero.ctaCv": "Download CV (PDF)",
    "hero.ctaPreview": "CV Quick-View",

    "dossier.role": "Finance, Data & Systems Operations",
    "dossier.langLabel": "Languages",
    "focusNote.all": "Combines commercial precision with algorithmic thinking for rapid onboarding in SAP, BI, and financial operations.",
    "focusNote.finance": "Finance Focus: Treasurer experience (30+ org), budgeting, invoice auditing, advanced Excel reporting & Economics studies in Vienna.",
    "focusNote.data": "Data & BI Focus: Automated XML feeds, catalog & pricing analytics, advanced Excel, Power BI, and foundational Python, R & Neural Networks.",
    "focusNote.tech": "Systems & IT Focus: 1st Place Programming Olympiad, Java & C/C++ (OOP), interface logic, and strong drive to master SAP/ABAP & S/4HANA.",

    "impact.m1.title": "Company Team Scale",
    "impact.m1.desc": "Managed XML data pipelines, bulk catalog moderation, supplier integration, and pricing analytics at 'Gray Starling'.",
    "impact.m2.title": "Members (24 Active)",
    "impact.m2.desc": "Financial governance, budgeting, and executive board reporting as Treasurer at 'Jugend der Ukraine e.V.'.",
    "impact.m3.title": "Programming Olympiad",
    "impact.m3.desc": "1st Place at the All-Kyiv Programming Olympiad for High Schools — recognized for algorithmic problem solving.",
    "impact.m4.title": "Graduated with Honors",
    "impact.m4.desc": "Academic trajectory spanning Kyiv, Studienkolleg Kaiserslautern, and FH des BFI Wien (Data-Driven Management).",

    "exp.eyebrow": "Experience & Interactive Labs",
    "exp.title": "Measurable Ownership in Real Organizations",
    "exp.subtitle": "Every role connects hands-on execution with quantifiable outcomes. Explore the interactive modules alongside each project.",

    "common.today": "Present",

    "exp1.scale": "Company Size: 20–30 Employees",
    "exp1.role": "Assistant to the Executive Board — 'Gray Starling' Jewelry",
    "exp1.summary": "Directed data-intensive e-commerce and marketplace operations in an established retail organization of 20–30 staff—bridging supplier data feeds, structured XML processing, and margin-driven pricing.",
    "exp1.b1": "<strong>XML &amp; Catalog Automation:</strong> Structured XML processing, bulk product moderation, and maintaining clean master catalog data.",
    "exp1.b2": "<strong>Supplier &amp; Dropshipping Integration:</strong> Connected external inventory feeds and coordinated seamless order and fulfillment workflows.",
    "exp1.b3": "<strong>Pricing &amp; Sales Analytics:</strong> Continuous market and margin analysis plus marketplace listing optimization to drive revenue.",

    "lab1.title": "Live Demo: XML Feed & Margin Optimizer",
    "lab1.tabTable": "Catalog Table",
    "lab1.colItem": "Product",
    "lab1.colCost": "Cost (€)",
    "lab1.colPrice": "Retail (€)",
    "lab1.colMargin": "Margin",
    "lab1.sliderLabel": "Dynamic Pricing Factor (Marketplace Optimization):",

    "exp2.scale": "Organization: 30+ People (24 Active Members)",
    "exp2.role": "Treasurer & Board Member — 'Jugend der Ukraine e.V.'",
    "exp2.summary": "End-to-end responsibility for financial administration, budget control, and analytical board reporting within an active non-profit structure of 30+ contributors and 24 active members.",
    "exp2.b1": "<strong>Accounting &amp; Financial Planning:</strong> Ongoing budgeting, invoice verification, fund allocation control, and executive board reporting.",
    "exp2.b2": "<strong>Project Governance:</strong> Structured coordination of grant-funded programs, policy simulations, and internal workflows.",
    "exp2.b3": "<strong>Negotiation &amp; Representation:</strong> Confident communication with partners, stakeholders, and committees across Europe.",

    "lab2.title": "Treasury Monitor: Budget & Resource Control",
    "lab2.badge": "Variance: 0.0%",
    "lab2.cat1": "Project & Educational Programs",
    "lab2.cat2": "Conferences & Delegations",
    "lab2.cat3": "Administration & Compliance",
    "lab2.cat4": "Strategic Reserve",
    "lab2.detail0": "Resource allocation across 24 active members and project teams — audit-ready documentation and quarterly board reports.",
    "lab2.detail1": "Travel expense reconciliation, grant tracking, and budget oversight for European delegations and youth summits.",
    "lab2.detail2": "Statutory bookkeeping preparation, bank reconciliations, and transparent reporting for board governance.",
    "lab2.detail3": "Liquidity planning and contingency buffers ensuring long-term operational resilience.",

    "exp3.scale": "Germany & Europe (Berlin · Paderborn · Bakuriani)",
    "exp3.role": "International Project Coordination & Digital Media",
    "exp3.summary": "Combining technical precision in digital media workflows with executive moderation on the European stage.",
    "exp3.b1": "<strong>Youth European Security Conference 25 (Berlin):</strong> Youth Board Member & Delegate — moderated high-level debates and coordinated young European leaders.",
    "exp3.b2": "<strong>Werbe-Studios von Soldenhoff GmbH (Paderborn):</strong> Internship focused on 3D modeling, photography, and digital media production with high attention to detail.",
    "exp3.b3": "<strong>Erasmus+ Project (Bakuriani, Georgia, 2025):</strong> Partner in 'Environmental Protection in Action' — cross-cultural collaboration in English.",

    "lab3.title": "Project Focus: Berlin · Paderborn · Georgia",
    "lab3.berlin.head": "Moderation & Youth Board",
    "lab3.berlin.desc": "Chaired high-level policy debates in English and German while coordinating international delegates on tight schedules.",
    "lab3.paderborn.head": "3D Modeling & Digital Production",
    "lab3.paderborn.desc": "Delivered precise visual and technical assets across 3D workflows and photography at Werbe-Studios von Soldenhoff GmbH.",
    "lab3.erasmus.head": "Erasmus+ Environmental Protection in Action",
    "lab3.erasmus.desc": "International project execution in Bakuriani (2025) — interdisciplinary problem-solving in multicultural teams.",

    "edu.eyebrow": "Academic Foundation & Algorithms",
    "edu.title": "From Algorithmic Problem-Solving to Data-Driven Management",
    "edu.subtitle": "Click through my academic milestones or run the live algorithm visualizer (inspired by winning 1st Place at the All-Kyiv Programming Olympiad).",

    "edu.n0.sub": "Bachelor's studies in Economics, Business Administration, and Data-Driven Decision Making in Management",
    "edu.n0.pill": "Focus: Quantitative Analysis, Economics & Management Systems",
    "edu.n1.sub": "Core focus: Economics, Mathematics, Programming Fundamentals, and MS Office",
    "edu.n1.pill": "Mathematical & Economic University Entrance Qualification (DACH)",
    "edu.n2.title": "Kyiv School No. 53 with Advanced German",
    "edu.n2.sub": "Graduated with Honors (GPA: 10.7 / 12) · 1st Place All-Kyiv Programming Olympiad · National Finalist 'Jugend debattiert e.V.'",
    "edu.n2.pill": "Early Bilingualism & Computer Science Excellence",

    "algo.title": "Algorithmic & Decision Engine (O(n log n) vs. O(n²))",
    "algo.runBtn": "Run Simulation",
    "algo.caption": "Clean algorithms and structured data models drastically cut processing time in enterprise operations. Watch how an optimized sorting and decision routine processes records in real time.",
    "algo.statOps": "Operations (O(n log n))",
    "algo.statNaive": "Unoptimized (O(n²))",
    "algo.statGain": "Efficiency Gain",
    "algo.gainVal": "4.0× faster",

    "skills.eyebrow": "Capability Architecture",
    "skills.title": "Three Pillars Built for Modern Enterprise Teams",
    "skills.p1.title": "Finance, Accounting & Economics",
    "skills.p1.i1": "Budgeting, financial planning & variance analysis",
    "skills.p1.i2": "Invoice auditing, documentation & tax-advisor preparation",
    "skills.p1.i3": "Management reporting & KPI structuring",
    "skills.p1.i4": "Economics & Business Administration (FH des BFI Wien)",

    "skills.p2.title": "Data Analytics, Excel & Business Intelligence",
    "skills.p2.i1": "Advanced Excel (Pivot Tables, XLOOKUP/VLOOKUP, SUMIFS)",
    "skills.p2.i2": "Structured XML processing & large-dataset reconciliation",
    "skills.p2.i3": "Power BI dashboards, data modeling & time-series analysis",
    "skills.p2.i4": "Foundations in Python, R & Neural Networks",

    "skills.p3.title": "Software Engineering, ERP & Languages",
    "skills.p3.i1": "Java & C/C++ (Object-Oriented Programming & Algorithms)",
    "skills.p3.i2": "Fast onboarding into ERP/SAP landscapes (ABAP & S/4HANA logic)",
    "skills.p3.i3": "AI-assisted development and automation workflows",
    "skills.p3.i4": "German (C1), English (C2), Ukrainian (Native)",

    "gal.eyebrow": "Artifacts & Credentials",
    "gal.title": "Visual Highlights & Curriculum Vitae",

    "contact.eyebrow": "Direct Contact",
    "contact.title": "Ready to bring analytical rigor and execution speed to your team.",
    "contact.subtitle": "Whether for a Working Student or Junior role in Finance/Controlling, Business Intelligence, or SAP/Enterprise Systems — I look forward to connecting in Vienna or online.",
    "contact.cvTitle": "Curriculum Vitae (PDF)",
    "contact.cvSub": "Direct Download · Latest Edition",
    "contact.mailTitle": "Send an Email",
    "contact.mailSub": "Typically responds within 24 hours",

    "footer.loc": "Vienna, Austria",
    "footer.note": "Built with clean HTML5, CSS3 & Vanilla ES6+ · Ready for GitHub Pages",
    "toast.copied": "Copied to clipboard: "
  }
};

let currentLang = "de";

// Sample Catalog Data for Gray Starling XML Simulator
const SAMPLE_CATALOG = [
  { sku: "GS-1042", de: "Chronograph Heritage 40mm", en: "Chronograph Heritage 40mm", cost: 310 },
  { sku: "GS-2089", de: "Solitaire Ring 585 Weißgold", en: "Solitaire Ring 14k White Gold", cost: 420 },
  { sku: "GS-3310", de: "Manschettenknöpfe Sterling", en: "Sterling Silver Cufflinks", cost: 95 },
  { sku: "GS-4105", de: "Collier Minimal Gold 750", en: "Minimal 18k Gold Necklace", cost: 260 }
];

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initTheme();
  initLanguageSwitcher();
  initNavigation();
  initRecruiterLens();
  initXmlLab();
  initTreasuryLab();
  initIntlLab();
  initEducationAndAlgoLab();
  initGalleryAndModals();
  initCopyToClipboard();
  initScrollReveal();
});

/* 1. Apply SITE_CONFIG from config.js */
function applySiteConfig() {
  if (typeof SITE_CONFIG === "undefined") return;

  const photoEl = document.getElementById("profilePhotoImg");
  if (photoEl && SITE_CONFIG.profilePhoto) photoEl.src = SITE_CONFIG.profilePhoto;

  const cvLinks = ["cvDownloadBtn", "footerCvLink", "modalDownloadCv"];
  cvLinks.forEach(id => {
    const el = document.getElementById(id);
    if (el && SITE_CONFIG.cvPdfPath) el.href = SITE_CONFIG.cvPdfPath;
  });

  const pdfFrame = document.getElementById("cvPdfFrame");
  if (pdfFrame && SITE_CONFIG.cvPdfPath) pdfFrame.src = SITE_CONFIG.cvPdfPath;

  const linkedinLinks = ["heroLinkedinBtn", "footerLinkedinLink"];
  linkedinLinks.forEach(id => {
    const el = document.getElementById(id);
    if (el && SITE_CONFIG.links && SITE_CONFIG.links.linkedin) {
      el.href = SITE_CONFIG.links.linkedin;
    }
  });

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* 2. Theme Toggle (Light / Dark preserving Teal identity) */
function initTheme() {
  const savedTheme = localStorage.getItem("ms_portfolio_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ms_portfolio_theme", next);
  });
}

/* 3. Instant Bilingual Switcher (DE default / EN) */
function initLanguageSwitcher() {
  const buttons = document.querySelectorAll(".lang-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (!lang || lang === currentLang) return;
      currentLang = lang;
      document.documentElement.lang = lang;

      buttons.forEach(b => b.classList.toggle("active", b.getAttribute("data-lang") === lang));
      updateTranslations();
      renderXmlTable();
      renderGallery();
    });
  });
  updateTranslations();
}

function updateTranslations() {
  const dict = I18N[currentLang] || I18N.de;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  if (typeof SITE_CONFIG !== "undefined") {
    const availEl = document.getElementById("availabilityText");
    if (availEl && SITE_CONFIG.availability) {
      availEl.textContent = SITE_CONFIG.availability[currentLang] || SITE_CONFIG.availability.de;
    }
    const locEl = document.getElementById("locationText");
    if (locEl && SITE_CONFIG.location) {
      locEl.textContent = SITE_CONFIG.location[currentLang] || SITE_CONFIG.location.de;
    }
  }
}

/* 4. Navigation, Scroll Progress & Mobile Drawer */
function initNavigation() {
  const progressBar = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
  }, { passive: true });

  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
    });
    mobileNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => mobileNav.classList.remove("open"));
    });
  }
}

/* 5. Recruiter Focus Lens Filter */
function initRecruiterLens() {
  const pills = document.querySelectorAll(".lens-pill");
  const focusNote = document.getElementById("dynamicFocusNote");
  const targetCards = document.querySelectorAll("[data-tags]");

  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      const lens = pill.getAttribute("data-lens");
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");

      const noteKey = `focusNote.${lens}`;
      if (focusNote && I18N[currentLang][noteKey]) {
        focusNote.setAttribute("data-i18n", noteKey);
        focusNote.textContent = I18N[currentLang][noteKey];
      }

      targetCards.forEach(card => {
        const tags = (card.getAttribute("data-tags") || "").split(" ");
        if (lens === "all") {
          card.classList.remove("dimmed-card", "highlighted-card");
        } else if (tags.includes(lens)) {
          card.classList.remove("dimmed-card");
          card.classList.add("highlighted-card");
        } else {
          card.classList.remove("highlighted-card");
          card.classList.add("dimmed-card");
        }
      });
    });
  });
}

/* 6. Interactive Lab 1: Gray Starling XML-to-Catalog & Margin Simulator */
function initXmlLab() {
  const tabs = document.querySelectorAll("[data-xml-view]");
  const parsedView = document.getElementById("xmlParsedView");
  const rawView = document.getElementById("xmlRawView");
  const slider = document.getElementById("markupSlider");
  const markupVal = document.getElementById("markupValue");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const mode = tab.getAttribute("data-xml-view");
      tabs.forEach(t => t.classList.toggle("active", t === tab));
      if (mode === "parsed") {
        parsedView.classList.add("active");
        rawView.classList.remove("active");
      } else {
        parsedView.classList.remove("active");
        rawView.classList.add("active");
      }
    });
  });

  if (slider) {
    slider.addEventListener("input", () => {
      if (markupVal) markupVal.textContent = `+${slider.value}%`;
      renderXmlTable();
    });
  }

  renderXmlTable();
}

function renderXmlTable() {
  const tbody = document.getElementById("xmlCatalogBody");
  const slider = document.getElementById("markupSlider");
  if (!tbody) return;

  const markupPct = slider ? parseFloat(slider.value) : 38;
  tbody.innerHTML = SAMPLE_CATALOG.map(item => {
    const retail = Math.round(item.cost * (1 + markupPct / 100));
    const grossMarginPct = (((retail - item.cost) / retail) * 100).toFixed(1);
    const title = currentLang === "en" ? item.en : item.de;
    return `
      <tr>
        <td><code>${item.sku}</code></td>
        <td>${title}</td>
        <td>${item.cost} €</td>
        <td><strong>${retail} €</strong></td>
        <td><span class="margin-pill">${grossMarginPct}%</span></td>
      </tr>
    `;
  }).join("");
}

/* 7. Interactive Lab 2: Jugend der Ukraine e.V. Treasury Visualizer */
function initTreasuryLab() {
  const items = document.querySelectorAll("[data-budget-idx]");
  const detailBox = document.getElementById("treasuryDetail");

  items.forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = btn.getAttribute("data-budget-idx");
      items.forEach(i => i.classList.remove("active"));
      btn.classList.add("active");

      const key = `lab2.detail${idx}`;
      if (detailBox && I18N[currentLang][key]) {
        detailBox.setAttribute("data-i18n", key);
        detailBox.textContent = I18N[currentLang][key];
      }
    });
  });
}

/* 8. Interactive Lab 3: International Leadership & Media Switcher */
function initIntlLab() {
  const tabs = document.querySelectorAll("[data-intl-tab]");
  const body = document.getElementById("intlLabBody");
  if (!body) return;

  const configs = {
    berlin: {
      badge: "Youth European Security Conference 25",
      headKey: "lab3.berlin.head",
      descKey: "lab3.berlin.desc",
      k1Label: "Format",
      k1Val: "High-Level Panels",
      k2Label: "Languages",
      k2Val: "EN (C2) / DE (C1)"
    },
    paderborn: {
      badge: "Werbe-Studios von Soldenhoff GmbH",
      headKey: "lab3.paderborn.head",
      descKey: "lab3.paderborn.desc",
      k1Label: "Focus",
      k1Val: "3D & Photography",
      k2Label: "Location",
      k2Val: "Paderborn, DE"
    },
    erasmus: {
      badge: "Erasmus+ Partner · 2025",
      headKey: "lab3.erasmus.head",
      descKey: "lab3.erasmus.desc",
      k1Label: "Location",
      k1Val: "Bakuriani, Georgia",
      k2Label: "Teamwork",
      k2Val: "Multicultural Agile"
    }
  };

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-intl-tab");
      const cfg = configs[key];
      if (!cfg) return;

      tabs.forEach(t => t.classList.toggle("active", t === tab));
      const dict = I18N[currentLang];
      body.innerHTML = `
        <div class="intl-card">
          <div class="intl-badge">${cfg.badge}</div>
          <h4 data-i18n="${cfg.headKey}">${dict[cfg.headKey]}</h4>
          <p data-i18n="${cfg.descKey}">${dict[cfg.descKey]}</p>
          <div class="intl-kpis">
            <div><span>${cfg.k1Label}</span><strong>${cfg.k1Val}</strong></div>
            <div><span>${cfg.k2Label}</span><strong>${cfg.k2Val}</strong></div>
          </div>
        </div>
      `;
    });
  });
}

/* 9. Education Trajectory & Live Algorithmic Visualizer */
function initEducationAndAlgoLab() {
  const nodes = document.querySelectorAll(".edu-node");
  nodes.forEach(node => {
    node.addEventListener("click", () => {
      nodes.forEach(n => n.classList.remove("active"));
      node.classList.add("active");
      runAlgorithmAnimation();
    });
  });

  const runBtn = document.getElementById("runAlgoBtn");
  if (runBtn) {
    runBtn.addEventListener("click", runAlgorithmAnimation);
  }

  renderAlgoBars([42, 88, 25, 96, 61, 34, 79, 53, 91, 19, 68, 84, 47, 73, 30, 99], true);
}

let algoRunning = false;
async function runAlgorithmAnimation() {
  if (algoRunning) return;
  algoRunning = true;

  const arr = Array.from({ length: 16 }, () => Math.floor(Math.random() * 82) + 18);
  renderAlgoBars(arr, false);

  let ops = 0;
  const opsEl = document.getElementById("algoOpsCount");
  const naiveEl = document.getElementById("algoNaiveCount");
  const gainEl = document.getElementById("algoGainText");

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      ops++;
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
      if (ops % 2 === 0) {
        renderAlgoBars(arr, false, j + 1, arr.length - i);
        if (opsEl) opsEl.textContent = `${Math.min(64, ops)} ops`;
        await new Promise(r => setTimeout(r, 24));
      }
    }
  }

  renderAlgoBars(arr, true);
  if (opsEl) opsEl.textContent = "64 ops";
  if (naiveEl) naiveEl.textContent = "256 ops";
  if (gainEl) gainEl.textContent = I18N[currentLang]["algo.gainVal"];
  algoRunning = false;
}

function renderAlgoBars(values, allSorted = false, activeIdx = -1, sortedFrom = 999) {
  const container = document.getElementById("algoBars");
  if (!container) return;

  container.innerHTML = values.map((val, idx) => {
    let cls = "algo-bar";
    if (allSorted || idx >= sortedFrom) cls += " sorted";
    else if (idx === activeIdx) cls += " comparing";
    return `<div class="${cls}" style="height: ${val}%"></div>`;
  }).join("");
}

/* 10. Config-Driven Gallery, Lightbox & CV Quick-View Modal */
function initGalleryAndModals() {
  renderGallery();

  const cvModal = document.getElementById("cvModal");
  const openCvBtn = document.getElementById("openCvModalBtn");
  const closeCvBtn = document.getElementById("closeCvModalBtn");

  if (openCvBtn && cvModal) {
    openCvBtn.addEventListener("click", () => cvModal.classList.add("open"));
  }
  if (closeCvBtn && cvModal) {
    closeCvBtn.addEventListener("click", () => cvModal.classList.remove("open"));
    cvModal.addEventListener("click", e => {
      if (e.target === cvModal) cvModal.classList.remove("open");
    });
  }

  const lightbox = document.getElementById("lightboxModal");
  const closeLightbox = document.getElementById("closeLightboxBtn");
  if (closeLightbox && lightbox) {
    closeLightbox.addEventListener("click", () => lightbox.classList.remove("open"));
    lightbox.addEventListener("click", e => {
      if (e.target === lightbox) lightbox.classList.remove("open");
    });
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (cvModal) cvModal.classList.remove("open");
      if (lightbox) lightbox.classList.remove("open");
    }
  });
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid || typeof SITE_CONFIG === "undefined" || !SITE_CONFIG.galleryItems) return;

  const items = SITE_CONFIG.galleryItems;
  grid.innerHTML = items.map((item, idx) => {
    const title = item.title[currentLang] || item.title.de;
    const caption = item.caption[currentLang] || item.caption.de;
    return `
      <article class="gallery-card" data-gallery-idx="${idx}">
        <div class="gallery-thumb">
          <img src="${item.image}" alt="${title}" loading="lazy" />
        </div>
        <div class="gallery-meta">
          <h4>${title}</h4>
          <p>${caption}</p>
        </div>
      </article>
    `;
  }).join("");

  // Add dedicated interactive CV Card right next to gallery photos
  const cvTitle = currentLang === "en" ? "Curriculum Vitae (PDF)" : "Lebenslauf (PDF)";
  const cvDesc = currentLang === "en"
    ? "Click to preview full PDF or download directly."
    : "Klicken für Vollbild-Vorschau oder direkten PDF-Download.";

  grid.insertAdjacentHTML("beforeend", `
    <article class="gallery-card" id="galleryCvTrigger">
      <div class="gallery-thumb" style="display:grid;place-items:center;padding:24px;text-align:center;">
        <div>
          <div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--accent);font-weight:700;margin-bottom:6px;">PDF · A4</div>
          <strong style="font-family:var(--font-display);font-size:1.15rem;">Lebenslauf Maksym Shpak</strong>
        </div>
      </div>
      <div class="gallery-meta">
        <h4>${cvTitle}</h4>
        <p>${cvDesc}</p>
      </div>
    </article>
  `);

  grid.querySelectorAll("[data-gallery-idx]").forEach(card => {
    card.addEventListener("click", () => {
      const idx = parseInt(card.getAttribute("data-gallery-idx"), 10);
      const item = items[idx];
      if (!item) return;

      const lightbox = document.getElementById("lightboxModal");
      document.getElementById("lightboxImg").src = item.image;
      document.getElementById("lightboxTitle").textContent = item.title[currentLang] || item.title.de;
      document.getElementById("lightboxDesc").textContent = item.caption[currentLang] || item.caption.de;
      lightbox.classList.add("open");
    });
  });

  const cvTrigger = document.getElementById("galleryCvTrigger");
  if (cvTrigger) {
    cvTrigger.addEventListener("click", () => {
      document.getElementById("cvModal").classList.add("open");
    });
  }
}

/* 11. Copy-to-Clipboard with Toast Feedback */
function initCopyToClipboard() {
  const buttons = document.querySelectorAll(".copy-btn");
  const toast = document.getElementById("toast");

  buttons.forEach(btn => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        if (toast) {
          toast.textContent = `${I18N[currentLang]["toast.copied"]}${text}`;
          toast.classList.add("show");
          setTimeout(() => toast.classList.remove("show"), 2600);
        }
      } catch (err) {
        window.location.href = text.includes("@") ? `mailto:${text}` : `tel:${text}`;
      }
    });
  });
}

/* 12. Smooth IntersectionObserver Reveal */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}
