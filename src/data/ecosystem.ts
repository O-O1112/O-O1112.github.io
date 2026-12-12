import statsData from './github-stats.json';
import { Locale } from '../i18n/translations';
import { MonoGeoKind } from '../components/drafting/MonochromeSoftGeo';

export type ProjectCategory = 'design' | 'language' | 'desktop' | 'web' | 'wearable';

export interface EcosystemProject {
  id: string;
  repo: string;
  figCode: string;
  category: ProjectCategory;
  shape: MonoGeoKind;
  previewImage: string;
  gallery: string[];
  previewKind: 'monochrome' | 'screenshot';
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  docSlug?: string;
  installCmd?: string;
  featured?: boolean;
  copy: Record<
    Locale,
    {
      name: string;
      tagline: string;
      summary: string;
      highlights: string[];
    }
  >;
}

interface SyncedRepoStats {
  stars: number;
  updatedAt: string;
  release: string;
}

const SYNCED_REPOS = statsData.repos as Record<string, SyncedRepoStats>;

export const LAST_SYNCED_AT = statsData.syncedAt;

export function getRepoStats(repo: string): SyncedRepoStats {
  return SYNCED_REPOS[repo] ?? { stars: 0, updatedAt: '2026-12', release: 'dev' };
}

export const ECOSYSTEM_PROJECTS: EcosystemProject[] = [
  {
    id: 'soft-geo',
    repo: 'soft-geo',
    figCode: 'FIG. 01',
    category: 'design',
    shape: 'squircle',
    previewImage: '/previews/soft-geo/1.png',
    gallery: [
      '/previews/soft-geo/1.png',
      '/previews/soft-geo/2.png',
      '/previews/soft-geo/3.png',
      '/previews/soft-geo/4.png',
      '/previews/soft-geo/5.png',
    ],
    previewKind: 'screenshot',
    stack: ['React 19', 'Tailwind v4', 'TypeScript', 'Figma Tokens'],
    repoUrl: 'https://github.com/O-O1112/soft-geo',
    demoUrl: 'https://o-o1112.github.io/soft-geo/',
    docSlug: 'soft-geo',
    installCmd: 'npx --yes github:O-O1112/soft-geo init',
    featured: true,
    copy: {
      'zh-TW': {
        name: 'soft-geo',
        tagline: 'Soft-Geometric Bento 設計系統與彈性動效庫',
        summary:
          '開源 React 元件庫與 Tailwind CSS v4 Token 系統，內建 5 套場景主題包、4 種彈性動效預設與一鍵 CLI 初始化工具。本站即基於其幾何動效語彙延伸打造。',
        highlights: [
          '5 套場景包（Focus / Creative / Night Ops / Wellness / Editorial）',
          'Elastic / Playful / Calm 物理過衝動效系統',
          '包含 29 組 Figma Component Sets 與 100 個 Variants',
        ],
      },
      en: {
        name: 'soft-geo',
        tagline: 'Soft-Geometric Bento Design System & Elastic Kinetics',
        summary:
          'Open-source React component library and Tailwind v4 token preset with 5 Scenario Edition Packs, 4 kinetic motion presets, and a 30-second CLI initializer.',
        highlights: [
          '5 Scenario Edition Packs & dynamic runtime theme provider',
          'Elastic spring overshoot kinetics with reduced-motion support',
          'Backed by 29 Figma Component Sets & 100 Variants',
        ],
      },
    },
  },
  {
    id: 'Block_lang',
    repo: 'Block_lang',
    figCode: 'FIG. 02',
    category: 'language',
    shape: 'hex',
    previewImage: '/previews/block-lang.jpg',
    gallery: ['/previews/block-lang.jpg'],
    previewKind: 'monochrome',
    stack: ['C#', 'Polyglot Runtime', 'Windows CLI', 'VS Code Ext'],
    repoUrl: 'https://github.com/O-O1112/Block_lang',
    demoUrl: 'https://o-o1112.github.io/Block_lang/',
    docSlug: 'block-lang',
    installCmd: 'git clone https://github.com/O-O1112/Block_lang.git',
    featured: true,
    copy: {
      'zh-TW': {
        name: 'Block_lang',
        tagline: '單檔混編多語言的工作流程式語言與執行引擎',
        summary:
          '在單一可讀的 `.blk` 檔案中組合 Python、JavaScript、Lua、PHP 與 SQL 區塊，透過共用狀態層與原生執行期實現跨語言協作腳本。',
        highlights: [
          '單一 `.blk` 檔案串接多語言執行區塊與共用狀態',
          '隨附 Windows CLI、VS Code 與 Acode 語法擴充外掛',
          '具備完整工程治理文件、CI 打包腳本與多範例集',
        ],
      },
      en: {
        name: 'Block_lang',
        tagline: 'Local-First Polyglot Language & Execution Engine',
        summary:
          'Compose Python, JavaScript, Lua, PHP, and SQL inside a single readable .blk file with shared state, native runtimes, and a dedicated Windows CLI.',
        highlights: [
          'Unified .blk syntax bridging multiple native runtimes',
          'Shared state bus with deterministic local execution',
          'Includes Windows CLI, VS Code extension, and Acode plugin',
        ],
      },
    },
  },
  {
    id: 'kumo',
    repo: 'kumo',
    figCode: 'FIG. 03',
    category: 'language',
    shape: 'diamond',
    previewImage: '/previews/kumo.jpg',
    gallery: ['/previews/kumo.jpg'],
    previewKind: 'monochrome',
    stack: ['Rust', 'Bytecode VM', 'Zero-Dep'],
    repoUrl: 'https://github.com/O-O1112/kumo',
    docSlug: 'kumo-vm',
    installCmd: 'cargo test --manifest-path kumo/Cargo.toml',
    featured: true,
    copy: {
      'zh-TW': {
        name: 'kumo',
        tagline: '零依賴 Rust Bytecode VM 驅動的乾淨縮排語言',
        summary:
          '結合 Python 風格潔淨縮排語法與嚴格版本隔離區塊（Strict Versioned Isolated Blocks），由零外部依賴的純 Rust Bytecode 虛擬機執行。',
        highlights: [
          '純 Rust 實作 Lexer、編譯器與 Bytecode 虛擬機',
          '強調版本化隔離區塊設計，實驗語言模組邊界',
          '極簡精巧、無外部 Crate 依賴',
        ],
      },
      en: {
        name: 'kumo',
        tagline: 'Zero-Dependency Rust Bytecode VM & Indented Language',
        summary:
          'Clean Python-style indentation language powered by a zero-dependency Rust bytecode VM with strict versioned isolated blocks.',
        highlights: [
          'Pure Rust bytecode compiler and stack virtual machine',
          'Strict versioned isolated block semantics',
          'Zero external runtime dependencies for crisp portability',
        ],
      },
    },
  },
  {
    id: 'AgentBento',
    repo: 'AgentBento',
    figCode: 'FIG. 04',
    category: 'desktop',
    shape: 'leaf',
    previewImage: '/previews/agent-bento.jpg',
    gallery: ['/previews/agent-bento.jpg'],
    previewKind: 'monochrome',
    stack: ['Tauri', 'React', 'TypeScript', 'soft-geo'],
    repoUrl: 'https://github.com/O-O1112/AgentBento',
    docSlug: 'agent-bento',
    featured: true,
    copy: {
      'zh-TW': {
        name: 'AgentBento',
        tagline: '結合 Tauri 懸浮列與 soft-geo 視覺的本機 AI 工作台',
        summary:
          '將本機 AI 工作流程放進常駐置頂的輕量 Tauri 懸浮視窗中，搭配 soft-geo 幾何卡片佈局，打造快速呼出、不干擾主畫面的桌面助手。',
        highlights: [
          'Tauri 置頂懸浮 Dock，隨時快捷呼叫',
          '原生套用 soft-geo 設計系統實戰驗證',
          '100% 本機優先運作架構',
        ],
      },
      en: {
        name: 'AgentBento',
        tagline: 'Local-First AI Workbench with Tauri Floating Dock',
        summary:
          'A compact local-first AI workbench styled with soft-geo and paired with an always-on-top Tauri floating dock for instant desktop access.',
        highlights: [
          'Always-on-top Tauri floating dock ergonomics',
          'Built directly on soft-geo Bento components',
          'Designed for fast local-first desktop workflows',
        ],
      },
    },
  },
  {
    id: 'cloudcontrol',
    repo: 'cloudcontrol',
    figCode: 'FIG. 05',
    category: 'desktop',
    shape: 'star',
    previewImage: '/previews/cloudcontrol/1.png',
    gallery: [
      '/previews/cloudcontrol/1.png',
      '/previews/cloudcontrol/2.png',
      '/previews/cloudcontrol/3.png',
      '/previews/cloudcontrol/4.png',
    ],
    previewKind: 'screenshot',
    stack: ['TypeScript', 'Windows', 'Dual-Process'],
    repoUrl: 'https://github.com/O-O1112/cloudcontrol',
    docSlug: 'local-desktop',
    featured: true,
    copy: {
      'zh-TW': {
        name: '雲控 CloudControl',
        tagline: 'Windows 雙進程防破解家庭螢幕與安全管理系統',
        summary:
          '針對 Windows 家庭情境設計的雙進程守護架構，結合家長總覽面板、裝置規則引擎與兒童端鎖定畫面。',
        highlights: [
          '雙進程互檢守護機制',
          '完整家長端裝置管理、規則設定與鎖定畫面 UI',
        ],
      },
      en: {
        name: 'CloudControl',
        tagline: 'Dual-Process Tamper-Resistant Windows Screen Guard',
        summary:
          'A Windows family screen-time and safety control suite with parent device dashboard, rule scheduling, and child lockscreen protection.',
        highlights: [
          'Dual-process mutual watchdog protection',
          'Full parent overview, rule editor, and child lockscreen UI',
        ],
      },
    },
  },
  {
    id: 'cloudtime',
    repo: 'cloudtime',
    figCode: 'FIG. 06',
    category: 'desktop',
    shape: 'circle',
    previewImage: '/previews/cloudtime.jpg',
    gallery: ['/previews/cloudtime.jpg'],
    previewKind: 'monochrome',
    stack: ['Tauri', 'TypeScript', 'Windows', 'Local-First'],
    repoUrl: 'https://github.com/O-O1112/cloudtime',
    demoUrl: 'https://o-o1112.github.io/cloudtime/',
    docSlug: 'local-desktop',
    copy: {
      'zh-TW': {
        name: 'cloudtime',
        tagline: '100% 本機、零遙測的 Windows 螢幕時間與專注助手',
        summary:
          '完全離線記錄每日螢幕使用時間與專注節奏，資料只留在自己的 Windows 電腦，不回傳任何雲端遙測。',
        highlights: [
          '零遙測、純本機儲存的螢幕時間追蹤',
          '附帶簡潔專注統計與專案展示頁',
        ],
      },
      en: {
        name: 'cloudtime',
        tagline: 'Zero-Telemetry Windows Screen Time & Focus Assistant',
        summary:
          '100% local-first Windows screen-time tracker and focus assistant with zero telemetry and zero cloud accounts.',
        highlights: [
          'Offline-only activity tracking with full local ownership',
          'Clean dashboard paired with lightweight system footprint',
        ],
      },
    },
  },
  {
    id: 'folio-quiz-platform',
    repo: 'folio-quiz-platform',
    figCode: 'FIG. 07',
    category: 'web',
    shape: 'squircle',
    previewImage: '/previews/folio-quiz.jpg',
    gallery: ['/previews/folio-quiz.jpg'],
    previewKind: 'monochrome',
    stack: ['TypeScript', 'Web App', 'Live Rush'],
    repoUrl: 'https://github.com/O-O1112/folio-quiz-platform',
    copy: {
      'zh-TW': {
        name: 'FOLIO 測驗平台',
        tagline: '四合一線上評量與即時搶答競賽平台',
        summary:
          '整合多種測驗模式、即時排行榜與倒數衝刺答題節奏的線上互動評量平台。',
        highlights: [
          '支援四種線上評量與即時搶答情境',
          '清晰答題進度與分數回饋界面',
        ],
      },
      en: {
        name: 'FOLIO Quiz Platform',
        tagline: 'Four-in-One Online Assessment & Live Rush Platform',
        summary:
          'Interactive online assessment and live rush quiz platform built with TypeScript for classrooms and quick competitions.',
        highlights: [
          'Four assessment & live rush modes in one unified web app',
          'Real-time leaderboard & timed countdown flow',
        ],
      },
    },
  },
  {
    id: 'tool-notebook',
    repo: 'tool-notebook',
    figCode: 'FIG. 08',
    category: 'web',
    shape: 'hex',
    previewImage: '/previews/tool-notebook.jpg',
    gallery: ['/previews/tool-notebook.jpg'],
    previewKind: 'monochrome',
    stack: ['JavaScript', 'Cloudflare D1', 'GitHub Pages'],
    repoUrl: 'https://github.com/O-O1112/tool-notebook',
    copy: {
      'zh-TW': {
        name: '工具小本本 Tool Notebook',
        tagline: '輕量多功能工具嵌入空間（Cloudflare D1 × Pages）',
        summary:
          '將日常零碎小工具、計算器與程式碼片段集中在一個可嵌入擴充的極簡工作本裡，支援 GitHub Pages 與 Cloudflare D1 持久化。',
        highlights: [
          '支援模組化小工具嵌入與工作區切換',
          '兼顧靜態 GitHub Pages 與 Cloudflare D1 儲存',
        ],
      },
      en: {
        name: 'Tool Notebook',
        tagline: 'Lightweight Multi-Tool Workspace (Cloudflare D1 + Pages)',
        summary:
          'An embeddable multi-tool workspace combining daily utilities, snippets, and Cloudflare D1 persistence with GitHub Pages hosting.',
        highlights: [
          'Modular mini-tool slots in a single calm notebook shell',
          'Supports both static GitHub Pages and Cloudflare D1 storage',
        ],
      },
    },
  },
  {
    id: 'band-notes',
    repo: 'band-notes',
    figCode: 'FIG. 09',
    category: 'wearable',
    shape: 'squircle',
    previewImage: '/previews/band-notes/1.png',
    gallery: [
      '/previews/band-notes/1.png',
      '/previews/band-notes/2.png',
      '/previews/band-notes/3.png',
      '/previews/band-notes/4.png',
    ],
    previewKind: 'screenshot',
    stack: ['Vela QuickApp', 'JavaScript', 'T9 Pinyin', 'Xiaomi Band'],
    repoUrl: 'https://github.com/O-O1112/band-notes',
    docSlug: 'wearable-vela',
    featured: true,
    copy: {
      'zh-TW': {
        name: '腕上便籤 Band Notes',
        tagline: '專為小米手環與手錶打造的純離線極簡便籤',
        summary:
          '在極小螢幕上實作高對比便籤與待辦工具：長條手環提供 9 鍵 T9 拼音輸入，Pro／手錶端則支援滑動全鍵盤。',
        highlights: [
          '純離線執行，無須手機端常駐同步即可紀錄',
          '同時適配窄螢幕 T9 與寬螢幕滑動鍵盤',
        ],
      },
      en: {
        name: 'Band Notes',
        tagline: 'Pure Offline Minimalist Notes for Xiaomi Smart Bands',
        summary:
          'High-contrast offline notes & todo Vela Quick App featuring 9-key T9 Pinyin for band pills and swipe QWERTY for Pro/Watch screens.',
        highlights: [
          'Custom tiny-screen input ergonomics (T9 + swipe QWERTY)',
          'Zero-network offline persistence on wearable storage',
        ],
      },
    },
  },
  {
    id: 'band-browser',
    repo: 'band-browser',
    figCode: 'FIG. 10',
    category: 'wearable',
    shape: 'circle',
    previewImage: '/previews/band-browser/1.png',
    gallery: [
      '/previews/band-browser/1.png',
      '/previews/band-browser/2.png',
      '/previews/band-browser/3.png',
      '/previews/band-browser/4.png',
    ],
    previewKind: 'screenshot',
    stack: ['Vela QuickApp', 'AstroBox V2', 'WASI HTTP'],
    repoUrl: 'https://github.com/O-O1112/band-browser',
    docSlug: 'wearable-vela',
    copy: {
      'zh-TW': {
        name: '流沙瀏覽器 Band Browser',
        tagline: '小米手環 9 Pro 網頁瀏覽器 ＋ AstroBox WASI 同步外掛',
        summary:
          '透過 AstroBox V2 WASI HTTP 同步外掛突破穿戴裝置的網路限制，讓智慧手環也能輕量瀏覽精簡網頁資訊。',
        highlights: [
          '整合 AstroBox V2 WASI HTTP 同步橋接',
          '為微小螢幕最佳化的極簡文字閱讀排版',
        ],
      },
      en: {
        name: 'Band Browser',
        tagline: 'Xiaomi Band 9 Pro Browser + AstroBox WASI Sync',
        summary:
          'Lightweight web browser for Xiaomi Smart Band 9 Pro powered by an AstroBox V2 WASI HTTP sync plugin.',
        highlights: [
          'WASI HTTP sync plugin bridging band and web content',
          'Distilled reading view tuned for tiny AMOLED displays',
        ],
      },
    },
  },
  {
    id: 'mist-flat-icons',
    repo: 'mist-flat-icons',
    figCode: 'FIG. 11',
    category: 'wearable',
    shape: 'leaf',
    previewImage: '/previews/mist-flat-icons/1.jpg',
    gallery: [
      '/previews/mist-flat-icons/1.jpg',
      '/previews/mist-flat-icons/2.jpg',
      '/previews/mist-flat-icons/3.jpg',
      '/previews/mist-flat-icons/4.jpg',
    ],
    previewKind: 'screenshot',
    stack: ['Python', 'Icon Pack', 'Canopus / Corona'],
    repoUrl: 'https://github.com/O-O1112/mist-flat-icons',
    docSlug: 'wearable-vela',
    copy: {
      'zh-TW': {
        name: '晨霧純平 Mist Flat',
        tagline: '小米手環 10 Pro / 11 免費極簡 2D 圖示包（36 枚）',
        summary:
          '一套亮麗柔和的 2D 扁平極簡圖示資源包，包含 36 枚重新繪製的系統圖示與自動化打包腳本，並上架 AstroBox V2 資源庫。',
        highlights: [
          '36 枚統一幾何規範的 Canopus / Corona 圖示',
          '附帶 Python 自動化圖示處理管線',
        ],
      },
      en: {
        name: 'Mist Flat Icons',
        tagline: '36 Pastel 2D Minimalist Icons for Xiaomi Band 10 Pro / 11',
        summary:
          'A free 2D pastel minimalist icon pack (36 official-derived icons) for Xiaomi Smart Band 10 Pro / 11 packaged with Python build scripts.',
        highlights: [
          '36 cohesive flat geometric wearable icons',
          'Reproducible Python asset packaging workflow',
        ],
      },
    },
  },
  {
    id: 'cosmic-merge',
    repo: 'astrobox-resource-com-band-cosmicmerge',
    figCode: 'FIG. 12',
    category: 'wearable',
    shape: 'star',
    previewImage: '/previews/cosmic-merge/1.png',
    gallery: [
      '/previews/cosmic-merge/1.png',
      '/previews/cosmic-merge/2.png',
      '/previews/cosmic-merge/3.png',
      '/previews/cosmic-merge/4.png',
    ],
    previewKind: 'screenshot',
    stack: ['Xiaomi Vela', '2D Physics', 'AstroBox OfficialV2'],
    repoUrl: 'https://github.com/O-O1112/astrobox-resource-com-band-cosmicmerge',
    demoUrl: 'https://abox.run/open?source=resv2&id=io.github.o_o1112.cosmicmerge&provider=OfficialV2',
    copy: {
      'zh-TW': {
        name: '星際碰碰 Cosmic Merge',
        tagline: '小米手環 2D 物理天體合成遊戲（15 階天體與星塵道具）',
        summary:
          '專為小米手環打造的 2D 物理天體合成遊戲，支援彈弓斜射瞄準、15 階宇宙天體進化與本機高分紀錄。',
        highlights: [
          '在手環小螢幕實現流暢 2D 碰撞與彈射物理',
          '上架 AstroBox OfficialV2 商店',
        ],
      },
      en: {
        name: 'Cosmic Merge',
        tagline: '2D Physics Planet-Merging Game for Xiaomi Band',
        summary:
          'A 2D physics planet-merging game for Xiaomi Smart Band featuring 15 celestial tiers, slingshot aiming, and local high-score tracking.',
        highlights: [
          'Smooth 2D physics & slingshot controls on wrist displays',
          'Published on AstroBox OfficialV2 Store',
        ],
      },
    },
  },
  {
    id: 'bandcalc',
    repo: 'astrobox-resource-io-github-o_o1112-bandcalc',
    figCode: 'FIG. 13',
    category: 'wearable',
    shape: 'squircle',
    previewImage: '/previews/bandcalc/1.jpg',
    gallery: [
      '/previews/bandcalc/1.jpg',
      '/previews/bandcalc/2.png',
      '/previews/bandcalc/3.png',
      '/previews/bandcalc/4.png',
    ],
    previewKind: 'screenshot',
    stack: ['Xiaomi Vela', 'QuickApp', 'Utility'],
    repoUrl: 'https://github.com/O-O1112/astrobox-resource-io-github-o_o1112-bandcalc',
    copy: {
      'zh-TW': {
        name: '極簡計算器 Band Calc',
        tagline: '低誤觸大按鍵的智慧手環快速計算工具',
        summary:
          '針對手腕觸控範圍最佳化按鍵佈局與視覺回饋，隨時在手環上完成四則運算與結果核對。',
        highlights: ['防誤觸按鍵間距設計', '極簡高對比字體排版'],
      },
      en: {
        name: 'Band Calc',
        tagline: 'Minimalist Wrist Calculator for Xiaomi Smart Band',
        summary:
          'Large hit-target wrist calculator tuned for quick everyday arithmetic on small AMOLED displays.',
        highlights: ['Tap-friendly spacing for tiny displays', 'High-contrast crisp numeral layout'],
      },
    },
  },
  {
    id: 'trampoline',
    repo: 'astrobox-resource-io-github-o_o1112-trampoline',
    figCode: 'FIG. 14',
    category: 'wearable',
    shape: 'circle',
    previewImage: '/previews/trampoline/1.jpg',
    gallery: [
      '/previews/trampoline/1.jpg',
      '/previews/trampoline/2.png',
      '/previews/trampoline/3.png',
      '/previews/trampoline/4.png',
    ],
    previewKind: 'screenshot',
    stack: ['Xiaomi Vela', 'Mini Game', 'AstroBox OfficialV2'],
    repoUrl: 'https://github.com/O-O1112/astrobox-resource-io-github-o_o1112-trampoline',
    demoUrl: 'https://abox.run/open?source=resv2&id=io.github.o_o1112.trampoline&provider=OfficialV2',
    copy: {
      'zh-TW': {
        name: '雲端蹦蹦床 Trampoline',
        tagline: '節奏跳躍系小米手環迷你街機遊戲',
        summary:
          '在手環上單指控制跳躍落地與連擊加分，主打輕快彈跳手感與簡潔關卡視覺。',
        highlights: ['單手直覺操作節奏', '上架 AstroBox OfficialV2'],
      },
      en: {
        name: 'Cloud Trampoline',
        tagline: 'Arcade Jump Mini-Game for Xiaomi Smart Band',
        summary:
          'One-thumb arcade jumping mini-game designed for brisk sessions right on Xiaomi Smart Band.',
        highlights: ['Responsive one-thumb arcade physics', 'Published on AstroBox OfficialV2'],
      },
    },
  },
  {
    id: 'tantanbubble',
    repo: 'astrobox-resource-io-github-o_o1112-tantanbubble',
    figCode: 'FIG. 15',
    category: 'wearable',
    shape: 'diamond',
    previewImage: '/previews/tantanbubble/1.jpg',
    gallery: [
      '/previews/tantanbubble/1.jpg',
      '/previews/tantanbubble/2.png',
      '/previews/tantanbubble/3.png',
      '/previews/tantanbubble/4.png',
    ],
    previewKind: 'screenshot',
    stack: ['Xiaomi Vela', 'Physics Arcade', 'AstroBox OfficialV2'],
    repoUrl: 'https://github.com/O-O1112/astrobox-resource-io-github-o_o1112-tantanbubble',
    demoUrl: 'https://abox.run/open?source=resv2&id=io.github.o_o1112.tantanbubble&provider=OfficialV2',
    copy: {
      'zh-TW': {
        name: '彈彈泡泡 TanTan Bubble',
        tagline: '手環端反彈消消樂物理小遊戲',
        summary:
          '結合軌道反彈瞄準與連鎖消除手感的腕上休閒遊戲，適合碎片時間隨時來一局。',
        highlights: ['清楚的反彈軌跡輔助線', '上架 AstroBox OfficialV2'],
      },
      en: {
        name: 'TanTan Bubble',
        tagline: 'Ricochet Bubble Arcade for Xiaomi Band',
        summary:
          'Ricochet-aiming bubble pop game crafted for quick play sessions on Xiaomi wearable screens.',
        highlights: ['Clean trajectory bounce feedback', 'Published on AstroBox OfficialV2'],
      },
    },
  },
  {
    id: 'bandlevel',
    repo: 'astrobox-resource-io-github-o_o1112-bandlevel',
    figCode: 'FIG. 16',
    category: 'wearable',
    shape: 'hex',
    previewImage: '/previews/bandlevel/1.jpg',
    gallery: [
      '/previews/bandlevel/1.jpg',
      '/previews/bandlevel/2.png',
      '/previews/bandlevel/3.png',
      '/previews/bandlevel/4.png',
    ],
    previewKind: 'screenshot',
    stack: ['Xiaomi Vela', 'Sensor API', 'AstroBox OfficialV2'],
    repoUrl: 'https://github.com/O-O1112/astrobox-resource-io-github-o_o1112-bandlevel',
    demoUrl: 'https://abox.run/open?source=resv2&id=io.github.o_o1112.bandlevel&provider=OfficialV2',
    copy: {
      'zh-TW': {
        name: '腕上水平儀 Band Level',
        tagline: '調用加速度感測器的手環即時水平儀工具',
        summary:
          '讀取手環內建感測器數據並轉換為高對比氣泡準心與角度讀數，將穿戴裝置變成隨身測量儀。',
        highlights: ['即時感測器角度與氣泡視覺化', '上架 AstroBox OfficialV2'],
      },
      en: {
        name: 'Band Level',
        tagline: 'Sensor-Driven Spirit Level for Xiaomi Smart Band',
        summary:
          'Reads wearable accelerometer telemetry to render a crisp bubble spirit level and angle readout on your wrist.',
        highlights: ['Real-time accelerometer tilt visualization', 'Published on AstroBox OfficialV2'],
      },
    },
  },
];
