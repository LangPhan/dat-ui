'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Check, Smartphone } from 'lucide-react';
import { useKinoTheme } from '@/components/theme-provider';
import { MOTION_PROFILES, THEME_PRESETS, type MotionProfileId } from '@/lib/themes';

export function WhySection() {
  const {
    presetId,
    setPresetId,
    motionProfileId,
    setMotionProfileId,
    springTransition,
  } = useKinoTheme();
  const [pulseCount, setPulseCount] = React.useState(0);

  return (
    <section className="border-b border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-primary">
            Thiết kế cho sản phẩm thực tế
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl text-balance">
            Vì sao nên dùng DAT UI Registry?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Không đóng gói thư viện nặng nề. Mỗi component là mã nguồn TypeScript sạch được tải thẳng vào dự án qua shadcn CLI, tối ưu sẵn chuyển động và cảm giác chạm.
          </p>
        </div>

        {/* Asymmetric 2x2 interactive bento grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 01 */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                01. Chuyển động vật lý lò xo
              </p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                Phản hồi tức thì 60 FPS với Motion
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Chỉ animate transform và opacity, tự động tôn trọng prefers-reduced-motion. Thử đổi cảm giác lò xo bên dưới để thấy toàn bộ trang thích ứng ngay.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-background p-4">
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(MOTION_PROFILES) as MotionProfileId[]).map((id) => {
                  const active = motionProfileId === id;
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
                      {MOTION_PROFILES[id].label}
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
                02. Bộ Preset màu tuyển chọn
              </p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                Đổi bảng màu toàn hệ thống trong 1 dòng
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                6 bộ màu Light &amp; Dark đạt chuẩn tương phản WCAG AA, xuất thẳng sang Tailwind v4 CSS variables.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {THEME_PRESETS.map((preset) => {
                const active = preset.id === presetId;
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
                03. Kiến trúc shadcn Registry
              </p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                Sở hữu 100% mã nguồn sạch
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Mỗi component có endpoint JSON hợp lệ theo schema chính thức của shadcn/ui để cài bằng CLI hoặc MCP.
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
                04. Công thái học di động
              </p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                Tối ưu vùng ngón cái và cử chỉ chạm
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Mọi nút tương tác đều đạt vùng chạm tối thiểu 44×44px, thanh điều hướng đặt ở vùng với tự nhiên 40% dưới màn hình, không gây tràn ngang.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { label: 'Vùng chạm tối thiểu', value: '44 × 44px' },
                { label: 'Thanh dính tối đa', value: '<= 15% màn hình' },
                { label: 'Phản hồi tương tác', value: '120–180ms' },
              ].map((stat) => (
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
