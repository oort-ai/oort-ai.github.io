import type { Translation } from '../types';

export const en: Translation = {
  meta: {
    title: 'Oort — Your own AI agent workspace',
    description:
      'Chat with the model you like, let it search, read, write and run things, and stay in control of every step, on your own machine.',
  },
  nav: {
    mastheadLeft: 'OBSERVATORY PUBLICATION · LOCAL AGENT WORKSPACE',
    plates: 'Plates',
    boundary: 'Boundary',
    catalogue: 'Catalogue',
    install: 'Install',
    github: 'GitHub',
  },
  hero: {
    specLine1: 'SINGLE RUST BINARY · SQLITE · MIT',
    specLine2: '127.0.0.1:3000 · NO CLOUD ACCOUNT',
    tagline: 'Your own AI agent workspace.',
    lead: 'Chat with the model you like, let it search, read, write and run things, and stay in control of every step, on your own machine. Like the Oort cloud defines the outer boundary of the solar system, Oort defines the local boundary of your tools, keys, and code.',
    ctaInstall: 'Build from source',
    ctaGithub: 'View on GitHub',
    diagramCaption: 'FIG 01. OUTER BOUNDARY PROJECTION — 2,000 TO 100,000 AU',
    diagramShell: 'SANDBOX & APPROVAL SHELL',
    diagramInner: '127.0.0.1 (LOCAL)',
    diagramComet: 'ACP / MCP / MODELS',
  },
  plates: {
    kicker: 'PLATE II — OBSERVATION LOG',
    title: 'Real interface, unretouched.',
    intro:
      'The entire web interface is compiled directly into the Rust binary. Stream answers, inspect diffs, drag live calculators, and work alongside your repository in one window.',
    items: [
      {
        fig: 'FIG. 01',
        src: '/assets/plate-04-everyday.png',
        title: 'Conversation & Workspace',
        caption: 'Stream responses with collapsible reasoning, switch models mid-chat, and browse project files right beside the thread.',
      },
      {
        fig: 'FIG. 02',
        src: '/assets/plate-01-plan.png',
        title: 'Interactive Cards, Canvas & Diff Approval',
        caption: 'A savings planner recalculates live as sliders move, a focus timer opens in the side canvas, and a file edit pauses for inline diff approval.',
      },
      {
        fig: 'FIG. 03',
        src: '/assets/demo-tour.gif',
        title: 'Structured Layouts & Controls',
        caption: 'Side-by-side columns, steps, tables, and live inputs rendered as the model writes them—configurable as Auto, Minimal, or Off.',
      },
      {
        fig: 'FIG. 04',
        src: '/assets/plate-04-settings.png',
        title: 'Clickable Diagrams & Web Citations',
        caption: 'Inspect interactive architecture diagrams, check quizzes on the spot, and verify provider-powered web search with inline source links.',
      },
    ],
  },
  boundary: {
    kicker: 'PLATE III — THE BOUNDARY',
    title: 'Every action passes your perimeter.',
    intro:
      'Oort evaluates tool calls through a deterministic layered funnel. Routine read-only operations execute in 0 ms at 0 tokens, while writes and shell commands stay gated by static rules, an OS-level sandbox, and human diff review.',
    diagramTitle: 'TOOL APPROVAL FUNNEL — FAIL-SAFE TO HUMAN ASK',
    nodeRequest: 'TOOL CALL',
    nodeInvariant: 'INVARIANTS',
    nodeRules: 'DENY / ALLOW RULES (0ms)',
    nodeSandbox: 'OS SANDBOX',
    nodeHuman: 'HUMAN DIFF REVIEW',
    nodeExec: 'EXECUTE',
    tiers: [
      {
        code: '01',
        name: 'Read-Only Fast Path',
        latency: '0 ms · 0 tokens',
        desc: 'Default auto_readonly policy runs safe read operations immediately while gating file writes and shell execution.',
      },
      {
        code: '02',
        name: 'Static Rules (Deny Wins)',
        latency: 'Deterministic',
        desc: 'Global, workspace, and session allow/deny patterns. Chained commands only pass when every segment matches.',
      },
      {
        code: '03',
        name: 'OS-Level Sandbox',
        latency: 'Kernel isolated',
        desc: 'Run approved shell commands inside a confined sandbox; interrupt or steer the agent at any moment while it works.',
      },
      {
        code: '04',
        name: 'Stateless Reviewer & Diff Ask',
        latency: 'Optional fallback',
        desc: 'Optional stateless reviewer (no chat history, 64-token cap) that always fails safe to an inline human Diff approval card.',
      },
    ],
  },
  catalogue: {
    kicker: 'PLATE IV — SYSTEM CATALOGUE',
    title: 'One orbit for every model and coding agent.',
    intro:
      'No subscription lock-in. Connect your own API keys—or keep them out of SQLite with env:NAME references—and switch providers at any turn.',
    capabilitiesTitle: 'CORE INSTRUMENTS',
    capabilities: [
      {
        num: 'A-01',
        title: 'Bring Your Coding Agents (ACP)',
        desc: 'Run Claude Code, Codex, Antigravity, or any ACP agent as a chat—locally or over SSH/HTTP—with the same approvals, cards, and history.',
      },
      {
        num: 'A-02',
        title: 'Projects, SSH & Git Worktrees',
        desc: 'Group chats into multi-folder projects, connect to remote hosts over SSH, isolate sessions in Git worktrees, and open an interactive terminal.',
      },
      {
        num: 'A-03',
        title: 'MCP, Skills, Plugins & Triggers',
        desc: 'Attach MCP servers, reusable SKILL.md workflows, plugin bundles, long-term memory, subagents, cron schedules, and GitHub/Jira webhooks.',
      },
      {
        num: 'A-04',
        title: 'Prompt Caching & Cost Tracking',
        desc: 'Canonical key-sorted JSON keeps prompt prefix caches deterministic across runs, paired with a monthly usage and budget tracker.',
      },
      {
        num: 'A-05',
        title: 'Rich Media, Stickers & Branching',
        desc: 'Attach images, Word, and Excel files; render Markdown, KaTeX math, Mermaid diagrams, animated stickers; edit any turn to branch.',
      },
      {
        num: 'A-06',
        title: 'Desktop Tray, macOS App & PWA',
        desc: 'Runs with a native system tray / macOS menu bar app for live approvals, plus responsive mobile PWA and voice input.',
      },
    ],
    providersTitle: 'SUPPORTED PROVIDERS',
    colProvider: 'PROVIDER',
    colTools: 'NATIVE TOOLS',
    colNotes: 'NOTES',
    providersNote: 'Plus Azure OpenAI, Cloudflare Workers AI, Ollama (local, no key), OpenRouter, OpenCode, Command Code, and any custom OpenAI / Anthropic / Gemini endpoint.',
  },
  install: {
    kicker: 'PLATE V — FIELD DEPLOYMENT',
    title: 'Build and launch in one command.',
    intro: 'Oort compiles from source into a single self-contained binary with the web frontend embedded.',
    req: 'Requires Rust 1.88+ and Node.js 20.19+ / 22.12+.',
    step1Title: '01 · Clone & build',
    step2Title: '02 · Open 127.0.0.1:3000',
    step2Desc: 'HTTP and HTTPS (auto self-signed cert) share the same port. Open Settings (⌘, / Ctrl+,) → Models to add a provider key.',
    step3Title: '03 · Try without a key',
    step3Desc: 'Pick the built-in Mock (offline) provider to explore interactive cards, approvals, and workspace panels immediately.',
    macosNote: 'macOS: run `make macos-app` to package a native menu bar `Oort.app` storing data in `~/.oort`.',
    securityNote: 'Oort has no sign-in by design. Keep it bound to 127.0.0.1 (default); anyone who can reach the port can use your keys and tools.',
    copy: 'Copy',
    copied: 'Copied',
  },
  colophon: {
    originTitle: 'ETYMOLOGY · THE OORT CLOUD',
    originText:
      'Named after the spherical shell of icy bodies surrounding the solar system—quiet, vast, and defining the outer boundary of home.',
    license: 'MIT License',
    builtWith: 'Built with Rust & React',
    sourceRepo: 'Source Repository',
    issues: 'Issues & Ideas',
  },
};
