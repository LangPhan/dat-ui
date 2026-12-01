'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { useKinoTheme } from '@/components/theme-provider';

export function LivePresenceAvatarGroupDemo() {
  const { springTransition } = useKinoTheme();
  const [expanded, setExpanded] = React.useState(false);

  const members = [
    { id: 'm1', initials: 'LA', name: 'Lan Anh', status: 'Đang sửa Theme' },
    { id: 'm2', initials: 'MK', name: 'Minh Khoa', status: 'Đang xem CLI' },
    { id: 'm3', initials: 'HT', name: 'Hoàng Tâm', status: 'Trực tuyến' },
    { id: 'm4', initials: 'QN', name: 'Quỳnh Như', status: 'Trực tuyến' },
  ];

  return (
    <div className="flex w-full max-w-[280px] flex-col items-center gap-3">
      <div className="flex items-center justify-center">
        {members.map((m, idx) => (
          <motion.div
            key={m.id}
            layout
            animate={{ marginLeft: idx === 0 ? 0 : expanded ? 8 : -10 }}
            transition={springTransition}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-surface bg-accent-soft font-mono text-xs font-semibold text-accent-foreground shadow-xs"
          >
            {m.initials}
            <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-surface bg-primary" />
          </motion.div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-xs font-medium text-foreground hover:bg-surface-muted"
      >
        <span className="h-2 w-2 rounded-full bg-primary" />
        {expanded ? 'Thu gọn nhóm trực tuyến' : '4 thành viên đang hoạt động'}
      </button>
    </div>
  );
}
