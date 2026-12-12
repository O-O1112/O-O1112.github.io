export type Locale = 'zh-TW' | 'en';
export type DraftingTheme = 'paper' | 'blueprint';
export type MotionPreset = 'elastic' | 'playful' | 'calm';

export interface Translations {
  nav: {
    home: string;
    projects: string;
    docs: string;
    about: string;
    searchPlaceholder: string;
    searchHint: string;
    themePaper: string;
    themeBlueprint: string;
    langAutoTag: string;
  };
  hero: {
    sheetTag: string;
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    toyLabel: string;
    toyHint: string;
    toyReset: string;
    motionLabel: string;
  };
  ecosystem: {
    sectionCode: string;
    title: string;
    subtitle: string;
    viewAll: string;
    categories: Record<'all' | 'design' | 'language' | 'desktop' | 'web' | 'wearable', string>;
    openDemo: string;
    openRepo: string;
    readDocs: string;
    copyCmd: string;
    copied: string;
    starsLabel: string;
    updatedLabel: string;
    versionLabel: string;
    galleryTitle: string;
    gallerySubtitle: string;
    viewGallery: string;
    photosUnit: string;
  };
  docs: {
    sectionCode: string;
    title: string;
    subtitle: string;
    sidebarTitle: string;
    tocTitle: string;
    copyCode: string;
    copiedCode: string;
    prevDoc: string;
    nextDoc: string;
    openSourceRepo: string;
  };
  about: {
    sectionCode: string;
    title: string;
    subtitle: string;
    bioTitle: string;
    bioBody: string;
    principlesTitle: string;
    principles: { code: string; title: string; desc: string }[];
    stackTitle: string;
    pulseTitle: string;
    contactTitle: string;
  };
  search: {
    placeholder: string;
    empty: string;
    groupProjects: string;
    groupDocs: string;
    close: string;
  };
  footer: {
    builtWith: string;
    syncNote: string;
    backToTop: string;
    joinCommunity: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  'zh-TW': {
    nav: {
      home: '總覽',
      projects: '作品庫',
      docs: '文件中心',
      about: '關於與脈搏',
      searchPlaceholder: '搜尋專案或文件',
      searchHint: 'Ctrl K',
      themePaper: '白紙',
      themeBlueprint: '負片',
      langAutoTag: '自動',
    },
    hero: {
      sheetTag: 'SHEET 01 // O-O1112.GITHUB.IO',
      eyebrow: 'DRAFTING PAPER × SOFT-GEO ECOSYSTEM',
      titleLine1: '從語言虛擬機到桌面微工具，',
      titleLine2: '用幾何與程式碼畫一張活的圖紙。',
      subtitle:
        '這裡是 O-O1112 的官方總站與技術文件入口。收錄 soft-geo 設計系統、Block_lang / kumo 語言實驗、本機優先桌機工具，以及小米手環微應用生態。',
      ctaPrimary: '瀏覽生態作品',
      ctaSecondary: '進入文件中心',
      toyLabel: 'INTERACTIVE SPECIMEN // 點擊把玩幾何元件',
      toyHint: '點擊雲朵擠壓彈跳，或切換物理曲線',
      toyReset: '重設圖紙',
      motionLabel: '動效曲線',
    },
    ecosystem: {
      sectionCode: 'FIG. 02 // ECOSYSTEM DIRECTORY',
      title: '四大技術板塊',
      subtitle: '不追求一次性展示，每條產品線都以本機優先、輕量零遙測與結構化文件長期演進。',
      viewAll: '完整作品清單',
      categories: {
        all: '全部作品',
        design: '設計系統',
        language: '語言與 VM',
        desktop: '桌機與 AI',
        web: 'Web 與教學',
        wearable: '手環微應用',
      },
      openDemo: '線上體驗',
      openRepo: 'GitHub 倉庫',
      readDocs: '閱讀文件',
      copyCmd: '複製指令',
      copied: '已複製',
      starsLabel: 'STARS',
      updatedLabel: 'UPDATED',
      versionLabel: 'RELEASE',
      galleryTitle: '實機截圖與畫廊',
      gallerySubtitle: '來自設計系統、桌機控管與小米手環快應用的真實操作畫面，點擊任一張可放大輪播。',
      viewGallery: '看全部截圖',
      photosUnit: '張截圖',
    },
    docs: {
      sectionCode: 'SPEC // UNIFIED DOCUMENTATION',
      title: '統一文件中心',
      subtitle: '將散落在各倉庫的 30 秒快速上手、架構決策與工具指令整理到同一份製圖目錄裡。',
      sidebarTitle: '文件索引',
      tocTitle: '本頁座標',
      copyCode: '複製',
      copiedCode: '已印記',
      prevDoc: '上一份規格',
      nextDoc: '下一份規格',
      openSourceRepo: '前往專案倉庫',
    },
    about: {
      sectionCode: 'LOG // ARCHITECT PROFILE',
      title: '關於 O-O1112',
      subtitle: '出於好奇心寫程式，與 AI 共創原型，把複雜想法收斂成安靜、快速、可離線使用的工具。',
      bioTitle: '創作哲學',
      bioBody:
        '從 TypeScript / React 設計系統、Tauri 跨平台桌機工具，到 C# 多語言執行引擎與 Rust Bytecode VM，所有作品都圍繞同一個原則：把控制權留在使用者本機，把結構畫得像工程圖紙一樣清晰。',
      principlesTitle: '工程準則',
      principles: [
        {
          code: '01',
          title: 'Local-First 本機優先',
          desc: '不強制綁定雲端帳號或遙測收集，工具在離線環境下依然完整可用。',
        },
        {
          code: '02',
          title: 'Craft over Hype 反模板化',
          desc: '重質感、重物理動效與可維護邊界，不靠流行熱詞包裝半成品。',
        },
        {
          code: '03',
          title: 'Dual-Track Docs 規格先行',
          desc: '先釐清圖紙邊界與規格文件，再動手實作，確保半年後自己也看得懂。',
        },
      ],
      stackTitle: '主力技術棧拓撲',
      pulseTitle: '倉庫近期脈搏',
      contactTitle: '出沒座標',
    },
    search: {
      placeholder: '輸入關鍵字搜尋專案、指令或技術文件…',
      empty: '圖紙上找不到相符的紀錄，試試看「soft-geo」、「kumo」或「Tauri」。',
      groupProjects: '生態專案',
      groupDocs: '規格與文件',
      close: 'ESC 關閉',
    },
    footer: {
      builtWith: '以 Monochrome Drafting × soft-geo 彈性動效構築 · 部署於 GitHub Pages',
      syncNote: '倉庫指標由 GitHub Actions 自動同步更新',
      backToTop: '回到原點 (0, 0)',
      joinCommunity: '加入 OpenBase 社群',
    },
  },
  en: {
    nav: {
      home: 'Index',
      projects: 'Projects',
      docs: 'Docs Hub',
      about: 'About & Pulse',
      searchPlaceholder: 'Search projects or docs',
      searchHint: 'Ctrl K',
      themePaper: 'Paper',
      themeBlueprint: 'Blueprint',
      langAutoTag: 'AUTO',
    },
    hero: {
      sheetTag: 'SHEET 01 // O-O1112.GITHUB.IO',
      eyebrow: 'DRAFTING PAPER × SOFT-GEO ECOSYSTEM',
      titleLine1: 'From bytecode VMs to tiny desktop tools,',
      titleLine2: 'drawn as a living monochrome blueprint.',
      subtitle:
        'The official portal and documentation hub for O-O1112. Bringing together the soft-geo design system, Block_lang & kumo language experiments, local-first desktop utilities, and Xiaomi smart band apps.',
      ctaPrimary: 'Explore Ecosystem',
      ctaSecondary: 'Open Docs Hub',
      toyLabel: 'INTERACTIVE SPECIMEN // CLICK TO PLAY',
      toyHint: 'Click the cloud to squish, or switch kinetic presets',
      toyReset: 'Reset Sheet',
      motionLabel: 'Motion',
    },
    ecosystem: {
      sectionCode: 'FIG. 02 // ECOSYSTEM DIRECTORY',
      title: 'Four Technical Pillars',
      subtitle: 'Built for longevity—local-first by default, zero telemetry, and unified under clean specs.',
      viewAll: 'Full Directory',
      categories: {
        all: 'All Projects',
        design: 'Design System',
        language: 'Languages & VM',
        desktop: 'Desktop & AI',
        web: 'Web & EdTech',
        wearable: 'Band QuickApps',
      },
      openDemo: 'Live Demo',
      openRepo: 'GitHub Repo',
      readDocs: 'Read Spec',
      copyCmd: 'Copy Command',
      copied: 'Copied',
      starsLabel: 'STARS',
      updatedLabel: 'UPDATED',
      versionLabel: 'RELEASE',
      galleryTitle: 'Live Screenshots & Gallery',
      gallerySubtitle: 'Real interface captures across soft-geo, CloudControl, and Xiaomi Band QuickApps—click any frame to inspect.',
      viewGallery: 'Open Gallery',
      photosUnit: 'shots',
    },
    docs: {
      sectionCode: 'SPEC // UNIFIED DOCUMENTATION',
      title: 'Unified Docs Hub',
      subtitle: '30-second quick starts, architecture notes, and CLI references consolidated in one drafting index.',
      sidebarTitle: 'Spec Index',
      tocTitle: 'On This Sheet',
      copyCode: 'Copy',
      copiedCode: 'Stamped',
      prevDoc: 'Previous Spec',
      nextDoc: 'Next Spec',
      openSourceRepo: 'Source Repository',
    },
    about: {
      sectionCode: 'LOG // ARCHITECT PROFILE',
      title: 'About O-O1112',
      subtitle: 'Coding out of curiosity, co-creating prototypes with AI, and shaping complex ideas into calm, offline-ready tools.',
      bioTitle: 'Design Ethos',
      bioBody:
        'Spanning TypeScript & React design systems, Tauri desktop apps, C# polyglot execution engines, and Rust bytecode VMs, every build follows one rule: keep control on your own machine and keep the structure as legible as an engineering blueprint.',
      principlesTitle: 'Engineering Principles',
      principles: [
        {
          code: '01',
          title: 'Local-First Ownership',
          desc: 'No forced cloud lock-in or noisy telemetry; tools stay fast and dependable offline.',
        },
        {
          code: '02',
          title: 'Craft over Hype',
          desc: 'Tactile geometry, crisp motion curves, and maintainable boundaries instead of flashy buzzwords.',
        },
        {
          code: '03',
          title: 'Dual-Track Specs',
          desc: 'Clear blueprints and docs alongside code so every project stays readable months later.',
        },
      ],
      stackTitle: 'Core Stack Topology',
      pulseTitle: 'Recent Repository Pulse',
      contactTitle: 'Coordinates',
    },
    search: {
      placeholder: 'Search projects, CLI commands, or documentation…',
      empty: 'No matching sheets found. Try "soft-geo", "kumo", or "Tauri".',
      groupProjects: 'Ecosystem Projects',
      groupDocs: 'Docs & Specs',
      close: 'ESC to close',
    },
    footer: {
      builtWith: 'Crafted with Monochrome Drafting × soft-geo kinetics · Hosted on GitHub Pages',
      syncNote: 'Repository telemetry synced automatically via GitHub Actions',
      backToTop: 'Return to Origin (0, 0)',
      joinCommunity: 'Join OpenBase Discord',
    },
  },
};

export function detectSmartLocale(): { locale: Locale; source: 'saved' | 'browser' } {
  if (typeof window === 'undefined') {
    return { locale: 'zh-TW', source: 'browser' };
  }
  try {
    const saved = window.localStorage.getItem('oo-drafting-lang');
    if (saved === 'zh-TW' || saved === 'en') {
      return { locale: saved, source: 'saved' };
    }
    const candidates = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
    const prefersChinese = candidates.some((lang) => lang.toLowerCase().startsWith('zh'));
    return { locale: prefersChinese ? 'zh-TW' : 'en', source: 'browser' };
  } catch {
    return { locale: 'zh-TW', source: 'browser' };
  }
}
