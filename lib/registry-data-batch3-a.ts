import type { RegistryComponentItem } from './registry-data';

export const BATCH3_GESTURE_NAV_COMPONENTS: RegistryComponentItem[] = [
  {
    slug: 'hold-to-confirm',
    title: 'Hold to Confirm Button',
    subtitle: 'Nút nhấn giữ xác thực bảo mật',
    description:
      'Nút hành động yêu cầu nhấn giữ liên tục trong 0.9 giây với thanh tiến độ scaleX lắp đầy mượt mà, ngăn chặn tuyệt đối thao tác chạm nhầm.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.6 KB',
    mobileNote: 'Chiều cao 48px chuẩn vùng ngón cái, tự động hủy tiến trình nếu nhấc tay sớm.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/hold-to-confirm.tsx',
    propsSummary: [
      { name: 'holdMs', type: 'number', description: 'Thời gian nhấn giữ tối thiểu (ms).' },
      { name: 'onConfirm', type: '() => void', description: 'Hàm gọi khi hoàn tất nhấn giữ.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Check, Fingerprint } from 'lucide-react';

export function HoldToConfirm({
  label = 'Nhấn giữ để mở khóa',
  confirmedLabel = 'Đã mở khóa bảo mật',
  holdMs = 900,
  onConfirm,
}: {
  label?: string;
  confirmedLabel?: string;
  holdMs?: number;
  onConfirm?: () => void;
}) {
  const [holding, setHolding] = React.useState(false);
  const [confirmed, setConfirmed] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const start = () => {
    if (confirmed) return;
    setHolding(true);
    timer.current = setTimeout(() => {
      setHolding(false);
      setConfirmed(true);
      onConfirm?.();
    }, holdMs);
  };

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
    setHolding(false);
  };

  return (
    <motion.button
      type="button"
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      whileTap={{ scale: 0.97 }}
      className="relative flex min-h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-[var(--radius)] border border-border bg-surface px-4 text-xs font-semibold text-foreground select-none"
    >
      <motion.span
        initial={false}
        animate={{ scaleX: confirmed || holding ? 1 : 0 }}
        transition={{ duration: holding ? holdMs / 1000 : 0.2 }}
        className="pointer-events-none absolute inset-0 origin-left bg-primary"
      />
      <span className={\`relative z-10 inline-flex items-center gap-2 \${confirmed || holding ? 'text-primary-foreground' : 'text-foreground'}\`}>
        {confirmed ? <Check className="h-4 w-4" /> : <Fingerprint className="h-4 w-4 text-primary" />}
        {confirmed ? confirmedLabel : label}
      </span>
    </motion.button>
  );
}`,
  },
  {
    slug: 'split-compare-slider',
    title: 'Split Compare Slider',
    subtitle: 'Khung kéo so sánh Sáng / Tối trực quan',
    description:
      'Khung đối chiếu hai lớp giao diện Trước/Sau hoặc Sáng/Tối với vạch ngăn kéo mượt theo lò xo Motion, hỗ trợ kéo cảm ứng và thanh trượt.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.8 KB',
    mobileNote: 'Đi kèm thanh range chuẩn giúp kéo mượt một tay mà không bị kẹt cuộn trang.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/split-compare-slider.tsx',
    propsSummary: [
      { name: 'defaultRatio', type: 'number', description: 'Tỷ lệ phần trăm khung trái ban đầu (0–100).' },
      { name: 'leftContent', type: 'ReactNode', description: 'Nội dung lớp bên trái.' },
      { name: 'rightContent', type: 'ReactNode', description: 'Nội dung lớp bên phải.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Columns2 } from 'lucide-react';

export function SplitCompareSlider({
  defaultRatio = 50,
  leftContent,
  rightContent,
}: {
  defaultRatio?: number;
  leftContent: React.ReactNode;
  rightContent: React.ReactNode;
}) {
  const [ratio, setRatio] = React.useState(defaultRatio);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="absolute inset-0">{rightContent}</div>
        <motion.div
          animate={{ width: \`\${ratio}%\` }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-primary bg-accent-soft"
        >
          {leftContent}
        </motion.div>
        <motion.div
          animate={{ left: \`\${ratio}%\` }}
          className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary p-1.5 text-primary-foreground"
        >
          <Columns2 className="h-3.5 w-3.5" />
        </motion.div>
      </div>
      <input
        type="range"
        min={10}
        max={90}
        value={ratio}
        onChange={(e) => setRatio(Number(e.target.value))}
        className="w-full accent-[var(--primary)]"
      />
    </div>
  );
}`,
  },
  {
    slug: 'radial-thumb-menu',
    title: 'Radial Thumb Arc Menu',
    subtitle: 'Menu quạt bung vòng cung ngón cái',
    description:
      'Nút trung tâm bung các nút tác vụ theo tọa độ vòng cung (x, y) bằng lò xo Motion, được thiết kế riêng cho bán kính xoay tự nhiên của ngón cái.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.9 KB',
    mobileNote: 'Mỗi nút vệ tinh đạt 44×44px và nằm trong bán kính 64px dễ chạm nhất.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/radial-thumb-menu.tsx',
    propsSummary: [
      { name: 'items', type: 'RadialArcItem[]', description: 'Danh sách nút vệ tinh kèm tọa độ x, y.' },
      { name: 'onSelect', type: '(id: string) => void', description: 'Callback khi chọn một nút vệ tinh.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bookmark, Copy, Share2, Sparkles } from 'lucide-react';

const ITEMS = [
  { id: 'copy', label: 'Sao chép', icon: Copy, x: -58, y: -42 },
  { id: 'save', label: 'Lưu mẫu', icon: Bookmark, x: 0, y: -64 },
  { id: 'share', label: 'Chia sẻ', icon: Share2, x: 58, y: -42 },
];

export function RadialThumbMenu({ onSelect }: { onSelect?: (id: string) => void }) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="relative flex h-28 w-full items-end justify-center">
      <AnimatePresence>
        {open &&
          ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                type="button"
                aria-label={item.label}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                animate={{ opacity: 1, x: item.x, y: item.y, scale: 1 }}
                exit={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                onClick={() => {
                  onSelect?.(item.id);
                  setOpen(false);
                }}
                className="absolute bottom-2 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-sm"
              >
                <Icon className="h-4 w-4" />
              </motion.button>
            );
          })}
      </AnimatePresence>
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileTap={{ scale: 0.9 }}
        className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md"
      >
        <Sparkles className="h-5 w-5" />
      </motion.button>
    </div>
  );
}`,
  },
  {
    slug: 'floating-pip-card',
    title: 'Floating PiP Snap Card',
    subtitle: 'Thẻ nổi Picture-in-Picture bắt dính 4 góc',
    description:
      'Cửa sổ mini nổi hỗ trợ nhảy bắt dính giữa 4 góc màn hình và phóng to/thu nhỏ mượt mà bằng thuộc tính layout spring của Framer Motion.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.7 KB',
    mobileNote: 'Tự động giữ khoảng cách an toàn với mép màn hình nhỏ và mở rộng bằng một chạm.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/floating-pip-card.tsx',
    propsSummary: [
      { name: 'defaultCorner', type: "'tl' | 'tr' | 'bl' | 'br'", description: 'Góc neo mặc định của cửa sổ PiP.' },
      { name: 'expanded', type: 'boolean', description: 'Trạng thái thu gọn hoặc mở rộng.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Maximize2, Minimize2 } from 'lucide-react';

export function FloatingPipCard({ title = 'Kino PiP' }: { title?: string }) {
  const [corner, setCorner] = React.useState<'tl' | 'tr' | 'bl' | 'br'>('br');
  const [expanded, setExpanded] = React.useState(false);
  const pos = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5',
    bl: 'bottom-2.5 left-2.5',
    br: 'bottom-2.5 right-2.5',
  }[corner];

  return (
    <div className="relative h-36 w-full rounded-2xl border border-border bg-surface-muted p-2.5">
      <div className="flex gap-1.5">
        {(['tl', 'tr', 'bl', 'br'] as const).map((c) => (
          <button key={c} type="button" onClick={() => setCorner(c)} className="rounded bg-surface px-2 py-1 font-mono text-[10px]">
            {c.toUpperCase()}
          </button>
        ))}
      </div>
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className={\`absolute \${pos} flex items-center justify-between rounded-xl border border-border bg-surface p-2.5 shadow-md \${expanded ? 'w-48' : 'w-36'}\`}
      >
        <span className="truncate text-xs font-semibold">{title}</span>
        <button type="button" onClick={() => setExpanded((v) => !v)}>
          {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
        </button>
      </motion.div>
    </div>
  );
}`,
  },
  {
    slug: 'elastic-range-slider',
    title: 'Elastic Range Slider',
    subtitle: 'Thanh trượt giá trị phản hồi nảy số',
    description:
      'Thanh chọn mức độ từ 0–100% với huy hiệu số phóng nhẹ khi đang giữ kéo và các nút mốc chọn nhanh tiện lợi cho màn hình di động.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.4 KB',
    mobileNote: 'Vùng cảm ứng cao 32px dọc theo rãnh trượt giúp ngón tay điều chỉnh dễ dàng.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/elastic-range-slider.tsx',
    propsSummary: [
      { name: 'value', type: 'number', description: 'Giá trị hiện tại từ 0 đến 100.' },
      { name: 'onChange', type: '(val: number) => void', description: 'Callback khi người dùng kéo hoặc chọn mốc.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function ElasticRangeSlider({
  value,
  onChange,
}: {
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex flex-col gap-2.5 rounded-[var(--radius)] border border-border bg-surface p-4">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-foreground">Mức phản hồi</span>
        <span className="font-mono font-semibold tabular-nums text-primary">{value}%</span>
      </div>
      <div className="relative flex h-8 items-center">
        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
          <motion.div
            animate={{ width: \`\${value}%\` }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="h-full rounded-full bg-primary"
          />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'tilt-parallax-card',
    title: '3D Tilt Parallax Card',
    subtitle: 'Thẻ nghiêng chiều sâu không gian 3D',
    description:
      'Thẻ nội dung phản ứng nghiêng theo góc trỏ chuột hoặc nút chọn hướng bằng rotateX/rotateY lò xo, mang lại chiều sâu xúc giác hiện đại.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.5 KB',
    mobileNote: 'Hỗ trợ nút bấm nghiêng nhanh Trái/Giữa/Phải trên thiết bị không có con trỏ chuột.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/tilt-parallax-card.tsx',
    propsSummary: [
      { name: 'maxTilt', type: 'number', description: 'Góc nghiêng tối đa theo độ (mặc định 16°).' },
      { name: 'children', type: 'ReactNode', description: 'Nội dung bên trong thẻ nghiêng.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function TiltParallaxCard({
  maxTilt = 16,
  children,
}: {
  maxTilt?: number;
  children: React.ReactNode;
}) {
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0 });

  return (
    <div className="[perspective:800px]">
      <motion.div
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          setTilt({ rx: -py * maxTilt, ry: px * maxTilt });
        }}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="rounded-2xl border border-border bg-surface p-4 shadow-sm"
      >
        {children}
      </motion.div>
    </div>
  );
}`,
  },
  {
    slug: 'peek-preview-card',
    title: 'Peek Quick-Action Card',
    subtitle: 'Thẻ bung xem trước hành động nhanh',
    description:
      'Thẻ thông báo thu gọn có thể bung mượt danh sách lựa chọn phụ ngay tại chỗ bằng Motion layout mà không cần chuyển trang.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.6 KB',
    mobileNote: 'Giữ toàn bộ thao tác chọn trong cùng một khung nhìn, tối ưu tốc độ xử lý trên di động.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/peek-preview-card.tsx',
    propsSummary: [
      { name: 'title', type: 'string', description: 'Tiêu đề chính của thẻ.' },
      { name: 'options', type: 'PeekOption[]', description: 'Các mục hiển thị khi mở xem nhanh.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function PeekPreviewCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <motion.div layout className="rounded-2xl border border-border bg-surface p-3.5 shadow-xs">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-foreground">{title}</span>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="min-h-[34px] rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground"
        >
          {open ? 'Thu gọn' : 'Xem nhanh'}
        </button>
      </div>
      {open && <div className="mt-3 border-t border-border pt-2.5">{children}</div>}
    </motion.div>
  );
}`,
  },
  {
    slug: 'rotary-dial-control',
    title: 'Rotary Dial Knob',
    subtitle: 'Núm xoay chọn chế độ vật lý lò xo',
    description:
      'Núm vặn điều khiển xoay theo góc độ định sẵn bằng Motion spring, kết hợp nút cộng/trừ chính xác cho các thiết lập tần số hoặc âm lượng.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.5 KB',
    mobileNote: 'Nút +/- hai bên cao 32px+ giúp chỉnh từng nấc rõ ràng trên màn hình nhỏ.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/rotary-dial-control.tsx',
    propsSummary: [
      { name: 'angles', type: 'number[]', description: 'Danh sách các góc xoay theo từng nấc.' },
      { name: 'activeIndex', type: 'number', description: 'Nấc đang được kích hoạt.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function RotaryDialControl({ angle }: { angle: number }) {
  return (
    <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-border bg-surface">
      <motion.div
        animate={{ rotate: angle }}
        transition={{ type: 'spring', stiffness: 340, damping: 26 }}
        className="relative flex h-20 w-20 items-center justify-center rounded-full border border-border bg-surface-muted"
      >
        <span className="absolute top-2 h-2.5 w-1.5 rounded-full bg-primary" />
      </motion.div>
    </div>
  );
}`,
  },
  {
    slug: 'animated-breadcrumb-trail',
    title: 'Animated Breadcrumb Trail',
    subtitle: 'Đường dẫn phân cấp trượt nền layoutId',
    description:
      'Thanh breadcrumb điều hướng nhiều cấp với vùng nền nhấn trượt mượt mà giữa các nút bằng Framer Motion shared layout.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.2 KB',
    mobileNote: 'Tự động cuộn ngang gọn gàng với whitespace-nowrap khi đường dẫn dài trên điện thoại.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/animated-breadcrumb-trail.tsx',
    propsSummary: [
      { name: 'items', type: 'BreadcrumbItem[]', description: 'Các nấc đường dẫn điều hướng.' },
      { name: 'activeId', type: 'string', description: 'ID nấc đang được chọn.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export function AnimatedBreadcrumbTrail({
  items,
  activeId,
  onSelect,
}: {
  items: { id: string; label: string }[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 overflow-x-auto">
      {items.map((item, idx) => {
        const active = item.id === activeId;
        return (
          <React.Fragment key={item.id}>
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              className="relative z-10 min-h-[34px] rounded-lg px-2.5 text-xs font-medium whitespace-nowrap"
            >
              {active && (
                <motion.span
                  layoutId="kino-crumb-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-accent-soft"
                />
              )}
              <span className={active ? 'font-semibold text-accent-foreground' : 'text-muted-foreground'}>
                {item.label}
              </span>
            </button>
          </React.Fragment>
        );
      })}
    </nav>
  );
}`,
  },
  {
    slug: 'scroll-spy-toc',
    title: 'Scroll-Spy TOC Rail',
    subtitle: 'Mục lục dọc trượt thanh chỉ báo',
    description:
      'Danh sách mục lục tài liệu với thanh vạch dọc trượt mượt theo mục đang đọc bằng Motion layoutId, giúp định vị nhanh trong trang dài.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.1 KB',
    mobileNote: 'Chiều cao mỗi mục 32px+ rõ ràng, phản hồi tức thì khi chạm chuyển đoạn.',
    dependencies: ['motion'],
    registryDependencies: [],
    targetPath: 'components/dat/scroll-spy-toc.tsx',
    propsSummary: [
      { name: 'sections', type: 'TocSection[]', description: 'Danh sách các đề mục trong bài viết.' },
      { name: 'activeId', type: 'string', description: 'ID mục đang hiển thị.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function ScrollSpyToc({
  sections,
  activeId,
  onSelect,
}: {
  sections: { id: string; title: string }[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="relative flex flex-col border-l border-border pl-3">
      {sections.map((sec) => {
        const active = sec.id === activeId;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => onSelect(sec.id)}
            className="relative flex min-h-[32px] items-center text-left text-xs"
          >
            {active && (
              <motion.span
                layoutId="kino-toc-indicator"
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                className="absolute -left-[13px] h-5 w-1 rounded-full bg-primary"
              />
            )}
            <span className={active ? 'font-semibold text-primary' : 'text-muted-foreground'}>
              {sec.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}`,
  },
  {
    slug: 'morphing-search-bar',
    title: 'Morphing Search Pill',
    subtitle: 'Thanh tìm kiếm bung rộng kèm gợi ý',
    description:
      'Nút tìm kiếm thu gọn tự động giãn rộng mượt mà thành ô nhập liệu kèm các thẻ từ khóa gợi ý nhanh khi người dùng chạm vào.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.5 KB',
    mobileNote: 'Tiết kiệm diện tích thanh tiêu đề di động, chỉ bung rộng khi thực sự cần tìm kiếm.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/morphing-search-bar.tsx',
    propsSummary: [
      { name: 'placeholder', type: 'string', description: 'Văn bản gợi ý trong ô tìm kiếm.' },
      { name: 'suggestions', type: 'string[]', description: 'Danh sách từ khóa chọn nhanh.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Search, X } from 'lucide-react';

export function MorphingSearchBar({ placeholder = 'Gõ tên component...' }: { placeholder?: string }) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');

  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      className={\`flex items-center rounded-full border border-border bg-surface \${open ? 'w-full px-3 py-1.5' : 'px-3.5 py-2'}\`}
    >
      <Search className="h-4 w-4 shrink-0 text-primary" />
      {!open ? (
        <button type="button" onClick={() => setOpen(true)} className="ml-2 text-xs font-medium">
          Tìm nhanh...
        </button>
      ) : (
        <div className="ml-2 flex flex-1 items-center gap-1.5">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent text-xs focus:outline-none"
          />
          <button type="button" onClick={() => setOpen(false)}>
            <X className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </div>
      )}
    </motion.div>
  );
}`,
  },
  {
    slug: 'filter-chip-carousel',
    title: 'Filter Chip Carousel',
    subtitle: 'Dải thẻ lọc cuộn ngang kèm bộ đếm',
    description:
      'Thanh lọc danh mục dạng viên thuốc cuộn ngang mượt mà, tích hợp huy hiệu đếm số lượng tabular-nums và nền trượt shared layout.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.3 KB',
    mobileNote: 'Cuộn ngang tự nhiên bằng một ngón tay, không làm tràn chiều rộng màn hình 390px.',
    dependencies: ['motion'],
    registryDependencies: [],
    targetPath: 'components/dat/filter-chip-carousel.tsx',
    propsSummary: [
      { name: 'chips', type: 'FilterChipItem[]', description: 'Danh sách nhãn lọc và số lượng.' },
      { name: 'activeId', type: 'string', description: 'ID thẻ lọc đang chọn.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function FilterChipCarousel({
  chips,
  activeId,
  onSelect,
}: {
  chips: { id: string; label: string; count: number }[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
      {chips.map((chip) => {
        const active = chip.id === activeId;
        return (
          <button
            key={chip.id}
            type="button"
            onClick={() => onSelect(chip.id)}
            className="relative z-10 inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-medium whitespace-nowrap"
          >
            {active && (
              <motion.span
                layoutId="kino-chip-bg"
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                className="absolute inset-0 -z-10 rounded-full bg-primary"
              />
            )}
            <span className={active ? 'text-primary-foreground' : 'text-muted-foreground'}>{chip.label}</span>
            <span className="font-mono text-[10px] tabular-nums opacity-80">{chip.count}</span>
          </button>
        );
      })}
    </div>
  );
}`,
  },
];
