/** Copy in EN (default) and ES. No invented facts. */

export const translations = {
  es: {
    meta: {
      title: "Ignacio Travaglino — Coaching en Inteligencia Artificial y físico",
      description:
        "Ignacio Travaglino, coaching en inteligencia artificial y físico en Córdoba, Argentina. Acompaña a profesionales, del lado técnico al práctico, a entender y mejorar cómo usan la IA. IA aplicada, sistemas autónomos y pronóstico de series temporales. FAMAF, UNC.",
      jobTitle: "Coaching en Inteligencia Artificial y físico",
    },
    skip: "Saltar al contenido",
    nav: {
      work: "Trabajo",
      experience: "Experiencia",
      education: "Formación",
      cv: "CV",
      game: "Git",
      trader: "Trader",
      contact: "Contacto",
      langEs: "Español",
      langEn: "English",
      langGroup: "Idioma",
      primary: "Principal",
      theme: "Cambiar tema de color",
      coaching: "Coaching",
      palette: "Ir a",
    },
    hero: {
      kicker: "01  ·  Presentación",
      given: "Ignacio",
      name: "Travaglino",
      title: "Coaching en Inteligencia Artificial y físico",
      subtitle: "IA aplicada y sistemas autónomos",
      status: "Córdoba · FAMAF · construyendo en el borde",
      location: "Córdoba, Argentina",
      summary:
        "Coaching en inteligencia artificial para profesionales, del lado técnico al práctico: desde cómo funcionan los modelos, el RAG y los agentes hasta los flujos de trabajo, el prompting y la adopción en el día a día. Estudiante de Física de 4.º año en FAMAF, con experiencia en IA aplicada, sistemas autónomos y pronóstico de series temporales. Experiencia traduciendo física teórica y ecuaciones diferenciales a arquitecturas de IA de grado productivo, desplegadas en el borde, y construyendo pipelines de navegación autónoma (LiDAR y visión por computadora), agentes de datos a gran escala (RAG con modelos de pesos abiertos) y backends robustos frente a variables altamente inestables.",
      stowe:
        "Invierno 2022–23, Vermont: personal de temporada en Stowe Mountain Resort, programa Work & Travel.",
    },
    marquee: {
      a: "Modelos",
      b: "RAG",
      c: "Agentes",
      d: "Prompting",
      e: "Flujos de trabajo",
      f: "Pronóstico",
      g: "Sistemas autónomos",
    },
    coaching: {
      kicker: "Coaching en IA",
      heading: "Del lado técnico al práctico",
      intro: "Coaching para entender y mejorar cómo se usa la inteligencia artificial.",
      s1: "Modelos, RAG y agentes",
      s1b: "Cómo funcionan.",
      s2: "Flujos de trabajo y prompting",
      s2b: "La práctica, con las manos en el teclado.",
      s3: "Adopción en el día a día",
      s3b: "Que el uso se quede.",
    },
    facts: {
      kicker: "Trayectoria",
    },
    palette: {
      placeholder: "Secciones, CV, GitHub…",
      empty: "Sin resultados",
    },
    work: {
      kicker: "02  ·  Trabajo",
      heading: "Trabajo seleccionado",
      p1Index: "01",
      p1Title: "Sistema de navegación autónoma y robótica en el borde",
      p1Meta: "LiDAR · visión por computadora · Jetson Orin NX · Raspberry Pi 5 · pioneer3at",
      p1Body:
        "Diseño de un sistema completo de navegación autónoma y toma de decisiones con LiDAR y visión por computadora. Pipeline optimizado para hardware de borde con recursos limitados (Jetson Orin NX, Raspberry Pi 5). Validado en simulación robótica virtual (pioneer3at).",
      p2Index: "02",
      p2Title: "Agente RAG local y despliegue de LLM",
      p2Meta: "RAG · embeddings locales · Gemma · Qwen · LiteRT-LM",
      p2Body:
        "Asistente de preguntas y respuestas centrado en privacidad, con RAG, embeddings locales y bases de datos vectoriales. Orquestación de modelos de pesos abiertos (Gemma, Qwen, LiteRT-LM) para consultar documentación interna sin dependencia de APIs externas.",
      p3Index: "03",
      p3Title: "Motores de trading algorítmico cuantitativo",
      p3Meta: "Python · IMC Prosperity 4 · física estadística",
      p3Body:
        "Automatización en Python para sincronizar parámetros en tiempo real con APIs de datos de mercado. Modelos predictivos y algoritmos de trading para IMC Prosperity 4, con física estadística y manejo de datos estocásticos.",
      p4Index: "04",
      p4Title: "Laboratorio doméstico y administración de servidores",
      p4Meta: "Linux · Raspberry Pi 5 · SFTP / WinSCP",
      p4Body:
        "Servidor Linux 24/7 en Raspberry Pi 5. Optimizaciones a nivel de sistema operativo (asignación dinámica de RAM), seguridad y gestión remota de archivos vía SFTP/WinSCP.",
      gameTitle: "Taller de Git y GitHub",
      gameMeta: "Juego en el navegador · terminal, ramas y pull requests",
      github: "También en GitHub",
      repoChatbot: "Chatbot",
      repoChatbotMeta: "Python",
      repoFinance: "Financial-Tracker-for-compound-intrest",
      repoElectro: "ELECTRO1",
      repoPagweb: "Pagweb",
      repoPagwebMeta: "JavaScript",
      repoScraper: "scraper",
      repoScraperMeta: "Scraper diario de reseñas e incidencias de relojes Fitbit, con un panel para desarrolladores",
    },
    experience: {
      kicker: "03  ·  Experiencia",
      heading: "Experiencia",
      job1Role: "Desarrollador y arquitecto de pipelines de IA",
      job1Org: "DTA FIO (DTA Logística)",
      job1Place: "Córdoba, Argentina",
      job1Dates: "Agosto 2023 – actualidad",
      job1b1:
        "Arquitectura de pipelines de pronóstico en producción con ARIMA, Prophet y AutoGluon TimeSeries, con mitigación matemática y tratamiento de valores atípicos extremos frente a comportamientos explosivos de los datos.",
      job1b2:
        "Integración de modelos fundacionales de series temporales (Amazon Chronos) y optimización de inferencia paralela con Joblib.",
      job1b3:
        "Impulso de la plataforma Pedido Inteligente para Panificadora Veneziana S.A., procesando un volumen masivo de ventas históricas. Rediseño de la lógica de automatización semanal (cálculos a partir del domingo) y corrección de mapeos de inventario (Stock on Order → órdenes de compra).",
      job1b4:
        "Clasificador de patrones de demanda (estacional, intermitente, estable) para elegir de forma dinámica el modelo óptimo.",
      job2Role: "Personal de temporada",
      job2Org: "Stowe Mountain Resort",
      job2Place: "Stowe, Vermont, EE. UU.",
      job2Dates: "Diciembre 2022 – marzo 2023",
      job2Body:
        "Programa Work & Travel. Intercambio internacional de alta exigencia.",
    },
    education: {
      kicker: "04  ·  Formación",
      heading: "Formación, eventos y competencias",
      eduLabel: "Estudios",
      eduDegree: "Licenciatura en Física",
      eduStatus: "En curso, 4.º año. Graduación prevista: 2028.",
      eduSchool: "FAMAF, Universidad Nacional de Córdoba (UNC), Córdoba, Argentina.",
      eduFocusLabel: "Eje",
      eduFocus:
        "Modelado matemático, ecuaciones diferenciales, análisis de sistemas complejos, métodos computacionales avanzados.",
      eduCoursesLabel: "Cursos relevantes",
      eduCourses:
        "Física computacional (simulaciones numéricas de sistemas cuánticos y clásicos), Electrostática, Mecánica analítica.",
      dipDegree: "Diplomatura Universitaria en Ciencia de Datos, Inteligencia Artificial y sus Aplicaciones en Economía y Negocios",
      dipStatus: "En curso · ago. 2026 – jul. 2027",
      dipSchool: "FAMAF y Facultad de Ciencias Económicas (FCE), Universidad Nacional de Córdoba (UNC). Modalidad virtual.",
      dipFocus: "Gestión estratégica de datos, estadística y econometría, análisis multivariado, aprendizaje automático y redes neuronales profundas aplicados a economía y negocios.",
      honorsLabel: "Eventos y competencias",
      aiTitle: "U.S. AI Week Córdoba",
      aiStatus: "Asistió",
      aiMeta: "10–11 de agosto de 2026 · Centro Cultural Córdoba, Córdoba, Argentina",
      aiOrg: "Gobierno de los Estados Unidos · Carnegie Mellon University · Gobierno de la Provincia de Córdoba",
      aiBody:
        "Participante de la edición Córdoba (segunda edición; la anterior fue en Buenos Aires). Encuentro internacional de dos días sobre adopción de IA, formación y transferencia tecnológica entre sector público, universidades y empresas. El programa incluyó formación técnica a cargo de especialistas de Carnegie Mellon, feria tecnológica con empresas de EE. UU. y un taller para llevar proyectos de IA de la idea a la implementación.",
      aiPartners: "Acompañaron AmCham Argentina, UVITEC, CACEC y Córdoba Cluster.",
      aiLink: "Nota sobre el encuentro",
      imcTitle: "IMC Prosperity 4",
      imcStatus: "Participación",
      imcMeta: "Trading algorítmico",
      imcBody:
        "Competencia internacional de trading algorítmico; estrategias automatizadas de arbitraje y market-making.",
    },
    skills: {
      kicker: "05  ·  Capacidades",
      heading: "Capacidades",
      g1: "Lenguajes y núcleo",
      g1Body: "Python (Pandas, NumPy, SciKit-Learn, Joblib), SQL, Bash, C/C++ conceptual.",
      g2: "Modelado e IA",
      g2Body:
        "Modelos fundacionales (Amazon Chronos, Gemma, Qwen, LiteRT-LM), RAG, ARIMA/SARIMA, Prophet, NeuralProphet, AutoGluon.",
      g3: "Robótica y borde",
      g3Body:
        "Navegación autónoma, LiDAR, visión por computadora (YOLO), Jetson Orin NX, Raspberry Pi 5, simulación robótica.",
      g4: "Metodologías",
      g4Body:
        "Modelado de sistemas complejos, EDOs numéricas, modelos estocásticos, detección de valores atípicos, clasificación dinámica de patrones.",
      g5: "Herramientas e infraestructura",
      g5Body:
        "Git, Docker (nociones), administración de servidores Linux/Unix, WinSCP, SFTP, automatización de pipelines de datos.",
    },
    contact: {
      kicker: "06  ·  Contacto",
      heading: "Contacto",
      intro: "Córdoba, Argentina.",
      email: "Correo",
      phone: "Teléfono",
      github: "GitHub",
      linkedin: "LinkedIn",
      cv: "Currículum",
      cvHint: "Versión para lectura e impresión",
    },
    footer: {
      copy: "© Ignacio Travaglino",
      colophon:
        "Sitio estático, sin cookies ni analítica. Tipografía: Syne y Spectral. Pensado para GitHub Pages y Cloudflare Pages.",
    },
    game: {
      docTitle: "Taller de Git y GitHub — Ignacio Travaglino",
      docDescription:
        "Juego para aprender Git y GitHub: terminal simulada, commits, ramas, merge y pull requests. En inglés de forma predeterminada, con versión en español.",
      kicker: "Juego  ·  Git",
      title: "Taller de Git y GitHub",
      lede: "Siete misiones, una terminal y un grafo. Los comandos son de verdad dentro de un Git pequeño que corre en el navegador.",
    },
    trader: {
      docTitle: "Juego de mercado — Ignacio Travaglino",
      docDescription:
        "Juego diario de mercado y máquina del tiempo de portafolio, con precios reales de Yahoo Finance. Educativo, no es asesoramiento. En inglés de forma predeterminada, con español.",
      kicker: "Juego  ·  Mercados",
      title: "Apilá y corré",
      lede: "Tocá cartas. Ganale al mercado.",
      source:
        "Precios: cierres diarios ajustados por split de Yahoo Finance (adjclose). Solo nombres conocidos: faltan empresas que desaparecieron.",
    },
    cv: {
      docTitle: "CV — Ignacio Travaglino",
      print: "Descargar / imprimir PDF",
      back: "Volver al sitio",
      summaryLabel: "Perfil",
      workLabel: "Proyectos personales",
      skillsG3Body: "Navegación autónoma, LiDAR, visión por computadora (YOLO).",
      printHint: "El diálogo del sistema permite guardar como PDF (A4 o carta).",
    },
  },
  en: {
    meta: {
      title: "Ignacio Travaglino — AI Coaching & Physicist",
      description:
        "Ignacio Travaglino, AI coaching and physicist in Córdoba, Argentina. Helps professionals, from the technical side to the practical side, understand and improve how they use AI. Applied AI, autonomous systems, and time-series forecasting. FAMAF, UNC.",
      jobTitle: "AI Coaching & Physicist",
    },
    skip: "Skip to content",
    nav: {
      work: "Work",
      experience: "Experience",
      education: "Education",
      cv: "CV",
      game: "Git",
      trader: "Trader",
      contact: "Contact",
      langEs: "Español",
      langEn: "English",
      langGroup: "Language",
      primary: "Primary",
      theme: "Switch color theme",
      coaching: "Coaching",
      palette: "Jump to",
    },
    hero: {
      kicker: "01  ·  Introduction",
      given: "Ignacio",
      name: "Travaglino",
      title: "AI Coaching & Physicist",
      subtitle: "Applied AI & Autonomous Systems",
      status: "Based in Córdoba · FAMAF · building on the edge",
      location: "Córdoba, Argentina",
      summary:
        "AI coaching for professionals, from the technical side to the practical one: how models, RAG, and agents work, and how to improve hands-on workflows, prompting, and day-to-day adoption. 4th-year Physics student at FAMAF, with experience in applied AI, autonomous systems, and time-series forecasting. Experienced in translating theoretical physics and differential equations into production-grade, edge-deployed AI architectures, and in building autonomous navigation pipelines (LiDAR and computer vision), large-scale data agents (RAG using open-weight models), and robust backends for highly unstable variables.",
      stowe:
        "Winter 2022–23, Vermont: seasonal staff at Stowe Mountain Resort, Work & Travel program.",
    },
    marquee: {
      a: "Models",
      b: "RAG",
      c: "Agents",
      d: "Prompting",
      e: "Workflows",
      f: "Forecasting",
      g: "Autonomous systems",
    },
    coaching: {
      kicker: "AI Coaching",
      heading: "From the technical side to the practical one",
      intro: "Coaching to understand and improve how professionals use AI.",
      s1: "Models, RAG, and agents",
      s1b: "How they work.",
      s2: "Workflows and prompting",
      s2b: "Hands-on use.",
      s3: "Day-to-day adoption",
      s3b: "Making the practice stick.",
    },
    facts: {
      kicker: "Background",
    },
    palette: {
      placeholder: "Sections, CV, GitHub…",
      empty: "No matches",
    },
    work: {
      kicker: "02  ·  Work",
      heading: "Selected work",
      p1Index: "01",
      p1Title: "Autonomous Robotics & Edge Navigation System",
      p1Meta: "LiDAR · computer vision · Jetson Orin NX · Raspberry Pi 5 · pioneer3at",
      p1Body:
        "Designed a complete autonomous navigation and decision-making system using LiDAR + computer vision. Optimized the pipeline for constrained edge hardware (Jetson Orin NX, Raspberry Pi 5). Validated in virtual robotic simulation (pioneer3at).",
      p2Index: "02",
      p2Title: "Local RAG Data Agent & LLM Deployment",
      p2Meta: "RAG · local embeddings · Gemma · Qwen · LiteRT-LM",
      p2Body:
        "Privacy-focused QA assistant with RAG, local embeddings, and vector databases. Orchestrated open-weight models (Gemma, Qwen, LiteRT-LM) to query internal docs with no external API dependency.",
      p3Index: "03",
      p3Title: "Quantitative Algorithmic Trading Engines",
      p3Meta: "Python · IMC Prosperity 4 · statistical physics",
      p3Body:
        "Python automation to sync real-time parameters with market data APIs. Predictive models and trading algorithms for IMC Prosperity 4, using statistical physics and stochastic data handling.",
      p4Index: "04",
      p4Title: "Home Lab & Server Administration",
      p4Meta: "Linux · Raspberry Pi 5 · SFTP / WinSCP",
      p4Body:
        "24/7 Linux server on Raspberry Pi 5. OS-level optimizations (dynamic RAM allocation), security, remote file management via SFTP/WinSCP.",
      gameTitle: "Git & GitHub workshop",
      gameMeta: "Browser game · terminal, branches, and pull requests",
      github: "Also on GitHub",
      repoChatbot: "Chatbot",
      repoChatbotMeta: "Python",
      repoFinance: "Financial-Tracker-for-compound-intrest",
      repoElectro: "ELECTRO1",
      repoPagweb: "Pagweb",
      repoPagwebMeta: "JavaScript",
      repoScraper: "scraper",
      repoScraperMeta:
        "Daily Fitbit watch review/issue scraper with a developer dashboard",
    },
    experience: {
      kicker: "03  ·  Experience",
      heading: "Experience",
      job1Role: "Developer & AI Pipeline Architect",
      job1Org: "DTA FIO (DTA Logística)",
      job1Place: "Córdoba, Argentina",
      job1Dates: "August 2023 – Present",
      job1b1:
        "Architected production forecasting pipelines using ARIMA, Prophet, and AutoGluon TimeSeries, with mathematical mitigation and extreme outlier handling against explosive data behaviors.",
      job1b2:
        "Integrated foundation time-series models (Amazon Chronos) and optimized parallel inference with Joblib.",
      job1b3:
        "Spearheaded the Pedido Inteligente platform for Panificadora Veneziana S.A., processing massive historical sales data. Redesigned weekly automation logic (calculations starting Sundays) and corrected inventory mappings (Stock on Order → Purchase Orders).",
      job1b4:
        "Built a demand pattern classifier (Seasonal, Intermittent, Stable) to dynamically select the optimal model.",
      job2Role: "Seasonal Staff",
      job2Org: "Stowe Mountain Resort",
      job2Place: "Stowe, Vermont, USA",
      job2Dates: "December 2022 – March 2023",
      job2Body:
        "Work & Travel program. High-demand international exchange.",
    },
    education: {
      kicker: "04  ·  Education",
      heading: "Education, events & competitions",
      eduLabel: "Studies",
      eduDegree: "B.Sc. in Physics (Licenciatura en Física)",
      eduStatus: "Ongoing, 4th year. Expected graduation: 2028.",
      eduSchool: "FAMAF, National University of Córdoba (UNC), Córdoba, Argentina.",
      eduFocusLabel: "Core focus",
      eduFocus:
        "Mathematical Modeling, Differential Equations, Complex Systems Analysis, Advanced Computational Methods.",
      eduCoursesLabel: "Relevant coursework",
      eduCourses:
        "Computational Physics (numerical simulations of quantum/classical systems), Electrostatics, Analytical Mechanics.",
      dipDegree: "University Diploma in Data Science, Artificial Intelligence and its Applications in Economics and Business",
      dipStatus: "In progress · Aug 2026 – Jul 2027",
      dipSchool: "FAMAF and Faculty of Economic Sciences (FCE), National University of Córdoba (UNC). Online.",
      dipFocus: "Strategic data management, statistics and econometrics, multivariate analysis, machine learning and deep neural networks applied to economics and business.",
      honorsLabel: "Events and competitions",
      aiTitle: "U.S. AI Week Córdoba",
      aiStatus: "Attended",
      aiMeta: "10–11 August 2026 · Centro Cultural Córdoba, Córdoba, Argentina",
      aiOrg: "U.S. Government · Carnegie Mellon University · Government of the Province of Córdoba",
      aiBody:
        "Attended the Córdoba edition (second edition; the previous was in Buenos Aires). Two-day international meeting on AI adoption, training, and tech transfer among the public sector, universities, and companies. The program included technical training by Carnegie Mellon specialists, a tech fair with U.S. firms, and a workshop on taking AI projects from idea to implementation.",
      aiPartners: "With AmCham Argentina, UVITEC, CACEC, and Córdoba Cluster as local partners.",
      aiLink: "Event recap",
      imcTitle: "IMC Prosperity 4",
      imcStatus: "Participation",
      imcMeta: "Algorithmic trading",
      imcBody:
        "International algorithmic trading competition; automated arbitrage and market-making strategies.",
    },
    skills: {
      kicker: "05  ·  Skills",
      heading: "Skills",
      g1: "Languages & core",
      g1Body: "Python (Pandas, NumPy, SciKit-Learn, Joblib), SQL, Bash, C/C++ conceptual.",
      g2: "Modeling & AI",
      g2Body:
        "Foundation models (Amazon Chronos, Gemma, Qwen, LiteRT-LM), RAG, ARIMA/SARIMA, Prophet, NeuralProphet, AutoGluon.",
      g3: "Robotics & edge",
      g3Body:
        "Autonomous navigation, LiDAR, Computer Vision (YOLO), Jetson Orin NX, Raspberry Pi 5, robotic simulation.",
      g4: "Methodologies",
      g4Body:
        "Complex systems modeling, numerical DEs, stochastic models, outlier detection, dynamic pattern classification.",
      g5: "Tools & infra",
      g5Body:
        "Git, Docker (basics), Linux/Unix server admin, WinSCP, SFTP, data pipeline automation.",
    },
    contact: {
      kicker: "06  ·  Contact",
      heading: "Contact",
      intro: "Córdoba, Argentina.",
      email: "Email",
      phone: "Phone",
      github: "GitHub",
      linkedin: "LinkedIn",
      cv: "Curriculum vitae",
      cvHint: "Designed for reading and print",
    },
    footer: {
      copy: "© Ignacio Travaglino",
      colophon:
        "Static site, no cookies, no analytics. Type: Syne and Spectral. Built for GitHub Pages and Cloudflare Pages.",
    },
    game: {
      docTitle: "Git & GitHub workshop — Ignacio Travaglino",
      docDescription:
        "A game for learning Git and GitHub: simulated terminal, commits, branches, merge, and pull requests. English by default, with a Spanish version.",
      kicker: "Game  ·  Git",
      title: "Git & GitHub workshop",
      lede: "Seven missions, one terminal, and a graph. The commands are real inside a small Git that runs in the browser.",
    },
    trader: {
      docTitle: "Market game — Ignacio Travaglino",
      docDescription:
        "A daily market game and a portfolio time machine built from real Yahoo Finance prices. Educational, not financial advice. English by default, with Spanish.",
      kicker: "Game  ·  Markets",
      title: "Stack & race",
      lede: "Tap cards. Beat the market.",
      source:
        "Prices: Yahoo Finance split-adjusted daily closes (adjclose). Famous names only, so disappeared companies are missing.",
    },
    cv: {
      docTitle: "CV — Ignacio Travaglino",
      print: "Download / Print PDF",
      back: "Back to site",
      summaryLabel: "Profile",
      workLabel: "Hobby Projects",
      skillsG3Body: "Autonomous navigation, LiDAR, Computer Vision (YOLO).",
      printHint: "Use the system dialog to save as PDF (A4 or Letter).",
    },
  },
};
