"use client";

import type { CSSProperties, ReactNode } from "react";

type Props = { target: string; className?: string; style?: CSSProperties; children: ReactNode };

export default function ScrollToButton({ target, className, style, children }: Props) {
  const go = () => {
    const el = document.getElementById(target);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    const field = el.querySelector<HTMLElement>("input,button");
    if (field) setTimeout(() => field.focus({ preventScroll: true }), 500);
  };
  return (
    <button type="button" className={className} style={style} onClick={go}>
      {children}
    </button>
  );
}
