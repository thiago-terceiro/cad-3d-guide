export type Locale = "en" | "pt-BR" | "es";

export interface TranslationDictionary {
  appTitle: string;
  appSubtitle: string;
  nav: {
    startHere: string;
    architecture: string;
    cadStudio: string;
    physicsFea: string;
    slicer: string;
    techGuide: string;
    curriculum: string;
    examplesPage: string;
    mainLabPage: string;
    languageLabel: string;
  };
  hero: {
    badge: string;
    heading: string;
    subheading: string;
    simulateBtn: string;
    simulatingBtn: string;
    resetBtn: string;
    loopStatusIdle: string;
    loopStatusRunning: string;
    loopStatusFailed: string;
    loopStatusCorrecting: string;
    loopStatusPassed: string;
    clickNodeHint: string;
    modalClose: string;
    mcpConfigTitle: string;
    cliSetupTitle: string;
    whyStageTitle: string;
    alternativesTitle: string;
    pauseBtn: string;
    resumeBtn: string;
    autoReplayBtn: string;
    speedLabel: string;
    scrubberLabel: string;
    telemetryConsoleTitle: string;
    stageInspectorTitle: string;
    openDeepDiveBtn: string;
    kpiIteration: string;
    kpiClearance: string;
    kpiSafetyFactor: string;
    kpiPrintability: string;
    telemetryReturnArc: string;
    advancedPipelineNote: string;
  };
  cad: {
    sectionTitle: string;
    sectionDesc: string;
    codePaneTitle: string;
    viewportTitle: string;
    toothCount: string;
    boreDiameter: string;
    wallThickness: string;
    filletRadius: string;
    volumeLabel: string;
    comLabel: string;
    watertightLabel: string;
    watertightPass: string;
    exportStep: string;
    exportStl: string;
    export3mf: string;
    exportHint: string;
    views: {
      iso: string;
      top: string;
      front: string;
      right: string;
    };
  };
  physics: {
    sectionTitle: string;
    sectionDesc: string;
    modeKinematics: string;
    modeFea: string;
    motorTorque: string;
    frictionCoeff: string;
    payloadMass: string;
    angularVelocity: string;
    backlashError: string;
    pytestTitle: string;
    downwardLoad: string;
    exaggeratedDeform: string;
    peakStress: string;
    maxDeflection: string;
    safetyFactor: string;
    materialComparison: string;
    yieldStrength: string;
    statusPass: string;
    statusCaution: string;
    statusFail: string;
    optionalBadge: string;
  };
  slicer: {
    sectionTitle: string;
    sectionDesc: string;
    layerScrubber: string;
    layerOf: string;
    showOverhangs: string;
    cliTitle: string;
    telemetryTitle: string;
    filamentUsed: string;
    printTime: string;
    supportVolume: string;
    overhangDefects: string;
    infillLegend: string;
    overhangLegend: string;
    optionalBadge: string;
  };
  guide: {
    sectionTitle: string;
    sectionDesc: string;
    whyWeUseIt: string;
    prosLabel: string;
    consLabel: string;
    alternativesLabel: string;
    manufacturingNote: string;
  };
  curriculum: {
    sectionTitle: string;
    sectionDesc: string;
    harnessLabel: string;
    mcpConfigTab: string;
    pythonScriptTab: string;
    systemPromptTab: string;
  };
  common: {
    copy: string;
    copied: string;
  };
  examples: {
    badge: string;
    title: string;
    subtitle: string;
    backBtn: string;
    tabListLabel: string;
    promptTab: string;
    pythonTab: string;
    promptTitle: string;
    viewportTitle: string;
    wireframe: string;
    downloadStl: string;
    items: {
      jar: { title: string; desc: string; prompt: string };
      hinge: { title: string; desc: string; prompt: string };
      organizer: { title: string; desc: string; prompt: string };
    };
    sliders: {
      jarDiameter: string;
      jarHeight: string;
      capLift: string;
      hingeAngle: string;
      hingeWidth: string;
      pinClearance: string;
      slotCount: string;
      slotUnit: string;
      orgWidth: string;
      orgHeight: string;
    };
  };
  footer: {
    title: string;
    stack: string;
  };
}

export const translations: Record<Locale, TranslationDictionary> = {
  en: {
    appTitle: "Agentic Hardware Lab",
    appSubtitle: "Zero-GUI Mechanical CAD, Physics & 3D Printing",
    nav: {
      startHere: "Start Here",
      architecture: "Loop Map",
      cadStudio: "Code-CAD",
      physicsFea: "Physics & FEA",
      slicer: "CLI Slicer",
      techGuide: "Why This Stack",
      curriculum: "Curriculum",
      examplesPage: "3D Examples",
      mainLabPage: "Hardware Lab",
      languageLabel: "Language",
    },
    hero: {
      badge: "AUTONOMOUS HARDWARE ENGINEERING",
      heading: "Agentic Hardware Lab: Zero-GUI Mechanical CAD, Physics & 3D Printing",
      subheading:
        "Design B-Rep mechanical parts, verify rigid-body kinematics & FEA stress, and slice manufacturing-ready G-code directly from Claude Code, Codex, Cursor, or Antigravity.",
      simulateBtn: "Simulate Agent Loop",
      simulatingBtn: "Running Closed Loop...",
      resetBtn: "Reset Loop",
      loopStatusIdle: "IDLE — Click Simulate Agent Loop or inspect any node",
      loopStatusRunning: "EXECUTING — Dispatching parametric intent...",
      loopStatusFailed: "GATE 3 FAIL — Gear Teeth Interference Detected (-0.42mm)",
      loopStatusCorrecting: "SELF-CORRECTING — Adjusting addendum clearance in Stage 2...",
      loopStatusPassed: "ALL GATES PASS — Ready for STEP / STL / G-Code Manufacturing",
      clickNodeHint:
        "Click any stage node to inspect MCP config, CLI setup, and engineering rationale",
      modalClose: "Close",
      mcpConfigTitle: "MCP Server Configuration",
      cliSetupTitle: "Headless CLI Setup",
      whyStageTitle: "Why This Stage Exists",
      alternativesTitle: "Alternatives & Trade-offs",
      pauseBtn: "Pause Loop",
      resumeBtn: "Resume Loop",
      autoReplayBtn: "Auto-Cycle",
      speedLabel: "Playback speed",
      scrubberLabel: "Timeline scrubber",
      telemetryConsoleTitle: "Live MCP JSON-RPC & Kernel Stream",
      stageInspectorTitle: "Active Stage Architecture & Gates",
      openDeepDiveBtn: "Inspect MCP & CLI Setup",
      kpiIteration: "Loop Convergence",
      kpiClearance: "Topological Clearance",
      kpiSafetyFactor: "FEM Safety Factor",
      kpiPrintability: "DFM Slicer Gate",
      telemetryReturnArc: "Closed-Loop Manufacturing Telemetry Return (Stage 5 → Stage 1)",
      advancedPipelineNote:
        "Everyday household prints only need Stages 1–3. Stages 4–5 (physics, stress FEA, and CLI slicing) are optional tools for gears, brackets, and robotics.",
    },
    cad: {
      sectionTitle: "Live Parametric Code-CAD Studio",
      sectionDesc:
        "Drag sliders to mutate the build123d Python script and regenerate the procedural Three.js preview mesh and orthographic inspection views in real time.",
      codePaneTitle: "planetary_gear.py (build123d)",
      viewportTitle: "3D CAD Viewport (mm)",
      toothCount: "Module / Tooth Count",
      boreDiameter: "Bore Diameter",
      wallThickness: "Wall Thickness",
      filletRadius: "Fillet Radius",
      volumeLabel: "Volume",
      comLabel: "Center of Mass",
      watertightLabel: "Watertight B-Rep",
      watertightPass: "PASS",
      exportStep: "STEP Template",
      exportStl: "Download Printable STL",
      export3mf: "3MF Template",
      exportHint:
        "Use Download Printable STL to slice & print right away. STEP / 3MF buttons download preview templates (run the Python script locally for full B-Rep STEP/3MF).",
      views: {
        iso: "Iso",
        top: "Top",
        front: "Front",
        right: "Right",
      },
    },
    physics: {
      sectionTitle: "Interactive Physics & Structural FEA Sandbox",
      sectionDesc:
        "Validate mechanical assemblies before printing: test planetary gear kinematics in headless MuJoCo/Genesis or inspect von Mises stress & deflection via CalculiX FEA.",
      modeKinematics: "Mode A: Kinematics & Robotics (MuJoCo / Genesis)",
      modeFea: "Mode B: Structural Stress FEA (FreeCAD + CalculiX)",
      motorTorque: "Motor Torque",
      frictionCoeff: "Friction Coefficient",
      payloadMass: "Payload Mass",
      angularVelocity: "Angular Velocity (rad/s)",
      backlashError: "Backlash Error (rad)",
      pytestTitle: "Headless Pytest Assertion Gate",
      downwardLoad: "Virtual Downward Load",
      exaggeratedDeform: "Exaggerated Deformation (12x)",
      peakStress: "Peak von Mises Stress",
      maxDeflection: "Max Tip Deflection",
      safetyFactor: "Safety Factor",
      materialComparison: "3D-Printable Material Yield Comparison",
      yieldStrength: "Yield",
      statusPass: "PASS",
      statusCaution: "MARGINAL",
      statusFail: "YIELD RISK",
      optionalBadge: "Optional · For Mechanical & Robotics Parts",
    },
    slicer: {
      sectionTitle: "Headless CLI Slicer & Printability Analyzer",
      sectionDesc:
        "Scrub through 240 horizontal print layers to inspect perimeter shells, gyroid infill geometry, and >45° overhang risks before running PrusaSlicer or OrcaSlicer in CI.",
      layerScrubber: "G-Code Layer Scrubber",
      layerOf: "of",
      showOverhangs: "Highlight >45° Overhangs",
      cliTitle: "Headless Slicer CLI & Parsed JSON Telemetry",
      telemetryTitle: "Printability Telemetry",
      filamentUsed: "Filament Used",
      printTime: "Est. Print Time",
      supportVolume: "Support Volume",
      overhangDefects: "Overhang Defects",
      infillLegend: "Gyroid Infill (25%)",
      overhangLegend: "Overhang >45° Warning",
      optionalBadge: "Optional · For Automated CI Pipelines",
    },
    guide: {
      sectionTitle: "Technology Deep-Dive: Why This Stack?",
      sectionDesc:
        "Understand every layer of the zero-GUI hardware pipeline—why each tool is chosen for AI coding agents, its pros and cons, and when to switch to an alternative.",
      whyWeUseIt: "Why We Use It",
      prosLabel: "Pros",
      consLabel: "Cons",
      alternativesLabel: "Alternatives & When to Switch",
      manufacturingNote: "Manufacturing Readiness",
    },
    curriculum: {
      sectionTitle: "5-Step Agentic Hardware Curriculum",
      sectionDesc:
        "Copy production-ready MCP client configs, Python CAD/physics scripts, and exact system prompts into your preferred AI coding harness.",
      harnessLabel: "Target AI Harness",
      mcpConfigTab: "MCP Config",
      pythonScriptTab: "Python Script",
      systemPromptTab: "Agent Prompt",
    },
    common: {
      copy: "Copy",
      copied: "Copied",
    },
    examples: {
      badge: "GENERAL-PURPOSE 3D CAD EXAMPLES",
      title: "Everyday Parametric 3D Printing Gallery",
      subtitle:
        "Adjust sliders to customize practical household parts right on your phone, tablet, or computer — then download a printable STL or copy the plain-English AI prompt.",
      backBtn: "Back to Hardware Lab",
      tabListLabel: "General 3D CAD examples",
      promptTab: "AI Prompt",
      pythonTab: "Python Code",
      promptTitle: "Plain-English AI Prompt",
      viewportTitle: "Interactive 3D Preview (Drag to Rotate · Pinch/Scroll to Zoom)",
      wireframe: "Wireframe",
      downloadStl: "Download Printable STL",
      items: {
        jar: {
          title: "1. Threaded Jar & Knurled Cap",
          desc: "Everyday storage jar with screw threads and easy-grip cap",
          prompt:
            "Design a 3D-printable storage jar with a screw-on knurled cap.\n- Outer diameter: {{d}} mm\n- Body height: {{h}} mm\n- Thread clearance: 0.35 mm so the cap screws smoothly on home FDM printers\n- Flat bottoms so both pieces print without supports.\nExport jar.stl and lid.stl.",
        },
        hinge: {
          title: "2. Print-in-Place Articulated Hinge",
          desc: "Zero-assembly 3-knuckle mechanism with clearance slider",
          prompt:
            "Design a print-in-place 3-knuckle hinge that works right off the print bed.\n- Total width: {{w}} mm\n- Air-gap clearance around pin: {{c}} mm so parts never fuse together\n- Current preview angle: {{a}}°\nExport print_in_place_hinge.stl with flat bottom contact.",
        },
        organizer: {
          title: "3. Modular Desk Cable Organizer",
          desc: "Customizable slotted caddy for cables, pens & tools",
          prompt:
            "Design a flat-bottom desk cable and pen organizer that needs zero supports.\n- Number of slots: {{s}}\n- Total width: {{w}} mm\n- Divider height: {{h}} mm\n- Rounded top edges so cables don't snag.\nExport desk_organizer.stl.",
        },
      },
      sliders: {
        jarDiameter: "Outer Diameter",
        jarHeight: "Container Height",
        capLift: "Exploded Cap Lift",
        hingeAngle: "Articulation Angle",
        hingeWidth: "Hinge Width",
        pinClearance: "Print-in-Place Clearance",
        slotCount: "Slot Count",
        slotUnit: "slots",
        orgWidth: "Organizer Width",
        orgHeight: "Divider Height",
      },
    },
    footer: {
      title: "Agentic Hardware Lab · Zero-to-Print AI CAD, Physics & 3D Printing",
      stack: "build123d · MuJoCo · CalculiX · PrusaSlicer / OrcaSlicer",
    },
  },
  "pt-BR": {
    appTitle: "Agentic Hardware Lab",
    appSubtitle: "CAD Mecânico Zero-GUI, Física & Impressão 3D",
    nav: {
      startHere: "Comece Aqui",
      architecture: "Mapa do Loop",
      cadStudio: "Code-CAD",
      physicsFea: "Física & FEA",
      slicer: "Slicer CLI",
      techGuide: "Por que Esta Stack",
      curriculum: "Currículo",
      examplesPage: "Exemplos 3D",
      mainLabPage: "Lab Principal",
      languageLabel: "Idioma",
    },
    hero: {
      badge: "ENGENHARIA DE HARDWARE AUTÔNOMA",
      heading: "Agentic Hardware Lab: CAD Mecânico Zero-GUI, Física & Impressão 3D",
      subheading:
        "Projete peças mecânicas B-Rep, valide cinemática e tensão FEA, e gere G-code pronto para fabricação direto do Claude Code, Codex, Cursor ou Antigravity.",
      simulateBtn: "Simular Loop do Agente",
      simulatingBtn: "Executando Loop Fechado...",
      resetBtn: "Reiniciar Loop",
      loopStatusIdle: "OCIOSO — Clique em Simular Loop ou inspecione qualquer nó",
      loopStatusRunning: "EXECUTANDO — Enviando intenção paramétrica...",
      loopStatusFailed: "FALHA NO PORTÃO 3 — Interferência nos Dentes (-0.42mm)",
      loopStatusCorrecting: "AUTOCORREÇÃO — Ajustando folga de adendo no Estágio 2...",
      loopStatusPassed: "TODOS OS PORTÕES OK — Pronto para STEP / STL / G-Code",
      clickNodeHint: "Clique em qualquer estágio para ver config MCP, CLI e justificativa técnica",
      modalClose: "Fechar",
      mcpConfigTitle: "Configuração do Servidor MCP",
      cliSetupTitle: "Instalação CLI Headless",
      whyStageTitle: "Por Que Este Estágio Existe",
      alternativesTitle: "Alternativas & Trade-offs",
      pauseBtn: "Pausar Loop",
      resumeBtn: "Retomar Loop",
      autoReplayBtn: "Ciclo Contínuo",
      speedLabel: "Velocidade de reprodução",
      scrubberLabel: "Linha do tempo do loop",
      telemetryConsoleTitle: "Stream MCP JSON-RPC & Kernel ao Vivo",
      stageInspectorTitle: "Arquitetura & Portões do Estágio Ativo",
      openDeepDiveBtn: "Inspecionar MCP & CLI",
      kpiIteration: "Convergência do Loop",
      kpiClearance: "Folga Topológica",
      kpiSafetyFactor: "Fator de Segurança FEM",
      kpiPrintability: "Portão DFM do Slicer",
      telemetryReturnArc: "Retorno de Telemetria de Manufatura (Estágio 5 → Estágio 1)",
      advancedPipelineNote:
        "Para peças comuns do dia a dia, você só precisa dos Estágios 1–3. Os Estágios 4–5 (física, tensão FEA e slicer CLI) são opcionais para engrenagens, suportes estruturais e robótica.",
    },
    cad: {
      sectionTitle: "Estúdio Code-CAD Paramétrico ao Vivo",
      sectionDesc:
        "Arraste os controles para atualizar o script Python build123d e regenerar a malha 3D de pré-visualização Three.js e as vistas ortográficas de inspeção em tempo real.",
      codePaneTitle: "planetary_gear.py (build123d)",
      viewportTitle: "Viewport CAD 3D (mm)",
      toothCount: "Módulo / Nº de Dentes",
      boreDiameter: "Diâmetro do Furo",
      wallThickness: "Espessura da Parede",
      filletRadius: "Raio de Filete",
      volumeLabel: "Volume",
      comLabel: "Centro de Massa",
      watertightLabel: "B-Rep Estanque",
      watertightPass: "PASSOU",
      exportStep: "Modelo STEP",
      exportStl: "Baixar STL Imprimível",
      export3mf: "Modelo 3MF",
      exportHint:
        "Use Baixar STL Imprimível para fatiar e imprimir na hora. Os botões STEP / 3MF baixam modelos de cabeçalho (rode o script Python localmente para STEP/3MF completos).",
      views: {
        iso: "Iso",
        top: "Topo",
        front: "Frente",
        right: "Direita",
      },
    },
    physics: {
      sectionTitle: "Sandbox Interativo de Física & FEA Estrutural",
      sectionDesc:
        "Valide conjuntos mecânicos antes de imprimir: teste cinemática planetária no MuJoCo/Genesis ou inspecione tensão von Mises no CalculiX FEA.",
      modeKinematics: "Modo A: Cinemática & Robótica (MuJoCo / Genesis)",
      modeFea: "Modo B: Tensão Estrutural FEA (FreeCAD + CalculiX)",
      motorTorque: "Torque do Motor",
      frictionCoeff: "Coeficiente de Atrito",
      payloadMass: "Massa da Carga",
      angularVelocity: "Velocidade Angular (rad/s)",
      backlashError: "Erro de Folga (rad)",
      pytestTitle: "Portão de Asserção Pytest Headless",
      downwardLoad: "Carga Vertical Virtual",
      exaggeratedDeform: "Deformação Exagerada (12x)",
      peakStress: "Tensão Pico von Mises",
      maxDeflection: "Deflexão Máxima",
      safetyFactor: "Fator de Segurança",
      materialComparison: "Comparação de Escoamento (Impressão 3D)",
      yieldStrength: "Escoamento",
      statusPass: "APROVADO",
      statusCaution: "MARGINAL",
      statusFail: "RISCO",
      optionalBadge: "Opcional · Para Peças Mecânicas e Robótica",
    },
    slicer: {
      sectionTitle: "Slicer CLI Headless & Análise de Imprimibilidade",
      sectionDesc:
        "Navegue pelas 240 camadas horizontais para inspecionar perímetros, preenchimento giroide e alertas de balanço >45° antes de rodar o PrusaSlicer/OrcaSlicer.",
      layerScrubber: "Seletor de Camada G-Code",
      layerOf: "de",
      showOverhangs: "Destacar Balanços >45°",
      cliTitle: "CLI Headless & Telemetria JSON",
      telemetryTitle: "Telemetria de Imprimibilidade",
      filamentUsed: "Filamento Usado",
      printTime: "Tempo Estimado",
      supportVolume: "Volume de Suporte",
      overhangDefects: "Defeitos de Balanço",
      infillLegend: "Preenchimento Giroide (25%)",
      overhangLegend: "Alerta de Balanço >45°",
      optionalBadge: "Opcional · Para Pipelines CI Automatizados",
    },
    guide: {
      sectionTitle: "Guia Técnico Profundo: Por Que Esta Stack?",
      sectionDesc:
        "Entenda cada camada do pipeline zero-GUI — por que cada ferramenta é escolhida para agentes de IA, seus prós, contras e alternativas.",
      whyWeUseIt: "Por Que Usamos",
      prosLabel: "Prós",
      consLabel: "Contras",
      alternativesLabel: "Alternativas & Quando Trocar",
      manufacturingNote: "Prontidão para Fabricação",
    },
    curriculum: {
      sectionTitle: "Currículo Prático em 5 Passos",
      sectionDesc:
        "Copie configurações MCP, scripts Python de CAD/física e prompts exatos para colar no seu agente de código.",
      harnessLabel: "Agente / IDE Alvo",
      mcpConfigTab: "Config MCP",
      pythonScriptTab: "Script Python",
      systemPromptTab: "Prompt do Agente",
    },
    common: {
      copy: "Copiar",
      copied: "Copiado",
    },
    examples: {
      badge: "EXEMPLOS 3D PARA O DIA A DIA",
      title: "Galeria Paramétrica de Impressão 3D",
      subtitle:
        "Ajuste os controles para personalizar peças práticas no celular, tablet ou computador — depois baixe o STL imprimível ou copie o prompt em linguagem simples.",
      backBtn: "Voltar ao Lab Principal",
      tabListLabel: "Exemplos 3D gerais",
      promptTab: "Prompt de IA",
      pythonTab: "Código Python",
      promptTitle: "Prompt Simples para IA",
      viewportTitle: "Prévia 3D Interativa (Arraste para Girar · Zoom com Pinça/Scroll)",
      wireframe: "Malha",
      downloadStl: "Baixar STL Imprimível",
      items: {
        jar: {
          title: "1. Pote com Rosca e Tampa Texturizada",
          desc: "Pote para casa com rosca fácil de imprimir e tampa aderente",
          prompt:
            "Crie um pote imprimível em 3D com tampa rosqueável texturizada.\n- Diâmetro externo: {{d}} mm\n- Altura do corpo: {{h}} mm\n- Folga da rosca: 0,35 mm para girar suavemente após impressão FDM\n- Base reta nas duas peças para imprimir sem suportes.\nExporte jar.stl e lid.stl.",
        },
        hinge: {
          title: "2. Dobradiça Articulada Print-in-Place",
          desc: "Mecanismo de 3 gomos que já sai montado da impressora",
          prompt:
            "Crie uma dobradiça print-in-place de 3 gomos pronta para uso ao sair da mesa.\n- Largura total: {{w}} mm\n- Folga de ar no pino: {{c}} mm para não grudar na impressão\n- Ângulo atual de prévia: {{a}}°\nExporte print_in_place_hinge.stl com base reta.",
        },
        organizer: {
          title: "3. Organizador Modular de Cabos",
          desc: "Suporte com divisórias para cabos, canetas e ferramentas",
          prompt:
            "Crie um organizador de cabos e canetas com base reta e zero suportes.\n- Número de divisões: {{s}}\n- Largura total: {{w}} mm\n- Altura das divisórias: {{h}} mm\n- Bordas superiores arredondadas para não enroscar cabos.\nExporte desk_organizer.stl.",
        },
      },
      sliders: {
        jarDiameter: "Diâmetro Externo",
        jarHeight: "Altura do Pote",
        capLift: "Distância da Tampa",
        hingeAngle: "Ângulo de Abertura",
        hingeWidth: "Largura da Dobradiça",
        pinClearance: "Folga Print-in-Place",
        slotCount: "Quantidade de Divisões",
        slotUnit: "divisões",
        orgWidth: "Largura do Organizador",
        orgHeight: "Altura das Divisórias",
      },
    },
    footer: {
      title: "Agentic Hardware Lab · Do Zero à Impressão 3D com IA",
      stack: "build123d · MuJoCo · CalculiX · PrusaSlicer / OrcaSlicer",
    },
  },
  es: {
    appTitle: "Agentic Hardware Lab",
    appSubtitle: "CAD Mecánico Zero-GUI, Física e Impresión 3D",
    nav: {
      startHere: "Empieza Aquí",
      architecture: "Mapa del Loop",
      cadStudio: "Code-CAD",
      physicsFea: "Física & FEA",
      slicer: "Slicer CLI",
      techGuide: "Por qué Esta Stack",
      curriculum: "Currículo",
      examplesPage: "Ejemplos 3D",
      mainLabPage: "Lab Principal",
      languageLabel: "Idioma",
    },
    hero: {
      badge: "INGENIERÍA DE HARDWARE AUTÓNOMA",
      heading: "Agentic Hardware Lab: CAD Mecánico Zero-GUI, Física e Impresión 3D",
      subheading:
        "Diseña piezas mecánicas B-Rep, verifica cinemática y estrés FEA, y genera G-code listo para fabricar desde Claude Code, Codex, Cursor o Antigravity.",
      simulateBtn: "Simular Loop del Agente",
      simulatingBtn: "Ejecutando Loop Cerrado...",
      resetBtn: "Reiniciar Loop",
      loopStatusIdle: "INACTIVO — Haz clic en Simular Loop o inspecciona cualquier nodo",
      loopStatusRunning: "EJECUTANDO — Enviando intención paramétrica...",
      loopStatusFailed: "FALLO EN PUERTA 3 — Interferencia en Dientes (-0.42mm)",
      loopStatusCorrecting: "AUTOCORRECCIÓN — Ajustando holgura de adendo en Etapa 2...",
      loopStatusPassed: "TODAS LAS PUERTAS OK — Listo para STEP / STL / G-Code",
      clickNodeHint: "Haz clic en cualquier etapa para ver config MCP, CLI y justificación técnica",
      modalClose: "Cerrar",
      mcpConfigTitle: "Configuración del Servidor MCP",
      cliSetupTitle: "Instalación CLI Headless",
      whyStageTitle: "Por Qué Existe Esta Etapa",
      alternativesTitle: "Alternativas y Trade-offs",
      pauseBtn: "Pausar Loop",
      resumeBtn: "Reanudar Loop",
      autoReplayBtn: "Ciclo Continuo",
      speedLabel: "Velocidad de reproducción",
      scrubberLabel: "Línea de tiempo del loop",
      telemetryConsoleTitle: "Stream MCP JSON-RPC y Kernel en Vivo",
      stageInspectorTitle: "Arquitectura y Puertas de la Etapa Activa",
      openDeepDiveBtn: "Inspeccionar MCP y CLI",
      kpiIteration: "Convergencia del Loop",
      kpiClearance: "Holgura Topológica",
      kpiSafetyFactor: "Factor de Seguridad FEM",
      kpiPrintability: "Puerta DFM del Slicer",
      telemetryReturnArc: "Retorno de Telemetría de Manufactura (Etapa 5 → Etapa 1)",
      advancedPipelineNote:
        "Para objetos cotidianos solo necesitas las Etapas 1–3. Las Etapas 4–5 (física, estrés FEA y slicer CLI) son opcionales para engranajes, soportes estructurales y robótica.",
    },
    cad: {
      sectionTitle: "Estudio Code-CAD Paramétrico en Vivo",
      sectionDesc:
        "Mueve los controles para actualizar el script Python build123d y regenerar la malla 3D de vista previa Three.js y vistas ortográficas de inspección en tiempo real.",
      codePaneTitle: "planetary_gear.py (build123d)",
      viewportTitle: "Viewport CAD 3D (mm)",
      toothCount: "Módulo / Nº de Dientes",
      boreDiameter: "Diámetro del Eje",
      wallThickness: "Espesor de Pared",
      filletRadius: "Radio de Redondeo",
      volumeLabel: "Volumen",
      comLabel: "Centro de Masa",
      watertightLabel: "B-Rep Estanco",
      watertightPass: "APROBADO",
      exportStep: "Plantilla STEP",
      exportStl: "Descargar STL Imprimible",
      export3mf: "Plantilla 3MF",
      exportHint:
        "Usa Descargar STL Imprimible para laminar e imprimir de inmediato. Los botones STEP / 3MF descargan plantillas de cabecera (ejecuta Python localmente para STEP/3MF completos).",
      views: {
        iso: "Iso",
        top: "Superior",
        front: "Frontal",
        right: "Derecha",
      },
    },
    physics: {
      sectionTitle: "Sandbox Interactivo de Física y FEA Estructural",
      sectionDesc:
        "Valida ensamblajes antes de imprimir: prueba cinemática planetaria en MuJoCo/Genesis o inspecciona tensión von Mises en CalculiX FEA.",
      modeKinematics: "Modo A: Cinemática y Robótica (MuJoCo / Genesis)",
      modeFea: "Modo B: Tensión Estructural FEA (FreeCAD + CalculiX)",
      motorTorque: "Torque del Motor",
      frictionCoeff: "Coeficiente de Fricción",
      payloadMass: "Masa de Carga",
      angularVelocity: "Velocidad Angular (rad/s)",
      backlashError: "Error de Holgura (rad)",
      pytestTitle: "Puerta de Aserción Pytest Headless",
      downwardLoad: "Carga Vertical Virtual",
      exaggeratedDeform: "Deformación Exagerada (12x)",
      peakStress: "Tensión Pico von Mises",
      maxDeflection: "Deflexión Máxima",
      safetyFactor: "Factor de Seguridad",
      materialComparison: "Comparación de Fluencia (Impresión 3D)",
      yieldStrength: "Fluencia",
      statusPass: "APROBADO",
      statusCaution: "MARGINAL",
      statusFail: "RIESGO",
      optionalBadge: "Opcional · Para Piezas Mecánicas y Robótica",
    },
    slicer: {
      sectionTitle: "Slicer CLI Headless y Analizador de Imprimibilidad",
      sectionDesc:
        "Explora 240 capas horizontales para inspeccionar perímetros, relleno giroide y advertencias de voladizos >45° antes de ejecutar PrusaSlicer/OrcaSlicer.",
      layerScrubber: "Selector de Capa G-Code",
      layerOf: "de",
      showOverhangs: "Resaltar Voladizos >45°",
      cliTitle: "CLI Headless y Telemetría JSON",
      telemetryTitle: "Telemetría de Imprimibilidad",
      filamentUsed: "Filamento Usado",
      printTime: "Tiempo Estimado",
      supportVolume: "Volumen de Soporte",
      overhangDefects: "Defectos de Voladizo",
      infillLegend: "Relleno Giroide (25%)",
      overhangLegend: "Alerta de Voladizo >45°",
      optionalBadge: "Opcional · Para Pipelines CI Automatizados",
    },
    guide: {
      sectionTitle: "Guía Técnica Profunda: ¿Por Qué Esta Stack?",
      sectionDesc:
        "Comprende cada capa del pipeline zero-GUI: por qué se elige cada herramienta para agentes de IA, sus pros, contras y alternativas.",
      whyWeUseIt: "Por Qué Lo Usamos",
      prosLabel: "Pros",
      consLabel: "Contras",
      alternativesLabel: "Alternativas y Cuándo Cambiar",
      manufacturingNote: "Preparación para Fabricación",
    },
    curriculum: {
      sectionTitle: "Currículo Práctico en 5 Pasos",
      sectionDesc:
        "Copia configuraciones MCP, scripts Python de CAD/física y prompts exactos para pegar en tu agente de código.",
      harnessLabel: "Agente / IDE Objetivo",
      mcpConfigTab: "Config MCP",
      pythonScriptTab: "Script Python",
      systemPromptTab: "Prompt del Agente",
    },
    common: {
      copy: "Copiar",
      copied: "Copiado",
    },
    examples: {
      badge: "EJEMPLOS 3D PARA EL DÍA A DÍA",
      title: "Galería Paramétrica de Impresión 3D",
      subtitle:
        "Ajusta los controles para personalizar piezas prácticas desde tu móvil, tablet u ordenador — y descarga el STL imprimible o copia el prompt sencillo.",
      backBtn: "Volver al Lab Principal",
      tabListLabel: "Ejemplos 3D generales",
      promptTab: "Prompt de IA",
      pythonTab: "Código Python",
      promptTitle: "Prompt Sencillo para IA",
      viewportTitle:
        "Vista Previa 3D Interactiva (Arrastra para Girar · Pellizca/Scroll para Zoom)",
      wireframe: "Malla",
      downloadStl: "Descargar STL Imprimible",
      items: {
        jar: {
          title: "1. Frasco Roscado y Tapa Moleteada",
          desc: "Frasco cotidiano con rosca imprimible y tapa fácil de agarrar",
          prompt:
            "Diseña un frasco imprimible en 3D con tapa roscada moleteada.\n- Diámetro externo: {{d}} mm\n- Altura del cuerpo: {{h}} mm\n- Holgura de la rosca: 0,35 mm para girar suavemente tras impresión FDM\n- Base plana en ambas piezas para imprimir sin soportes.\nExporta jar.stl y lid.stl.",
        },
        hinge: {
          title: "2. Bisagra Articulada Print-in-Place",
          desc: "Mecanismo de 3 nudillos listo para mover al salir de la impresora",
          prompt:
            "Diseña una bisagra print-in-place de 3 nudillos que funcione nada más salir de la cama.\n- Ancho total: {{w}} mm\n- Holgura en el pasador: {{c}} mm para evitar que se peguen\n- Ángulo actual de vista previa: {{a}}°\nExporta print_in_place_hinge.stl con base plana.",
        },
        organizer: {
          title: "3. Organizador Modular de Cables",
          desc: "Soporte con ranuras para cables, bolígrafos y herramientas",
          prompt:
            "Diseña un organizador de cables y bolígrafos con base plana y cero soportes.\n- Número de ranuras: {{s}}\n- Ancho total: {{w}} mm\n- Altura de los divisores: {{h}} mm\n- Bordes superiores redondeados para no enganchar cables.\nExporta desk_organizer.stl.",
        },
      },
      sliders: {
        jarDiameter: "Diámetro Externo",
        jarHeight: "Altura del Frasco",
        capLift: "Elevación de la Tapa",
        hingeAngle: "Ángulo de Apertura",
        hingeWidth: "Ancho de la Bisagra",
        pinClearance: "Holgura Print-in-Place",
        slotCount: "Cantidad de Ranuras",
        slotUnit: "ranuras",
        orgWidth: "Ancho del Organizador",
        orgHeight: "Altura de Divisores",
      },
    },
    footer: {
      title: "Agentic Hardware Lab · De Cero a la Impresión 3D con IA",
      stack: "build123d · MuJoCo · CalculiX · PrusaSlicer / OrcaSlicer",
    },
  },
};
