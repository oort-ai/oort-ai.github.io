import type { Translation } from '../types';

export const ko: Translation = {
  meta: {
    title: 'Oort — 내 머신에서 돌아가는 AI 에이전트 워크스페이스',
    description:
      '원하는 모델과 대화하고 검색·파일 편집·명령 실행을 맡기되, 모든 단계를 직접 승인하고 통제하세요. Rust 단일 바이너리, 로컬 저장.',
  },
  nav: {
    mastheadLeft: '관측 도감 · 로컬 AI 워크스페이스',
    plates: '도판',
    boundary: '보안 경계',
    catalogue: '성표 및 기능',
    install: '설치',
    github: 'GitHub',
  },
  hero: {
    specLine1: 'RUST 단일 바이너리 · SQLITE · MIT',
    specLine2: '127.0.0.1:3000 · 클라우드 계정 없음',
    tagline: '내 머신에서 돌아가는 나만의 AI 에이전트 워크스페이스.',
    lead: '원하는 모델과 대화하고 웹 검색, 파일 읽기·쓰기, 명령 실행을 맡기되 모든 단계를 내 컴퓨터의 경계 안에서 직접 승인하세요. 오르트 구름이 태양계의 외곽 경계를 이루듯, Oort는 당신의 키·코드·환경을 지킵니다.',
    ctaInstall: '소스에서 빌드',
    ctaGithub: 'GitHub에서 보기',
    diagramCaption: '그림 01. 외곽 경계 투영 — 2,000 ~ 100,000 AU',
    diagramShell: '샌드박스 및 승인 외곽',
    diagramInner: '127.0.0.1 (로컬)',
    diagramComet: 'ACP / MCP / 멀티 모델',
  },
  plates: {
    kicker: '도판 II — 실기 관측 기록',
    title: '꾸밈없는 실제 인터페이스.',
    intro:
      '웹 인터페이스 전체가 Rust 단일 바이너리에 내장되어 있습니다. 실시간 추론 스트리밍, 움직이는 계산 카드, Diff 승인, 파일 편집과 터미널을 한 창에서 다루세요.',
    items: [
      {
        fig: 'FIG. 01',
        src: '/assets/plate-04-everyday.png',
        title: '대화와 프로젝트 워크스페이스',
        caption: '접을 수 있는 추론 과정과 스트리밍 응답, 대화 도중 모델 전환, 채팅 옆에서 바로 파일 탐색과 편집.',
      },
      {
        fig: 'FIG. 02',
        src: '/assets/plate-01-plan.png',
        title: '인터랙티브 카드, 캔버스 및 Diff 승인',
        caption: '슬라이더에 따라 즉시 재계산되는 카드, 사이드 캔버스 앱, 스티커 응답, 파일 수정 전 Diff 승인 흐름.',
      },
      {
        fig: 'FIG. 03',
        src: '/assets/demo-tour.gif',
        title: '구조화된 레이아웃과 실시간 컨트롤',
        caption: '모델이 작성하는 동시에 렌더링되는 다단 레이아웃, 단계별 안내, 표와 연동 입력控件.',
      },
      {
        fig: 'FIG. 04',
        src: '/assets/plate-04-settings.png',
        title: '클릭 가능한 다이어그램과 출처 검색',
        caption: '요소를 클릭해 세부 정보를 확인하는 다이어그램, 즉시 채점 퀴즈, 출처 링크가 포함된 웹 검색.',
      },
    ],
  },
  boundary: {
    kicker: '도판 III — 경계와 승인',
    title: '모든 실행은 당신의 경계를 통과합니다.',
    intro:
      'Oort는 결정론적 다층 승인 퍼널로 도구 호출을 검사합니다. 안전한 읽기는 0 ms·0 토큰으로 통과하며, 쓰기와 셸 명령은 정적 규칙, OS 샌드박스, 사람의 Diff 검토를 거칩니다.',
    diagramTitle: '도구 승인 퍼널 — 불확실할 때는 항상 사람의 확인으로 폴백',
    nodeRequest: '도구 호출',
    nodeInvariant: '불변 조건',
    nodeRules: '정적 거부 / 허용 규칙 (0ms)',
    nodeSandbox: 'OS 샌드박스',
    nodeHuman: '사람의 Diff 검토',
    nodeExec: '실행',
    tiers: [
      {
        code: '01',
        name: '읽기 전용 고속 경로',
        latency: '0 ms · 0 tokens',
        desc: '기본 auto_readonly 정책은 안전한 읽기 도구를 즉시 실행하고 쓰기 및 셸 명령은 차단합니다.',
      },
      {
        code: '02',
        name: '정적 규칙 (거부 우선)',
        latency: '결정론적 매칭',
        desc: '전역·워크스페이스·세션별 허용/거부 규칙. 연결된 명령은 모든 구간이 일치할 때만 자동 통과합니다.',
      },
      {
        code: '03',
        name: 'OS 수준 샌드박스',
        latency: '프로세스 격리',
        desc: '승인된 명령을 격리된 샌드박스에서 실행하며, 작업 중 언제든지 중단하거나 방향을 바꿀 수 있습니다.',
      },
      {
        code: '04',
        name: '상태 비저장 검토기 및 Diff 확인',
        latency: '선택적 보완층',
        desc: '대화 이력을 보내지 않는 경량 검토 모델(최대 64 토큰) 지원. 오류나 타임아웃 시 항상 사람의 확인으로 안전하게 폴백합니다.',
      },
    ],
  },
  catalogue: {
    kicker: '도판 IV — 시스템 성표',
    title: '모든 모델과 코딩 에이전트를 하나의 궤도에.',
    intro:
      '특정 구독에 묶이지 않습니다. 직접 API 키를 연결하거나(DB 저장을 피하는 env:NAME 지원) 대화 도중 자유롭게 프로바이더를 전환하세요.',
    capabilitiesTitle: '핵심 기능',
    capabilities: [
      {
        num: 'A-01',
        title: '외부 코딩 에이전트 연결 (ACP)',
        desc: 'Claude Code, Codex, Antigravity 및 모든 ACP 에이전트를 로컬·SSH·HTTP로 연결해 동일한 승인·카드·이력을 공유합니다.',
      },
      {
        num: 'A-02',
        title: '프로젝트, SSH 및 Git Worktree',
        desc: '다중 폴더 프로젝트, SSH 원격 작업, 대화별 독립 Git Worktree와 대화형 터미널을 나란히 사용하세요.',
      },
      {
        num: 'A-03',
        title: 'MCP, Skills, 플러그인 및 스케줄',
        desc: 'MCP 서버, 재사용 가능한 SKILL.md, 플러그인 번들, 장기 메모리, 서브에이전트, Cron 및 GitHub/Jira 웹훅 지원.',
      },
      {
        num: 'A-04',
        title: '프롬프트 캐싱 및 비용 추적',
        desc: '정규화된 키 정렬 JSON으로 프리픽스 캐시 적중을 유지하고 월간 예산 대비 사용량을 추정합니다.',
      },
      {
        num: 'A-05',
        title: '리치 미디어, 스티커 및 대화 분기',
        desc: '이미지·Word·Excel 첨부, Markdown·수식·Mermaid·애니메이션 스티커, 임의 메시지 편집으로 대화 분기.',
      },
      {
        num: 'A-06',
        title: '시스템 트레이, macOS 앱 및 PWA',
        desc: '실시간 승인 알림을 제공하는 트레이 / macOS 메뉴 막대 앱, 모바일 PWA와 음성 입력을 지원합니다.',
      },
    ],
    providersTitle: '지원 프로바이더',
    colProvider: '프로바이더',
    colTools: '네이티브 도구',
    colNotes: '비고',
    providersNote: 'Azure OpenAI, Cloudflare Workers AI, Ollama(로컬·키 불필요), OpenRouter, OpenCode, Command Code 및 모든 호환 엔드포인트를 지원합니다.',
  },
  install: {
    kicker: '도판 V — 현장 배포',
    title: '명령 한 줄로 빌드하고 실행하세요.',
    intro: '웹 프론트엔드가 Rust 단일 바이너리에 내장되어 빌드 후 어느 폴더에서나 단독 실행할 수 있습니다.',
    req: '요구 사항: Rust 1.88+ 및 Node.js 20.19+ / 22.12+.',
    step1Title: '01 · 클론 및 빌드',
    step2Title: '02 · 127.0.0.1:3000 열기',
    step2Desc: '같은 포트에서 HTTP와 HTTPS(자체 서명 인증서 자동 생성)를 지원합니다. 설정(⌘, / Ctrl+,) → Models에서 키를 추가하세요.',
    step3Title: '03 · 키 없이 체험하기',
    step3Desc: '내장된 Mock (offline) 프로바이더를 선택하면 API 키 없이도 카드와 승인 흐름을 바로 둘러볼 수 있습니다.',
    macosNote: 'macOS에서는 `make macos-app`으로 메뉴 막대 앱 `Oort.app`을 패키징할 수 있습니다(데이터는 `~/.oort`에 저장).',
    securityNote: '보안 안내: Oort는 로그인 기능이 없습니다. 기본값인 127.0.0.1로 로컬 전용으로 유지하세요.',
    copy: '복사',
    copied: '복사됨',
  },
  colophon: {
    originTitle: '어원 · 오르트 구름 (OORT CLOUD)',
    originText: '태양계 최외곽을 구형으로 감싸는 얼음 천체 구름—고요하고 광대하며 우리가 속한 세계의 경계를 이루는 이름에서 따왔습니다.',
    license: 'MIT 라이선스',
    builtWith: 'Rust 및 React로 제작',
    sourceRepo: '소스 저장소',
    issues: '이슈 및 제안',
  },
};
