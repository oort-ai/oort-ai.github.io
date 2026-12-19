import type { Translation } from '../types';

export const zhTw: Translation = {
  meta: {
    title: 'Oort — 運行在你本機的 AI Agent 工作空間',
    description:
      '接入你喜歡的任意模型，讓它搜尋、讀寫檔案、執行指令，並在每一步由你掌控。Rust 單一二進位檔，本地儲存。',
  },
  nav: {
    mastheadLeft: '觀測圖鑑 · 本地 AI 工作空間',
    plates: '實機圖版',
    boundary: '安全邊界',
    catalogue: '星表與能力',
    install: '快速開始',
    github: 'GitHub',
  },
  hero: {
    specLine1: 'RUST 單一執行檔 · SQLITE · MIT 開源',
    specLine2: '127.0.0.1:3000 · 無需雲端帳號',
    tagline: '屬於你自己的本地 AI Agent 工作空間。',
    lead: '用你喜歡的任意模型對話，讓它搜尋網頁、讀寫專案檔案、執行終端機指令，而每一步操作都在你本機的審批邊界之內。如同歐特雲勾勒出太陽系的最外層邊界，Oort 守住你的金鑰、程式碼與工作環境。',
    ctaInstall: '從原始碼建置',
    ctaGithub: '在 GitHub 查看',
    diagramCaption: '圖 01. 外層邊界投影 — 2,000 至 100,000 天文單位',
    diagramShell: '沙盒與審批外殼',
    diagramInner: '127.0.0.1（本機）',
    diagramComet: 'ACP / MCP / 多模型',
  },
  plates: {
    kicker: '圖版 II — 實機觀測紀錄',
    title: '真實介面，不加濾鏡。',
    intro:
      '整個 Web 介面直接內嵌編譯於 Rust 單一執行檔中。即時檢視思考過程、拖曳互動計算卡片、透過 Diff 審批程式碼修改，並在同一視窗中操作檔案與終端機。',
    items: [
      {
        fig: 'FIG. 01',
        src: '/assets/plate-04-everyday.png',
        title: '對話與專案工作區',
        caption: '串流輸出與可折疊推理過程，支援在對話中途隨時切換模型，並在側邊直接瀏覽與編輯專案檔案。',
      },
      {
        fig: 'FIG. 02',
        src: '/assets/plate-01-plan.png',
        title: '互動卡片、側邊畫布與 Diff 審批',
        caption: '拖動滑桿即時重算的計算器卡片、在側邊畫布運行的計時器應用、貼圖互動，以及檔案寫入前的 Diff 審批。',
      },
      {
        fig: 'FIG. 03',
        src: '/assets/demo-tour.gif',
        title: '結構化排版與動態控制項',
        caption: '並排欄位、步驟卡片、表格與聯動控制項在模型生成時即時渲染，可依對話設為自動、精簡或關閉。',
      },
      {
        fig: 'FIG. 04',
        src: '/assets/plate-04-settings.png',
        title: '可點擊架構圖與聯網溯源',
        caption: '點擊節點展開細節的互動圖表、即時核對答案的小測驗，以及附帶原文來源連結的聯網搜尋。',
      },
    ],
  },
  boundary: {
    kicker: '圖版 III — 邊界與審批',
    title: '每一次操作，都經過你的邊界。',
    intro:
      'Oort 透過分層審批漏斗評估每一次工具呼叫：常規唯讀操作以 0 ms / 0 token 直接放行，而檔案寫入與指令執行則由靜態規則、OS 級沙盒與人工 Diff 審批層層把關。',
    diagramTitle: '工具審批漏斗 — 異常預設回退至人工確認',
    nodeRequest: '工具呼叫請求',
    nodeInvariant: '硬性不變量',
    nodeRules: '靜態拒絕 / 允許規則 (0ms)',
    nodeSandbox: 'OS 級沙盒',
    nodeHuman: '人工 Diff 審批',
    nodeExec: '放行執行',
    tiers: [
      {
        code: '01',
        name: '唯讀快速通道',
        latency: '0 ms · 0 token',
        desc: '預設 auto_readonly 策略自動放行內建唯讀工具，同時攔截檔案寫入與終端機指令。',
      },
      {
        code: '02',
        name: '靜態規則（拒絕優先）',
        latency: '確定性比對',
        desc: '支援全域、工作區與會話級規則；組合指令（&&、|、;）必須每一段都符合允許規則才會自動放行。',
      },
      {
        code: '03',
        name: 'OS 級程序沙盒',
        latency: '系統級隔離',
        desc: '在隔離沙盒中執行受控指令，並支援在 Agent 工作過程中隨時中斷或調整方向。',
      },
      {
        code: '04',
        name: '無狀態審查器與人工 Diff',
        latency: '可選兜底',
        desc: '可選輕量審查模型（不傳送歷史、限 64 token），任何逾時或不確定情況一律安全回退至人工確認。',
      },
    ],
  },
  catalogue: {
    kicker: '圖版 IV — 系統星表',
    title: '所有模型與 Coding Agent，匯入同一軌道。',
    intro:
      '不綁定任何雲端廠商訂閱。填入你自己的 API Key（或使用 env:NAME 環境變數避免寫入資料庫），隨時在同一場對話中切換模型。',
    capabilitiesTitle: '核心儀器',
    capabilities: [
      {
        num: 'A-01',
        title: '接入外部 Coding Agent（ACP）',
        desc: '將 Claude Code、Codex、Antigravity 或任意 ACP Agent 作為會話接入（支援本機、SSH 與 HTTP），共享審批、卡片與歷史紀錄。',
      },
      {
        num: 'A-02',
        title: '多目錄專案、SSH 與 Git Worktree',
        desc: '依專案組織多個資料夾，透過 SSH 連線遠端主機，為單一對話分配獨立 Git Worktree，並排使用互動式終端機。',
      },
      {
        num: 'A-03',
        title: 'MCP、Skills、外掛與排程觸發',
        desc: '連接 MCP 伺服器、重用 SKILL.md 技能、載入外掛套件、長期記憶與子 Agent，支援 Cron 排程與 GitHub/Jira Webhook。',
      },
      {
        num: 'A-04',
        title: 'Prompt 快取與費用預算',
        desc: '規範化鍵排序 JSON 確保前綴快取穩定命中，內建月度用量統計與花費預算追蹤頁面。',
      },
      {
        num: 'A-05',
        title: '富媒體、貼圖與分支對話',
        desc: '支援圖片、Word/Excel 預覽，渲染 Markdown、KaTeX 公式、Mermaid 圖表與動態貼圖，編輯任意訊息即可建立對話分支。',
      },
      {
        num: 'A-06',
        title: '系統匣、macOS 選單列與 PWA',
        desc: '桌面端內建系統匣 / macOS 選單列審批提示，同時支援手機與平板安裝為 PWA，並提供語音輸入。',
      },
    ],
    providersTitle: '支援的模型供應商',
    colProvider: '供應商',
    colTools: '原生工具',
    colNotes: '說明',
    providersNote: '同時支援 Azure OpenAI、Cloudflare Workers AI、Ollama（本地免金鑰）、OpenRouter、OpenCode、Command Code 及任意 OpenAI / Anthropic / Gemini 相容端點。',
  },
  install: {
    kicker: '圖版 V — 現場部署',
    title: '一條指令，從原始碼啟動。',
    intro: 'Oort 將 Web 前端直接打包進單一 Rust 可執行檔，建置完成後可在任意目錄獨立運行。',
    req: '環境需求：Rust 1.88+ 以及 Node.js 20.19+ / 22.12+。',
    step1Title: '01 · 複製並建置執行',
    step2Title: '02 · 開啟 127.0.0.1:3000',
    step2Desc: '同一連接埠同時支援 HTTP 與 HTTPS（自動產生自簽憑證）。開啟設定（⌘, / Ctrl+,）→ Models 新增 API Key。',
    step3Title: '03 · 無金鑰離線體驗',
    step3Desc: '暫時沒有 API Key？直接選擇內建的 Mock (offline) 供應商，即可完整體驗互動卡片、審批流程與工作區。',
    macosNote: 'macOS 使用者可執行 `make macos-app` 打包為選單列應用 `Oort.app`，資料儲存於 `~/.oort`。',
    securityNote: '安全提示：Oort 無登入驗證，請保持預設監聽 127.0.0.1；任何能存取該連接埠的人都可以使用你的金鑰與工具。',
    copy: '複製',
    copied: '已複製',
  },
  colophon: {
    originTitle: '命名溯源 · 歐特雲（OORT CLOUD）',
    originText: '取名自太陽系最外圍的球狀星雲——靜謐、遼闊，構成了整個星系最外層的守護邊界。',
    license: 'MIT 開源授權',
    builtWith: '基於 Rust 與 React 建置',
    sourceRepo: '原始碼儲存庫',
    issues: '問題與建議',
  },
};
