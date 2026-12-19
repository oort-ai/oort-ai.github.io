import type { Translation } from '../types';

export const es: Translation = {
  meta: {
    title: 'Oort — Tu propio espacio de trabajo de agente IA local',
    description:
      'Conversa con el modelo que prefieras, deja que busque, edite archivos y ejecute comandos, manteniendo el control de cada paso en tu propia máquina.',
  },
  nav: {
    mastheadLeft: 'PUBLICACIÓN DE OBSERVATORIO · AGENTE IA LOCAL',
    plates: 'Láminas',
    boundary: 'Frontera',
    catalogue: 'Catálogo',
    install: 'Instalación',
    github: 'GitHub',
  },
  hero: {
    specLine1: 'BINARIO RUST ÚNICO · SQLITE · MIT',
    specLine2: '127.0.0.1:3000 · SIN CUENTA EN LA NUBE',
    tagline: 'Tu propio espacio de trabajo de agente IA.',
    lead: 'Chatea con el modelo que elijas, deja que busque en la web, lea y escriba archivos y ejecute comandos, manteniendo el control de cada paso en tu equipo. Como la nube de Oort define la frontera del sistema solar, Oort protege la frontera local de tus claves y tu código.',
    ctaInstall: 'Compilar desde fuente',
    ctaGithub: 'Ver en GitHub',
    diagramCaption: 'FIG 01. PROYECCIÓN DE FRONTERA — 2.000 A 100.000 UA',
    diagramShell: 'SANDBOX Y CAPA DE APROBACIÓN',
    diagramInner: '127.0.0.1 (LOCAL)',
    diagramComet: 'ACP / MCP / MODELOS',
  },
  plates: {
    kicker: 'LÁMINA II — REGISTRO DE OBSERVACIÓN',
    title: 'Interfaz real, sin retoques.',
    intro:
      'Toda la interfaz web se compila dentro del binario de Rust. Observa el razonamiento en tiempo real, manipula tarjetas interactivas, revisa diffs y trabaja junto a tu repositorio en una sola ventana.',
    items: [
      {
        fig: 'FIG. 01',
        src: '/assets/plate-04-everyday.png',
        title: 'Conversación y Espacio de trabajo',
        caption: 'Respuestas en streaming con razonamiento plegable, cambio de modelo en mitad del chat y explorador de archivos integrado.',
      },
      {
        fig: 'FIG. 02',
        src: '/assets/plate-01-plan.png',
        title: 'Tarjetas interactivas, Lienzo y Aprobación Diff',
        caption: 'Calculadoras que se recalculan al mover controles, temporizador en el lienzo lateral, stickers y aprobación de cambios por diff.',
      },
      {
        fig: 'FIG. 03',
        src: '/assets/demo-tour.gif',
        title: 'Diseños estructurados y controles en vivo',
        caption: 'Columnas, pasos, tablas y entradas dinámicas renderizadas mientras el modelo escribe — configurables en Auto, Mínimo o Desactivado.',
      },
      {
        fig: 'FIG. 04',
        src: '/assets/plate-04-settings.png',
        title: 'Diagramas interactivos y citas web',
        caption: 'Diagramas de arquitectura clicables, cuestionarios corregidos al instante y búsqueda web con enlaces a las fuentes.',
      },
    ],
  },
  boundary: {
    kicker: 'LÁMINA III — LA FRONTERA',
    title: 'Cada acción cruza tu perímetro.',
    intro:
      'Oort evalúa cada llamada de herramienta mediante un embudo determinista. Las lecturas seguras corren en 0 ms y 0 tokens, mientras que escrituras y comandos pasan por reglas estáticas, sandbox del sistema y tu revisión.',
    diagramTitle: 'EMBUDO DE APROBACIÓN — RESPALDO SEGURO HACIA CONFIRMACIÓN HUMANA',
    nodeRequest: 'LLAMADA DE HERRAMIENTA',
    nodeInvariant: 'INVARIANTES',
    nodeRules: 'REGLAS DENEGAR / PERMITIR (0ms)',
    nodeSandbox: 'SANDBOX DEL SO',
    nodeHuman: 'REVISIÓN DIFF HUMANA',
    nodeExec: 'EJECUTAR',
    tiers: [
      {
        code: '01',
        name: 'Vía rápida de solo lectura',
        latency: '0 ms · 0 tokens',
        desc: 'Por defecto, auto_readonly ejecuta lecturas seguras al instante mientras bloquea escrituras y comandos de shell.',
      },
      {
        code: '02',
        name: 'Reglas estáticas (Denegar prevalece)',
        latency: 'Determinista',
        desc: 'Reglas globales, de proyecto y de sesión. Los comandos encadenados solo pasan si cada segmento está permitido.',
      },
      {
        code: '03',
        name: 'Sandbox a nivel de sistema operativo',
        latency: 'Aislamiento SO',
        desc: 'Ejecuta comandos aprobados en un entorno aislado; interrumpe o redirige al agente en cualquier momento.',
      },
      {
        code: '04',
        name: 'Revisor sin estado y Diff humano',
        latency: 'Respaldo opcional',
        desc: 'Revisor ligero opcional (sin historial, límite de 64 tokens) que siempre recurre a aprobación humana ante cualquier error o duda.',
      },
    ],
  },
  catalogue: {
    kicker: 'LÁMINA IV — CATÁLOGO DEL SISTEMA',
    title: 'Una sola órbita para cada modelo y agente de código.',
    intro:
      'Sin ataduras de suscripción. Conecta tus propias claves API — o mantenlas fuera de SQLite con referencias env:NOMBRE — y cambia de proveedor en cualquier turno.',
    capabilitiesTitle: 'INSTRUMENTOS PRINCIPALES',
    capabilities: [
      {
        num: 'A-01',
        title: 'Tus propios agentes de código (ACP)',
        desc: 'Ejecuta Claude Code, Codex, Antigravity o cualquier agente ACP en local, SSH o HTTP con las mismas aprobaciones e historial.',
      },
      {
        num: 'A-02',
        title: 'Proyectos, SSH y Git Worktrees',
        desc: 'Agrupa chats en proyectos multicarpeta, trabaja por SSH en servidores remotos, aísla sesiones en Git worktrees y abre terminal.',
      },
      {
        num: 'A-03',
        title: 'MCP, Skills, Plugins y Disparadores',
        desc: 'Conecta servidores MCP, flujos SKILL.md, paquetes de plugins, memoria a largo plazo, subagentes, cron y webhooks de GitHub/Jira.',
      },
      {
        num: 'A-04',
        title: 'Caché de prompts y control de gasto',
        desc: 'JSON ordenado canónicamente para caché de prefijo estable, junto con un panel de uso y presupuesto mensual.',
      },
      {
        num: 'A-05',
        title: 'Multimedia, stickers y ramificación',
        desc: 'Adjunta imágenes, Word y Excel; renderiza Markdown, KaTeX, diagramas Mermaid, stickers animados y ramifica cualquier mensaje.',
      },
      {
        num: 'A-06',
        title: 'Bandeja de sistema, app macOS y PWA',
        desc: 'Icono en bandeja / barra de menús de macOS para aprobaciones en vivo, además de PWA móvil y entrada de voz.',
      },
    ],
    providersTitle: 'PROVEEDORES COMPATIBLES',
    colProvider: 'PROVEEDOR',
    colTools: 'HERRAMIENTAS NATIVAS',
    colNotes: 'NOTAS',
    providersNote: 'También compatible con Azure OpenAI, Cloudflare Workers AI, Ollama (local, sin clave), OpenRouter, OpenCode, Command Code y cualquier endpoint compatible.',
  },
  install: {
    kicker: 'LÁMINA V — DESPLIEGUE LOCAL',
    title: 'Compila y arranca en un solo comando.',
    intro: 'Oort se compila desde el código fuente en un único binario autónomo con el frontend web embebido.',
    req: 'Requiere Rust 1.88+ y Node.js 20.19+ / 22.12+.',
    step1Title: '01 · Clonar y compilar',
    step2Title: '02 · Abrir 127.0.0.1:3000',
    step2Desc: 'HTTP y HTTPS (certificado autofirmado) comparten puerto. Abre Ajustes (⌘, / Ctrl+,) → Models para añadir tu clave.',
    step3Title: '03 · Probar sin clave',
    step3Desc: 'Selecciona el proveedor integrado Mock (offline) para explorar tarjetas interactivas, aprobaciones y paneles de trabajo.',
    macosNote: 'macOS: ejecuta `make macos-app` para empaquetar `Oort.app` en la barra de menús (datos en `~/.oort`).',
    securityNote: 'Seguridad: Oort no tiene inicio de sesión. Mantén el enlace en 127.0.0.1 (por defecto) para uso estrictamente local.',
    copy: 'Copiar',
    copied: 'Copiado',
  },
  colophon: {
    originTitle: 'ETIMOLOGÍA · LA NUBE DE OORT',
    originText: 'Nombrado en honor a la nube esférica de cuerpos helados que rodea el sistema solar: silenciosa, vasta y frontera exterior de nuestro hogar.',
    license: 'Licencia MIT',
    builtWith: 'Construido con Rust y React',
    sourceRepo: 'Repositorio fuente',
    issues: 'Issues e ideas',
  },
};
