'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Check, Smartphone } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { useLocale } from '@/components/locale-provider';
import {
  MOTION_PROFILES,
  THEME_PRESETS,
  getMotionProfileLabel,
  type MotionProfileId,
} from '@/lib/themes';

export function WhySection() {
  const {
    hydrated,
    presetId,
    setPresetId,
    motionProfileId,
    setMotionProfileId,
    springTransition,
  } = useKinoTheme();
  const { locale, messages } = useLocale();
  const [pulseCount, setPulseCount] = React.useState(0);

  return (
    <section className="border-b border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-primary">
            {messages.why.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl text-balance">
            {messages.why.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {messages.why.description}
          </p>
        </div>

        {/* Asymmetric 2x2 interactive bento grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 01 */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                {messages.why.card01.step}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                {messages.why.card01.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {messages.why.card01.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-background p-4">
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(MOTION_PROFILES) as MotionProfileId[]).map((id) => {
                  const active = hydrated && motionProfileId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setMotionProfileId(id);
                        setPulseCount((c) => c + 1);
                      }}
                      className={
                        active
                          ? 'min-h-[38px] rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground whitespace-nowrap'
                          : 'min-h-[38px] rounded-lg border border-border bg-surface px-3 text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap'
                      }
                    >
                      {getMotionProfileLabel(MOTION_PROFILES[id], locale)}
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={pulseCount}
                initial={{ scale: 0.85, x: -16 }}
                animate={{ scale: 1, x: 0 }}
                transition={springTransition}
                className="flex items-center gap-2 font-mono text-xs tabular-nums text-foreground"
              >
                <span className="h-3 w-3 rounded-full bg-primary" />
                <span>
                  stiffness {MOTION_PROFILES[motionProfileId].stiffness} · damping{' '}
                  {MOTION_PROFILES[motionProfileId].damping}
                </span>
              </motion.div>
            </div>
          </div>

          {/* Card 02 */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                {messages.why.card02.step}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                {messages.why.card02.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {messages.why.card02.description}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {THEME_PRESETS.map((preset) => {
                const active = hydrated && preset.id === presetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setPresetId(preset.id)}
                    className={
                      active
                        ? 'flex min-h-[44px] items-center gap-2 rounded-xl border border-primary bg-accent-soft px-2.5 text-left text-xs font-medium text-accent-foreground'
                        : 'flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-background px-2.5 text-left text-xs font-medium text-foreground hover:bg-surface-muted'
                    }
                  >
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full"
                      style={{ backgroundColor: preset.swatch }}
                    />
                    <span className="truncate">{preset.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card 03 */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                {messages.why.card03.step}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                {messages.why.card03.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {messages.why.card03.description}
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-border bg-background p-3.5 font-mono text-xs text-muted-foreground">
              <div className="text-foreground">{`{`}</div>
              <div className="pl-3">
                &quot;registries&quot;: {`{`}
              </div>
              <div className="pl-6 text-primary">
                &quot;@dat-ui&quot;: &quot;/r/{`{name}`}.json&quot;
              </div>
              <div className="pl-3">{`}`}</div>
              <div className="text-foreground">{`}`}</div>
            </div>
          </div>

          {/* Card 04 */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                {messages.why.card04.step}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                {messages.why.card04.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {messages.why.card04.description}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {messages.why.mobileStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-background p-3.5"
                >
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Smartphone className="h-3.5 w-3.5 text-primary" />
                    <span>{stat.label}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 font-mono text-sm font-semibold tabular-nums text-foreground">
                    <Check className="h-3.5 w-3.5 text-primary" />
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
