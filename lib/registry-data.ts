import type { Locale } from './i18n';
import { THEME_PRESETS } from './themes';
import { EXTENDED_REGISTRY_COMPONENTS } from './registry-data-extended';
import { BATCH3_GESTURE_NAV_COMPONENTS } from './registry-data-batch3-a';
import { BATCH3_NAV_FEEDBACK_COMPONENTS } from './registry-data-batch3-b';
import { REGISTRY_EN_TRANSLATIONS } from './registry-en';

export type ComponentCategory = 'all' | 'gesture' | 'navigation' | 'feedback';

export type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun';

export interface RegistryComponentItem {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<ComponentCategory, 'all'>;
  categoryLabel: string;
  sizeKb: string;
  mobileNote: string;
  dependencies: string[];
  registryDependencies: string[];
  targetPath: string;
  propsSummary: { name: string; type: string; description: string }[];
  sourceCode: string;
}

export const CATEGORY_OPTIONS: { id: ComponentCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'gesture', label: 'Cử chỉ & Di động' },
  { id: 'navigation', label: 'Điều hướng' },
  { id: 'feedback', label: 'Phản hồi & Dữ liệu' },
];

const CATEGORY_OPTIONS_EN: { id: ComponentCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'gesture', label: 'Gestures & Mobile' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'feedback', label: 'Feedback & Data' },
];

export function getCategoryOptions(
  locale: Locale = 'vi'
): { id: ComponentCategory; label: string }[] {
  return locale === 'en' ? CATEGORY_OPTIONS_EN : CATEGORY_OPTIONS;
}

export function getCategoryLabel(
  category: Exclude<ComponentCategory, 'all'>,
  locale: Locale = 'vi'
): string {
  const options = getCategoryOptions(locale);
  return options.find((opt) => opt.id === category)?.label ?? category;
}

const CORE_REGISTRY_COMPONENTS: RegistryComponentItem[] = [
  {
    slug: 'swipe-card-stack',
    title: 'Swipe Card Stack',
    subtitle: 'Bộ thẻ vuốt vật lý lò xo',
    description:
      'Xếp chồng thẻ có thể kéo thả trái/phải mượt mà bằng ngón tay hoặc điều hướng bằng nút bấm, tự động xoay nhẹ theo vận tốc kéo.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '3.4 KB',
    mobileNote: 'Ngưỡng vuốt 72px tối ưu cho thao tác một tay, không xung đột cuộn dọc.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/swipe-card-stack.tsx',
    propsSummary: [
      { name: 'cards', type: 'SwipeCardItem[]', description: 'Danh sách thẻ hiển thị trong chồng thẻ.' },
      { name: 'onCardChange', type: '(card) => void', description: 'Callback khi thẻ trên cùng thay đổi.' },
      { name: 'springConfig', type: 'Transition', description: 'Cấu hình độ đàn hồi Motion spring.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SwipeCardItem {
  id: string;
  title: string;
  caption: string;
  metric: string;
}

const CARD_VARIANTS = {
  initial: { scale: 0.86, y: 24, opacity: 0, x: 0, rotate: 0 },
  animate: (index: number) => ({
    scale: 1 - index * 0.055,
    y: index * 10,
    opacity: 1 - index * 0.18,
    x: 0,
    rotate: 0,
    zIndex: 10 - index,
  }),
  exit: (dir: number) => ({
    x: (dir >= 0 ? 1 : -1) * 210,
    y: 10,
    rotate: (dir >= 0 ? 1 : -1) * 15,
    scale: 0.92,
    opacity: 0,
    zIndex: 30,
  }),
};

export function SwipeCardStack({
  cards,
  className,
}: {
  cards: SwipeCardItem[];
  className?: string;
}) {
  const [queue, setQueue] = React.useState(() =>
    cards.map((card, idx) => ({
      ...card,
      instanceKey: \`\${card.id}-0\`,
      cycle: 0,
      originalIndex: idx,
    }))
  );
  const [exitDir, setExitDir] = React.useState<-1 | 1>(1);
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-160, 0, 160], [-12, 0, 12]);

  const swipeTopCard = React.useCallback((dir: -1 | 1 = 1) => {
    setExitDir(dir);
    setQueue((prev) => {
      if (prev.length <= 1) return prev;
      const [first, ...rest] = prev;
      const nextCycle = first.cycle + 1;
      return [
        ...rest,
        { ...first, cycle: nextCycle, instanceKey: \`\${first.id}-\${nextCycle}\` },
      ];
    });
  }, []);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x >= 56 || info.velocity.x >= 340) swipeTopCard(1);
    else if (info.offset.x <= -56 || info.velocity.x <= -340) swipeTopCard(-1);
  };

  return (
    <div className={cn('relative flex flex-col items-center gap-5', className)}>
      <div className="relative h-40 w-full max-w-[264px] touch-pan-y">
        <AnimatePresence initial={false} custom={exitDir}>
          {queue.slice(0, 3).map((card, index) => {
            const isTop = index === 0;
            return (
              <motion.div
                key={card.instanceKey}
                style={isTop ? { x: dragX, rotate: dragRotate } : undefined}
                drag={isTop ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.88}
                onDragEnd={isTop ? handleDragEnd : undefined}
                custom={index}
                variants={CARD_VARIANTS}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className={cn(
                  'absolute inset-0 flex flex-col justify-between rounded-[var(--radius)] border border-border bg-surface p-4 shadow-sm select-none',
                  isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                )}
              >
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{card.caption}</span>
                  <span className="font-mono tabular-nums text-primary">{card.metric}</span>
                </div>
                <p className="text-sm font-semibold text-foreground">{card.title}</p>
                <div className="h-1.5 w-12 rounded-full bg-accent-soft" />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => swipeTopCard(-1)}
          className="inline-flex min-h-[40px] items-center gap-1 rounded-[var(--radius)] border border-border bg-surface px-2.5 text-xs font-medium text-foreground hover:bg-surface-muted"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Trái
        </button>
        <button
          type="button"
          onClick={() =>
            setQueue(
              cards.map((card, idx) => ({
                ...card,
                instanceKey: \`\${card.id}-0\`,
                cycle: 0,
                originalIndex: idx,
              }))
            )
          }
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius)] border border-border bg-surface px-3 text-xs font-medium text-foreground hover:bg-surface-muted"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Đặt lại
        </button>
        <button
          type="button"
          onClick={() => swipeTopCard(1)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius)] bg-primary px-3.5 text-xs font-medium text-primary-foreground"
        >
          Thẻ kế tiếp <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'spring-bottom-sheet',
    title: 'Spring Bottom Sheet',
    subtitle: 'Ngăn kéo vùng ngón cái',
    description:
      'Bảng hành động trượt từ cạnh dưới với lực kéo đàn hồi, thanh nắm trực quan và vùng chạm >= 44px chuẩn di động.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '3.1 KB',
    mobileNote: 'Đặt nút xác nhận ở vùng ngón cái 40% dưới màn hình, vuốt xuống để đóng.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/spring-bottom-sheet.tsx',
    propsSummary: [
      { name: 'open', type: 'boolean', description: 'Trạng thái đóng/mở của ngăn kéo.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Cập nhật trạng thái đóng/mở.' },
      { name: 'title', type: 'string', description: 'Tiêu đề hiển thị trên đầu ngăn kéo.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export function SpringBottomSheet({
  open,
  onOpenChange,
  title,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          <motion.button
            type="button"
            aria-label="Đóng ngăn kéo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: '100%', opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.05, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 400) onOpenChange(false);
            }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="relative z-10 w-full max-w-md rounded-t-3xl border border-border bg-surface p-5 shadow-xl sm:rounded-3xl"
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-border" />
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
              <button
                type="button"
                aria-label="Đóng"
                onClick={() => onOpenChange(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:bg-surface-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}`,
  },
  {
    slug: 'morphing-tabs',
    title: 'Morphing Tabs',
    subtitle: 'Tab chuyển đổi mượt với layoutId',
    description:
      'Thanh chọn phân đoạn trượt nền đàn hồi giữa các tab bằng Framer Motion shared layout, tự thích ứng kích thước nhãn.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.3 KB',
    mobileNote: 'Chiều cao tối thiểu 44px, hỗ trợ cuộn ngang mượt khi có nhiều tab.',
    dependencies: ['motion'],
    registryDependencies: [],
    targetPath: 'components/dat/morphing-tabs.tsx',
    propsSummary: [
      { name: 'tabs', type: 'TabItem[]', description: 'Danh sách tab gồm id, label và nội dung.' },
      { name: 'value', type: 'string', description: 'ID tab đang được kích hoạt.' },
      { name: 'onValueChange', type: '(id: string) => void', description: 'Hàm gọi khi người dùng đổi tab.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface MorphTabItem {
  id: string;
  label: string;
  content: string;
}

export function MorphingTabs({ tabs, layoutId = 'kino-tabs' }: { tabs: MorphTabItem[]; layoutId?: string }) {
  const [active, setActive] = React.useState(tabs[0]?.id ?? '');
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div className="w-full space-y-3">
      <div
        role="tablist"
        className="relative flex w-full items-center gap-1 rounded-[var(--radius)] border border-border bg-surface-muted p-1"
      >
        {tabs.map((tab) => {
          const isSelected = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(tab.id)}
              className="relative z-10 flex-1 min-h-[40px] px-3 text-xs font-medium whitespace-nowrap transition-colors"
            >
              {isSelected && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-[calc(var(--radius)-4px)] bg-surface shadow-xs border border-border/60"
                />
              )}
              <span className={isSelected ? 'text-foreground' : 'text-muted-foreground'}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="rounded-[var(--radius)] border border-border bg-surface p-3.5 text-sm text-muted-foreground"
        >
          {current.content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}`,
  },
  {
    slug: 'elastic-dock',
    title: 'Elastic Dock',
    subtitle: 'Thanh công cụ phóng đại đàn hồi',
    description:
      'Thanh điều hướng cảm hứng macOS Dock, phóng to mềm mại theo tương tác trỏ chuột trên desktop và nảy lò xo khi chạm trên di động.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.8 KB',
    mobileNote: 'Chuyển sang hiệu ứng nhấn spring khi dùng cảm ứng, tránh hover bị kẹt trên iOS/Android.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/elastic-dock.tsx',
    propsSummary: [
      { name: 'items', type: 'DockItem[]', description: 'Các biểu tượng và nhãn điều hướng.' },
      { name: 'activeId', type: 'string', description: 'Mục đang được chọn.' },
      { name: 'onSelect', type: '(id: string) => void', description: 'Xử lý sự kiện chọn mục.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Home, Layers, Palette, Terminal, Sparkles } from 'lucide-react';

const ITEMS = [
  { id: 'home', label: 'Trang chủ', icon: Home },
  { id: 'layers', label: 'Khối UI', icon: Layers },
  { id: 'palette', label: 'Màu sắc', icon: Palette },
  { id: 'motion', label: 'Chuyển động', icon: Sparkles },
  { id: 'cli', label: 'Cài CLI', icon: Terminal },
];

export function ElasticDock() {
  const [active, setActive] = React.useState('palette');
  const [hovered, setHovered] = React.useState<string | null>(null);

  return (
    <div className="inline-flex items-end gap-2 rounded-2xl border border-border bg-surface p-2 shadow-sm">
      {ITEMS.map((item, idx) => {
        const Icon = item.icon;
        const hoveredIdx = ITEMS.findIndex((x) => x.id === hovered);
        const distance = hoveredIdx === -1 ? 99 : Math.abs(hoveredIdx - idx);
        const scale = distance === 0 ? 1.24 : distance === 1 ? 1.1 : 1;
        const isActive = active === item.id;

        return (
          <motion.button
            key={item.id}
            type="button"
            aria-label={item.label}
            onMouseEnter={() => setHovered(item.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setActive(item.id)}
            animate={{ scale, y: distance === 0 ? -5 : 0 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className={
              isActive
                ? 'flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground'
                : 'flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-muted-foreground hover:text-foreground'
            }
          >
            <Icon className="h-4 w-4" />
          </motion.button>
        );
      })}
    </div>
  );
}`,
  },
  {
    slug: 'magnetic-button',
    title: 'Magnetic Action Button',
    subtitle: 'Nút bấm hút nam châm đa trạng thái',
    description:
      'Nút hành động chính dịch chuyển nhẹ theo con trỏ, phản hồi nhấn xúc giác và chuyển đổi mượt giữa trạng thái chờ, đang xử lý và hoàn tất.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.5 KB',
    mobileNote: 'Chiều cao 44px tiêu chuẩn, tự tắt hiệu ứng hút chuột trên màn hình cảm ứng.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/magnetic-button.tsx',
    propsSummary: [
      { name: 'label', type: 'string', description: 'Nhãn hiển thị mặc định của nút.' },
      { name: 'successLabel', type: 'string', description: 'Nhãn xác nhận sau khi hoàn tất.' },
      { name: 'onAction', type: '() => Promise<void> | void', description: 'Hàm thực thi khi bấm.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Loader2, ArrowUpRight } from 'lucide-react';

export function MagneticButton({
  label = 'Cài đặt vào dự án',
  successLabel = 'Đã thêm thành công',
}: {
  label?: string;
  successLabel?: string;
}) {
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'done'>('idle');
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });

  const handleClick = () => {
    if (status === 'loading') return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('done');
      setTimeout(() => setStatus('idle'), 1600);
    }, 650);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        setOffset({ x, y });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
      className="inline-flex min-h-[44px] min-w-[196px] items-center justify-center rounded-[var(--radius)] bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm"
    >
      <AnimatePresence mode="wait" initial={false}>
        {status === 'loading' ? (
          <motion.span key="loading" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" /> Đang xử lý...
          </motion.span>
        ) : status === 'done' ? (
          <motion.span key="done" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
            <Check className="h-4 w-4" /> {successLabel}
          </motion.span>
        ) : (
          <motion.span key="idle" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
            {label} <ArrowUpRight className="h-4 w-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}`,
  },
  {
    slug: 'tactile-accordion',
    title: 'Tactile Accordion',
    subtitle: 'Danh sách thu gọn chuyển động êm',
    description:
      'Mở rộng nội dung không giật bố cục với AnimatePresence, biểu tượng xoay 180° mượt mà và đường kẻ mảnh tinh gọn.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.2 KB',
    mobileNote: 'Hàng bấm rộng toàn chiều ngang với chiều cao tối thiểu 48px giúp chạm chính xác.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/tactile-accordion.tsx',
    propsSummary: [
      { name: 'items', type: 'AccordionEntry[]', description: 'Mảng các mục tiêu đề và nội dung.' },
      { name: 'defaultOpenId', type: 'string', description: 'ID mục mở sẵn mặc định.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export interface AccordionEntry {
  id: string;
  title: string;
  body: string;
}

export function TactileAccordion({ items }: { items: AccordionEntry[] }) {
  const [openId, setOpenId] = React.useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-border rounded-[var(--radius)] border border-border bg-surface">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-foreground"
            >
              <span>{item.title}</span>
              <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-3.5 text-xs leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}`,
  },
  {
    slug: 'number-ticker',
    title: 'Animated Number Ticker',
    subtitle: 'Bộ đếm số liệu nội suy lò xo',
    description:
      'Hiển thị số liệu thay đổi mượt mà theo thuật toán lò xo Motion với chữ số thẳng hàng tabular-nums, lý tưởng cho thẻ giá và ví.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '1.9 KB',
    mobileNote: 'Dùng font-mono tabular-nums chống rung chiều ngang khi số chạy trên màn hình nhỏ.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/number-ticker.tsx',
    propsSummary: [
      { name: 'value', type: 'number', description: 'Giá trị số đích cần chuyển động tới.' },
      { name: 'suffix', type: 'string', description: 'Đơn vị phía sau số (vd: %, đ, ms).' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { useSpring, useMotionValueEvent } from 'motion/react';

export function NumberTicker({ value, suffix = '' }: { value: number; suffix?: string }) {
  const spring = useSpring(value, { stiffness: 180, damping: 24 });
  const [display, setDisplay] = React.useState(value);

  React.useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  useMotionValueEvent(spring, 'change', (latest) => {
    setDisplay(Math.round(latest));
  });

  return (
    <span className="font-mono tabular-nums tracking-tight">
      {display.toLocaleString('vi-VN')}
      {suffix}
    </span>
  );
}`,
  },
  {
    slug: 'wallet-stack',
    title: 'Interactive Wallet Stack',
    subtitle: 'Ví thẻ xếp tầng tương tác',
    description:
      'Lấy cảm hứng từ Avara UI Wallet: các thẻ màu theo preset xếp tầng gọn gàng, chạm vào bất kỳ thẻ nào để rút lên xem chi tiết.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '3.2 KB',
    mobileNote: 'Mỗi gáy thẻ có chiều cao chạm 44px rõ ràng, không cần rê chuột để mở thẻ.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/wallet-stack.tsx',
    propsSummary: [
      { name: 'cards', type: 'WalletCardItem[]', description: 'Danh sách thẻ hiển thị trong ví.' },
      { name: 'activeId', type: 'string', description: 'Thẻ đang được nâng lên xem.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { CreditCard } from 'lucide-react';

export function WalletStack() {
  const [selected, setSelected] = React.useState(0);
  const cards = [
    { name: 'Thẻ Studio Pro', balance: '24.800.000 ₫', digits: '•• 4821', tone: 'bg-primary text-primary-foreground' },
    { name: 'Ngân sách Thiết kế', balance: '12.450.000 ₫', digits: '•• 9014', tone: 'bg-foreground text-background' },
    { name: 'Quỹ Dự phòng', balance: '8.900.000 ₫', digits: '•• 3307', tone: 'bg-surface-muted text-foreground border border-border' },
  ];

  return (
    <div className="relative mx-auto h-44 w-full max-w-[270px]">
      {cards.map((card, index) => {
        const isSelected = selected === index;
        return (
          <motion.button
            key={card.name}
            type="button"
            onClick={() => setSelected(index)}
            animate={{
              y: isSelected ? 0 : index * 32 + 24,
              scale: isSelected ? 1 : 0.96 - index * 0.02,
              zIndex: isSelected ? 20 : index + 1,
            }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className={\`absolute inset-x-0 top-0 flex h-28 flex-col justify-between rounded-2xl p-4 text-left shadow-sm \${card.tone}\`}
          >
            <div className="flex items-center justify-between text-xs opacity-85">
              <span>{card.name}</span>
              <CreditCard className="h-4 w-4" />
            </div>
            <div className="flex items-end justify-between">
              <span className="font-mono text-base font-semibold tabular-nums">{card.balance}</span>
              <span className="font-mono text-xs opacity-75">{card.digits}</span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}`,
  },
  {
    slug: 'floating-action-menu',
    title: 'Floating Action Menu',
    subtitle: 'Nút hành động nổi bung lò xo',
    description:
      'Nút bấm nổi góc phải vùng ngón cái bung danh sách tác vụ nhanh theo hiệu ứng lò xo nối tiếp, lý tưởng cho thao tác một tay trên điện thoại.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.7 KB',
    mobileNote: 'Nút kích hoạt 48×48px ở vùng ngón cái, mỗi tác vụ có chiều cao chạm 40px+ rõ ràng.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/floating-action-menu.tsx',
    propsSummary: [
      { name: 'actions', type: 'FabAction[]', description: 'Danh sách các nút tác vụ bung ra.' },
      { name: 'onSelect', type: '(id: string) => void', description: 'Callback khi người dùng chọn một tác vụ.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Bookmark, Plus, Share2 } from 'lucide-react';

const ACTIONS = [
  { id: 'share', label: 'Chia sẻ liên kết', icon: Share2 },
  { id: 'save', label: 'Lưu bộ sưu tập', icon: Bookmark },
  { id: 'alert', label: 'Bật thông báo', icon: Bell },
];

export function FloatingActionMenu({ onSelect }: { onSelect?: (id: string) => void }) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="relative flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mb-2.5 flex flex-col items-end gap-2"
          >
            {ACTIONS.map((action, idx) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.id}
                  type="button"
                  initial={{ opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 28, delay: (ACTIONS.length - 1 - idx) * 0.04 }}
                  onClick={() => {
                    onSelect?.(action.id);
                    setOpen(false);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-xs font-medium text-foreground shadow-xs"
                >
                  <span>{action.label}</span>
                  <Icon className="h-3.5 w-3.5 text-primary" />
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        whileTap={{ scale: 0.92 }}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm"
      >
        <motion.span animate={{ rotate: open ? 45 : 0 }}>
          <Plus className="h-5 w-5" />
        </motion.span>
      </motion.button>
    </div>
  );
}`,
  },
  {
    slug: 'pull-to-refresh',
    title: 'Pull-to-Refresh Feed',
    subtitle: 'Kéo xuống làm mới đàn hồi',
    description:
      'Danh sách dữ liệu hỗ trợ kéo dọc xuống bằng ngón tay hoặc bấm nút để làm mới với hiệu ứng tải xoay mượt và nạp mục nối tiếp.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.9 KB',
    mobileNote: 'Giới hạn lực kéo đàn hồi 38px giúp trải nghiệm tương tự ứng dụng gốc iOS/Android.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/pull-to-refresh.tsx',
    propsSummary: [
      { name: 'onRefresh', type: '() => Promise<void>', description: 'Hàm bất đồng bộ tải dữ liệu mới.' },
      { name: 'threshold', type: 'number', description: 'Khoảng kéo tối thiểu (px) để kích hoạt.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { RefreshCw } from 'lucide-react';

export function PullToRefreshFeed({
  items,
  onRefresh,
}: {
  items: { id: string; title: string; time: string }[];
  onRefresh: () => Promise<void> | void;
}) {
  const [refreshing, setRefreshing] = React.useState(false);

  const runRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    await onRefresh();
    setRefreshing(false);
  };

  return (
    <div className="overflow-hidden rounded-[var(--radius)] border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
        <span className="text-xs font-medium text-foreground">Hoạt động mới</span>
        <button
          type="button"
          onClick={runRefresh}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-surface-muted px-2.5 text-xs font-medium"
        >
          <motion.span animate={{ rotate: refreshing ? 360 : 0 }} transition={refreshing ? { repeat: Infinity, duration: 0.7, ease: 'linear' } : { duration: 0.2 }}>
            <RefreshCw className="h-3.5 w-3.5 text-primary" />
          </motion.span>
          {refreshing ? 'Đang tải...' : 'Làm mới'}
        </button>
      </div>
      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 38 }}
        dragElastic={0.45}
        onDragEnd={(_, info) => {
          if (info.offset.y > 26) runRefresh();
        }}
        className="divide-y divide-border p-1"
      >
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28, delay: idx * 0.05 }}
            className="flex items-center justify-between px-3 py-3 text-xs"
          >
            <span className="font-medium text-foreground">{item.title}</span>
            <span className="text-muted-foreground">{item.time}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}`,
  },
  {
    slug: 'toast-stack',
    title: 'Animated Toast Stack',
    subtitle: 'Chồng thông báo trượt lò xo',
    description:
      'Thông báo xếp tầng mượt mà với AnimatePresence layout, tự động đẩy vị trí các thẻ cũ và trượt ngang biến mất khi đóng.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.6 KB',
    mobileNote: 'Giới hạn tối đa 3 thông báo cùng lúc để không che mất nội dung trên màn hình nhỏ.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/toast-stack.tsx',
    propsSummary: [
      { name: 'toasts', type: 'ToastItem[]', description: 'Danh sách thông báo đang hiển thị.' },
      { name: 'onDismiss', type: '(id: number) => void', description: 'Xóa thông báo khi người dùng đóng.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';

export interface ToastItem {
  id: number;
  title: string;
  detail: string;
}

export function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}) {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <AnimatePresence initial={false} mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: -12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="flex items-start justify-between gap-2.5 rounded-[var(--radius)] border border-border bg-surface p-3 shadow-xs"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-semibold text-foreground">{toast.title}</p>
                <p className="text-[11px] text-muted-foreground">{toast.detail}</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Đóng thông báo"
              onClick={() => onDismiss(toast.id)}
              className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-muted"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}`,
  },
  {
    slug: 'spring-stepper',
    title: 'Spring Stepper Progress',
    subtitle: 'Tiến trình nhiều bước trượt hướng',
    description:
      'Bộ điều hướng từng bước với thanh tiến độ scaleX lò xo và chuyển cảnh nội dung trượt trái/phải thông minh theo hướng bấm.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.5 KB',
    mobileNote: 'Nút Trước/Tiếp theo đặt đối xứng dưới cùng giúp ngón cái bấm liên tục dễ dàng.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/spring-stepper.tsx',
    propsSummary: [
      { name: 'steps', type: 'StepperItem[]', description: 'Danh sách tiêu đề và mô tả từng bước.' },
      { name: 'activeStep', type: 'number', description: 'Chỉ số bước hiện tại (0-indexed).' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function SpringStepper({
  steps,
}: {
  steps: { num: string; title: string; desc: string }[];
}) {
  const [step, setStep] = React.useState(0);
  const [direction, setDirection] = React.useState(1);

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  return (
    <div className="rounded-[var(--radius)] border border-border bg-surface p-4">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
        <motion.div
          className="h-full origin-left rounded-full bg-primary"
          animate={{ scaleX: (step + 1) / steps.length }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        />
      </div>
      <div className="relative mt-4 min-h-[68px] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: direction * 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -20 }}
            transition={{ duration: 0.18 }}
          >
            <p className="text-sm font-semibold text-foreground">{steps[step].title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{steps[step].desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <button type="button" disabled={step === 0} onClick={() => goTo(step - 1)} className="inline-flex min-h-[38px] items-center gap-1 rounded-[var(--radius)] border border-border px-3 text-xs font-medium disabled:opacity-40">
          <ArrowLeft className="h-3.5 w-3.5" /> Trước
        </button>
        <button type="button" onClick={() => goTo(step === steps.length - 1 ? 0 : step + 1)} className="inline-flex min-h-[38px] items-center gap-1 rounded-[var(--radius)] bg-primary px-3.5 text-xs font-medium text-primary-foreground">
          {step === steps.length - 1 ? 'Làm lại' : 'Tiếp theo'} <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}`,
  },
];

export const REGISTRY_COMPONENTS: RegistryComponentItem[] = [
  ...CORE_REGISTRY_COMPONENTS,
  ...EXTENDED_REGISTRY_COMPONENTS,
  ...BATCH3_GESTURE_NAV_COMPONENTS,
  ...BATCH3_NAV_FEEDBACK_COMPONENTS,
];

export function buildCliCommand(
  pm: PackageManager,
  slug: string,
  mode: 'add' | 'registry' | 'init' = 'add',
  registryOrigin = 'https://dat-ui.vercel.app'
): string {
  const runner: Record<PackageManager, string> = {
    npm: 'npx',
    pnpm: 'pnpm dlx',
    yarn: 'yarn dlx',
    bun: 'bunx --bun',
  };

  if (mode === 'init') {
    return `${runner[pm]} shadcn@latest init --defaults`;
  }

  if (mode === 'registry') {
    return `${runner[pm]} shadcn@latest registry add @dat-ui=${registryOrigin}/r/{name}.json`;
  }

  return `${runner[pm]} shadcn@latest add @dat-ui/${slug}`;
}

export function getLocalizedComponent(
  item: RegistryComponentItem,
  locale: Locale = 'vi'
): RegistryComponentItem {
  if (locale !== 'en') return item;
  const translation = REGISTRY_EN_TRANSLATIONS[item.slug];
  if (!translation) return item;

  let localizedSource = item.sourceCode;
  if (translation.sourceReplacements) {
    for (const [from, to] of translation.sourceReplacements) {
      localizedSource = localizedSource.replaceAll(from, to);
    }
  }

  return {
    ...item,
    subtitle: translation.subtitle,
    description: translation.description,
    categoryLabel: getCategoryLabel(item.category, 'en'),
    mobileNote: translation.mobileNote,
    propsSummary: item.propsSummary.map((prop) => ({
      ...prop,
      description: translation.props[prop.name] ?? prop.description,
    })),
    sourceCode: localizedSource,
  };
}

export function filterComponents(
  items: RegistryComponentItem[],
  category: ComponentCategory,
  query: string
): RegistryComponentItem[] {
  const normalized = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;

    const baseItem = getComponentBySlug(item.slug);
    const enTranslation = REGISTRY_EN_TRANSLATIONS[item.slug];

    return (
      item.title.toLowerCase().includes(normalized) ||
      item.subtitle.toLowerCase().includes(normalized) ||
      item.description.toLowerCase().includes(normalized) ||
      item.slug.toLowerCase().includes(normalized) ||
      Boolean(
        baseItem &&
          (baseItem.subtitle.toLowerCase().includes(normalized) ||
            baseItem.description.toLowerCase().includes(normalized))
      ) ||
      Boolean(
        enTranslation &&
          (enTranslation.subtitle.toLowerCase().includes(normalized) ||
            enTranslation.description.toLowerCase().includes(normalized))
      )
    );
  });
}

export function getComponentBySlug(slug: string): RegistryComponentItem | undefined {
  return REGISTRY_COMPONENTS.find((item) => item.slug === slug);
}

export function buildRegistryItemJson(
  slug: string,
  presetId = 'indigo-slate',
  locale: Locale = 'vi'
) {
  const rawItem = getComponentBySlug(slug);
  if (!rawItem) return null;

  const item = getLocalizedComponent(rawItem, locale);
  const preset = THEME_PRESETS.find((t) => t.id === presetId) ?? THEME_PRESETS[0];

  return {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: item.slug,
    type: 'registry:ui',
    title: item.title,
    description: item.description,
    author: 'DAT UI',
    dependencies: item.dependencies,
    registryDependencies: item.registryDependencies,
    files: [
      {
        path: item.targetPath,
        type: 'registry:ui',
        target: item.targetPath,
        content: item.sourceCode,
      },
    ],
    cssVars: {
      light: {
        primary: preset.light.primary,
        'primary-foreground': preset.light.primaryForeground,
        background: preset.light.background,
        foreground: preset.light.foreground,
      },
      dark: {
        primary: preset.dark.primary,
        'primary-foreground': preset.dark.primaryForeground,
        background: preset.dark.background,
        foreground: preset.dark.foreground,
      },
    },
  };
}

export function buildRootRegistryJson(
  homepage = 'https://dat-ui.vercel.app',
  locale: Locale = 'vi'
) {
  return {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'dat-ui',
    homepage,
    items: REGISTRY_COMPONENTS.map((rawItem) => {
      const item = getLocalizedComponent(rawItem, locale);
      return {
        name: item.slug,
        type: 'registry:ui',
        title: item.title,
        description: item.description,
        dependencies: item.dependencies,
        registryDependencies: item.registryDependencies,
        files: [
          {
            path: item.targetPath,
            type: 'registry:ui',
          },
        ],
      };
    }),
  };
}
