import type { Translation } from '../types';

export const zhCn: Translation = {
  meta: {
    title: 'Oort — 运行在你本机的 AI Agent 工作空间',
    description:
      '接入你喜欢的任意模型，让它搜索、读写文件、执行命令，并在每一步由你掌控。Rust 单二进制，本地存储。',
  },
  nav: {
    mastheadLeft: '观测图鉴 · 本地 AI 工作空间',
    plates: '实机图版',
    boundary: '安全边界',
    catalogue: '星表与能力',
    install: '快速开始',
    github: 'GitHub',
  },
  hero: {
    specLine1: 'RUST 单二进制 · SQLITE · MIT 开源',
    specLine2: '127.0.0.1:3000 · 无需云端账号',
    tagline: '属于你自己的本地 AI Agent 工作空间。',
    lead: '用你喜欢的任意模型对话，让它搜索网页、读写项目文件、执行终端命令，而每一步操作都在你本机的审批边界之内。如同奥尔特云勾勒出太阳系的最外层边界，Oort 守住你的密钥、代码与工作环境。',
    ctaInstall: '从源码构建',
    ctaGithub: '在 GitHub 查看',
    diagramCaption: '图 01. 外层边界投影 — 2,000 至 100,000 天文单位',
    diagramShell: '沙箱与审批外壳',
    diagramInner: '127.0.0.1（本机）',
    diagramComet: 'ACP / MCP / 多模型',
  },
  plates: {
    kicker: '图版 II — 实机观测记录',
    title: '真实界面，不加滤镜。',
    intro:
      '整个 Web 界面直接内嵌编译在 Rust 单二进制中。流式查看思考过程、直接拖动实时计算器卡片、在 Diff 卡片上审批代码修改，并在同一窗口里操作文件与终端。',
    items: [
      {
        fig: 'FIG. 01',
        src: '/assets/plate-04-everyday.png',
        title: '对话与项目工作区',
        caption: '流式输出与可折叠推理过程，支持在对话中途随时切换模型，并在侧边直接浏览与编辑项目文件。',
      },
      {
        fig: 'FIG. 02',
        src: '/assets/plate-01-plan.png',
        title: '交互卡片、侧边画布与 Diff 审批',
        caption: '拖动滑块实时重算的理财卡片、在侧边画布运行的计时器应用、贴纸互动，以及文件写入前的 Diff 审批。',
      },
      {
        fig: 'FIG. 03',
        src: '/assets/demo-tour.gif',
        title: '结构化排版与动态控件',
        caption: '并排分栏、步骤卡片、表格与联动控件在模型生成时实时渲染，可按对话设置为自动、精简或关闭。',
      },
      {
        fig: 'FIG. 04',
        src: '/assets/plate-04-settings.png',
        title: '可点击架构图与联网溯源',
        caption: '点击节点展开细节的交互图表、当场核对答案的小测验，以及附带原文来源链接的联网搜索。',
      },
    ],
  },
  boundary: {
    kicker: '图版 III — 边界与审批',
    title: '每一次操作，都经过你的边界。',
    intro:
      'Oort 通过分层审批漏斗评估每一次工具调用：常规只读操作以 0 ms / 0 token 直接放行，而文件写入与命令执行则由静态规则、OS 级沙箱与人工 Diff 审批层层把关。',
    diagramTitle: '工具审批漏斗 — 异常默认回退至人工确认',
    nodeRequest: '工具调用请求',
    nodeInvariant: '硬性不变量',
    nodeRules: '静态拒绝 / 允许规则 (0ms)',
    nodeSandbox: 'OS 级沙箱',
    nodeHuman: '人工 Diff 审批',
    nodeExec: '放行执行',
    tiers: [
      {
        code: '01',
        name: '只读快速通道',
        latency: '0 ms · 0 token',
        desc: '默认 auto_readonly 策略自动放行内置只读工具，同时拦截文件写入与终端命令。',
      },
      {
        code: '02',
        name: '静态规则（拒绝优先）',
        latency: '确定性匹配',
        desc: '支持全局、工作区与会话级规则；组合命令（&&、|、;）必须每一段都命中允许规则才会自动放行。',
      },
      {
        code: '03',
        name: 'OS 级进程沙箱',
        latency: '系统级隔离',
        desc: '在隔离沙箱中执行受控命令，并支持在 Agent 工作过程中随时打断或纠正方向。',
      },
      {
        code: '04',
        name: '无状态审查器与人工 Diff',
        latency: '可选兜底',
        desc: '可选轻量审查模型（不传历史、限 64 token），任何超时或不确定情况一律安全回退到人工确认。',
      },
    ],
  },
  catalogue: {
    kicker: '图版 IV — 系统星表',
    title: '所有模型与 Coding Agent，汇入同一轨道。',
    intro:
      '不绑定任何云厂商订阅。填入你自己的 API Key（或用 env:NAME 环境变量避免落盘），随时在同一场对话中切换模型。',
    capabilitiesTitle: '核心仪器',
    capabilities: [
      {
        num: 'A-01',
        title: '接入外部 Coding Agent（ACP）',
        desc: '把 Claude Code、Codex、Antigravity 或任意 ACP Agent 作为会话接入（支持本机、SSH 与 HTTP），共享审批、卡片与历史记录。',
      },
      {
        num: 'A-02',
        title: '多目录项目、SSH 与 Git Worktree',
        desc: '按项目组织多个文件夹，通过 SSH 连接远端机器，为单个对话分配独立 Git Worktree，并排使用交互式终端。',
      },
      {
        num: 'A-03',
        title: 'MCP、Skills、插件与定时触发',
        desc: '连接 MCP 服务器、复用 SKILL.md 技能、加载插件包、长期记忆与子 Agent，支持 Cron 定时任务与 GitHub/Jira Webhook。',
      },
      {
        num: 'A-04',
        title: 'Prompt 缓存与费用预算',
        desc: '规范化键排序 JSON 确保前缀缓存稳定命中，内置月度用量统计与花费预算追踪页面。',
      },
      {
        num: 'A-05',
        title: '富媒体、贴纸与分支对话',
        desc: '支持图片、Word/Excel 预览，渲染 Markdown、KaTeX 公式、Mermaid 图表与动态贴纸，编辑任意消息即可分叉对话。',
      },
      {
        num: 'A-06',
        title: '系统托盘、macOS 菜单栏与 PWA',
        desc: '桌面端自带系统托盘 / macOS 菜单栏审批提示，同时适配手机与平板安装为 PWA，支持语音输入。',
      },
    ],
    providersTitle: '支持的模型提供商',
    colProvider: '提供商',
    colTools: '原生工具',
    colNotes: '说明',
    providersNote: '同时支持 Azure OpenAI、Cloudflare Workers AI、Ollama（本地免密钥）、OpenRouter、OpenCode、Command Code 及任意 OpenAI / Anthropic / Gemini 兼容接口。',
  },
  install: {
    kicker: '图版 V — 现场部署',
    title: '一条命令，从源码启动。',
    intro: 'Oort 将 Web 前端直接打包进单一 Rust 可执行文件，构建完成后可在任意目录独立运行。',
    req: '环境要求：Rust 1.88+ 以及 Node.js 20.19+ / 22.12+。',
    step1Title: '01 · 克隆并构建运行',
    step2Title: '02 · 打开 127.0.0.1:3000',
    step2Desc: '同一端口同时支持 HTTP 与 HTTPS（自动生成自签名证书）。打开设置（⌘, / Ctrl+,）→ Models 添加 API Key。',
    step3Title: '03 · 无密钥离线体验',
    step3Desc: '暂时没有 API Key？直接选择内置的 Mock (offline) 提供商，即可完整体验交互卡片、审批流与工作区。',
    macosNote: 'macOS 用户可运行 `make macos-app` 打包为菜单栏应用 `Oort.app`，数据保存在 `~/.oort`。',
    securityNote: '安全提示：Oort 无登录鉴权，请保持默认监听 127.0.0.1；任何能访问该端口的人都可以使用你的密钥和工具。',
    copy: '复制',
    copied: '已复制',
  },
  colophon: {
    originTitle: '命名溯源 · 奥尔特云（OORT CLOUD）',
    originText: '取名自太阳系最外围的球状星云——静谧、辽阔，构成了整个星系最外层的守护边界。',
    license: 'MIT 开源协议',
    builtWith: '基于 Rust 与 React 构建',
    sourceRepo: '源码仓库',
    issues: '问题与建议',
  },
};
