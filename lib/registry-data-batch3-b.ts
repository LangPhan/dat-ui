import type { RegistryComponentItem } from './registry-data';

export const BATCH3_NAV_FEEDBACK_COMPONENTS: RegistryComponentItem[] = [
  {
    slug: 'animated-pagination-pills',
    title: 'Animated Pagination Pills',
    subtitle: 'Phân trang viên thuốc co giãn lò xo',
    description:
      'Bộ chỉ báo phân trang tự động kéo giãn chiều rộng của trang hiện tại từ chấm tròn 10px sang viên thuốc 28px bằng Framer Motion spring.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.1 KB',
    mobileNote: 'Đi kèm hai nút Trước/Tiếp 32×32px giúp bấm chuyển trang chuẩn xác trên di động.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/animated-pagination-pills.tsx',
    propsSummary: [
      { name: 'total', type: 'number', description: 'Tổng số trang.' },
      { name: 'page', type: 'number', description: 'Chỉ số trang hiện tại (0-indexed).' },
      { name: 'onPageChange', type: '(page: number) => void', description: 'Hàm gọi khi chuyển trang.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function AnimatedPaginationPills({
  total,
  page,
  onPageChange,
}: {
  total: number;
  page: number;
  onPageChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }).map((_, idx) => {
        const active = idx === page;
        return (
          <motion.button
            key={idx}
            type="button"
            aria-label={\`Trang \${idx + 1}\`}
            onClick={() => onPageChange(idx)}
            animate={{ width: active ? 28 : 10 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className={\`h-2.5 rounded-full \${active ? 'bg-primary' : 'bg-border'}\`}
          />
        );
      })}
    </div>
  );
}`,
  },
  {
    slug: 'nested-tree-nav',
    title: 'Nested Tree Explorer',
    subtitle: 'Cây thư mục trượt vùng chọn mượt',
    description:
      'Menu cây thư mục phân cấp dành cho tài liệu kỹ thuật hoặc trình quản lý tệp với vùng chọn trượt êm giữa các nhánh bằng layoutId.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.3 KB',
    mobileNote: 'Khoảng cách dòng 34px+ giúp chọn tệp trong cây thư mục không bị bấm nhầm.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/nested-tree-nav.tsx',
    propsSummary: [
      { name: 'files', type: 'TreeFileItem[]', description: 'Danh sách tệp trong nhánh thư mục.' },
      { name: 'selectedId', type: 'string', description: 'ID tệp đang được mở.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { FileCode2, Folder } from 'lucide-react';

export function NestedTreeNav({
  files,
  selectedId,
  onSelect,
}: {
  files: { id: string; name: string }[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="rounded-[var(--radius)] border border-border bg-surface p-3">
      <div className="flex items-center gap-2 pb-2 text-xs font-semibold">
        <Folder className="h-3.5 w-3.5 text-primary" />
        <span>components/dat/</span>
      </div>
      <div className="ml-2 flex flex-col gap-1 border-l border-border pl-2.5">
        {files.map((file) => {
          const active = file.id === selectedId;
          return (
            <button
              key={file.id}
              type="button"
              onClick={() => onSelect(file.id)}
              className="relative flex min-h-[34px] items-center gap-2 rounded-lg px-2.5 text-xs"
            >
              {active && (
                <motion.span
                  layoutId="kino-tree-bg"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className="absolute inset-0 rounded-lg bg-accent-soft"
                />
              )}
              <FileCode2 className="relative z-10 h-3.5 w-3.5 text-primary" />
              <span className="relative z-10 font-mono text-[11px]">{file.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}`,
  },
  {
    slug: 'floating-toolbar-pill',
    title: 'Floating Action Toolbar',
    subtitle: 'Thanh công cụ nổi chuyển chế độ nhanh',
    description:
      'Thanh công cụ viên thuốc nổi kết hợp biểu tượng và nhãn chuyển đổi giữa chế độ Xem thử, Mã nguồn và Biến màu với phản hồi lò xo.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.4 KB',
    mobileNote: 'Gọn nhẹ để đặt nổi phía trên bàn phím hoặc cạnh dưới màn hình di động.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/floating-toolbar-pill.tsx',
    propsSummary: [
      { name: 'tools', type: 'ToolbarItem[]', description: 'Các công cụ hiển thị trên thanh nổi.' },
      { name: 'activeId', type: 'string', description: 'Công cụ đang được kích hoạt.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function FloatingToolbarPill({
  tools,
  activeId,
  onSelect,
}: {
  tools: { id: string; label: string }[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1.5 shadow-sm">
      {tools.map((tool) => {
        const active = tool.id === activeId;
        return (
          <button
            key={tool.id}
            type="button"
            onClick={() => onSelect(tool.id)}
            className="relative z-10 min-h-[36px] rounded-full px-3 text-xs font-medium"
          >
            {active && (
              <motion.span
                layoutId="kino-toolbar-pill"
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                className="absolute inset-0 -z-10 rounded-full bg-primary"
              />
            )}
            <span className={active ? 'text-primary-foreground' : 'text-muted-foreground'}>
              {tool.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}`,
  },
  {
    slug: 'story-progress-bars',
    title: 'Story Segmented Progress',
    subtitle: 'Thanh tiến trình phân đoạn kiểu Story',
    description:
      'Bộ thanh tiến trình chia vạch trên đỉnh thẻ kết hợp chuyển cảnh nội dung mượt mà, phù hợp cho màn hình giới thiệu tính năng trên di động.',
    category: 'navigation',
    categoryLabel: 'Điều hướng',
    sizeKb: '2.5 KB',
    mobileNote: 'Hai nút điều hướng Trước/Tiếp đặt vừa tầm ngón cái giúp lướt nhanh qua các bước.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/story-progress-bars.tsx',
    propsSummary: [
      { name: 'stories', type: 'StorySlide[]', description: 'Danh sách các thẻ nội dung story.' },
      { name: 'activeIndex', type: 'number', description: 'Chỉ số story đang mở.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function StoryProgressBars({
  total,
  currentIndex,
}: {
  total: number;
  currentIndex: number;
}) {
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {Array.from({ length: total }).map((_, idx) => (
        <div key={idx} className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
          <motion.div
            initial={false}
            animate={{ scaleX: idx <= currentIndex ? 1 : 0 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            className="h-full origin-left rounded-full bg-primary"
          />
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    slug: 'spring-bar-sparkline',
    title: 'Spring Bar Sparkline',
    subtitle: 'Biểu đồ cột mini chuyển đổi lò xo',
    description:
      'Biểu đồ cột mini tự động co giãn chiều cao mượt mà theo vật lý lò xo khi người dùng chuyển đổi giữa chu kỳ 7 ngày và 30 ngày.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.3 KB',
    mobileNote: 'Không phụ thuộc thư viện chart nặng, hiển thị gọn trong thẻ thống kê di động.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/spring-bar-sparkline.tsx',
    propsSummary: [
      { name: 'values', type: 'number[]', description: 'Mảng phần trăm chiều cao các cột (0–100).' },
      { name: 'label', type: 'string', description: 'Tiêu đề của thẻ biểu đồ.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function SpringBarSparkline({ values }: { values: number[] }) {
  return (
    <div className="flex h-20 items-end justify-between gap-2">
      {values.map((v, idx) => (
        <div key={idx} className="flex h-full flex-1 items-end rounded-md bg-surface-muted p-0.5">
          <motion.div
            animate={{ height: \`\${v}%\` }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="w-full rounded-sm bg-primary"
          />
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    slug: 'audio-waveform-pill',
    title: 'Live Audio Waveform Pill',
    subtitle: 'Viên thuốc sóng âm thanh phản hồi trực tiếp',
    description:
      'Thanh ghi âm hoặc phát thoại dạng viên thuốc với dãy cột sóng âm co giãn theo spring khi chuyển giữa trạng thái thu âm và tạm dừng.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.2 KB',
    mobileNote: 'Nút bấm thu/dừng tròn 36×36px đặt sát mép trái thuận tiện thao tác một chạm.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/audio-waveform-pill.tsx',
    propsSummary: [
      { name: 'active', type: 'boolean', description: 'Trạng thái đang phát/thu âm hay tạm dừng.' },
      { name: 'onToggle', type: '() => void', description: 'Hàm bật/tắt trạng thái sóng âm.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function AudioWaveformPill({ bars }: { bars: number[] }) {
  return (
    <div className="flex h-8 items-center justify-center gap-1.5">
      {bars.map((h, idx) => (
        <motion.span
          key={idx}
          animate={{ height: \`\${h}%\` }}
          transition={{ type: 'spring', stiffness: 340, damping: 24 }}
          className="w-1.5 rounded-full bg-primary"
        />
      ))}
    </div>
  );
}`,
  },
  {
    slug: 'skeleton-morph-card',
    title: 'Skeleton to Content Morph',
    subtitle: 'Thẻ chuyển khung xương sang dữ liệu thật',
    description:
      'Khối thẻ chuyển đổi êm ái giữa khung tải dữ liệu (skeleton shimmer) và nội dung hoàn chỉnh bằng AnimatePresence cùng Motion layout.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.4 KB',
    mobileNote: 'Giữ cố định chiều cao tối thiểu để tránh nhảy trang (CLS) trên mạng di động.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/skeleton-morph-card.tsx',
    propsSummary: [
      { name: 'loading', type: 'boolean', description: 'Hiển thị skeleton khi đang tải dữ liệu.' },
      { name: 'children', type: 'ReactNode', description: 'Nội dung hiển thị sau khi tải xong.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function SkeletonMorphCard({
  loading,
  children,
}: {
  loading: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div layout className="min-h-[104px] rounded-2xl border border-border bg-surface p-3.5">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="skel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2.5">
            <div className="h-4 w-32 animate-pulse rounded bg-surface-muted" />
            <div className="h-3 w-full animate-pulse rounded bg-surface-muted" />
          </motion.div>
        ) : (
          <motion.div key="content" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}`,
  },
  {
    slug: 'password-strength-meter',
    title: 'Spring Password Strength',
    subtitle: 'Thước đo độ mạnh mật khẩu 4 cấp',
    description:
      'Ô nhập mật khẩu tích hợp thước đo 4 thanh phân đoạn scaleX lò xo và nhãn đánh giá bảo mật theo thời gian thực khi người dùng gõ.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.5 KB',
    mobileNote: 'Nút ẩn/hiện mật khẩu rõ ràng giúp kiểm tra ký tự dễ dàng trên bàn phím ảo.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/password-strength-meter.tsx',
    propsSummary: [
      { name: 'value', type: 'string', description: 'Chuỗi mật khẩu cần chấm điểm.' },
      { name: 'onChange', type: '(val: string) => void', description: 'Callback khi người dùng nhập mật khẩu.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function PasswordStrengthMeter({ score }: { score: number }) {
  return (
    <div className="grid grid-cols-4 gap-1.5">
      {[1, 2, 3, 4].map((level) => (
        <div key={level} className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
          <motion.div
            initial={false}
            animate={{ scaleX: score >= level ? 1 : 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="h-full origin-left rounded-full bg-primary"
          />
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    slug: 'morphing-tag-input',
    title: 'Morphing Tag Selector',
    subtitle: 'Bộ chọn thẻ kỹ thuật co giãn layout',
    description:
      'Danh sách thẻ tag tương tác cho phép bật/tắt nhanh với hiệu ứng sắp xếp lại bố cục mượt mà bằng Framer Motion layout và popLayout.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.3 KB',
    mobileNote: 'Mỗi thẻ cao tối thiểu 34px với khoảng cách rộng giúp chọn nhanh nhiều mục.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/morphing-tag-input.tsx',
    propsSummary: [
      { name: 'tags', type: 'string[]', description: 'Danh sách tất cả thẻ có thể chọn.' },
      { name: 'selected', type: 'string[]', description: 'Các thẻ đang được kích hoạt.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function MorphingTagInput({
  tags,
  selected,
  onToggle,
}: {
  tags: string[];
  selected: string[];
  onToggle: (tag: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => {
        const active = selected.includes(tag);
        return (
          <motion.button
            key={tag}
            layout
            type="button"
            onClick={() => onToggle(tag)}
            whileTap={{ scale: 0.94 }}
            className={\`min-h-[34px] rounded-full px-3 text-xs font-medium \${
              active ? 'bg-primary text-primary-foreground' : 'border border-border bg-surface text-muted-foreground'
            }\`}
          >
            {tag}
          </motion.button>
        );
      })}
    </div>
  );
}`,
  },
  {
    slug: 'live-presence-avatar-group',
    title: 'Live Presence Avatar Stack',
    subtitle: 'Chồng ảnh đại diện trực tuyến bung giãn',
    description:
      'Nhóm avatar thành viên đang hoạt động xếp chồng gọn gàng và bung giãn khoảng cách mượt mà khi chạm để xem rõ từng người.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.1 KB',
    mobileNote: 'Tiết kiệm chiều ngang trên thanh tiêu đề di động, mở rộng chỉ bằng một lần chạm.',
    dependencies: ['motion'],
    registryDependencies: [],
    targetPath: 'components/dat/live-presence-avatar-group.tsx',
    propsSummary: [
      { name: 'members', type: 'PresenceMember[]', description: 'Danh sách thành viên đang trực tuyến.' },
      { name: 'expanded', type: 'boolean', description: 'Trạng thái xếp chồng hay bung rộng.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function LivePresenceAvatarGroup({
  initials,
  expanded,
}: {
  initials: string[];
  expanded: boolean;
}) {
  return (
    <div className="flex items-center">
      {initials.map((init, idx) => (
        <motion.div
          key={init}
          layout
          animate={{ marginLeft: idx === 0 ? 0 : expanded ? 8 : -10 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-surface bg-accent-soft font-mono text-xs font-semibold text-accent-foreground"
        >
          {init}
        </motion.div>
      ))}
    </div>
  );
}`,
  },
  {
    slug: 'countdown-flip-clock',
    title: 'Spring Countdown Clock',
    subtitle: 'Đồng hồ đếm ngược trượt số theo hướng',
    description:
      'Bộ hiển thị thời gian đếm ngược với hiệu ứng trượt số dọc theo chiều tăng/giảm bằng AnimatePresence popLayout và chữ số tabular-nums.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.4 KB',
    mobileNote: 'Ô số lớn 64×64px dễ đọc từ xa và không bị giật khung khi giây thay đổi.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/countdown-flip-clock.tsx',
    propsSummary: [
      { name: 'minutes', type: 'number', description: 'Số phút hiển thị.' },
      { name: 'seconds', type: 'number', description: 'Số giây hiển thị.' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function CountdownFlipClock({ seconds }: { seconds: number }) {
  const formatted = String(seconds).padStart(2, '0');
  return (
    <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-border bg-accent-soft">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={formatted}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          className="font-mono text-2xl font-bold tabular-nums text-accent-foreground"
        >
          {formatted}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}`,
  },
  {
    slug: 'morphing-upload-dropzone',
    title: 'Morphing Upload Dropzone',
    subtitle: 'Khung tải tệp chuyển 3 trạng thái mượt',
    description:
      'Vùng chọn tệp cấu hình tự động biến hình mượt mà giữa 3 giai đoạn: Chờ chọn tệp, Thanh tiến trình đang tải và Xác nhận hoàn tất.',
    category: 'feedback',
    categoryLabel: 'Phản hồi & Dữ liệu',
    sizeKb: '2.7 KB',
    mobileNote: 'Nút chọn tệp mẫu rõ ràng ở chính giữa giúp thao tác chạm một tay nhanh chóng.',
    dependencies: ['motion', 'lucide-react'],
    registryDependencies: [],
    targetPath: 'components/dat/morphing-upload-dropzone.tsx',
    propsSummary: [
      { name: 'onUpload', type: '() => Promise<void>', description: 'Hàm xử lý quá trình tải tệp lên.' },
      { name: 'accept', type: 'string', description: 'Định dạng tệp cho phép (vd: .json).' },
    ],
    sourceCode: `'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, CloudUpload, Loader2 } from 'lucide-react';

export function MorphingUploadDropzone() {
  const [phase, setPhase] = React.useState<'idle' | 'uploading' | 'done'>('idle');

  return (
    <motion.div layout className="flex min-h-[116px] items-center justify-center rounded-2xl border border-dashed border-border bg-surface p-4">
      <AnimatePresence mode="wait">
        {phase === 'idle' && (
          <motion.button key="idle" type="button" onClick={() => setPhase('done')} className="flex flex-col items-center gap-1.5 text-xs font-medium">
            <CloudUpload className="h-5 w-5 text-primary" /> Chọn tệp tải lên
          </motion.button>
        )}
        {phase === 'uploading' && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
        {phase === 'done' && (
          <motion.div key="done" className="flex items-center gap-1.5 text-xs font-semibold text-primary">
            <CheckCircle2 className="h-4 w-4" /> Đã tải hoàn tất
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}`,
  },
];
