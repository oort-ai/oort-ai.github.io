import type { Translation } from '../types';

export const de: Translation = {
  meta: {
    title: 'Oort — Dein lokaler KI-Agent-Arbeitsbereich',
    description:
      'Chatte mit jedem gewünschten Modell, lass es suchen, Dateien bearbeiten und Befehle ausführen — vollständig unter deiner Kontrolle auf deinem eigenen Rechner.',
  },
  nav: {
    mastheadLeft: 'OBSERVATORIUMS-PUBLIKATION · LOKALER KI-AGENT',
    plates: 'Tafeln',
    boundary: 'Grenze',
    catalogue: 'Katalog',
    install: 'Installation',
    github: 'GitHub',
  },
  hero: {
    specLine1: 'EINZELNE RUST-BINARY · SQLITE · MIT',
    specLine2: '127.0.0.1:3000 · KEIN CLOUD-KONTO',
    tagline: 'Dein eigener lokaler KI-Agent-Arbeitsbereich.',
    lead: 'Nutze jedes gewünschte Sprachmodell für Websuche, Dateibearbeitung und Terminalbefehle — und behalte bei jedem Schritt die volle Kontrolle auf deiner Maschine. Wie die Oortsche Wolke die äußere Grenze des Sonnensystems bildet, zieht Oort die lokale Grenze für deine Schlüssel und deinen Code.',
    ctaInstall: 'Aus Quellcode bauen',
    ctaGithub: 'Auf GitHub ansehen',
    diagramCaption: 'ABB. 01. ÄUSSERE GRENZPROJEKTION — 2.000 BIS 100.000 AE',
    diagramShell: 'SANDBOX- & FREIGABEHÜLLE',
    diagramInner: '127.0.0.1 (LOKAL)',
    diagramComet: 'ACP / MCP / MODELLE',
  },
  plates: {
    kicker: 'TAFEL II — BEOBACHTUNGSPROTOKOLL',
    title: 'Echte Oberfläche, unretuschiert.',
    intro:
      'Die gesamte Weboberfläche ist direkt in die Rust-Binary eingebettet. Verfolge Denkschritte live, nutze interaktive Karten, prüfe Diffs und arbeite direkt neben deinem Repository.',
    items: [
      {
        fig: 'FIG. 01',
        src: '/assets/plate-04-everyday.png',
        title: 'Chat & Projekt-Arbeitsbereich',
        caption: 'Live-Streaming mit einklappbarem Reasoning, Modellwechsel mitten im Gespräch und integrierter Datei-Ansicht.',
      },
      {
        fig: 'FIG. 02',
        src: '/assets/plate-01-plan.png',
        title: 'Interaktive Karten, Canvas & Diff-Freigabe',
        caption: 'Live-Rechner mit Schiebereglern, Fokus-Timer im Seiten-Canvas, Sticker und Datei-Änderungen mit Diff-Prüfung.',
      },
      {
        fig: 'FIG. 03',
        src: '/assets/demo-tour.gif',
        title: 'Strukturierte Layouts & Steuerelemente',
        caption: 'Spalten, Schrittfolgen, Tabellen und dynamische Regler werden während des Schreibens gerendert.',
      },
      {
        fig: 'FIG. 04',
        src: '/assets/plate-04-settings.png',
        title: 'Klickbare Diagramme & Web-Quellen',
        caption: 'Interaktive Architekturdiagramme, direkte Quiz-Prüfung und Websuche mit Quellenlinks unter der Antwort.',
      },
    ],
  },
  boundary: {
    kicker: 'TAFEL III — DIE GRENZE',
    title: 'Jede Aktion passiert deinen Perimeter.',
    intro:
      'Oort prüft Tool-Aufrufe über einen deterministischen Freigabetrichter. Reine Lesezugriffe laufen in 0 ms und 0 Tokens, während Schreibvorgänge und Shell-Befehle durch Regeln, OS-Sandbox und Diff-Freigabe geschützt sind.',
    diagramTitle: 'TOOL-FREIGABETRICHTER — IM ZWEIFEL IMMER MENSCHLICHE PRÜFUNG',
    nodeRequest: 'TOOL-AUFRUF',
    nodeInvariant: 'INVARIANTEN',
    nodeRules: 'DENY- / ALLOW-REGELN (0ms)',
    nodeSandbox: 'OS-SANDBOX',
    nodeHuman: 'MENSCHLICHE DIFF-PRÜFUNG',
    nodeExec: 'AUSFÜHREN',
    tiers: [
      {
        code: '01',
        name: 'Nur-Lese-Schnellpfad',
        latency: '0 ms · 0 Tokens',
        desc: 'Standardmäßig führt auto_readonly sichere Lese-Tools direkt aus und sperrt Schreibzugriffe sowie Shell-Befehle.',
      },
      {
        code: '02',
        name: 'Statische Regeln (Deny gewinnt)',
        latency: 'Deterministisch',
        desc: 'Globale, Projekt- und Sitzungsregeln. Verkettete Befehle passieren nur, wenn jedes Segment erlaubt ist.',
      },
      {
        code: '03',
        name: 'OS-Level-Sandbox',
        latency: 'Systemisoliert',
        desc: 'Führt freigegebene Befehle isoliert aus; der Agent lässt sich jederzeit unterbrechen oder umsteuern.',
      },
      {
        code: '04',
        name: 'Zustandsloser Prüfer & Diff-Abfrage',
        latency: 'Optionaler Fallback',
        desc: 'Optionales leichtgewichtiges Prüfmodell (ohne Verlauf, max. 64 Tokens), das bei Fehlern sicher auf menschliche Prüfung zurückfällt.',
      },
    ],
  },
  catalogue: {
    kicker: 'TAFEL IV — SYSTEMKATALOG',
    title: 'Ein Orbit für alle Modelle und Coding-Agents.',
    intro:
      'Kein Anbieter-Lock-in. Nutze eigene API-Schlüssel — oder referenziere sie per env:NAME außerhalb von SQLite — und wechsle Modelle jederzeit.',
    capabilitiesTitle: 'KERNINSTRUMENTE',
    capabilities: [
      {
        num: 'A-01',
        title: 'Eigene Coding-Agents (ACP)',
        desc: 'Starte Claude Code, Codex, Antigravity oder jeden ACP-Agent lokal, über SSH oder HTTP mit denselben Freigaben.',
      },
      {
        num: 'A-02',
        title: 'Projekte, SSH & Git Worktrees',
        desc: 'Ordne Chats in Multi-Ordner-Projekte, verbinde Remote-Server via SSH, isoliere Sessions per Git Worktree und nutze das Terminal.',
      },
      {
        num: 'A-03',
        title: 'MCP, Skills, Plugins & Trigger',
        desc: 'Binde MCP-Server, wiederverwendbare SKILL.md-Workflows, Plugins, Langzeitgedächtnis, Subagents und Webhooks ein.',
      },
      {
        num: 'A-04',
        title: 'Prompt-Caching & Kostenkontrolle',
        desc: 'Kanonisch sortiertes JSON hält Prefix-Caches stabil, ergänzt durch eine monatliche Nutzungs- und Budgetübersicht.',
      },
      {
        num: 'A-05',
        title: 'Medien, Sticker & Verzweigungen',
        desc: 'Bilder-, Word- und Excel-Vorschau, Markdown, KaTeX, Mermaid-Diagramme, animierte Sticker und Chat-Branches.',
      },
      {
        num: 'A-06',
        title: 'System-Tray, macOS-App & PWA',
        desc: 'Desktop-Tray / macOS-Menüleisten-App für Live-Freigaben sowie responsive Mobile-PWA und Spracheingabe.',
      },
    ],
    providersTitle: 'UNTERSTÜTZTE ANBIETER',
    colProvider: 'ANBIETER',
    colTools: 'NATIVE TOOLS',
    colNotes: 'HINWEISE',
    providersNote: 'Außerdem Azure OpenAI, Cloudflare Workers AI, Ollama (lokal, ohne Schlüssel), OpenRouter, OpenCode, Command Code und beliebige kompatible Endpunkte.',
  },
  install: {
    kicker: 'TAFEL V — LOKALE BEREITSTELLUNG',
    title: 'In einem Befehl bauen und starten.',
    intro: 'Oort kompiliert aus dem Quellcode zu einer einzigen eigenständigen Binary mit eingebettetem Web-Frontend.',
    req: 'Erfordert Rust 1.88+ und Node.js 20.19+ / 22.12+.',
    step1Title: '01 · Klonen & bauen',
    step2Title: '02 · 127.0.0.1:3000 öffnen',
    step2Desc: 'HTTP und HTTPS (selbstsigniertes Zertifikat) nutzen denselben Port. Unter Einstellungen (⌘, / Ctrl+,) → Models Schlüssel eintragen.',
    step3Title: '03 · Ohne Schlüssel testen',
    step3Desc: 'Wähle den integrierten Mock (offline)-Anbieter, um Karten, Freigaben und den Arbeitsbereich sofort auszuprobieren.',
    macosNote: 'macOS: Mit `make macos-app` entsteht die Menüleisten-App `Oort.app` mit Datenablage unter `~/.oort`.',
    securityNote: 'Sicherheitshinweis: Oort hat keinen Login. Belasse die Bindung auf 127.0.0.1 (Standard) für rein lokalen Zugriff.',
    copy: 'Kopieren',
    copied: 'Kopiert',
  },
  colophon: {
    originTitle: 'HERKUNFT · DIE OORTSCHE WOLKE',
    originText: 'Benannt nach der kugelförmigen Hülle aus Eiskörpern rund um das Sonnensystem — still, weit und die äußere Grenze unseres Zuhauses.',
    license: 'MIT-Lizenz',
    builtWith: 'Entwickelt mit Rust & React',
    sourceRepo: 'Quellcode-Repository',
    issues: 'Issues & Ideen',
  },
};
