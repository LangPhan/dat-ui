'use client';

import * as React from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useKinoTheme } from '@/components/theme-provider';

export type ScrollOffsetOption = NonNullable<
  Parameters<typeof useScroll>[0]
>['offset'];

export interface CatalogFlyInVector {
  side: 'left' | 'right';
  fromX: number;
  fromY: number;
  fromRotate: number;
  fromScale: number;
  offset: ScrollOffsetOption;
}

const LEFT_CARD_OFFSET: ScrollOffsetOption = ['start 0.96', 'start 0.66'];
const RIGHT_CARD_OFFSET: ScrollOffsetOption = ['start 0.94', 'start 0.62'];
const HEADER_OFFSET: ScrollOffsetOption = ['start 0.95', 'start 0.68'];
const QUICK_JUMP_OFFSET: ScrollOffsetOption = ['start 0.96', 'start 0.68'];

const QUICK_JUMP_COLUMN_OFFSETS = [-36, -14, 14, 36] as const;

export function getCatalogCardFlyInVector(index: number): CatalogFlyInVector {
  const isLeft = index % 2 === 0;
  return isLeft
    ? {
        side: 'left',
        fromX: -76,
        fromY: 28,
        fromRotate: -1.4,
        fromScale: 0.94,
        offset: LEFT_CARD_OFFSET,
      }
    : {
        side: 'right',
        fromX: 76,
        fromY: 28,
        fromRotate: 1.4,
        fromScale: 0.94,
        offset: RIGHT_CARD_OFFSET,
      };
}

export function getQuickJumpFlyInX(index: number): number {
  const colIndex = ((index % 4) + 4) % 4;
  return QUICK_JUMP_COLUMN_OFFSETS[colIndex];
}

function parseNumericTransform(
  value: string | number | undefined,
  fallback: number
): number {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : fallback;
  }
  if (typeof value === 'string') {
    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
}

export function clearTransformWhenSettled(
  latest: {
    x?: string | number;
    y?: string | number;
    scale?: string | number;
    rotate?: string | number;
  },
  generated: string
): string {
  const x = parseNumericTransform(latest.x, 0);
  const y = parseNumericTransform(latest.y, 0);
  const scale = parseNumericTransform(latest.scale, 1);
  const rotate = parseNumericTransform(latest.rotate, 0);

  if (
    Math.abs(x) < 0.1 &&
    Math.abs(y) < 0.1 &&
    Math.abs(scale - 1) < 0.001 &&
    Math.abs(rotate) < 0.05
  ) {
    return 'none';
  }

  return generated;
}

function useCatalogScrollSpring() {
  const { motionProfile, motionProfileId } = useKinoTheme();
  const osReduced = useReducedMotion();
  const prefersReduced = Boolean(osReduced) || motionProfileId === 'reduced';

  const springConfig = React.useMemo(
    () => ({
      stiffness: Math.min(motionProfile.stiffness, 240),
      damping: Math.max(motionProfile.damping, 30),
      mass: motionProfile.mass,
    }),
    [motionProfile.stiffness, motionProfile.damping, motionProfile.mass]
  );

  return { prefersReduced, springConfig };
}

export function CatalogHeaderReveal({
  left,
  right,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const { prefersReduced, springConfig } = useCatalogScrollSpring();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: HEADER_OFFSET,
  });
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  const leftX = useTransform(smoothProgress, [0, 1], [-56, 0]);
  const rightX = useTransform(smoothProgress, [0, 1], [56, 0]);
  const y = useTransform(smoothProgress, [0, 1], [16, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.72, 1], [0, 0.94, 1]);

  return (
    <div
      ref={containerRef}
      data-testid="catalog-header-reveal"
      className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
    >
      <motion.div
        style={prefersReduced ? undefined : { x: leftX, y, opacity }}
        transformTemplate={prefersReduced ? undefined : clearTransformWhenSettled}
        className="max-w-xl"
      >
        {left}
      </motion.div>

      <motion.div
        style={prefersReduced ? undefined : { x: rightX, y, opacity }}
        transformTemplate={prefersReduced ? undefined : clearTransformWhenSettled}
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        {right}
      </motion.div>
    </div>
  );
}

export function CatalogScrollCard({
  index,
  className,
  children,
}: {
  index: number;
  className?: string;
  children: React.ReactNode;
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const { prefersReduced, springConfig } = useCatalogScrollSpring();
  const vector = React.useMemo(() => getCatalogCardFlyInVector(index), [index]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: vector.offset,
  });
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  const x = useTransform(smoothProgress, [0, 1], [vector.fromX, 0]);
  const y = useTransform(smoothProgress, [0, 1], [vector.fromY, 0]);
  const rotate = useTransform(smoothProgress, [0, 1], [vector.fromRotate, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [vector.fromScale, 1]);
  const opacity = useTransform(smoothProgress, [0, 0.7, 1], [0, 0.92, 1]);

  return (
    <div
      ref={containerRef}
      data-testid={`catalog-card-reveal-${index}`}
      data-fly-from={vector.side}
      className="h-full"
    >
      <motion.article
        style={
          prefersReduced ? undefined : { x, y, rotate, scale, opacity }
        }
        transformTemplate={prefersReduced ? undefined : clearTransformWhenSettled}
        className={className}
      >
        {children}
      </motion.article>
    </div>
  );
}

export function CatalogQuickJumpReveal({
  header,
  items,
}: {
  header: React.ReactNode;
  items: React.ReactNode[];
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const { prefersReduced, springConfig } = useCatalogScrollSpring();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: QUICK_JUMP_OFFSET,
  });
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  const y = useTransform(smoothProgress, [0, 1], [32, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.97, 1]);
  const opacity = useTransform(smoothProgress, [0, 0.72, 1], [0, 0.94, 1]);

  const col0X = useTransform(smoothProgress, [0, 1], [QUICK_JUMP_COLUMN_OFFSETS[0], 0]);
  const col1X = useTransform(smoothProgress, [0, 1], [QUICK_JUMP_COLUMN_OFFSETS[1], 0]);
  const col2X = useTransform(smoothProgress, [0, 1], [QUICK_JUMP_COLUMN_OFFSETS[2], 0]);
  const col3X = useTransform(smoothProgress, [0, 1], [QUICK_JUMP_COLUMN_OFFSETS[3], 0]);
  const colXValues = [col0X, col1X, col2X, col3X] as const;

  return (
    <div ref={containerRef} data-testid="catalog-quick-jump-reveal">
      <motion.div
        style={prefersReduced ? undefined : { y, scale, opacity }}
        transformTemplate={prefersReduced ? undefined : clearTransformWhenSettled}
        className="mt-12 rounded-2xl border border-border bg-surface p-6"
      >
        {header}
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              style={prefersReduced ? undefined : { x: colXValues[idx % 4] }}
              transformTemplate={
                prefersReduced ? undefined : clearTransformWhenSettled
              }
            >
              {item}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
