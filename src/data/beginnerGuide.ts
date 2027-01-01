import type { Locale } from "@/i18n/translations";

export type DeviceId = "mobile" | "windows" | "mac";
export type StarterPromptId = "organizer" | "jar" | "stand";

export interface DeviceSetupGuide {
  id: DeviceId;
  tabLabel: string;
  heading: string;
  subtitle: string;
  badge: string;
  steps: string[];
  snippetTitle: string;
  snippetLanguage: "bash" | "json";
  snippet: string;
  note: string;
}

export interface StarterPromptItem {
  id: StarterPromptId;
  tabLabel: string;
  title: string;
  description: string;
  prompt: string;
}

export interface GlossaryItem {
  term: string;
  definition: string;
}

export interface BeginnerGuideLocaleData {
  badge: string;
  heading: string;
  subheading: string;
  ctaExamples: string;
  ctaProLab: string;
  noExperienceNote: string;
  threeStepsTitle: string;
  threeSteps: { number: string; title: string; description: string }[];
  deviceSectionTitle: string;
  deviceSectionDesc: string;
  deviceTabListLabel: string;
  devices: Record<DeviceId, DeviceSetupGuide>;
  promptsSectionTitle: string;
  promptsSectionDesc: string;
  promptsTabListLabel: string;
  prompts: StarterPromptItem[];
  printChecklistTitle: string;
  printChecklistDesc: string;
  printChecklist: { step: string; detail: string }[];
  noPrinterTipTitle: string;
  noPrinterTipBody: string;
  glossaryTitle: string;
  glossaryDesc: string;
  glossary: GlossaryItem[];
}

export const beginnerGuideData: Record<Locale, BeginnerGuideLocaleData> = {
  en: {
    badge: "START HERE · ZERO TO FIRST 3D PRINT",
    heading: "Design & 3D Print Anything with AI — Starting From Zero",
    subheading:
      "No coding background, no expensive CAD software, and no desktop computer required. Follow these plain-language steps on your Android phone, iPhone, iPad, Windows PC, or Mac to go from an idea to a real printed object.",
    ctaExamples: "Try Ready-Made 3D Models Now",
    ctaProLab: "Explore Full Engineering Lab",
    noExperienceNote:
      "New to 3D printing? Start right here. The robotics physics, stress FEA, and terminal sections further down are 100% optional.",
    threeStepsTitle: "Your First 3D Print in 3 Simple Steps",
    threeSteps: [
      {
        number: "01",
        title: "Describe What You Need",
        description:
          "Use everyday words with rough measurements in millimeters (10 mm = 1 cm) — or customize a ready-made model right on this site.",
      },
      {
        number: "02",
        title: "Check the 3D Preview",
        description:
          "Spin the model around, check the size and lid/slot fit, and ask the AI to tweak anything (thicker walls, wider slots, rounder corners).",
      },
      {
        number: "03",
        title: "Download .STL & Print",
        description:
          "Open your printable .stl file in a free slicer app (or send it straight from your phone / a print shop), pick PLA, and hit Print.",
      },
    ],
    deviceSectionTitle: "Choose Your Device (Starting From Zero)",
    deviceSectionDesc:
      "Pick whatever you have in your hand right now. You can start immediately on a phone or tablet without installing a single developer tool.",
    deviceTabListLabel: "Choose your device setup guide",
    devices: {
      mobile: {
        id: "mobile",
        tabLabel: "Phone / Tablet",
        heading: "Android, iPhone & iPad — Zero Install",
        subtitle: "No terminal, no Python, no PC needed",
        badge: "EASIEST START",
        steps: [
          "Tap 'Try Ready-Made 3D Models Now' above to customize a jar, hinge, or cable organizer right in your browser and tap 'Download Printable STL'.",
          "Want something completely custom? Open buildcad.ai in your mobile browser (or paste a starter prompt below into ChatGPT, Claude, or Gemini) and ask for a watertight .stl file.",
          "Inspect the 3D preview on screen, check the size in millimeters, and ask the AI to adjust any measurement until it fits your real item.",
          "Print via your printer's mobile app (Bambu Handy, Prusa Connect, or OctoApp) — or upload the .stl file to a local/online print service like Craftcloud, JLCPCB, or a library makerspace.",
        ],
        snippetTitle: "Zero-Install Mobile Prompt (Copy & Paste)",
        snippetLanguage: "bash",
        snippet: `I am on my phone with no CAD software installed.
Please design a printable 3D model and give me a downloadable STL file (or a single self-contained build123d script I can run in buildcad.ai):
- Object: simple flat-bottom desk catch-all tray
- Outer size: 120 mm x 80 mm x 20 mm
- Wall thickness: 3 mm with 3 mm rounded corners
- Make sure it prints flat with NO supports needed.`,
        note: "Tip: On Android/iPhone, downloaded .stl files save to your Files / Downloads folder so you can share them directly to Bambu Handy, email, or a print shop website.",
      },
      windows: {
        id: "windows",
        tabLabel: "Windows PC",
        heading: "Windows PC — From Scratch",
        subtitle: "Fast browser path OR full local AI CAD setup",
        badge: "FAST + PRO",
        steps: [
          "Fastest path (no setup): Download an .stl from the Ready-Made Models page (or buildcad.ai), install free Bambu Studio, OrcaSlicer, or PrusaSlicer, drag the .stl in, select PLA, and click Slice & Print.",
          "Full local AI CAD path: Install an AI editor (Cursor, Claude Code, or Antigravity) from its official website.",
          "Click the Windows Start menu, type PowerShell, open it, and paste the one-line uv installer command below.",
          "Add build123d-mcp to your AI editor's MCP config (%USERPROFILE%\\.cursor\\mcp.json for Cursor, .mcp.json for Claude Code, or %USERPROFILE%\\.gemini\\antigravity\\mcp_config.json for Antigravity), then paste a starter prompt below.",
        ],
        snippetTitle: "Windows PowerShell Setup",
        snippetLanguage: "bash",
        snippet: `# 1. Install uv (manages Python & build123d automatically)
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"

# 2. Close & reopen PowerShell, then verify uv works
uv --version

# 3. Verify build123d-mcp is ready
uv tool run --python 3.12 build123d-mcp@latest --help`,
        note: "Tip: If you just want to print household items, stop at Step 1 (free slicer + ready-made .stl or buildcad.ai). You only need PowerShell if you want the AI running local Python CAD on your PC.",
      },
      mac: {
        id: "mac",
        tabLabel: "Mac",
        heading: "Mac / macOS — From Scratch",
        subtitle: "Fast browser path OR full local AI CAD setup",
        badge: "FAST + PRO",
        steps: [
          "Fastest path (no setup): Download an .stl from the Ready-Made Models page (or buildcad.ai), install free Bambu Studio, OrcaSlicer, or PrusaSlicer, drag the .stl in, select PLA, and click Slice & Print.",
          "Full local AI CAD path: Install an AI editor (Cursor, Claude Code, or Antigravity) from its official website.",
          "Press Cmd + Space, type Terminal, press Enter, and paste the one-line uv installer command below.",
          "Add build123d-mcp to your AI editor's MCP config (~/.cursor/mcp.json for Cursor, ~/.claude.json for Claude Code, or ~/.gemini/antigravity/mcp_config.json for Antigravity), then paste a starter prompt below.",
        ],
        snippetTitle: "macOS Terminal Setup",
        snippetLanguage: "bash",
        snippet: `# 1. Install uv (manages Python & build123d automatically)
curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Close & reopen Terminal, then verify uv works
uv --version

# 3. Verify build123d-mcp is ready
uv tool run --python 3.12 build123d-mcp@latest --help`,
        note: "Tip: First run of build123d-mcp downloads Python 3.12 and the CAD engine (~150–200 MB). After that, it starts in seconds.",
      },
    },
    promptsSectionTitle: "3 Ready-to-Copy Starter Prompts (No Files Needed)",
    promptsSectionDesc:
      "Copy any prompt below into a brand-new AI chat (buildcad.ai, Claude, Cursor, ChatGPT, or Gemini). Zero existing project files required.",
    promptsTabListLabel: "Starter 3D printing prompts",
    prompts: [
      {
        id: "organizer",
        tabLabel: "Desk Organizer",
        title: "Modular Desk Cable & Pen Organizer",
        description: "Prints flat with zero supports — ideal for cables, pens, brushes, or tools.",
        prompt: `Design a 3D-printable desk cable and pen organizer using build123d (or give me a downloadable STL file).
Requirements:
- Outer footprint: 90 mm wide x 45 mm deep x 30 mm tall
- 5 vertical slots separated by 3 mm thick rounded dividers
- Flat solid bottom (5 mm thick) so it sticks cleanly to the print bed
- No overhangs steeper than 45 degrees (zero supports needed)
Check that the model is watertight, show me 4 preview angles (Iso, Top, Front, Right), and export desk_organizer.stl.`,
      },
      {
        id: "jar",
        tabLabel: "Threaded Jar",
        title: "Threaded Spice or Skincare Jar + Lid",
        description:
          "Includes printer-friendly 0.35 mm thread clearance so the lid screws smoothly.",
        prompt: `Design a 3D-printable round jar with a matching screw-on lid using build123d (or give me a downloadable STL file).
Requirements:
- Outer diameter: 50 mm, body height: 48 mm, wall thickness: 3 mm
- Matching knurled cap with 0.35 mm clearance on the threads so it twists smoothly after FDM printing
- Chamfered inside rim and flat bottoms on both parts so they print without supports
Show me both parts side-by-side in 4 preview angles, confirm zero overlap, and export jar_body.stl and jar_lid.stl.`,
      },
      {
        id: "stand",
        tabLabel: "Phone Stand",
        title: "Angled Phone & Tablet Stand",
        description: "60° viewing angle with a charging cable pass-through slot and zero supports.",
        prompt: `Design a sturdy 3D-printable phone and small tablet stand using build123d (or give me a downloadable STL file).
Requirements:
- Viewing angle: 60 degrees backward tilt
- Width: 75 mm, base depth: 85 mm, minimum thickness: 4 mm
- Front lip height: 14 mm with a centered 20 mm wide cutout for a USB-C charging cable
- Rounded edges (2 mm fillet) and 45-degree-safe geometry so it prints on its side with NO supports
Show me 4 preview angles, verify dimensions in millimeters, and export phone_stand.stl.`,
      },
    ],
    printChecklistTitle: "From .STL File to Real Object",
    printChecklistDesc: "Exact first-print checklist once you have your .stl file.",
    printChecklist: [
      {
        step: "1. Check the size in millimeters",
        detail:
          "Remember: 10 mm = 1 cm (about 25.4 mm = 1 inch). Measure your real item with a ruler before printing.",
      },
      {
        step: "2. Open it in a free slicer app",
        detail:
          "Drag the .stl into Bambu Studio, OrcaSlicer, or PrusaSlicer on Windows/Mac — it automatically translates the shape into printer layers.",
      },
      {
        step: "3. Safe beginner settings (PLA)",
        detail:
          "Filament: PLA · Layer height: 0.20 mm · Infill: 15–20% Gyroid · Supports: OFF unless the slicer warns about steep overhangs (>45°).",
      },
      {
        step: "4. Preview layers & print",
        detail:
          "Click Slice, drag the layer bar down to make sure the bottom sits flat on the build plate, then send to your printer.",
      },
    ],
    noPrinterTipTitle: "Don't own a 3D printer yet?",
    noPrinterTipBody:
      "You can still design everything on your phone or laptop! Upload your downloaded .stl to a local library makerspace or online print shop (Craftcloud, JLCPCB, or PCBWay) and pick PLA plastic — they mail the finished part to your door.",
    glossaryTitle: "Plain-English Glossary",
    glossaryDesc: "Every technical word on this website translated into everyday language.",
    glossary: [
      {
        term: "STL",
        definition:
          "The universal 3D-printable file format made of tiny triangles. Every slicer app and print shop opens .stl files directly.",
      },
      {
        term: "STEP / 3MF",
        definition:
          "STEP stores exact smooth engineering curves (for CNC or editing later); 3MF stores meshes plus color and print settings.",
      },
      {
        term: "Slicer",
        definition:
          "Free app (Bambu Studio, OrcaSlicer, PrusaSlicer) that cuts your 3D model into thin horizontal layers your printer follows.",
      },
      {
        term: "PLA Filament",
        definition:
          "The easiest, odor-low, plant-based plastic spool for home 3D printers — great for organizers, jars, stands, and prototypes.",
      },
      {
        term: "Infill",
        definition:
          "The hollow honeycomb or wavy pattern inside a printed part. 15–20% infill keeps objects light, fast, and surprisingly strong.",
      },
      {
        term: "Overhang (>45°)",
        definition:
          "A part sticking out sideways into mid-air. Angles steeper than 45° usually need temporary break-away supports underneath.",
      },
      {
        term: "Clearance (Tolerance)",
        definition:
          "A tiny intentional gap (0.25–0.40 mm) between moving or screwing parts so they don't fuse together while printing.",
      },
      {
        term: "MCP",
        definition:
          "A plug-in bridge (Model Context Protocol) that lets an AI chat app directly run CAD tools and see previews instead of guessing.",
      },
    ],
  },
  "pt-BR": {
    badge: "COMECE AQUI · DO ZERO À PRIMEIRA IMPRESSÃO 3D",
    heading: "Crie e Imprima em 3D com IA — Começando do Absoluto Zero",
    subheading:
      "Sem precisar saber programar, sem softwares CAD caros e sem precisar de computador. Siga estes passos simples no seu celular Android, iPhone, iPad, Windows ou Mac para transformar uma ideia em um objeto real.",
    ctaExamples: "Testar Modelos 3D Prontos Agora",
    ctaProLab: "Ver Laboratório de Engenharia",
    noExperienceNote:
      "Primeira vez imprimindo em 3D? Comece por aqui. As seções de física, FEA e terminal mais abaixo são 100% opcionais.",
    threeStepsTitle: "Sua Primeira Impressão 3D em 3 Passos Simples",
    threeSteps: [
      {
        number: "01",
        title: "Descreva o Que Você Precisa",
        description:
          "Use palavras do dia a dia com medidas aproximadas em milímetros (10 mm = 1 cm) — ou ajuste um modelo pronto aqui mesmo.",
      },
      {
        number: "02",
        title: "Confira a Prévia em 3D",
        description:
          "Gire a peça na tela, confira o tamanho e o encaixe, e peça para a IA ajustar qualquer detalhe (paredes mais grossas, cantos arredondados).",
      },
      {
        number: "03",
        title: "Baixe o .STL e Imprima",
        description:
          "Abra o arquivo .stl em um fatiador gratuito (ou envie pelo app do celular / serviço de impressão), escolha PLA e clique em Imprimir.",
      },
    ],
    deviceSectionTitle: "Escolha Seu Aparelho (Começando do Zero)",
    deviceSectionDesc:
      "Escolha o que você tem em mãos agora. Dá para começar imediatamente no celular ou tablet sem instalar nada complicado.",
    deviceTabListLabel: "Escolha o guia para o seu aparelho",
    devices: {
      mobile: {
        id: "mobile",
        tabLabel: "Celular / Tablet",
        heading: "Android, iPhone e iPad — Zero Instalação",
        subtitle: "Sem terminal, sem Python e sem precisar de PC",
        badge: "MAIS FÁCIL",
        steps: [
          "Toque em 'Testar Modelos 3D Prontos Agora' acima para ajustar um pote com rosca, dobradiça ou organizador no navegador e baixar o arquivo .stl imprimível.",
          "Quer criar algo totalmente novo? Abra o buildcad.ai no navegador do celular (ou cole um prompt abaixo no ChatGPT, Claude ou Gemini) e peça um arquivo .stl fechado.",
          "Veja a prévia 3D, confira o tamanho em milímetros e peça para a IA ajustar qualquer medida até ficar perfeito.",
          "Envie para a impressora pelo app (Bambu Handy, Prusa Connect ou OctoApp) — ou suba o .stl em um serviço de impressão 3D (Craftcloud, JLCPCB ou makerspace local).",
        ],
        snippetTitle: "Prompt Zero-Instalação para Celular (Copiar e Colar)",
        snippetLanguage: "bash",
        snippet: `Estou no celular sem programa de CAD instalado.
Crie um modelo 3D imprimível e me entregue um arquivo STL para baixar (ou um script build123d pronto para rodar no buildcad.ai):
- Objeto: bandeja organizadora simples de fundo reto
- Tamanho externo: 120 mm x 80 mm x 20 mm
- Espessura da parede: 3 mm com cantos arredondados de 3 mm
- Deve imprimir reto na mesa SEM precisar de suportes.`,
        note: "Dica: No Android e iPhone, o .stl baixado fica na pasta Downloads / Arquivos para enviar direto ao Bambu Handy, e-mail ou site de impressão.",
      },
      windows: {
        id: "windows",
        tabLabel: "Windows PC",
        heading: "Windows PC — Do Zero",
        subtitle: "Caminho rápido no navegador OU estúdio local completo",
        badge: "RÁPIDO + PRO",
        steps: [
          "Caminho mais rápido (sem instalar código): baixe um .stl nos Modelos Prontos (ou buildcad.ai), instale o Bambu Studio, OrcaSlicer ou PrusaSlicer gratuito, arraste o .stl, escolha PLA e imprima.",
          "Estúdio local com IA: instale um editor com IA (Cursor, Claude Code ou Antigravity) pelo site oficial.",
          "Abra o menu Iniciar do Windows, pesquise PowerShell, abra e cole o comando de instalação do uv abaixo.",
          "Adicione o build123d-mcp na configuração MCP do editor (%USERPROFILE%\\.cursor\\mcp.json no Cursor, .mcp.json no Claude Code ou %USERPROFILE%\\.gemini\\antigravity\\mcp_config.json no Antigravity) e cole um prompt inicial.",
        ],
        snippetTitle: "Configuração no Windows PowerShell",
        snippetLanguage: "bash",
        snippet: `# 1. Instala o uv (gerencia Python e build123d automaticamente)
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"

# 2. Feche e reabra o PowerShell, depois confira se o uv funciona
uv --version

# 3. Confira se o build123d-mcp está pronto
uv tool run --python 3.12 build123d-mcp@latest --help`,
        note: "Dica: Se você só quer imprimir objetos de casa, pode parar no Passo 1 (fatiador gratuito + .stl pronto ou buildcad.ai).",
      },
      mac: {
        id: "mac",
        tabLabel: "Mac",
        heading: "Mac / macOS — Do Zero",
        subtitle: "Caminho rápido no navegador OU estúdio local completo",
        badge: "RÁPIDO + PRO",
        steps: [
          "Caminho mais rápido (sem instalar código): baixe um .stl nos Modelos Prontos (ou buildcad.ai), instale o Bambu Studio, OrcaSlicer ou PrusaSlicer gratuito, arraste o .stl, escolha PLA e imprima.",
          "Estúdio local com IA: instale um editor com IA (Cursor, Claude Code ou Antigravity) pelo site oficial.",
          "Aperte Cmd + Espaço, digite Terminal, aperte Enter e cole o comando de instalação do uv abaixo.",
          "Adicione o build123d-mcp na configuração MCP (~/.cursor/mcp.json no Cursor, ~/.claude.json no Claude Code ou ~/.gemini/antigravity/mcp_config.json no Antigravity) e cole um prompt inicial.",
        ],
        snippetTitle: "Configuração no Terminal do Mac",
        snippetLanguage: "bash",
        snippet: `# 1. Instala o uv (gerencia Python e build123d automaticamente)
curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Feche e reabra o Terminal, depois confira se o uv funciona
uv --version

# 3. Confira se o build123d-mcp está pronto
uv tool run --python 3.12 build123d-mcp@latest --help`,
        note: "Dica: Na primeira vez, o build123d-mcp baixa Python 3.12 e o motor CAD (~150–200 MB). Depois abre em segundos.",
      },
    },
    promptsSectionTitle: "3 Prompts Prontos para Copiar (Sem Nenhum Arquivo)",
    promptsSectionDesc:
      "Copie qualquer prompt abaixo e cole em um chat novo de IA (buildcad.ai, Claude, Cursor, ChatGPT ou Gemini). Não precisa de nenhum arquivo prévio.",
    promptsTabListLabel: "Prompts iniciais de impressão 3D",
    prompts: [
      {
        id: "organizer",
        tabLabel: "Organizador",
        title: "Organizador de Cabos e Canetas",
        description:
          "Imprime reto sem suportes — ideal para cabos, canetas, pincéis ou ferramentas.",
        prompt: `Crie um organizador de cabos e canetas imprimível em 3D usando build123d (ou me entregue um arquivo STL para baixar).
Requisitos:
- Tamanho externo: 90 mm de largura x 45 mm de profundidade x 30 mm de altura
- 5 divisórias verticais separadas por paredes arredondadas de 3 mm
- Base reta e sólida (5 mm) para grudar bem na mesa de impressão
- Sem inclinações acima de 45 graus (zero suportes necessários)
Confirme que o modelo é estanque, mostre 4 ângulos de prévia (Iso, Topo, Frente, Direita) e exporte desk_organizer.stl.`,
      },
      {
        id: "jar",
        tabLabel: "Pote com Rosca",
        title: "Pote para Temperos ou Cosméticos + Tampa",
        description:
          "Inclui folga de 0,35 mm na rosca para a tampa girar suavemente após imprimir.",
        prompt: `Crie um pote redondo imprimível em 3D com tampa rosqueável usando build123d (ou me entregue um arquivo STL para baixar).
Requisitos:
- Diâmetro externo: 50 mm, altura do corpo: 48 mm, espessura da parede: 3 mm
- Tampa texturizada com folga de 0,35 mm na rosca para girar suavemente após impressão FDM
- Borda interna chanfrada e base reta nas duas peças para imprimir sem suportes
Mostre as duas peças lado a lado em 4 ângulos, confirme zero colisão e exporte jar_body.stl e jar_lid.stl.`,
      },
      {
        id: "stand",
        tabLabel: "Suporte Celular",
        title: "Suporte Inclinado para Celular e Tablet",
        description: "Ângulo de 60° com passagem para cabo carregador e zero suportes.",
        prompt: `Crie um suporte firme para celular e tablet pequeno imprimível em 3D usando build123d (ou me entregue um arquivo STL para baixar).
Requisitos:
- Ângulo de visualização: 60 graus inclinado para trás
- Largura: 75 mm, base: 85 mm, espessura mínima: 4 mm
- Aba frontal de 14 mm com recorte central de 20 mm para cabo USB-C
- Cantos arredondados (2 mm) e geometria segura (45°) para imprimir de lado SEM suportes
Mostre 4 ângulos de prévia, confirme as medidas em milímetros e exporte phone_stand.stl.`,
      },
    ],
    printChecklistTitle: "Do Arquivo .STL ao Objeto Real",
    printChecklistDesc: "Checklist rápido para a sua primeira impressão assim que baixar o .stl.",
    printChecklist: [
      {
        step: "1. Confira o tamanho em milímetros",
        detail:
          "Lembre: 10 mm = 1 cm. Use uma régua para confirmar o espaço real antes de imprimir.",
      },
      {
        step: "2. Abra em um fatiador gratuito",
        detail:
          "Arraste o .stl para o Bambu Studio, OrcaSlicer ou PrusaSlicer no Windows/Mac — ele transforma a peça em camadas para a impressora.",
      },
      {
        step: "3. Configurações seguras para começar (PLA)",
        detail:
          "Filamento: PLA · Altura de camada: 0,20 mm · Preenchimento: 15–20% Giroide · Suportes: DESLIGADOS, a menos que o app alerte sobre balanços (>45°).",
      },
      {
        step: "4. Confira as camadas e imprima",
        detail:
          "Clique em Fatiar, arraste a barra de camadas para garantir que a base está encostada na mesa e envie para a impressora.",
      },
    ],
    noPrinterTipTitle: "Ainda não tem uma impressora 3D?",
    noPrinterTipBody:
      "Você pode criar tudo pelo celular ou notebook mesmo assim! Suba o arquivo .stl em um makerspace local ou serviço online (Craftcloud, JLCPCB ou PCBWay), escolha plástico PLA e receba a peça pronta em casa.",
    glossaryTitle: "Glossário Sem Complicação",
    glossaryDesc: "Cada termo técnico deste site explicado em português do dia a dia.",
    glossary: [
      {
        term: "STL",
        definition:
          "O formato universal de impressão 3D feito de triângulos. Todo fatiador e loja de impressão abre arquivos .stl diretamente.",
      },
      {
        term: "STEP / 3MF",
        definition:
          "STEP guarda curvas exatas de engenharia (para CNC ou editar depois); 3MF guarda a malha junto com cores e ajustes.",
      },
      {
        term: "Fatiador (Slicer)",
        definition:
          "App gratuito (Bambu Studio, OrcaSlicer, PrusaSlicer) que corta seu modelo 3D em camadas finas que a impressora segue.",
      },
      {
        term: "Filamento PLA",
        definition:
          "O plástico mais fácil, sem cheiro forte e à base de plantas para impressoras caseiras — ótimo para organizadores, potes e suportes.",
      },
      {
        term: "Preenchimento (Infill)",
        definition:
          "A grade interna oca da peça. De 15% a 20% já deixa o objeto leve, rápido de imprimir e bem resistente.",
      },
      {
        term: "Balanço (>45°)",
        definition:
          "Uma parte que fica suspensa para o lado no ar. Inclinações acima de 45° normalmente precisam de suportes descartáveis embaixo.",
      },
      {
        term: "Folga (Tolerância)",
        definition:
          "Um espacinho intencional (0,25–0,40 mm) entre peças que se movem ou rosqueiam para não grudarem durante a impressão.",
      },
      {
        term: "MCP",
        definition:
          "Uma ponte plug-in que permite ao chat de IA rodar ferramentas CAD de verdade e ver prévias em vez de chutar.",
      },
    ],
  },
  es: {
    badge: "EMPIEZA AQUÍ · DE CERO A TU PRIMERA IMPRESIÓN 3D",
    heading: "Diseña e Imprime en 3D con IA — Empezando Desde Cero",
    subheading:
      "Sin saber programar, sin software CAD caro y sin necesitar ordenador. Sigue estos pasos sencillos en tu móvil Android, iPhone, iPad, Windows o Mac para convertir una idea en un objeto real.",
    ctaExamples: "Probar Modelos 3D Listos Ahora",
    ctaProLab: "Explorar Laboratorio Técnico",
    noExperienceNote:
      "¿Primera vez imprimiendo en 3D? Empieza aquí. Las secciones de física, FEA y terminal más abajo son 100% opcionales.",
    threeStepsTitle: "Tu Primera Impresión 3D en 3 Pasos Sencillos",
    threeSteps: [
      {
        number: "01",
        title: "Describe Lo Que Necesitas",
        description:
          "Usa palabras cotidianas con medidas aproximadas en milímetros (10 mm = 1 cm) — o personaliza un modelo listo aquí mismo.",
      },
      {
        number: "02",
        title: "Revisa la Vista Previa 3D",
        description:
          "Gira el modelo, comprueba el tamaño y el encaje, y pídele a la IA que ajuste cualquier detalle (paredes más gruesas, bordes redondeados).",
      },
      {
        number: "03",
        title: "Descarga el .STL e Imprime",
        description:
          "Abre tu archivo .stl en un laminador gratuito (o envíalo desde tu móvil / tienda de impresión), elige PLA y pulsa Imprimir.",
      },
    ],
    deviceSectionTitle: "Elige Tu Dispositivo (Desde Cero)",
    deviceSectionDesc:
      "Elige el dispositivo que tienes ahora mismo. Puedes empezar en un móvil o tablet sin instalar herramientas de desarrollo.",
    deviceTabListLabel: "Elige la guía para tu dispositivo",
    devices: {
      mobile: {
        id: "mobile",
        tabLabel: "Móvil / Tablet",
        heading: "Android, iPhone y iPad — Cero Instalación",
        subtitle: "Sin terminal, sin Python y sin necesidad de PC",
        badge: "MÁS FÁCIL",
        steps: [
          "Toca 'Probar Modelos 3D Listos Ahora' arriba para personalizar un frasco, bisagra u organizador en tu navegador y descargar el .stl imprimible.",
          "¿Quieres algo totalmente nuevo? Abre buildcad.ai en el navegador del móvil (o pega un prompt abajo en ChatGPT, Claude o Gemini) y pide un .stl cerrado.",
          "Revisa la vista previa 3D, comprueba el tamaño en milímetros y pide ajustes hasta que encaje con tu objeto real.",
          "Envía a tu impresora desde la app móvil (Bambu Handy, Prusa Connect u OctoApp) — o sube el .stl a un servicio de impresión (Craftcloud, JLCPCB o makerspace local).",
        ],
        snippetTitle: "Prompt Sin Instalación para Móvil (Copiar y Pegar)",
        snippetLanguage: "bash",
        snippet: `Estoy en el móvil sin software CAD instalado.
Diseña un modelo 3D imprimible y dame un archivo STL para descargar (o un script build123d listo para ejecutar en buildcad.ai):
- Objeto: bandeja organizadora simple con base plana
- Tamaño externo: 120 mm x 80 mm x 20 mm
- Grosor de pared: 3 mm con esquinas redondeadas de 3 mm
- Que se imprima plana SIN necesitar soportes.`,
        note: "Consejo: En Android e iPhone, los archivos .stl se guardan en Descargas / Archivos para compartirlos directo a Bambu Handy, correo o una tienda 3D.",
      },
      windows: {
        id: "windows",
        tabLabel: "Windows PC",
        heading: "Windows PC — Desde Cero",
        subtitle: "Camino rápido en navegador O estudio local completo",
        badge: "RÁPIDO + PRO",
        steps: [
          "Camino más rápido (sin código): descarga un .stl desde los Modelos Listos (o buildcad.ai), instala Bambu Studio, OrcaSlicer o PrusaSlicer gratis, arrastra el .stl, elige PLA e imprime.",
          "Estudio local con IA: instala un editor con IA (Cursor, Claude Code o Antigravity) desde su web oficial.",
          "Abre el menú Inicio de Windows, busca PowerShell, ábrelo y pega el comando de instalación de uv de abajo.",
          "Añade build123d-mcp a la configuración MCP del editor (%USERPROFILE%\\.cursor\\mcp.json en Cursor, .mcp.json en Claude Code o %USERPROFILE%\\.gemini\\antigravity\\mcp_config.json en Antigravity) y pega un prompt inicial.",
        ],
        snippetTitle: "Configuración en Windows PowerShell",
        snippetLanguage: "bash",
        snippet: `# 1. Instala uv (gestiona Python y build123d automáticamente)
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"

# 2. Cierra y vuelve a abrir PowerShell, luego verifica uv
uv --version

# 3. Verifica que build123d-mcp esté listo
uv tool run --python 3.12 build123d-mcp@latest --help`,
        note: "Consejo: Si solo quieres imprimir objetos cotidianos, puedes quedarte en el Paso 1 (laminador gratis + .stl listo o buildcad.ai).",
      },
      mac: {
        id: "mac",
        tabLabel: "Mac",
        heading: "Mac / macOS — Desde Cero",
        subtitle: "Camino rápido en navegador O estudio local completo",
        badge: "RÁPIDO + PRO",
        steps: [
          "Camino más rápido (sin código): descarga un .stl desde los Modelos Listos (o buildcad.ai), instala Bambu Studio, OrcaSlicer o PrusaSlicer gratis, arrastra el .stl, elige PLA e imprime.",
          "Estudio local con IA: instala un editor con IA (Cursor, Claude Code o Antigravity) desde su web oficial.",
          "Pulsa Cmd + Espacio, escribe Terminal, pulsa Enter y pega el comando de instalación de uv de abajo.",
          "Añade build123d-mcp a la configuración MCP (~/.cursor/mcp.json en Cursor, ~/.claude.json en Claude Code o ~/.gemini/antigravity/mcp_config.json en Antigravity) y pega un prompt inicial.",
        ],
        snippetTitle: "Configuración en Terminal de Mac",
        snippetLanguage: "bash",
        snippet: `# 1. Instala uv (gestiona Python y build123d automáticamente)
curl -LsSf https://astral.sh/uv/install.sh | sh

# 2. Cierra y vuelve a abrir Terminal, luego verifica uv
uv --version

# 3. Verifica que build123d-mcp esté listo
uv tool run --python 3.12 build123d-mcp@latest --help`,
        note: "Consejo: La primera ejecución descarga Python 3.12 y el motor CAD (~150–200 MB). Después arranca en segundos.",
      },
    },
    promptsSectionTitle: "3 Prompts Listos para Copiar (Sin Archivos Previos)",
    promptsSectionDesc:
      "Copia cualquier prompt de abajo en un chat nuevo de IA (buildcad.ai, Claude, Cursor, ChatGPT o Gemini). No hace falta ningún proyecto previo.",
    promptsTabListLabel: "Prompts iniciales de impresión 3D",
    prompts: [
      {
        id: "organizer",
        tabLabel: "Organizador",
        title: "Organizador de Cables y Bolígrafos",
        description:
          "Se imprime plano sin soportes — ideal para cables, bolígrafos, pinceles o herramientas.",
        prompt: `Diseña un organizador de cables y bolígrafos imprimible en 3D usando build123d (o dame un archivo STL descargable).
Requisitos:
- Tamaño externo: 90 mm de ancho x 45 mm de fondo x 30 mm de alto
- 5 ranuras verticales separadas por divisores redondeados de 3 mm
- Base plana sólida (5 mm) para adherirse bien a la cama
- Sin voladizos mayores de 45 grados (cero soportes necesarios)
Verifica que el modelo sea estanco, muestra 4 vistas (Iso, Superior, Frontal, Derecha) y exporta desk_organizer.stl.`,
      },
      {
        id: "jar",
        tabLabel: "Frasco Roscado",
        title: "Frasco para Especias o Cosméticos + Tapa",
        description:
          "Incluye holgura de 0,35 mm en la rosca para que cierre suavemente tras imprimir.",
        prompt: `Diseña un frasco redondo imprimible en 3D con tapa roscada usando build123d (o dame un archivo STL descargable).
Requisitos:
- Diámetro externo: 50 mm, altura del cuerpo: 48 mm, grosor de pared: 3 mm
- Tapa moleteada con holgura de 0,35 mm en la rosca para girar suavemente tras impresión FDM
- Borde interior biselado y base plana en ambas piezas para imprimir sin soportes
Muestra ambas piezas lado a lado en 4 vistas, confirma cero interferencias y exporta jar_body.stl y jar_lid.stl.`,
      },
      {
        id: "stand",
        tabLabel: "Soporte Móvil",
        title: "Soporte Inclinado para Móvil y Tablet",
        description: "Ángulo de 60° con ranura para cable de carga y cero soportes.",
        prompt: `Diseña un soporte firme para móvil y tablet pequeña imprimible en 3D usando build123d (o dame un archivo STL descargable).
Requisitos:
- Ángulo de visión: 60 grados inclinado hacia atrás
- Ancho: 75 mm, base: 85 mm, grosor mínimo: 4 mm
- Borde frontal de 14 mm con abertura central de 20 mm para cable USB-C
- Bordes redondeados (2 mm) y geometría segura (45°) para imprimir de lado SIN soportes
Muestra 4 vistas previas, verifica medidas en milímetros y exporta phone_stand.stl.`,
      },
    ],
    printChecklistTitle: "Del Archivo .STL al Objeto Real",
    printChecklistDesc: "Lista rápida para tu primera impresión una vez tengas el .stl.",
    printChecklist: [
      {
        step: "1. Revisa el tamaño en milímetros",
        detail:
          "Recuerda: 10 mm = 1 cm. Comprueba las medidas reales con una regla antes de imprimir.",
      },
      {
        step: "2. Ábrelo en un laminador gratuito",
        detail:
          "Arrastra el .stl a Bambu Studio, OrcaSlicer o PrusaSlicer en Windows/Mac — convierte la pieza en capas para la impresora.",
      },
      {
        step: "3. Ajustes seguros para empezar (PLA)",
        detail:
          "Filamento: PLA · Altura de capa: 0,20 mm · Relleno: 15–20% Giroide · Soportes: DESACTIVADOS salvo que el programa avise de voladizos (>45°).",
      },
      {
        step: "4. Revisa las capas e imprime",
        detail:
          "Pulsa Laminar, revisa que la base apoye plana en la cama de impresión y envíalo a la impresora.",
      },
    ],
    noPrinterTipTitle: "¿Aún no tienes impresora 3D?",
    noPrinterTipBody:
      "Igualmente puedes diseñarlo todo desde tu móvil o portátil. Sube tu .stl a un makerspace local o tienda online (Craftcloud, JLCPCB o PCBWay), elige plástico PLA y recíbelo en casa.",
    glossaryTitle: "Glosario en Lenguaje Sencillo",
    glossaryDesc: "Cada término técnico de la web explicado de forma clara y cotidiana.",
    glossary: [
      {
        term: "STL",
        definition:
          "El formato universal de impresión 3D hecho de triángulos. Todos los laminadores y tiendas abren archivos .stl directamente.",
      },
      {
        term: "STEP / 3MF",
        definition:
          "STEP guarda curvas exactas de ingeniería (para CNC o editar luego); 3MF guarda la malla con colores y ajustes.",
      },
      {
        term: "Laminador (Slicer)",
        definition:
          "App gratuita (Bambu Studio, OrcaSlicer, PrusaSlicer) que divide tu modelo 3D en capas finas que sigue la impresora.",
      },
      {
        term: "Filamento PLA",
        definition:
          "El plástico más fácil, sin olor fuerte y de origen vegetal para impresoras domésticas — ideal para organizadores, frascos y soportes.",
      },
      {
        term: "Relleno (Infill)",
        definition:
          "La estructura interna de la pieza. Un 15–20% mantiene el objeto ligero, rápido de imprimir y muy resistente.",
      },
      {
        term: "Voladizo (>45°)",
        definition:
          "Una parte que sobresale en el aire. Los ángulos mayores de 45° suelen requerir soportes desechables debajo.",
      },
      {
        term: "Holgura (Tolerancia)",
        definition:
          "Un pequeño espacio intencional (0,25–0,40 mm) entre piezas móviles o roscas para que no se peguen al imprimir.",
      },
      {
        term: "MCP",
        definition:
          "Un puente conector que permite a un chat de IA ejecutar herramientas CAD reales y ver vistas previas en lugar de adivinar.",
      },
    ],
  },
};
