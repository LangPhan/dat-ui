'use client';

import * as React from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';
import { cn } from '@/lib/utils';

export interface SwipeCardItem {
  id: string;
  title: string;
  caption: string;
  metric: string;
}

export interface QueuedSwipeCard extends SwipeCardItem {
  instanceKey: string;
  cycle: number;
  originalIndex: number;
}

export const SWIPE_OFFSET_THRESHOLD = 56;
export const SWIPE_VELOCITY_THRESHOLD = 340;

export function shouldCommitCardSwipe(
  offsetX: number,
  velocityX: number,
  offsetThreshold = SWIPE_OFFSET_THRESHOLD,
  velocityThreshold = SWIPE_VELOCITY_THRESHOLD
): -1 | 0 | 1 {
  if (offsetX >= offsetThreshold || velocityX >= velocityThreshold) {
    return 1;
  }
  if (offsetX <= -offsetThreshold || velocityX <= -velocityThreshold) {
    return -1;
  }
  return 0;
}

export function createInitialCardQueue(
  cards: SwipeCardItem[]
): QueuedSwipeCard[] {
  return cards.map((card, idx) => ({
    ...card,
    instanceKey: `${card.id}-0`,
    cycle: 0,
    originalIndex: idx,
  }));
}

export function advanceCardQueue(
  queue: QueuedSwipeCard[]
): QueuedSwipeCard[] {
  if (queue.length <= 1) return queue;
  const [first, ...rest] = queue;
  const nextCycle = first.cycle + 1;
  return [
    ...rest,
    {
      ...first,
      cycle: nextCycle,
      instanceKey: `${first.id}-${nextCycle}`,
    },
  ];
}

const DEFAULT_CARDS: SwipeCardItem[] = [
  {
    id: 'card-spring',
    title: 'Đàn hồi tự nhiên 60 FPS',
    caption: 'Cử chỉ vuốt ngang',
    metric: '16.6ms',
  },
  {
    id: 'card-thumb',
    title: 'Vùng chạm 44px cho ngón cái',
    caption: 'Tối ưu di động',
    metric: '44px',
  },
  {
    id: 'card-tokens',
    title: 'Tự động đổi theo Preset màu',
    caption: 'CSS Variables',
    metric: 'WCAG AA',
  },
];

const DEFAULT_CARDS_EN: SwipeCardItem[] = [
  {
    id: 'card-spring',
    title: 'Silky 60 FPS spring physics',
    caption: 'Horizontal swipe',
    metric: '16.6ms',
  },
  {
    id: 'card-thumb',
    title: '44px thumb-friendly targets',
    caption: 'Mobile-first',
    metric: '44px',
  },
  {
    id: 'card-tokens',
    title: 'Adapts live to color presets',
    caption: 'CSS Variables',
    metric: 'WCAG AA',
  },
];

const CARD_VARIANTS = {
  initial: {
    scale: 0.86,
    y: 24,
    opacity: 0,
    x: 0,
    rotate: 0,
  },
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
    transition: {
      duration: 0.24,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

function TopDraggableCard({
  card,
  totalCount,
  onSwipe,
  springTransition,
  labels,
}: {
  card: QueuedSwipeCard;
  totalCount: number;
  onSwipe: (dir: -1 | 1) => void;
  springTransition: object;
  labels: { skip: string; next: string; dragHint: string };
}) {
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-160, 0, 160], [-12, 0, 12]);
  const rightBadgeOpacity = useTransform(dragX, [12, SWIPE_OFFSET_THRESHOLD], [0, 1]);
  const leftBadgeOpacity = useTransform(dragX, [-SWIPE_OFFSET_THRESHOLD, -12], [1, 0]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const decision = shouldCommitCardSwipe(info.offset.x, info.velocity.x);
    if (decision !== 0) {
      onSwipe(decision);
    }
  };

  return (
    <motion.div
      data-testid="swipe-card-top"
      data-card-id={card.id}
      style={{ x: dragX, rotate: dragRotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.88}
      onDragEnd={handleDragEnd}
      custom={0}
      variants={CARD_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={springTransition}
      whileTap={{ scale: 1.015 }}
      className="absolute inset-0 flex cursor-grab touch-pan-y flex-col justify-between rounded-[var(--radius)] border border-border bg-surface p-4 shadow-md select-none active:cursor-grabbing"
    >
      {/* Directional Swipe Hint Badges */}
      <motion.span
        aria-hidden="true"
        style={{ opacity: leftBadgeOpacity }}
        className="pointer-events-none absolute top-3 right-3 rounded-md border border-border bg-surface-muted/95 px-2 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground shadow-2xs"
      >
        {labels.skip}
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ opacity: rightBadgeOpacity }}
        className="pointer-events-none absolute top-3 left-3 rounded-md bg-primary px-2 py-0.5 font-mono text-[10px] font-semibold text-primary-foreground shadow-2xs"
      >
        {labels.next}
      </motion.span>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{card.caption}</span>
        <span className="font-mono font-medium tabular-nums text-primary">
          {card.metric}
        </span>
      </div>

      <p className="text-sm font-semibold leading-snug text-foreground">
        {card.title}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalCount }).map((_, idx) => (
            <span
              key={idx}
              className={cn(
                'h-1.5 rounded-full transition-all',
                idx === card.originalIndex
                  ? 'w-5 bg-primary'
                  : 'w-1.5 bg-border'
              )}
            />
          ))}
        </div>
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
          {card.originalIndex + 1}/{totalCount} · {labels.dragHint}
        </span>
      </div>
    </motion.div>
  );
}

export function SwipeCardStack({
  cards,
  compact = false,
}: {
  cards?: SwipeCardItem[];
  compact?: boolean;
}) {
  const { springTransition } = useKinoTheme();
  const { locale } = useLocale();
  const resolvedCards = React.useMemo(
    () => cards ?? (locale === 'en' ? DEFAULT_CARDS_EN : DEFAULT_CARDS),
    [cards, locale]
  );
  const cardById = React.useMemo(
    () => new Map(resolvedCards.map((c) => [c.id, c])),
    [resolvedCards]
  );
  const [queue, setQueue] = React.useState<QueuedSwipeCard[]>(() =>
    createInitialCardQueue(resolvedCards)
  );
  const [exitDir, setExitDir] = React.useState<-1 | 1>(1);

  const swipeTopCard = React.useCallback((dir: -1 | 1 = 1) => {
    setExitDir(dir);
    setQueue((prev) => advanceCardQueue(prev));
  }, []);

  const resetStack = React.useCallback(() => {
    setExitDir(1);
    setQueue(createInitialCardQueue(resolvedCards));
  }, [resolvedCards]);

  const visibleCards = queue.slice(0, 3).map((queuedCard) => {
    const localized = cardById.get(queuedCard.id);
    return localized
      ? {
          ...queuedCard,
          title: localized.title,
          caption: localized.caption,
          metric: localized.metric,
        }
      : queuedCard;
  });
  const ui =
    locale === 'en'
      ? {
          skip: '← SKIP',
          next: 'NEXT →',
          dragHint: 'Drag',
          ariaLeft: 'Swipe left',
          left: 'Left',
          ariaReset: 'Reset card stack',
          reset: 'Reset',
          ariaNext: 'Next card',
          nextBtn: 'Next card',
        }
      : {
          skip: '← BỎ QUA',
          next: 'TIẾP THEO →',
          dragHint: 'Kéo ngang',
          ariaLeft: 'Vuốt sang trái',
          left: 'Trái',
          ariaReset: 'Đặt lại chồng thẻ',
          reset: 'Đặt lại',
          ariaNext: 'Thẻ kế tiếp',
          nextBtn: 'Thẻ kế tiếp',
        };

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div
        data-testid="swipe-card-stack-stage"
        className={cn(
          'relative w-full max-w-[264px] touch-pan-y',
          compact ? 'h-36' : 'h-40'
        )}
      >
        <AnimatePresence initial={false} custom={exitDir}>
          {visibleCards.map((card, index) => {
            if (index === 0) {
              return (
                <TopDraggableCard
                  key={card.instanceKey}
                  card={card}
                  totalCount={resolvedCards.length}
                  onSwipe={swipeTopCard}
                  springTransition={springTransition}
                  labels={ui}
                />
              );
            }

            return (
              <motion.div
                key={card.instanceKey}
                data-testid={`swipe-card-bg-${index}`}
                custom={index}
                variants={CARD_VARIANTS}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={springTransition}
                className="pointer-events-none absolute inset-0 flex flex-col justify-between rounded-[var(--radius)] border border-border bg-surface p-4 shadow-xs select-none"
              >
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{card.caption}</span>
                  <span className="font-mono font-medium tabular-nums text-primary">
                    {card.metric}
                  </span>
                </div>
                <p className="text-sm font-semibold leading-snug text-foreground">
                  {card.title}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: resolvedCards.length }).map((_, idx) => (
                      <span
                        key={idx}
                        className={cn(
                          'h-1.5 rounded-full',
                          idx === card.originalIndex
                            ? 'w-5 bg-primary'
                            : 'w-1.5 bg-border'
                        )}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                    {card.originalIndex + 1}/{resolvedCards.length}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => swipeTopCard(-1)}
          aria-label={ui.ariaLeft}
          className="inline-flex min-h-[40px] items-center gap-1 rounded-[var(--radius)] border border-border bg-surface px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {ui.left}
        </button>
        <button
          type="button"
          onClick={resetStack}
          aria-label={ui.ariaReset}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius)] border border-border bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:bg-surface-muted whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {ui.reset}
        </button>
        <button
          type="button"
          onClick={() => swipeTopCard(1)}
          aria-label={ui.ariaNext}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--radius)] bg-primary px-3.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
        >
          {ui.nextBtn}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
