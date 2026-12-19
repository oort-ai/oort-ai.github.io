import type { Translation } from '../types';

export const fr: Translation = {
  meta: {
    title: 'Oort — Votre espace de travail d’agent IA local',
    description:
      'Discutez avec le modèle de votre choix, laissez-le chercher, lire, écrire et exécuter des commandes tout en gardant le contrôle sur votre machine.',
  },
  nav: {
    mastheadLeft: 'PUBLICATION D’OBSERVATOIRE · AGENT IA LOCAL',
    plates: 'Planches',
    boundary: 'Frontière',
    catalogue: 'Catalogue',
    install: 'Installation',
    github: 'GitHub',
  },
  hero: {
    specLine1: 'BINAIRE RUST UNIQUE · SQLITE · MIT',
    specLine2: '127.0.0.1:3000 · SANS COMPTE CLOUD',
    tagline: 'Votre propre espace de travail d’agent IA.',
    lead: 'Discutez avec le modèle de votre choix, laissez-le chercher sur le web, éditer vos fichiers et lancer des commandes, tout en validant chaque étape sur votre machine. Comme le nuage d’Oort trace la frontière du système solaire, Oort protège la frontière de vos clés et de votre code.',
    ctaInstall: 'Compiler depuis les sources',
    ctaGithub: 'Voir sur GitHub',
    diagramCaption: 'FIG 01. PROJECTION DE LA FRONTIÈRE — 2 000 À 100 000 UA',
    diagramShell: 'SANDBOX & COUCHE D’APPROBATION',
    diagramInner: '127.0.0.1 (LOCAL)',
    diagramComet: 'ACP / MCP / MODÈLES',
  },
  plates: {
    kicker: 'PLANCHE II — JOURNAL D’OBSERVATION',
    title: 'L’interface réelle, sans retouche.',
    intro:
      'Toute l’interface web est compilée dans le binaire Rust. Suivez le raisonnement en direct, manipulez des cartes interactives, validez vos diffs et explorez votre dépôt dans une seule fenêtre.',
    items: [
      {
        fig: 'FIG. 01',
        src: '/assets/plate-04-everyday.png',
        title: 'Conversation & Espace de travail',
        caption: 'Réponses en streaming avec raisonnement repliable, changement de modèle en cours de fil et explorateur de fichiers intégré.',
      },
      {
        fig: 'FIG. 02',
        src: '/assets/plate-01-plan.png',
        title: 'Cartes interactives, Canvas & Approbation Diff',
        caption: 'Calculateurs recalculés au glissement, minuteur dans le panneau latéral, autocollants et validation d’édition par diff.',
      },
      {
        fig: 'FIG. 03',
        src: '/assets/demo-tour.gif',
        title: 'Mises en page structurées et contrôles',
        caption: 'Colonnes, étapes, tableaux et contrôles interactifs rendus au fil de l’écriture — réglables en Auto, Minimal ou Off.',
      },
      {
        fig: 'FIG. 04',
        src: '/assets/plate-04-settings.png',
        title: 'Diagrammes cliquables & Sources web',
        caption: 'Schémas d’architecture cliquables, quiz corrigés instantanément et recherche web avec liens vers les sources.',
      },
    ],
  },
  boundary: {
    kicker: 'PLANCHE III — LA FRONTIÈRE',
    title: 'Chaque action franchit votre périmètre.',
    intro:
      'Oort évalue chaque appel d’outil via un entonnoir déterministe. Les lectures sûres s’exécutent en 0 ms et 0 token, tandis que les écritures et commandes shell passent par des règles statiques, un sandbox OS et votre validation.',
    diagramTitle: 'ENTONNOIR D’APPROBATION — REPLI SÛR VERS L’HUMAIN',
    nodeRequest: 'APPEL D’OUTIL',
    nodeInvariant: 'INVARIANTS',
    nodeRules: 'RÈGLES REFUS / ACCORD (0ms)',
    nodeSandbox: 'SANDBOX OS',
    nodeHuman: 'REVUE DIFF HUMAINE',
    nodeExec: 'EXÉCUTER',
    tiers: [
      {
        code: '01',
        name: 'Voie rapide lecture seule',
        latency: '0 ms · 0 token',
        desc: 'Par défaut, auto_readonly exécute immédiatement les lectures sûres tout en bloquant les écritures et commandes.',
      },
      {
        code: '02',
        name: 'Règles statiques (Refus prioritaire)',
        latency: 'Déterministe',
        desc: 'Règles globales, de projet ou de session. Les commandes chaînées ne passent que si chaque segment est autorisé.',
      },
      {
        code: '03',
        name: 'Sandbox au niveau du système',
        latency: 'Isolé par l’OS',
        desc: 'Exécutez les commandes approuvées dans un bac à sable confiné ; interrompez ou réorientez l’agent à tout moment.',
      },
      {
        code: '04',
        name: 'Relecteur sans état & Diff humain',
        latency: 'Optionnel',
        desc: 'Relecteur léger optionnel (sans historique, plafond 64 tokens) qui bascule toujours vers une confirmation humaine en cas de doute.',
      },
    ],
  },
  catalogue: {
    kicker: 'PLANCHE IV — CATALOGUE SYSTÈME',
    title: 'Une seule orbite pour tous vos modèles et agents.',
    intro:
      'Aucun verrouillage fournisseur. Utilisez vos propres clés API — ou référencez-les via env:NOM sans les stocker — et changez de modèle à tout moment.',
    capabilitiesTitle: 'INSTRUMENTS PRINCIPAUX',
    capabilities: [
      {
        num: 'A-01',
        title: 'Agents de code externes (ACP)',
        desc: 'Pilotez Claude Code, Codex, Antigravity ou tout agent ACP en local, SSH ou HTTP avec le même système d’approbation.',
      },
      {
        num: 'A-02',
        title: 'Projets, SSH & Git Worktrees',
        desc: 'Regroupez vos fils en projets multi-dossiers, travaillez sur des serveurs SSH, isolez via Git worktree et ouvrez un terminal.',
      },
      {
        num: 'A-03',
        title: 'MCP, Skills, Plugins & Déclencheurs',
        desc: 'Connectez des serveurs MCP, des workflows SKILL.md, des plugins, une mémoire longue, des sous-agents et des webhooks.',
      },
      {
        num: 'A-04',
        title: 'Cache de préfixe & Suivi des coûts',
        desc: 'Sérialisation JSON canonique pour un cache déterministe, accompagnée d’un suivi des dépenses face à votre budget mensuel.',
      },
      {
        num: 'A-05',
        title: 'Médias riches, Stickers & Branches',
        desc: 'Pièces jointes images, Word et Excel ; rendu Markdown, KaTeX, Mermaid, stickers animés et bifurcation de conversation.',
      },
      {
        num: 'A-06',
        title: 'Icône système, App macOS & PWA',
        desc: 'Icône de barre de menus / zone de notification pour les approbations en direct, PWA mobile et saisie vocale.',
      },
    ],
    providersTitle: 'FOURNISSEURS PRIS EN CHARGE',
    colProvider: 'FOURNISSEUR',
    colTools: 'OUTILS NATIFS',
    colNotes: 'NOTES',
    providersNote: 'Également compatible avec Azure OpenAI, Cloudflare Workers AI, Ollama (local, sans clé), OpenRouter, OpenCode, Command Code et tout point de terminaison compatible.',
  },
  install: {
    kicker: 'PLANCHE V — DÉPLOIEMENT LOCAL',
    title: 'Compilez et lancez en une commande.',
    intro: 'Oort se compile depuis les sources en un unique binaire autonome embarquant l’interface web.',
    req: 'Prérequis : Rust 1.88+ et Node.js 20.19+ / 22.12+.',
    step1Title: '01 · Cloner et compiler',
    step2Title: '02 · Ouvrir 127.0.0.1:3000',
    step2Desc: 'HTTP et HTTPS (certificat auto-signé) partagent le même port. Ouvrez Réglages (⌘, / Ctrl+,) → Models pour ajouter une clé.',
    step3Title: '03 · Essayer sans clé',
    step3Desc: 'Choisissez le fournisseur intégré Mock (offline) pour explorer cartes interactives, approbations et panneau de travail.',
    macosNote: 'macOS : lancez `make macos-app` pour créer l’application de barre de menus `Oort.app` (données dans `~/.oort`).',
    securityNote: 'Sécurité : Oort n’a pas d’authentification. Gardez-le lié à 127.0.0.1 (par défaut) pour un usage strictement local.',
    copy: 'Copier',
    copied: 'Copié',
  },
  colophon: {
    originTitle: 'ÉTYMOLOGIE · LE NUAGE D’OORT',
    originText: 'Nommé d’après l’enveloppe sphérique de corps glacés entourant le système solaire — silencieuse, vaste, traçant la frontière de notre foyer.',
    license: 'Licence MIT',
    builtWith: 'Construit avec Rust & React',
    sourceRepo: 'Dépôt source',
    issues: 'Tickets & Idées',
  },
};
