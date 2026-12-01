export type FaqGroupId = 'setup' | 'theming' | 'mobile';

export interface FaqItem {
  num: string;
  tag: string;
  q: string;
  a: string;
}

export interface FaqGroup {
  id: FaqGroupId;
  label: string;
  items: FaqItem[];
}

export interface SiteMessages {
  metadata: {
    title: string;
    description: string;
    ogLocale: string;
  };
  notFound: {
    badge: string;
    title: string;
    description: string;
    backHome: string;
  };
  header: {
    nav: {
      components: string;
      themes: string;
      install: string;
      faq: string;
    };
    navAria: string;
    mobileMenuAria: string;
    exploreCta: string;
    openMenuAria: string;
    closeMenuAria: string;
    languageSwitcherAria: string;
    viLabel: string;
    enLabel: string;
  };
  furLogo: {
    title: string;
  };
  pullCord: {
    ariaToLight: string;
    ariaToDark: string;
    title: string;
    toggledDark: string;
    toggledLight: string;
    releaseToKeep: string;
    pullToToggle: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineRotatingWords: [string, string, string];
    headlineSuffix: string;
    descriptionBeforeShadcn: string;
    descriptionBetween: string;
    descriptionAfterMotion: string;
    packageManagerAria: string;
    copyCliAria: string;
    copied: string;
    copy: string;
    primaryCta: string;
    secondaryCta: string;
    quickToolbarAria: string;
    quickPresetLabel: string;
    selectPresetAriaPrefix: string;
    switchToLightAria: string;
    switchToDarkAria: string;
    lightModeLabel: string;
    darkModeLabel: string;
    flankingWalletBalance: string;
    flankingTickerValue: string;
  };
  why: {
    eyebrow: string;
    heading: string;
    description: string;
    card01: {
      step: string;
      title: string;
      description: string;
    };
    card02: {
      step: string;
      title: string;
      description: string;
    };
    card03: {
      step: string;
      title: string;
      description: string;
    };
    card04: {
      step: string;
      title: string;
      description: string;
    };
    mobileStats: [
      { label: string; value: string },
      { label: string; value: string },
      { label: string; value: string },
    ];
  };
  catalog: {
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    description: string;
    searchAria: string;
    searchPlaceholder: string;
    categoryTablistAria: string;
    emptyPrefix: string;
    emptySuffix: string;
    showAllCta: string;
    viewCodeAndInstall: string;
    quickJumpTitle: string;
    quickJumpDescription: string;
    quickJumpCountSuffix: string;
  };
  inspector: {
    closeOverlayAria: string;
    dialogAriaPrefix: string;
    closeWindowAria: string;
    copied: string;
    copyCli: string;
    viewModeTablistAria: string;
    tabPreview: string;
    tabCode: string;
    tabJson: string;
    viewportDesktop: string;
    viewportMobile: string;
    mobileOptimizationHeading: string;
    dependenciesLabel: string;
    propsHeading: string;
    propColName: string;
    propColType: string;
    propColDesc: string;
    copiedCode: string;
    copyTsx: string;
    copiedJson: string;
    copyJson: string;
  };
  themeStudio: {
    eyebrow: string;
    heading: string;
    descriptionBeforeCode1: string;
    descriptionBetweenCodes: string;
    descriptionAfterCode2: string;
    displayModeTitle: string;
    displayModeSubtitle: string;
    colorModeGroupAria: string;
    light: string;
    dark: string;
    presetsHeading: string;
    radiusHeading: string;
    motionHeading: string;
    livePreviewPrefix: string;
    previewCardTitle: string;
    contrastPrefix: string;
    contrastSuffix: string;
    hapticTitle: string;
    hapticDescPrefix: string;
    hapticDescSuffix: string;
    hapticSwitchAria: string;
    primaryActionBadge: string;
    softAccentBadge: string;
    thinBorderBadge: string;
    copiedCode: string;
    copyCode: string;
  };
  installFaq: {
    eyebrow: string;
    heading: string;
    description: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    copyStepAriaPrefix: string;
    copied: string;
    copy: string;
    outputNote: string;
    faqTablistAria: string;
    faqGroups: FaqGroup[];
  };
  footer: {
    eyebrowLeft: string;
    eyebrowMidSuffix: string;
    eyebrowRight: string;
    ctaHeading: string;
    ctaDescription: string;
    copied: string;
    copyCommand: string;
    exploreComponents: string;
    viewRegistryJson: string;
    footerTagline: string;
    footerNavAria: string;
    navComponents: string;
    navThemes: string;
    navInstall: string;
    navRegistryApi: string;
    mobileNavAria: string;
    mobileTabs: {
      top: string;
      components: string;
      themes: string;
      install: string;
    };
  };
}

export const viMessages: SiteMessages = {
  metadata: {
    title: 'DAT UI — Bộ Component Động Chuẩn shadcn/ui Registry',
    description:
      'Bộ component động chuẩn shadcn/ui Registry tích hợp Motion, bộ preset màu tuyển chọn và tối ưu trải nghiệm di động.',
    ogLocale: 'vi_VN',
  },
  notFound: {
    badge: '404 · Không tìm thấy trang',
    title: 'Trang bạn tìm không tồn tại.',
    description:
      'Đường dẫn bạn truy cập không khả dụng hoặc đã được chuyển hướng sang trang chủ DAT UI.',
    backHome: 'Về trang chủ',
  },
  header: {
    nav: {
      components: 'Components',
      themes: 'Preset màu',
      install: 'Hướng dẫn',
      faq: 'Hỏi đáp',
    },
    navAria: 'Điều hướng chính',
    mobileMenuAria: 'Menu di động',
    exploreCta: 'Khám phá ngay',
    openMenuAria: 'Mở menu điều hướng',
    closeMenuAria: 'Đóng menu điều hướng',
    languageSwitcherAria: 'Chọn ngôn ngữ',
    viLabel: 'Tiếng Việt',
    enLabel: 'English',
  },
  furLogo: {
    title: 'Vuốt qua logo DAT UI để tương tác với lớp lông Feral Fur',
  },
  pullCord: {
    ariaToLight: 'Dây kéo chuyển sang chế độ sáng (Kéo xuống hoặc nhấn)',
    ariaToDark: 'Dây kéo chuyển sang chế độ tối (Kéo xuống hoặc nhấn)',
    title: 'Kéo dây xuống hoặc nhấn để chuyển chế độ Sáng / Tối',
    toggledDark: 'Đã bật Tối',
    toggledLight: 'Đã bật Sáng',
    releaseToKeep: 'Thả để giữ!',
    pullToToggle: 'Kéo dây đổi mode',
  },
  hero: {
    eyebrow: 'DAT UI · Bộ shadcn/ui Registry tích hợp Motion & Preset màu',
    headlineLine1: 'Xây dựng giao diện',
    headlineRotatingWords: ['chuyển động', 'tương tác', 'di động'],
    headlineSuffix: 'mượt mà.',
    descriptionBeforeShadcn: 'Bộ component React chuẩn ',
    descriptionBetween: ', tinh chỉnh chuyển động bằng ',
    descriptionAfterMotion:
      ', đi kèm 6 bộ preset màu chuẩn tương phản và tối ưu thao tác cảm ứng trên thiết bị di động.',
    packageManagerAria: 'Trình quản lý gói',
    copyCliAria: 'Sao chép lệnh cài đặt CLI',
    copied: 'Đã chép',
    copy: 'Chép',
    primaryCta: 'Trải nghiệm Components',
    secondaryCta: 'Tùy chỉnh Preset màu',
    quickToolbarAria: 'Chọn nhanh bảng màu và giao diện',
    quickPresetLabel: 'Thử nhanh preset:',
    selectPresetAriaPrefix: 'Chọn preset màu',
    switchToLightAria: 'Chuyển sang giao diện sáng',
    switchToDarkAria: 'Chuyển sang giao diện tối',
    lightModeLabel: 'Chế độ sáng',
    darkModeLabel: 'Chế độ tối',
    flankingWalletBalance: '24.800.000 ₫',
    flankingTickerValue: '12.840',
  },
  why: {
    eyebrow: 'Thiết kế cho sản phẩm thực tế',
    heading: 'Vì sao nên dùng DAT UI Registry?',
    description:
      'Không đóng gói thư viện nặng nề. Mỗi component là mã nguồn TypeScript sạch được tải thẳng vào dự án qua shadcn CLI, tối ưu sẵn chuyển động và cảm giác chạm.',
    card01: {
      step: '01. Chuyển động vật lý lò xo',
      title: 'Phản hồi tức thì 60 FPS với Motion',
      description:
        'Chỉ animate transform và opacity, tự động tôn trọng prefers-reduced-motion. Thử đổi cảm giác lò xo bên dưới để thấy toàn bộ trang thích ứng ngay.',
    },
    card02: {
      step: '02. Bộ Preset màu tuyển chọn',
      title: 'Đổi bảng màu toàn hệ thống trong 1 dòng',
      description:
        '6 bộ màu Light & Dark đạt chuẩn tương phản WCAG AA, xuất thẳng sang Tailwind v4 CSS variables.',
    },
    card03: {
      step: '03. Kiến trúc shadcn Registry',
      title: 'Sở hữu 100% mã nguồn sạch',
      description:
        'Mỗi component có endpoint JSON hợp lệ theo schema chính thức của shadcn/ui để cài bằng CLI hoặc MCP.',
    },
    card04: {
      step: '04. Công thái học di động',
      title: 'Tối ưu vùng ngón cái và cử chỉ chạm',
      description:
        'Mọi nút tương tác đều đạt vùng chạm tối thiểu 44×44px, thanh điều hướng đặt ở vùng với tự nhiên 40% dưới màn hình, không gây tràn ngang.',
    },
    mobileStats: [
      { label: 'Vùng chạm tối thiểu', value: '44 × 44px' },
      { label: 'Thanh dính tối đa', value: '<= 15% màn hình' },
      { label: 'Phản hồi tương tác', value: '120–180ms' },
    ],
  },
  catalog: {
    eyebrow: 'Danh mục tương tác trực tiếp',
    headingPrefix: 'Trải nghiệm ngay ',
    headingSuffix: ' Component Motion',
    description:
      'Chạm, kéo hoặc bấm trực tiếp vào từng khối bên dưới. Mở bất kỳ thẻ nào để xem mã nguồn TSX, khung di động 390px và JSON chuẩn shadcn Registry.',
    searchAria: 'Tìm kiếm component',
    searchPlaceholder: 'Tìm component...',
    categoryTablistAria: 'Lọc theo nhóm component',
    emptyPrefix: 'Không tìm thấy component phù hợp với “',
    emptySuffix: '”.',
    showAllCta: 'Hiển thị tất cả component',
    viewCodeAndInstall: 'Xem mã & Cài đặt',
    quickJumpTitle: 'Mục lục nhanh DAT UI Registry',
    quickJumpDescription:
      'Chọn trực tiếp bất kỳ component nào để mở mã nguồn TSX, khung di động và JSON Registry.',
    quickJumpCountSuffix: ' mục sẵn sàng CLI',
  },
  inspector: {
    closeOverlayAria: 'Đóng bảng xem chi tiết component',
    dialogAriaPrefix: 'Chi tiết',
    closeWindowAria: 'Đóng cửa sổ',
    copied: 'Đã chép',
    copyCli: 'Chép CLI',
    viewModeTablistAria: 'Chế độ xem component',
    tabPreview: 'Xem trước',
    tabCode: 'Mã nguồn TSX',
    tabJson: 'Registry JSON',
    viewportDesktop: 'Desktop',
    viewportMobile: 'Di động (390px)',
    mobileOptimizationHeading: 'Tối ưu di động',
    dependenciesLabel: 'Gói phụ thuộc:',
    propsHeading: 'Thuộc tính chính (Props)',
    propColName: 'Prop',
    propColType: 'Kiểu',
    propColDesc: 'Mô tả',
    copiedCode: 'Đã chép mã',
    copyTsx: 'Sao chép TSX',
    copiedJson: 'Đã chép JSON',
    copyJson: 'Sao chép JSON',
  },
  themeStudio: {
    eyebrow: 'Hệ thống biến màu & chuyển động',
    heading: 'Studio Preset Màu & Nhịp Chuyển Động',
    descriptionBeforeCode1:
      'Chọn bảng màu, độ bo góc và vật lý lò xo bên dưới. Toàn bộ giao diện và các bản xem trước sẽ cập nhật tức thì; sao chép thẳng CSS Variables vào ',
    descriptionBetweenCodes: ' hoặc cài trực tiếp qua ',
    descriptionAfterCode2: '.',
    displayModeTitle: 'Chế độ hiển thị',
    displayModeSubtitle: 'Tương phản chuẩn WCAG AA cho cả nền sáng và tối.',
    colorModeGroupAria: 'Chọn giao diện sáng hoặc tối',
    light: 'Sáng',
    dark: 'Tối',
    presetsHeading: '6 Preset màu tuyển chọn',
    radiusHeading: 'Độ bo góc (Border Radius)',
    motionHeading: 'Độ đàn hồi Motion',
    livePreviewPrefix: 'Xem trước trực tiếp',
    previewCardTitle: 'Thẻ tương tác theo Preset',
    contrastPrefix: 'Tương phản ',
    contrastSuffix: ':1 · WCAG AA',
    hapticTitle: 'Phản hồi xúc giác di động',
    hapticDescPrefix: 'Tự động áp dụng bảng màu ',
    hapticDescSuffix: ' cho nút và công tắc.',
    hapticSwitchAria: 'Bật tắt phản hồi xúc giác di động',
    primaryActionBadge: 'Hành động chính',
    softAccentBadge: 'Nền nhấn dịu',
    thinBorderBadge: 'Viền mảnh',
    copiedCode: 'Đã sao chép',
    copyCode: 'Sao chép mã',
  },
  installFaq: {
    eyebrow: 'Hướng dẫn cài đặt & Hỏi đáp',
    heading: 'Sẵn sàng tích hợp chỉ trong 3 bước',
    description:
      'Tương thích hoàn toàn với Next.js 15 App Router, Tailwind CSS v4 và hệ sinh thái shadcn CLI.',
    step1Title: 'Bước 1 · Khởi tạo shadcn/ui',
    step2Title: 'Bước 2 · Đăng ký DAT UI Registry',
    step3Title: 'Bước 3 · Thêm component động đầu tiên',
    copyStepAriaPrefix: 'Sao chép lệnh',
    copied: 'Đã chép',
    copy: 'Chép',
    outputNote: 'Đầu ra: 100% mã TypeScript gốc',
    faqTablistAria: 'Chủ đề câu hỏi thường gặp',
    faqGroups: [
      {
        id: 'setup',
        label: 'Cài đặt & CLI',
        items: [
          {
            num: '01',
            tag: 'shadcn Registry',
            q: 'Làm sao để thêm bộ component DAT UI vào dự án Next.js?',
            a: 'Khởi tạo shadcn một lần bằng lệnh init, sau đó đăng ký nguồn @dat-ui trong components.json. Từ đó bạn chỉ cần chạy "npx shadcn@latest add @dat-ui/swipe-card-stack" để tải thẳng mã nguồn TypeScript vào thư mục components của bạn.',
          },
          {
            num: '02',
            tag: 'Không cần cài đặt trước',
            q: 'Có thể cài lẻ từng component trực tiếp qua URL JSON không?',
            a: 'Hoàn toàn được. Mỗi component đều có endpoint JSON trực tiếp tại /r/<ten-component>.json theo chuẩn chính thức của shadcn/ui Registry (ví dụ: /r/swipe-card-stack.json).',
          },
          {
            num: '03',
            tag: 'Kết hợp Avara UI',
            q: 'Có thể dùng chung @dat-ui với @avara-ui trong cùng dự án không?',
            a: 'Có. Trong tệp components.json, mục "registries" hỗ trợ khai báo song song cả @dat-ui và @avara-ui mà không xung đột CSS variables hay tên tệp.',
          },
        ],
      },
      {
        id: 'theming',
        label: 'Preset màu & Theme',
        items: [
          {
            num: '01',
            tag: 'Tailwind CSS v4',
            q: 'Bộ preset màu hoạt động như thế nào với chế độ Sáng/Tối?',
            a: 'DAT UI sử dụng biến ngữ nghĩa (--background, --surface, --primary, --accent-soft) cùng chỉ thị @custom-variant dark trong Tailwind v4. Đổi class .dark trên thẻ html sẽ chuyển màu mượt mà không bị lỗi tương phản.',
          },
          {
            num: '02',
            tag: 'Tùy biến thương hiệu',
            q: 'Tôi có thể chỉnh màu chủ đạo riêng ngoài 6 preset sẵn có không?',
            a: 'Có. Vì toàn bộ component đọc biến CSS chuẩn, bạn chỉ cần sửa giá trị --primary và --accent-soft trong app/globals.css là mọi nút bấm, tab và thẻ sẽ tự cập nhật.',
          },
        ],
      },
      {
        id: 'mobile',
        label: 'Hiệu năng & Di động',
        items: [
          {
            num: '01',
            tag: 'Cảm ứng 44px',
            q: 'Các component đã được tối ưu cho màn hình điện thoại như thế nào?',
            a: 'Mọi phần tử tương tác đều đảm bảo vùng chạm tối thiểu 44×44px, tránh lỗi kẹt trạng thái hover trên iOS/Android và đặt hành động chính vào vùng với ngón cái.',
          },
          {
            num: '02',
            tag: '60 FPS & Reduced Motion',
            q: 'Chuyển động Motion có làm nặng trang hoặc giật trên máy cấu hình thấp không?',
            a: 'Không. Các animation chỉ tác động lên thuộc tính GPU (transform và opacity) và bọc trong MotionConfig tự động giảm hiệu ứng khi người dùng bật Reduce Motion trên hệ điều hành.',
          },
        ],
      },
    ],
  },
  footer: {
    eyebrowLeft: 'Chuẩn shadcn/ui Registry',
    eyebrowMidSuffix: ' Component Động',
    eyebrowRight: '6 Bộ Preset Màu',
    ctaHeading: 'Bắt đầu xây dựng bộ UI của riêng bạn ngay hôm nay.',
    ctaDescription:
      'Chủ động 100% mã nguồn TypeScript, chuyển động Motion mượt mà và trải nghiệm cảm ứng di động chỉn chu mà không bị khóa chặt vào thư viện bên thứ ba.',
    copied: 'Đã chép',
    copyCommand: 'Chép lệnh',
    exploreComponents: 'Khám phá Components',
    viewRegistryJson: 'Xem Registry JSON',
    footerTagline:
      'Bộ component động xây dựng trên shadcn/ui Registry, Motion và Tailwind CSS v4.',
    footerNavAria: 'Điều hướng cuối trang',
    navComponents: 'Components',
    navThemes: 'Preset màu',
    navInstall: 'Hướng dẫn',
    navRegistryApi: 'Registry API',
    mobileNavAria: 'Thanh điều hướng di động',
    mobileTabs: {
      top: 'Trang chủ',
      components: 'Components',
      themes: 'Màu sắc',
      install: 'Cài đặt',
    },
  },
};
