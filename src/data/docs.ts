import { Locale } from '../i18n/translations';

export interface DocSection {
  id: string;
  heading: string;
  body: string[];
  code?: {
    lang: string;
    snippet: string;
  };
}

export interface DocEntry {
  slug: string;
  code: string;
  repoUrl?: string;
  copy: Record<
    Locale,
    {
      title: string;
      summary: string;
      sections: DocSection[];
    }
  >;
}

export const DOC_ENTRIES: DocEntry[] = [
  {
    slug: 'ecosystem-overview',
    code: 'SPEC-00',
    repoUrl: 'https://github.com/O-O1112',
    copy: {
      'zh-TW': {
        title: '生態版圖總覽與架構脈絡',
        summary: 'O-O1112 旗下所有代表作如何圍繞 Local-First、幾何視覺與語言執行期串聯。',
        sections: [
          {
            id: 'architecture',
            heading: '四條長期演進主線',
            body: [
              '整個個人技術版圖分成四個彼此支援的板塊：以 soft-geo 統一視覺與動效標準；以 Block_lang 與 kumo 探索多語言與虛擬機隔離設計；以 AgentBento、cloudtime、cloudcontrol 打造安靜且無遙測的 Windows 桌機工具；再延伸到小米手環 Vela 微螢幕應用。',
              '本站本身即採用「黑白線條設計紙 × soft-geo」作為實戰示範，所有專案指標透過 GitHub Actions 定時自動同步，保持文件入口與真實開發進度一致。',
            ],
          },
          {
            id: 'sync-workflow',
            heading: '同步各專案公開指標',
            body: [
              '網站建置前可執行內建同步腳本，直接透過 GitHub REST API 更新 Star 數、Release 版號與最近提交時間，不需要人工逐頁修改。',
            ],
            code: {
              lang: 'bash',
              snippet: 'npm run sync:github\nnpm run build',
            },
          },
        ],
      },
      en: {
        title: 'Ecosystem Map & Architecture',
        summary: 'How O-O1112 projects connect across design tokens, local runtimes, desktop utilities, and wearables.',
        sections: [
          {
            id: 'architecture',
            heading: 'Four Connected Pillars',
            body: [
              'The ecosystem grows along four complementary tracks: soft-geo establishes tactile Bento UI and elastic motion curves; Block_lang and kumo explore polyglot workflows and bytecode VM isolation; AgentBento, cloudtime, and CloudControl deliver zero-telemetry desktop utilities; and Vela QuickApps push minimalism onto tiny band displays.',
              'This portal itself runs on a Monochrome Drafting Paper interpretation of soft-geo, with repository telemetry synced automatically before deployment.',
            ],
          },
          {
            id: 'sync-workflow',
            heading: 'Syncing Live Repository Stats',
            body: [
              'Before building for GitHub Pages, the sync script pulls current stars, latest release tags, and update timestamps from the GitHub REST API.',
            ],
            code: {
              lang: 'bash',
              snippet: 'npm run sync:github\nnpm run build',
            },
          },
        ],
      },
    },
  },
  {
    slug: 'soft-geo',
    code: 'SPEC-01',
    repoUrl: 'https://github.com/O-O1112/soft-geo',
    copy: {
      'zh-TW': {
        title: 'soft-geo 設計系統 30 秒上手',
        summary: '使用 CLI 腳手架、React 元件庫或純 CSS Drop-In 在任何專案套用 Soft-Geometric Bento。',
        sections: [
          {
            id: 'quick-init',
            heading: '一鍵初始化 Tokens 與主題包',
            body: [
              '最快的導入方式是使用內建 npx 腳手架，交互挑選 Focus Studio、Creative Brand、Night Ops、Wellness 或 Editorial Ink 主題，與 Elastic / Calm / Playful 動效曲線。',
            ],
            code: {
              lang: 'bash',
              snippet:
                'npx --yes github:O-O1112/soft-geo init\n# 指定 Night Ops 與彈性曲線\nnpx --yes github:O-O1112/soft-geo init --edition=night-ops --motion=elastic --dir=src/soft-geo',
            },
          },
          {
            id: 'react-install',
            heading: '安裝完整 React + TypeScript 元件庫',
            body: [
              '若專案使用 React 19 與 Tailwind CSS v4，可直接從 GitHub 安裝套件，搭配 SoftGeoProvider 在執行期動態切換場景與動效預設。',
            ],
            code: {
              lang: 'bash',
              snippet: 'npm install github:O-O1112/soft-geo',
            },
          },
        ],
      },
      en: {
        title: 'soft-geo 30-Second Quick Start',
        summary: 'Adopt Soft-Geometric Bento tokens, motion presets, and React primitives via CLI, npm, or pure CSS.',
        sections: [
          {
            id: 'quick-init',
            heading: 'One-Line CLI Scaffold',
            body: [
              'Scaffold tokens and drop-in CSS into any workspace using the built-in CLI, picking from 5 Scenario Edition Packs and 4 kinetic presets.',
            ],
            code: {
              lang: 'bash',
              snippet:
                'npx --yes github:O-O1112/soft-geo init\nnpx --yes github:O-O1112/soft-geo init --edition=night-ops --motion=elastic --dir=src/soft-geo',
            },
          },
          {
            id: 'react-install',
            heading: 'Full React + TypeScript Package',
            body: [
              'Install directly from GitHub for React 19 projects and wrap your app in SoftGeoProvider to toggle editions and kinetics at runtime.',
            ],
            code: {
              lang: 'bash',
              snippet: 'npm install github:O-O1112/soft-geo',
            },
          },
        ],
      },
    },
  },
  {
    slug: 'block-lang',
    code: 'SPEC-02',
    repoUrl: 'https://github.com/O-O1112/Block_lang',
    copy: {
      'zh-TW': {
        title: 'Block_lang 多語言工作流規格',
        summary: '在單一 .blk 檔案中編排 Python、JavaScript、Lua、PHP 與 SQL 的執行概念與工具鏈。',
        sections: [
          {
            id: 'concept',
            heading: '單檔多執行期的共用狀態模型',
            body: [
              '傳統跨語言腳本常得依賴繁瑣的暫存檔或 HTTP 包裝。Block_lang 由 C# 編寫執行調度核心，讓你在同一支 .blk 檔內切分不同語言區塊並共用狀態上下文。',
              '倉庫內已整合 Windows CLI、VS Code 語法擴充以及行動端 Acode 外掛，並附有完整治理文件與範例庫。',
            ],
          },
          {
            id: 'workspace',
            heading: '取得原始碼與建置腳本',
            body: [
              '可複製倉庫查看 src/、examples/ 與 Windows 建置發布腳本（build.ps1）。',
            ],
            code: {
              lang: 'powershell',
              snippet: 'git clone https://github.com/O-O1112/Block_lang.git\ncd Block_lang',
            },
          },
        ],
      },
      en: {
        title: 'Block_lang Polyglot Workflow Spec',
        summary: 'Composing Python, JavaScript, Lua, PHP, and SQL blocks inside one .blk file with shared state.',
        sections: [
          {
            id: 'concept',
            heading: 'Shared-State Polyglot Execution',
            body: [
              'Instead of gluing scripts together with ad-hoc temp files, Block_lang provides a C# orchestration runtime where each block runs in its native interpreter while exchanging shared state.',
              'Includes Windows CLI packaging, a VS Code extension, and an Acode plugin under the same repository.',
            ],
          },
          {
            id: 'workspace',
            heading: 'Clone & Explore Examples',
            body: [
              'Inspect examples/, docs/, and PowerShell build scripts directly from the repository.',
            ],
            code: {
              lang: 'powershell',
              snippet: 'git clone https://github.com/O-O1112/Block_lang.git\ncd Block_lang',
            },
          },
        ],
      },
    },
  },
  {
    slug: 'kumo-vm',
    code: 'SPEC-03',
    repoUrl: 'https://github.com/O-O1112/kumo',
    copy: {
      'zh-TW': {
        title: 'kumo Rust Bytecode VM 設計筆記',
        summary: '零外部依賴 Rust 虛擬機與版本化隔離區塊的設計目標與編譯驗證方式。',
        sections: [
          {
            id: 'vm-design',
            heading: '潔淨縮排語法與版本化隔離區塊',
            body: [
              'kumo 嘗試在保持 Python 般易讀縮排語法的同時，於語意層級強調嚴格的版本化隔離區塊（Strict Versioned Isolated Blocks），避免全域狀態隱性污染。',
              '整個 Lexer、Parser、Bytecode 編譯器與堆疊虛擬機皆以純 Rust 實現，無任何第三方 Crate 依賴。',
            ],
          },
          {
            id: 'cargo-test',
            heading: '本機編譯與測試',
            body: ['只要系統具備 Rust 工具鏈即可直接執行測試與範例：'],
            code: {
              lang: 'bash',
              snippet: 'git clone https://github.com/O-O1112/kumo.git\ncd kumo\ncargo test',
            },
          },
        ],
      },
      en: {
        title: 'kumo Rust Bytecode VM Notes',
        summary: 'Zero-dependency Rust bytecode virtual machine and strict versioned isolated blocks.',
        sections: [
          {
            id: 'vm-design',
            heading: 'Indented Syntax Meets Strict Block Isolation',
            body: [
              'kumo pairs clean Python-style indentation with strict versioned isolated blocks to reason clearly about scope boundaries.',
              'Written in pure Rust with zero external crate dependencies across lexing, bytecode emission, and VM execution.',
            ],
          },
          {
            id: 'cargo-test',
            heading: 'Build & Run Tests Locally',
            body: ['Run the test suite with a standard Rust toolchain:'],
            code: {
              lang: 'bash',
              snippet: 'git clone https://github.com/O-O1112/kumo.git\ncd kumo\ncargo test',
            },
          },
        ],
      },
    },
  },
  {
    slug: 'agent-bento',
    code: 'SPEC-04',
    repoUrl: 'https://github.com/O-O1112/AgentBento',
    copy: {
      'zh-TW': {
        title: 'AgentBento 桌面懸浮工作台',
        summary: '以 Tauri Always-On-Top 懸浮視窗整合 soft-geo 卡片介面的本機 AI 工作區。',
        sections: [
          {
            id: 'dock',
            heading: '低干擾的置頂懸浮架構',
            body: [
              '相較於龐大的瀏覽器分頁，AgentBento 透過 Tauri 建立常駐桌面的輕量懸浮 Dock，將本機工作流與提示操作維持在手邊一鍵可達的位置。',
              '介面層直接驗證了 soft-geo 在高密度桌面小視窗下的圓角、對比度與動畫流暢度表現。',
            ],
          },
        ],
      },
      en: {
        title: 'AgentBento Floating Workbench',
        summary: 'Local-first AI workbench combining soft-geo cards with a Tauri always-on-top dock.',
        sections: [
          {
            id: 'dock',
            heading: 'Low-Friction Always-On-Top Dock',
            body: [
              'Instead of burying workflows inside heavy browser tabs, AgentBento wraps a compact React + soft-geo workspace inside a Tauri floating window.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'local-desktop',
    code: 'SPEC-05',
    repoUrl: 'https://github.com/O-O1112/cloudtime',
    copy: {
      'zh-TW': {
        title: 'Windows 本機工具：cloudtime 與雲控',
        summary: '零遙測螢幕時間統計（cloudtime）與雙進程防破解守護（cloudcontrol）。',
        sections: [
          {
            id: 'privacy',
            heading: '資料不出機的設計堅持',
            body: [
              'cloudtime 將螢幕使用紀錄與專注時段完全保存在本機，搭配精簡展示頁與 Tauri 介面，提供不追蹤隱私的日常自我觀察工具。',
              'cloudcontrol 則針對家庭電腦管理需求，設計雙進程相互檢查機制，提升安全規則的穩定度。',
            ],
          },
        ],
      },
      en: {
        title: 'Windows Utilities: cloudtime & CloudControl',
        summary: 'Zero-telemetry screen time tracking and dual-process Windows safety controls.',
        sections: [
          {
            id: 'privacy',
            heading: 'Local-Only Telemetry Ownership',
            body: [
              'cloudtime keeps screen-time logs strictly on your Windows machine with zero analytics beacons.',
              'CloudControl implements a dual-process watchdog pattern tailored for resilient family screen-time rules.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'wearable-vela',
    code: 'SPEC-06',
    repoUrl: 'https://github.com/O-O1112/band-notes',
    copy: {
      'zh-TW': {
        title: '小米手環 Vela 與 AstroBox 微應用',
        summary: '在極限螢幕尺寸與記憶體下實作離線便籤、WASI 網頁瀏覽器與扁平圖示包。',
        sections: [
          {
            id: 'tiny-ui',
            heading: '極小螢幕的輸入與同步工程',
            body: [
              'band-notes 針對長條手環實作 9 鍵 T9 拼音、針對 Pro／手錶實作滑動全鍵盤，完全離線運作；band-browser 則透過 AstroBox V2 的 WASI HTTP 外掛將精簡網頁內容同步至腕上。',
              '同時透過 mist-flat-icons 與 astrobox-resource-* 資源庫維持 AstroBox 官方商店的穩定分發。',
            ],
          },
        ],
      },
      en: {
        title: 'Xiaomi Band Vela & AstroBox Apps',
        summary: 'Offline notes, WASI HTTP web sync, and minimalist icon packs for tiny AMOLED screens.',
        sections: [
          {
            id: 'tiny-ui',
            heading: 'Designing for Millimeter Displays',
            body: [
              'band-notes brings 9-key T9 Pinyin and swipe QWERTY input completely offline to Xiaomi bands and watches, while band-browser leverages AstroBox V2 WASI HTTP plugins for distilled web reading.',
              'Resource distribution is backed by dedicated astrobox-resource-* repositories linked with AstroBox OfficialV2.',
            ],
          },
        ],
      },
    },
  },
];
