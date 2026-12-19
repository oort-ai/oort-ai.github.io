import type { Translation } from '../types';

export const ja: Translation = {
  meta: {
    title: 'Oort — 自分のマシンで動く AI エージェント作業空間',
    description:
      '好きなモデルと対話し、検索・ファイル編集・コマンド実行を任せつつ、すべての操作を手元で承認。Rust 単一バイナリ、ローカル保存。',
  },
  nav: {
    mastheadLeft: '観測図鑑 · ローカル AI 作業空間',
    plates: '図版',
    boundary: '安全境界',
    catalogue: 'カタログ',
    install: '導入',
    github: 'GitHub',
  },
  hero: {
    specLine1: 'RUST 単一バイナリ · SQLITE · MIT',
    specLine2: '127.0.0.1:3000 · アカウント不要',
    tagline: '自分専用のローカル AI エージェント作業空間。',
    lead: '好きなモデルで対話し、Web 検索やファイル編集、コマンド実行を任せながら、すべての操作を手元で承認できます。オールトの雲が太陽系の外縁を形づくるように、Oort はあなたの鍵・コード・環境の境界を守ります。',
    ctaInstall: 'ソースからビルド',
    ctaGithub: 'GitHub で見る',
    diagramCaption: '図 01. 外縁境界投影 — 2,000〜100,000 天文単位',
    diagramShell: 'サンドボックス・承認外殻',
    diagramInner: '127.0.0.1（ローカル）',
    diagramComet: 'ACP / MCP / マルチモデル',
  },
  plates: {
    kicker: '図版 II — 観測記録',
    title: '誇張のない、実機のインターフェース。',
    intro:
      'Web UI 全体が単一の Rust バイナリに組み込まれています。思考プロセスのストリーミング、動く計算カード、Diff 承認、ファイル編集とターミナルを一つの画面で。',
    items: [
      {
        fig: 'FIG. 01',
        src: '/assets/plate-04-everyday.png',
        title: 'チャットとプロジェクト作業空間',
        caption: '折りたためる推論ログとストリーミング表示。会話の途中でモデルを切り替え、隣でプロジェクトファイルを編集できます。',
      },
      {
        fig: 'FIG. 02',
        src: '/assets/plate-01-plan.png',
        title: 'インタラクティブカード・キャンバス・Diff 承認',
        caption: 'スライダーで即座に再計算するカード、サイドキャンバスのタイマー、ステッカー応答、ファイル変更時の Diff 承認。',
      },
      {
        fig: 'FIG. 03',
        src: '/assets/demo-tour.gif',
        title: '構造化レイアウトとライブ入力',
        caption: 'カラム・手順・表・連動コントロールを生成と同時に描画。チャットごとに自動・最小・オフを選択可能。',
      },
      {
        fig: 'FIG. 04',
        src: '/assets/plate-04-settings.png',
        title: 'クリック可能な図解と出典付き検索',
        caption: '要素をクリックして詳細を見る図解、その場で採点できるクイズ、出典リンク付きの Web 検索。',
      },
    ],
  },
  boundary: {
    kicker: '図版 III — 境界と承認',
    title: 'すべての実行が、あなたの境界を通過する。',
    intro:
      'Oort は決定論的な多層ファネルでツール呼び出しを評価します。安全な読み取りは 0 ms・0 トークンで通過し、書き込みやシェル実行は静的ルール・OS サンドボックス・人間の Diff 確認で保護されます。',
    diagramTitle: 'ツール承認ファネル — 不明時は常に人間の確認へフォールバック',
    nodeRequest: 'ツール呼び出し',
    nodeInvariant: '不変条件',
    nodeRules: '静的 拒否 / 許可ルール (0ms)',
    nodeSandbox: 'OS サンドボックス',
    nodeHuman: '人間の Diff 確認',
    nodeExec: '実行',
    tiers: [
      {
        code: '01',
        name: '読み取り専用ファストパス',
        latency: '0 ms · 0 tokens',
        desc: 'デフォルトの auto_readonly は安全な読み取りを即実行し、ファイル書き込みとコマンド実行をゲートします。',
      },
      {
        code: '02',
        name: '静的ルール（拒否優先）',
        latency: '決定論的評価',
        desc: 'グローバル・作業空間・セッション単位で許可/拒否を設定。連結コマンドは全セグメント一致時のみ自動通過。',
      },
      {
        code: '03',
        name: 'OS レベルのサンドボックス',
        latency: 'プロセス隔離',
        desc: '承認されたコマンドを隔離環境で実行。作業中でもいつでも中断・軌道修正できます。',
      },
      {
        code: '04',
        name: 'ステートレス審査と Diff 確認',
        latency: '任意の補完層',
        desc: '会話履歴を送らない軽量審査モデル（最大 64 トークン）も併用可能。タイムアウト時は必ず人間の確認へ戻ります。',
      },
    ],
  },
  catalogue: {
    kicker: '図版 IV — システム星表',
    title: 'あらゆるモデルとコーディングエージェントを同じ軌道に。',
    intro:
      '特定プロバイダへのロックインなし。自分の API キー（または DB に保存しない env:NAME 参照）を使い、会話中でも自由に切り替えられます。',
    capabilitiesTitle: '主要機能',
    capabilities: [
      {
        num: 'A-01',
        title: '外部コーディングエージェント（ACP）',
        desc: 'Claude Code、Codex、Antigravity や任意の ACP エージェントをローカル・SSH・HTTP 経由で同じチャット画面に統合。',
      },
      {
        num: 'A-02',
        title: 'プロジェクト・SSH・Git Worktree',
        desc: '複数フォルダのプロジェクト管理、SSH リモート作業、チャットごとの Git Worktree 分離、対話ターミナルを搭載。',
      },
      {
        num: 'A-03',
        title: 'MCP・Skills・プラグイン・定期実行',
        desc: 'MCP サーバー、再利用可能な SKILL.md、プラグイン、長期記憶、サブエージェント、Cron や GitHub/Jira Webhook に対応。',
      },
      {
        num: 'A-04',
        title: 'プロンプトキャッシュとコスト管理',
        desc: 'キー順序を正規化した JSON でキャッシュヒットを安定させ、月間予算と推定コストを一覧表示。',
      },
      {
        num: 'A-05',
        title: 'リッチメディア・ステッカー・会話分岐',
        desc: '画像・Word・Excel 添付、Markdown・数式・Mermaid・アニメーションステッカー、任意のメッセージ編集による分岐。',
      },
      {
        num: 'A-06',
        title: 'システムトレイ・macOS アプリ・PWA',
        desc: '承認通知付きのシステムトレイ / macOS メニューバーアプリ、モバイル向け PWA と音声入力にも対応。',
      },
    ],
    providersTitle: '対応プロバイダ',
    colProvider: 'プロバイダ',
    colTools: 'ネイティブツール',
    colNotes: '備考',
    providersNote: 'その他、Azure OpenAI、Cloudflare Workers AI、Ollama（ローカル・キー不要）、OpenRouter、OpenCode、Command Code、各種互換エンドポイントに対応。',
  },
  install: {
    kicker: '図版 V — 現地展開',
    title: '1 コマンドでビルドして起動。',
    intro: 'Web UI ごと単一の Rust バイナリにビルドされるため、完成後はどのフォルダからでも単体実行できます。',
    req: '必要環境：Rust 1.88 以上、Node.js 20.19+ または 22.12+。',
    step1Title: '01 · クローンしてビルド',
    step2Title: '02 · 127.0.0.1:3000 を開く',
    step2Desc: '同一ポートで HTTP と HTTPS（自動自己署名証明書）に対応。設定（⌘, / Ctrl+,）→ Models からキーを追加します。',
    step3Title: '03 · キーなしで試す',
    step3Desc: '内蔵の Mock (offline) プロバイダを選べば、API キーがなくてもカードや承認フローをすぐ試せます。',
    macosNote: 'macOS では `make macos-app` でメニューバーアプリ `Oort.app` を生成可能（データは `~/.oort` に保存）。',
    securityNote: '注意：Oort にはログイン機能がありません。デフォルトの 127.0.0.1 のままローカル専用で運用してください。',
    copy: 'コピー',
    copied: 'コピー済み',
  },
  colophon: {
    originTitle: '名前の由来 · オールトの雲（OORT CLOUD）',
    originText: '太陽系の最外縁を球殻状に包む微惑星の雲——静かで広大で、私たちの世界の境界を形づくる存在から名付けました。',
    license: 'MIT ライセンス',
    builtWith: 'Rust と React で構築',
    sourceRepo: 'ソースリポジトリ',
    issues: 'Issue・提案',
  },
};
