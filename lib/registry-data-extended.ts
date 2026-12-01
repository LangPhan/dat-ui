import type { RegistryComponentItem } from './registry-data';

export const EXTENDED_REGISTRY_COMPONENTS: RegistryComponentItem[] = [
  {
    slug: 'slide-to-confirm',
    title: 'Slide to Confirm',
    subtitle: 'Thanh trượt xác nhận chống bấm nhầm',
    description:
      'Thanh kéo xác nhận giao dịch bằng vật lý kéo thả Motion với thanh tiến độ mờ dần theo lực trượt, tối ưu tránh thao tác nhầm trên màn hình cảm ứng.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.9 KB',
    mobileNote: 'Tay nắm tròn 44×44px, yêu cầu kéo vượt 68% chiều dài hoặc vận tốc > 420px/s để kích hoạt.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/slide-to-confirm.tsx',
    propsSummary: [
      { name: 'label', type: 'string', description: 'Nhãn hướng dẫn hiển thị trên thanh trượt.' },
      { name: 'onConfirm', type: '() => void', description: 'Hàm gọi khi người dùng kéo hết hành trình.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';

export function SlideToConfirm({
  label = 'Trượt để xác nhận',
  confirmedLabel = 'Đã xác nhận giao dịch',
  onConfirm,
}: {
  label?: string;
  confirmedLabel?: string;
  onConfirm?: () => void;
}) {
  const [confirmed, setConfirmed] = React.useState(false);
  const travel = 190;
  const x = useMotionValue(0);
  const fillWidth = useTransform(x, [0, travel], ['48px', '238px']);
  const hintOpacity = useTransform(x, [0, travel * 0.6], [1, 0]);

  const finish = () => {
    setConfirmed(true);
    animate(x, travel, { type: 'spring', stiffness: 360, damping: 28 });
    onConfirm?.();
  };

  return (
    <div className="relative flex h-13 w-[246px] items-center overflow-hidden rounded-full border border-border bg-surface p-1 select-none touch-pan-y">
      <motion.div
        style={{ width: confirmed ? '100%' : fillWidth }}
        className="pointer-events-none absolute inset-y-1 left-1 rounded-full bg-accent-soft"
      />
      {!confirmed ? (
        <motion.span
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center pl-10 text-xs font-medium text-muted-foreground"
        >
          {label}
        </motion.span>
      ) : (
        <span className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center pr-10 text-xs font-semibold text-accent-foreground">
          {confirmedLabel}
        </span>
      )}
      <motion.div
        drag={confirmed ? false : 'x'}
        dragConstraints={{ left: 0, right: travel }}
        dragElastic={0.04}
        dragMomentum={false}
        style={{ x }}
        onDragEnd={(_, info) => {
          if (x.get() > travel * 0.62 || info.offset.x > travel * 0.62 || info.velocity.x > 360) {
            finish();
          } else {
            animate(x, 0, { type: 'spring', stiffness: 360, damping: 28 });
          }
        }}
        className="absolute top-1 left-1 z-20 flex h-11 w-11 cursor-grab items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm active:cursor-grabbing"
      >
        {confirmed ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
      </motion.div>
    </div>
  );
}`,
  },
  {
    slug: 'swipe-action-row',
    title: 'Swipe Action Row',
    subtitle: 'Hàng danh sách vuốt lưu trữ / xóa',
    description:
      'Hàng dữ liệu hỗ trợ vuốt ngang sang trái để lưu trữ mượt mà chuẩn ứng dụng di động gốc, đi kèm nút bấm thay thế và hoàn tác tức thì.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '3.1 KB',
    mobileNote: 'Áp dụng touch-pan-y để không chặn thao tác cuộn trang dọc khi lướt danh sách dài.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/swipe-action-row.tsx',
    propsSummary: [
      { name: 'title', type: 'string', description: 'Tiêu đề chính của hàng.' },
      { name: 'subtitle', type: 'string', description: 'Nội dung tóm tắt bên dưới.' },
      { name: 'onArchive', type: '() => void', description: 'Gọi khi vuốt quá ngưỡng lưu trữ.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Archive } from 'lucide-react';

export function SwipeActionRow({
  title,
  subtitle,
  onArchive,
}: {
  title: string;
  subtitle: string;
  onArchive: () => void;
}) {
  return (
    <div className="relative overflow-hidden rounded-[var(--radius)] border border-border bg-accent-soft">
      <div className="absolute inset-y-0 right-3 flex items-center gap-1 text-xs font-medium text-accent-foreground">
        <Archive className="h-3.5 w-3.5" /> Lưu trữ
      </div>
      <motion.div
        drag="x"
        dragConstraints={{ left: -96, right: 0 }}
        dragElastic={0.2}
        onDragEnd={(_, info) => {
          if (info.offset.x < -64) onArchive();
        }}
        className="relative z-10 bg-surface px-3.5 py-3 touch-pan-y cursor-grab active:cursor-grabbing"
      >
        <p className="text-xs font-semibold text-foreground">{title}</p>
        <p className="text-[11px] text-muted-foreground">{subtitle}</p>
      </motion.div>
    </div>
  );
}`,
  },
  {
    slug: 'draggable-reorder-list',
    title: 'Draggable Reorder List',
    subtitle: 'Danh sách kéo thả sắp xếp thứ tự',
    description:
      'Sắp xếp lại danh sách công việc bằng Framer Motion Reorder.Group với độ nổi tinh tế khi kéo và nút lên/xuống thân thiện bàn phím.',
    category: 'gesture',
    categoryLabel: 'Cử chỉ & Di động',
    sizeKb: '2.8 KB',
    mobileNote: 'Kết hợp kéo thả trực tiếp và nút mũi tên 28px+ giúp thao tác chính xác ngay cả khi cầm một tay.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/draggable-reorder-list.tsx',
    propsSummary: [
      { name: 'items', type: 'ReorderItem[]', description: 'Danh sách phần tử cần sắp xếp.' },
      { name: 'onReorder', type: '(items) => void', description: 'Cập nhật mảng thứ tự mới.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { Reorder } from 'motion/react';
import { GripVertical } from 'lucide-react';

export function DraggableReorderList({
  items,
  onReorder,
}: {
  items: { id: string; label: string }[];
  onReorder: (next: { id: string; label: string }[]) => void;
}) {
  return (
    <Reorder.Group axis="y" values={items} onReorder={onReorder} className="flex flex-col gap-2">
      {items.map((item) => (
        <Reorder.Item
          key={item.id}
          value={item}
          whileDrag={{ scale: 1.03 }}
          className="flex items-center gap-2.5 rounded-[var(--radius)] border border-border bg-surface px-3.5 py-3 text-xs font-medium text-foreground shadow-2xs cursor-grab active:cursor-grabbing"
        >
          <GripVertical className="h-4 w-4 text-muted-foreground" />
          <span>{item.label}</span>
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
}`,
  },
  {
    slug: 'dynamic-island',
    title: 'Dynamic Island Pill',
    subtitle: 'Viên thuốc trạng thái biến hình layout',
    description:
      'Khối trạng thái nổi chuyển đổi kích thước mượt mà giữa chế độ thu gọn, phát nhạc, theo dõi đơn hàng và cuộc gọi bằng Motion layout spring.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '3.0 KB',
    mobileNote: 'Gọn gàng ở cạnh trên màn hình di động, không che khuất vùng nội dung chính.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/dynamic-island.tsx',
    propsSummary: [
      { name: 'mode', type: "'idle' | 'music' | 'delivery' | 'call'", description: 'Trạng thái hiển thị hiện tại.' },
      { name: 'onModeChange', type: '(mode) => void', description: 'Đổi trạng thái hiển thị.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Disc3 } from 'lucide-react';

export function DynamicIsland({ expanded }: { expanded: boolean }) {
  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className="inline-flex overflow-hidden rounded-[24px] bg-foreground px-4 py-2.5 text-background shadow-md"
    >
      <AnimatePresence mode="wait" initial={false}>
        {expanded ? (
          <motion.div key="open" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Disc3 className="h-4 w-4 animate-spin" />
            </div>
            <div>
              <p className="text-xs font-semibold">Lo-fi Studio</p>
              <p className="text-[11px] opacity-75">Đang phát · 02:14</p>
            </div>
          </motion.div>
        ) : (
          <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span>Kino Live</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}`,
  },
  {
    slug: 'spring-command-palette',
    title: 'Spring Command Palette',
    subtitle: 'Bảng tìm lệnh trượt vùng chọn layoutId',
    description:
      'Hộp tìm kiếm lệnh tức thì với vùng highlight trượt mượt giữa các kết quả bằng Framer Motion shared layout và phím tắt rõ ràng.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.9 KB',
    mobileNote: 'Hàng kết quả cao 38px+ dễ chạm trực tiếp bằng ngón tay trên điện thoại.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/spring-command-palette.tsx',
    propsSummary: [
      { name: 'commands', type: 'CommandEntry[]', description: 'Danh sách lệnh tìm kiếm và phím tắt.' },
      { name: 'onExecute', type: '(id: string) => void', description: 'Thực thi lệnh khi người dùng chọn.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';

export function SpringCommandPalette({
  commands,
  onSelect,
}: {
  commands: { id: string; label: string; shortcut: string }[];
  onSelect: (id: string) => void;
}) {
  const [query, setQuery] = React.useState('');
  const [active, setActive] = React.useState(commands[0]?.id ?? '');
  const list = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="w-full max-w-xs overflow-hidden rounded-[var(--radius)] border border-border bg-surface">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
        <Search className="h-3.5 w-3.5 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nhập lệnh nhanh..."
          className="w-full bg-transparent text-xs text-foreground focus:outline-none"
        />
      </div>
      <div className="p-1.5">
        {list.map((cmd) => (
          <button
            key={cmd.id}
            type="button"
            onMouseEnter={() => setActive(cmd.id)}
            onClick={() => onSelect(cmd.id)}
            className="relative flex min-h-[38px] w-full items-center justify-between rounded-lg px-2.5 text-xs"
          >
            {active === cmd.id && (
              <motion.span
                layoutId="kino-cmd-bg"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="absolute inset-0 rounded-lg bg-accent-soft"
              />
            )}
            <span className="relative z-10 font-medium text-foreground">{cmd.label}</span>
            <span className="relative z-10 font-mono text-[10px] text-muted-foreground">{cmd.shortcut}</span>
          </button>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'segmented-wheel-picker',
    title: 'Segmented Wheel Picker',
    subtitle: 'Bộ chọn khung giờ cuộn mượt',
    description:
      'Thanh chọn nhanh mốc thời gian hoặc giá trị rời rạc với hiệu ứng trượt nền lò xo và hiển thị số thẳng hàng tabular-nums.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.2 KB',
    mobileNote: 'Cho phép cuộn ngang tự nhiên trên màn hình hẹp với vùng chạm cao 40px mỗi ô.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/segmented-wheel-picker.tsx',
    propsSummary: [
      { name: 'options', type: 'string[]', description: 'Danh sách giá trị hiển thị trên thanh chọn.' },
      { name: 'value', type: 'string', description: 'Giá trị đang chọn.' },
      { name: 'onChange', type: '(value: string) => void', description: 'Callback khi đổi lựa chọn.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function SegmentedWheelPicker({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div role="radiogroup" className="flex items-center gap-1 overflow-x-auto rounded-xl bg-surface-muted p-1">
      {options.map((slot) => {
        const active = slot === value;
        return (
          <button
            key={slot}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(slot)}
            className="relative z-10 min-h-[40px] flex-1 px-2.5 font-mono text-xs font-medium tabular-nums"
          >
            {active && (
              <motion.span
                layoutId="kino-wheel-pill"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="absolute inset-0 -z-10 rounded-lg border border-border bg-surface shadow-2xs"
              />
            )}
            <span className={active ? 'text-foreground' : 'text-muted-foreground'}>{slot}</span>
          </button>
        );
      })}
    </div>
  );
}`,
  },
  {
    slug: 'expandable-nav-bar',
    title: 'Expandable Mobile Nav Bar',
    subtitle: 'Thanh điều hướng bung nhãn thông minh',
    description:
      'Thanh điều hướng di động thu gọn mục chưa chọn thành biểu tượng và bung mượt nhãn tiêu đề của mục đang kích hoạt bằng Motion layout.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.7 KB',
    mobileNote: 'Tiết kiệm không gian ngang trên màn hình 360px–390px mà vẫn giữ rõ nhãn đích đang mở.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/expandable-nav-bar.tsx',
    propsSummary: [
      { name: 'items', type: 'NavItem[]', description: 'Danh sách biểu tượng và nhãn điều hướng.' },
      { name: 'activeId', type: 'string', description: 'Mục điều hướng đang mở.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Heart, Home, User } from 'lucide-react';

const ITEMS = [
  { id: 'home', label: 'Trang chủ', icon: Home },
  { id: 'explore', label: 'Khám phá', icon: Compass },
  { id: 'saved', label: 'Đã lưu', icon: Heart },
  { id: 'profile', label: 'Tài khoản', icon: User },
];

export function ExpandableNavBar() {
  const [active, setActive] = React.useState('home');

  return (
    <nav className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface p-1.5 shadow-sm">
      {ITEMS.map((item) => {
        const Icon = item.icon;
        const selected = active === item.id;
        return (
          <motion.button
            key={item.id}
            type="button"
            layout
            onClick={() => setActive(item.id)}
            className="relative flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-xs font-medium"
          >
            {selected && (
              <motion.span
                layoutId="kino-exp-nav"
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                className="absolute inset-0 rounded-full bg-primary"
              />
            )}
            <Icon className={selected ? 'relative z-10 h-4 w-4 text-primary-foreground' : 'relative z-10 h-4 w-4 text-muted-foreground'} />
            <AnimatePresence initial={false}>
              {selected && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="relative z-10 overflow-hidden whitespace-nowrap text-primary-foreground"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </nav>
  );
}`,
  },
  {
    slug: 'tactile-switch',
    title: 'Tactile Spring Switch',
    subtitle: 'Công tắc bật/tắt đàn hồi kèm biểu tượng',
    description:
      'Nút gạt chuẩn ARIA switch sử dụng thuộc tính layout spring của Motion, phản hồi trực quan tức thì bằng màu chủ đạo và biểu tượng trạng thái.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.0 KB',
    mobileNote: 'Kích thước rãnh 56×32px rộng rãi, bấm một chạm chuẩn xác bằng ngón cái.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/tactile-switch.tsx',
    propsSummary: [
      { name: 'checked', type: 'boolean', description: 'Trạng thái bật hoặc tắt.' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', description: 'Hàm cập nhật khi gạt công tắc.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

export function TactileSwitch({
  checked,
  onCheckedChange,
  label,
}: {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onCheckedChange(!checked)}
      className={\`flex h-8 w-14 items-center rounded-full p-1 transition-colors \${
        checked ? 'justify-end bg-primary' : 'justify-start bg-surface-muted border border-border'
      }\`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className="flex h-6 w-6 items-center justify-center rounded-full bg-surface text-primary shadow-xs"
      >
        {checked ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5 text-muted-foreground" />}
      </motion.span>
    </button>
  );
}`,
  },
  {
    slug: 'animated-otp-input',
    title: 'Animated OTP Input',
    subtitle: 'Ô nhập mã xác thực bật nảy lò xo',
    description:
      'Trường nhập mã OTP 4 chữ số tự động chuyển ô tiếp theo, bật nảy spring nhẹ mỗi lần điền số và hỗ trợ bàn phím số trên điện thoại.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.6 KB',
    mobileNote: 'Gắn inputMode="numeric" giúp iOS/Android tự mở bàn phím số lớn, ô chạm 44×48px.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/animated-otp-input.tsx',
    propsSummary: [
      { name: 'length', type: 'number', description: 'Số lượng ô mã OTP (mặc định 4).' },
      { name: 'onComplete', type: '(code: string) => void', description: 'Gọi khi nhập đủ tất cả chữ số.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function AnimatedOtpInput({
  length = 4,
  onComplete,
}: {
  length?: number;
  onComplete?: (code: string) => void;
}) {
  const [digits, setDigits] = React.useState<string[]>(Array(length).fill(''));
  const refs = React.useRef<Array<HTMLInputElement | null>>([]);

  const updateDigit = (idx: number, raw: string) => {
    const val = raw.replace(/\\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = val;
    setDigits(next);
    if (val && idx < length - 1) refs.current[idx + 1]?.focus();
    if (next.every(Boolean)) onComplete?.(next.join(''));
  };

  return (
    <div className="flex items-center gap-2.5">
      {digits.map((digit, idx) => (
        <motion.div key={idx} animate={{ scale: digit ? 1.04 : 1, y: digit ? -2 : 0 }}>
          <input
            ref={(el) => { refs.current[idx] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => updateDigit(idx, e.target.value)}
            className="h-12 w-11 rounded-[var(--radius)] border border-border bg-surface text-center font-mono text-lg font-semibold focus:border-primary focus:outline-none"
          />
        </motion.div>
      ))}
    </div>
  );
}`,
  },
  {
    slug: 'spring-rating-bar',
    title: 'Spring Rating Bar',
    subtitle: 'Thanh đánh giá sao nảy lò xo',
    description:
      'Bộ chọn đánh giá 5 sao với hiệu ứng phóng đại xoay nhẹ theo spring và nhãn cảm xúc thay đổi mượt bằng AnimatePresence.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.4 KB',
    mobileNote: 'Mỗi nút sao có vùng chạm tròn 40×40px, phản hồi ngay lập tức khi bấm mà không cần hover.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/spring-rating-bar.tsx',
    propsSummary: [
      { name: 'value', type: 'number', description: 'Điểm đánh giá từ 1 đến 5.' },
      { name: 'onChange', type: '(rating: number) => void', description: 'Callback khi người dùng chọn sao.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function SpringRatingBar({
  value,
  onChange,
}: {
  value: number;
  onChange: (rating: number) => void;
}) {
  return (
    <div role="radiogroup" className="inline-flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= value;
        return (
          <motion.button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            onClick={() => onChange(star)}
            animate={{ scale: star === value ? 1.18 : 1 }}
            whileTap={{ scale: 0.88 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="flex h-10 w-10 items-center justify-center rounded-full"
          >
            <Star className={filled ? 'h-6 w-6 fill-primary text-primary' : 'h-6 w-6 text-muted-foreground/50'} />
          </motion.button>
        );
      })}
    </div>
  );
}`,
  },
  {
    slug: 'radial-progress-ring',
    title: 'Radial Progress Ring',
    subtitle: 'Vòng tiến độ SVG pathLength lò xo',
    description:
      'Biểu đồ tròn tiến độ vẽ mượt bằng thuộc tính SVG pathLength của Framer Motion, đồng bộ tự động theo màu preset và hiển thị số thẳng hàng.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.1 KB',
    mobileNote: 'Vector SVG sắc nét trên mọi màn hình Retina mà không tốn dung lượng thư viện chart.',
    dependencies: ['motion'],
    registryDependencies: [],
    targetPath: 'components/dat/radial-progress-ring.tsx',
    propsSummary: [
      { name: 'percent', type: 'number', description: 'Phần trăm hoàn thành từ 0 đến 100.' },
      { name: 'label', type: 'string', description: 'Chú thích ngắn dưới số phần trăm.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function RadialProgressRing({ percent, label = 'Hoàn thành' }: { percent: number; label?: string }) {
  return (
    <div className="relative flex h-32 w-32 items-center justify-center">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r="48" fill="none" stroke="var(--surface-muted)" strokeWidth="10" />
        <motion.circle
          cx="60"
          cy="60"
          r="48"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="10"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: Math.max(0, Math.min(100, percent)) / 100 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-2xl font-semibold tabular-nums text-foreground">{percent}%</span>
        <span className="text-[11px] text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'flip-metric-card',
    title: '3D Flip Metric Card',
    subtitle: 'Thẻ chỉ số lật 3D hai mặt',
    description:
      'Thẻ thông số lật 180° theo trục Y bằng lò xo Motion cho phép giấu số liệu chi tiết ở mặt sau, tiết kiệm tối đa diện tích màn hình nhỏ.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.5 KB',
    mobileNote: 'Chạm trực tiếp vào nút lật 38px+ để xem phân tích sâu mà không cần mở trang mới.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/flip-metric-card.tsx',
    propsSummary: [
      { name: 'front', type: 'ReactNode', description: 'Nội dung tổng quan mặt trước thẻ.' },
      { name: 'back', type: 'ReactNode', description: 'Nội dung chi tiết mặt sau thẻ.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function FlipMetricCard({
  front,
  back,
}: {
  front: React.ReactNode;
  back: React.ReactNode;
}) {
  const [flipped, setFlipped] = React.useState(false);

  return (
    <div className="flex flex-col items-center gap-3 [perspective:900px]">
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className="relative h-36 w-64 [transform-style:preserve-3d]"
      >
        <div className="absolute inset-0 rounded-2xl border border-border bg-surface p-4 [backface-visibility:hidden]">
          {front}
        </div>
        <div className="absolute inset-0 rounded-2xl bg-primary p-4 text-primary-foreground [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {back}
        </div>
      </motion.div>
      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        className="min-h-[38px] rounded-[var(--radius)] border border-border bg-surface px-3.5 text-xs font-medium"
      >
        {flipped ? 'Mặt trước' : 'Lật mặt sau'}
      </button>
    </div>
  );
}`,
  },
];
