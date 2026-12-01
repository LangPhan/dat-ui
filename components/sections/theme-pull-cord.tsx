'use client';

import * as React from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';

export const PULL_CORD_REST_LENGTH = 56;
export const PULL_CORD_ACTUATION_THRESHOLD = 44;
export const PULL_CORD_MAX_PULL = 96;
export const PULL_CORD_MAX_SWAY = 42;

export function shouldActuatePullCord(
  dy: number,
  alreadyActuated: boolean,
  threshold = PULL_CORD_ACTUATION_THRESHOLD
): boolean {
  return !alreadyActuated && dy >= threshold;
}

export function clampPullCordOffset(
  dx: number,
  dy: number
): { x: number; y: number } {
  const clampedX = Math.max(-PULL_CORD_MAX_SWAY, Math.min(PULL_CORD_MAX_SWAY, dx));
  const clampedY = Math.max(-14, Math.min(PULL_CORD_MAX_PULL, dy));
  return { x: clampedX, y: clampedY };
}

export function ThemePullCord() {
  const { colorMode, toggleColorMode } = useKinoTheme();
  const { messages } = useLocale();
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);

  const [isDragging, setIsDragging] = React.useState(false);
  const [armed, setArmed] = React.useState(false);
  const [actuatedThisPull, setActuatedThisPull] = React.useState(false);
  const [justToggled, setJustToggled] = React.useState(false);

  const dragStartRef = React.useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    moved: boolean;
    actuated: boolean;
  } | null>(null);

  const anchorX = 48;
  const anchorY = 0;

  // Dynamic SVG path and bead positions computed from (dx, dy)
  const cordPath = useTransform([dx, dy], ([latestX, latestY]) => {
    const x = Number(latestX) || 0;
    const y = Number(latestY) || 0;
    const endX = anchorX + x;
    const endY = PULL_CORD_REST_LENGTH + y;
    const tension = Math.min(1, Math.max(0, y / PULL_CORD_MAX_PULL));
    // When slack/swaying, curve has natural catenary belly; when pulled taut, straightens
    const ctrlX = anchorX + x * (0.58 - tension * 0.22);
    const ctrlY = endY * (0.48 + (1 - tension) * 0.08);
    return `M ${anchorX} ${anchorY} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
  });

  const bead1X = useTransform(dx, (x) => anchorX + x * 0.28);
  const bead1Y = useTransform(dy, (y) => (PULL_CORD_REST_LENGTH + y) * 0.3);
  const bead2X = useTransform(dx, (x) => anchorX + x * 0.6);
  const bead2Y = useTransform(dy, (y) => (PULL_CORD_REST_LENGTH + y) * 0.62);

  const bobRotation = useTransform(dx, [-PULL_CORD_MAX_SWAY, 0, PULL_CORD_MAX_SWAY], [22, 0, -22]);
  const pullProgress = useTransform(
    dy,
    [0, PULL_CORD_ACTUATION_THRESHOLD],
    [0, 1]
  );

  useMotionValueEvent(dy, 'change', (latestY) => {
    setArmed(latestY >= PULL_CORD_ACTUATION_THRESHOLD * 0.75);
  });

  const triggerSpringReturn = React.useCallback((fromX: number, fromY: number) => {
    // Underdamped pendulum sway on X and snappy spring return on Y
    animate(dx, [fromX, -fromX * 0.45, fromX * 0.2, 0], {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
    });
    animate(dy, 0, {
      type: 'spring',
      stiffness: 460,
      damping: 19,
      mass: 0.75,
    });
  }, [dx, dy]);

  const performClickYank = React.useCallback(() => {
    setJustToggled(true);
    toggleColorMode();
    animate(dy, [0, PULL_CORD_ACTUATION_THRESHOLD + 10, -8, 0], {
      duration: 0.52,
      times: [0, 0.32, 0.72, 1],
      ease: [0.22, 1, 0.36, 1],
    });
    animate(dx, [0, 7, -5, 2, 0], {
      duration: 0.64,
      ease: 'easeOut',
    });
    setTimeout(() => setJustToggled(false), 520);
  }, [dx, dy, toggleColorMode]);

  const suppressNextClickRef = React.useRef(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic pointer events without active hardware pointerId
    }
    dragStartRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      actuated: false,
    };
    setIsDragging(true);
    setActuatedThisPull(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStartRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    const rawDx = e.clientX - state.startX;
    const rawDy = e.clientY - state.startY;

    if (Math.hypot(rawDx, rawDy) > 5) {
      state.moved = true;
    }

    // Apply elastic resistance as user pulls further down
    const dampedDx = rawDx * 0.55;
    const dampedDy =
      rawDy > 0
        ? PULL_CORD_MAX_PULL * (1 - Math.exp(-rawDy / 85))
        : rawDy * 0.25;

    const clamped = clampPullCordOffset(dampedDx, dampedDy);
    dx.set(clamped.x);
    dy.set(clamped.y);

    if (shouldActuatePullCord(clamped.y, state.actuated)) {
      state.actuated = true;
      setActuatedThisPull(true);
      setJustToggled(true);
      toggleColorMode();
      setTimeout(() => setJustToggled(false), 550);
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStartRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic pointer capture release errors
    }

    const wasClick = !state.moved;
    const currentX = dx.get();
    const currentY = dy.get();

    dragStartRef.current = null;
    setIsDragging(false);
    setActuatedThisPull(false);

    if (wasClick) {
      suppressNextClickRef.current = true;
      performClickYank();
    } else {
      suppressNextClickRef.current = true;
      triggerSpringReturn(currentX, currentY);
    }
  };

  const handleClick = () => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    performClickYank();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      suppressNextClickRef.current = true;
      performClickYank();
    }
  };

  return (
    <div
      data-testid="theme-pull-cord-container"
      className="pointer-events-none fixed top-14 right-2 z-40 select-none sm:right-6"
    >
      <div className="relative h-44 w-24">
        {/* Ceiling Mount Socket */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 flex -translate-x-1/2 flex-col items-center"
        >
          <div className="h-1.5 w-6 rounded-b-full border border-t-0 border-border bg-surface shadow-2xs" />
          <div className="h-1.5 w-2.5 rounded-b-full bg-primary/70" />
        </div>

        {/* Dynamic SVG Rope + Beads */}
        <svg
          aria-hidden="true"
          viewBox="0 0 96 176"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          {/* Subtle shadow path */}
          <motion.path
            d={cordPath}
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="text-foreground/10"
          />
          {/* Main cord */}
          <motion.path
            d={cordPath}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            className={
              armed || actuatedThisPull
                ? 'text-primary transition-colors'
                : 'text-muted-foreground/75 transition-colors'
            }
          />
          {/* Cord Metallic Beads */}
          <motion.circle
            cx={bead1X}
            cy={bead1Y}
            r="2.4"
            className="fill-surface stroke-border"
            strokeWidth="1.2"
          />
          <motion.circle
            cx={bead2X}
            cy={bead2Y}
            r="2.6"
            className="fill-surface stroke-border"
            strokeWidth="1.2"
          />
        </svg>

        {/* Interactive Pull Handle Bob */}
        <motion.button
          type="button"
          data-testid="theme-pull-cord"
          aria-label={
            colorMode === 'dark'
              ? messages.pullCord.ariaToLight
              : messages.pullCord.ariaToDark
          }
          title={messages.pullCord.title}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          style={{
            x: dx,
            y: dy,
            rotate: bobRotation,
            top: PULL_CORD_REST_LENGTH - 18,
            left: anchorX - 22,
          }}
          className="group pointer-events-auto absolute flex h-11 w-11 cursor-grab touch-none flex-col items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:cursor-grabbing"
        >
          {/* Actuation Progress Halo */}
          <motion.span
            aria-hidden="true"
            style={{ scale: pullProgress, opacity: pullProgress }}
            className="pointer-events-none absolute inset-0 rounded-full bg-primary/20"
          />

          {/* Tactile Pill Pendant */}
          <span
            className={`relative flex h-9 w-7 flex-col items-center justify-between rounded-full border p-1.5 shadow-md transition-colors ${
              justToggled || actuatedThisPull
                ? 'border-primary bg-primary text-primary-foreground shadow-primary/25'
                : armed
                  ? 'border-primary/70 bg-surface text-primary'
                  : 'border-border bg-surface text-foreground group-hover:border-primary/60'
            }`}
          >
            {/* Top crimp cap */}
            <span
              aria-hidden="true"
              className={`h-1 w-3 rounded-full ${
                justToggled || actuatedThisPull
                  ? 'bg-primary-foreground/70'
                  : 'bg-muted-foreground/45'
              }`}
            />
            {colorMode === 'dark' ? (
              <Sun className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Moon className="h-3.5 w-3.5 shrink-0" />
            )}
          </span>

          {/* Floating micro-label on hover/drag */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-11 right-0 whitespace-nowrap rounded-md border border-border bg-surface/95 px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground shadow-xs backdrop-blur-xs transition-opacity ${
              isDragging || justToggled
                ? 'opacity-100'
                : 'opacity-0 group-hover:opacity-100'
            }`}
          >
            {actuatedThisPull || justToggled
              ? colorMode === 'dark'
                ? messages.pullCord.toggledDark
                : messages.pullCord.toggledLight
              : armed
                ? messages.pullCord.releaseToKeep
                : messages.pullCord.pullToToggle}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
