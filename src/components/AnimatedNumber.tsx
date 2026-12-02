"use client";

import { useRef } from "react";
import NumberFlow, { type Format } from "@number-flow/react";
import { useInView, useReducedMotion } from "motion/react";

/** Format rupiah ringkas: 149000 → "149 rb", 1490000 → "1,49 jt". */
export const rupiahRingkas: Format = {
  notation: "compact",
  maximumFractionDigits: 2,
};

/**
 * Angka yang mulus berubah (NumberFlow). Mulai dari 0 lalu naik ke `value`
 * saat masuk layar; setiap perubahan `value` berikutnya juga dianimasikan.
 */
export function AnimatedNumber({
  value,
  format,
  prefix,
  suffix,
  className,
  startOnView = true,
}: {
  value: number;
  format?: Format;
  prefix?: string;
  suffix?: string;
  className?: string;
  startOnView?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const shown = !startOnView || inView || reduce ? value : 0;

  return (
    <span ref={ref} className={className}>
      <NumberFlow
        value={shown}
        locales="id-ID"
        format={format}
        prefix={prefix}
        suffix={suffix}
        animated={!reduce}
        willChange
      />
    </span>
  );
}
