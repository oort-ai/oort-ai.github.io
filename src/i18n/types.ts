export type Locale = 'en' | 'zh-cn' | 'zh-tw' | 'ja' | 'ko' | 'fr' | 'de' | 'es';

export interface LocaleMeta {
  code: Locale;
  htmlLang: string;
  nativeName: string;
  shortLabel: string;
  href: string;
}

export const LOCALES: LocaleMeta[] = [
  { code: 'en', htmlLang: 'en', nativeName: 'English', shortLabel: 'EN', href: '/' },
  { code: 'zh-cn', htmlLang: 'zh-CN', nativeName: '简体中文', shortLabel: '简中', href: '/zh-cn/' },
  { code: 'zh-tw', htmlLang: 'zh-TW', nativeName: '繁體中文', shortLabel: '繁中', href: '/zh-tw/' },
  { code: 'ja', htmlLang: 'ja', nativeName: '日本語', shortLabel: '日本語', href: '/ja/' },
  { code: 'ko', htmlLang: 'ko', nativeName: '한국어', shortLabel: '한국어', href: '/ko/' },
  { code: 'fr', htmlLang: 'fr', nativeName: 'Français', shortLabel: 'FR', href: '/fr/' },
  { code: 'de', htmlLang: 'de', nativeName: 'Deutsch', shortLabel: 'DE', href: '/de/' },
  { code: 'es', htmlLang: 'es', nativeName: 'Español', shortLabel: 'ES', href: '/es/' },
];

export interface PlateFigure {
  fig: string;
  src: string;
  title: string;
  caption: string;
}

export interface BoundaryTier {
  code: string;
  name: string;
  latency: string;
  desc: string;
}

export interface CapabilityItem {
  num: string;
  title: string;
  desc: string;
  highlights: string[];
}

export interface Translation {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    mastheadLeft: string;
    plates: string;
    boundary: string;
    catalogue: string;
    install: string;
    github: string;
  };
  hero: {
    specLine1: string;
    specLine2: string;
    tagline: string;
    lead: string;
    ctaInstall: string;
    ctaGithub: string;
    diagramCaption: string;
    diagramShell: string;
    diagramInner: string;
    diagramComet: string;
  };
  plates: {
    kicker: string;
    title: string;
    intro: string;
    items: PlateFigure[];
  };
  boundary: {
    kicker: string;
    title: string;
    intro: string;
    diagramTitle: string;
    nodeRequest: string;
    nodeInvariant: string;
    nodeRules: string;
    nodeSandbox: string;
    nodeHuman: string;
    nodeExec: string;
    tiers: BoundaryTier[];
  };
  catalogue: {
    kicker: string;
    title: string;
    intro: string;
    capabilitiesTitle: string;
    capabilities: CapabilityItem[];
    providersTitle: string;
    colProvider: string;
    colTools: string;
    colNotes: string;
    providersNote: string;
  };
  install: {
    kicker: string;
    title: string;
    intro: string;
    req: string;
    step1Title: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    macosNote: string;
    securityNote: string;
    copy: string;
    copied: string;
  };
  colophon: {
    originTitle: string;
    originText: string;
    license: string;
    builtWith: string;
    sourceRepo: string;
    issues: string;
  };
}
