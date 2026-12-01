"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

function isInView(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh =
    window.visualViewport?.height ||
    window.innerHeight ||
    document.documentElement.clientHeight;
  return rect.top < vh * 0.96 && rect.bottom > 0;
}

export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let done = false;
    let raf = 0;

    const show = () => {
      if (done) return;
      done = true;
      el.style.transitionDelay = `${delayMs}ms`;
      el.classList.add("sk-reveal-in");
      cleanup();
    };

    const check = () => {
      if (!done && isInView(el)) show();
    };

    const onScrollOrTouch = () => {
      if (done) return;
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        check();
      });
    };

    const cleanup = () => {
      window.removeEventListener("scroll", onScrollOrTouch, true);
      document.removeEventListener("scroll", onScrollOrTouch, true);
      window.removeEventListener("touchmove", onScrollOrTouch, true);
      window.visualViewport?.removeEventListener("scroll", onScrollOrTouch);
      window.visualViewport?.removeEventListener("resize", onScrollOrTouch);
      if (raf) cancelAnimationFrame(raf);
    };

    const opts = { capture: true, passive: true } as const;
    window.addEventListener("scroll", onScrollOrTouch, opts);
    document.addEventListener("scroll", onScrollOrTouch, opts);
    window.addEventListener("touchmove", onScrollOrTouch, opts);
    window.visualViewport?.addEventListener("scroll", onScrollOrTouch);
    window.visualViewport?.addEventListener("resize", onScrollOrTouch);

    check();
    const t = window.setTimeout(check, 120);

    return () => {
      window.clearTimeout(t);
      cleanup();
    };
  }, [delayMs]);

  return (
    <div ref={ref} className={`sk-reveal ${className}`}>
      {children}
    </div>
  );
}
