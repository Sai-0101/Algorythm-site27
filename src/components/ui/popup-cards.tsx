"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  /** Direct children are the cards. A child marked data-still is left untouched. */
  children: ReactNode;
  /** Where the wave starts: from the left, from the middle out, or in a shuffled order. */
  order?: "left" | "center" | "random";
  /** How far the cards lie back before they stand, in degrees. */
  angle?: number;
  /** Delay between one card and the next, as a share of the stand. */
  stagger?: number;
  /** How much they overshoot as they stand, then settle. */
  bounce?: number;
  /** How much of the screen you scroll while a card stands up. */
  span?: number;
  /** How much darker a card is while it lies flat. */
  dim?: number;
  className?: string;
  style?: CSSProperties;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Scroll-driven cards that rise like the pages of a pop-up book. */
export function PopupCards({
  children,
  order = "left",
  angle = 82,
  stagger = 0.16,
  bounce = 0.5,
  span = 0.5,
  dim = 0.45,
  className = "",
  style,
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const settings = useRef({ order, angle, stagger, bounce, span, dim });

  useEffect(() => {
    settings.current = { order, angle, stagger, bounce, span, dim };
  });

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cards: {
      el: HTMLElement;
      top: number;
      left: number;
      w: number;
      h: number;
      delay: number;
      side: number;
      x: number;
      v: number;
      lx: number;
      ly: number;
    }[] = [];
    let raf = 0;
    let then = performance.now();
    let pointer = { x: -1e4, y: -1e4 };
    let running = false;
    let visible = true;
    let disposed = false;

    const measure = () => {
      const kids = [...el.children].filter(
        (child): child is HTMLElement =>
          child instanceof HTMLElement && !child.hasAttribute("data-still"),
      );
      kids.forEach((kid) => (kid.style.transform = "none"));
      const box = el.getBoundingClientRect();
      const rects = kids.map((kid) => kid.getBoundingClientRect());
      const { order: cardOrder } = settings.current;
      const xs = rects.map((rect) => (rect.left + rect.width / 2 - box.left) / Math.max(1, box.width));
      const shuffled = kids.map((_, i) => ((i * 7 + 3) % kids.length) / Math.max(1, kids.length - 1));

      cards = kids.map((kid, i) => {
        const old = cards.find((card) => card.el === kid);
        const rank = cardOrder === "center" ? Math.abs(xs[i] - 0.5) * 2 : cardOrder === "random" ? shuffled[i] : xs[i];
        return {
          el: kid,
          top: rects[i].top + window.scrollY,
          left: rects[i].left + window.scrollX,
          w: rects[i].width,
          h: rects[i].height,
          delay: rank,
          side: xs[i] < 0.5 ? -1 : 1,
          x: old?.x ?? (reduced ? 1 : 0),
          v: old?.v ?? 0,
          lx: old?.lx ?? 0,
          ly: old?.ly ?? 0,
        };
      });

      kids.forEach((kid) => {
        kid.style.transformOrigin = "50% 100%";
        kid.style.willChange = "transform";
        kid.style.backfaceVisibility = "hidden";
      });
      el.style.perspective = `${Math.max(900, box.width * 1.2)}px`;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      const { angle: cardAngle, stagger: cardStagger, bounce: cardBounce, span: cardSpan, dim: cardDim } = settings.current;
      const vh = window.innerHeight;
      const spring = 150;
      const damping = 2 * Math.sqrt(spring) * (1 - cardBounce * 0.62);
      let rise = 0;
      let moving = false;

      for (const card of cards) {
        const line = card.top + card.h * 0.3 - window.scrollY;
        const raw = (vh - line) / (vh * cardSpan);
        const target = reduced ? 1 : clamp(raw * (1 + cardStagger * 2) - card.delay * cardStagger * 2);

        if (reduced) card.x = 1;
        else {
          if (Math.abs(target - card.x) > 1e-3 || Math.abs(card.v) > 1e-3) moving = true;
          for (let step = 0, count = Math.ceil(dt / 0.008); step < count; step++) {
            const h = dt / count;
            card.v += (spring * (target - card.x) - damping * card.v) * h;
            card.x += card.v * h;
          }
        }

        const x = clamp(card.x, -0.1, 1.2);
        rise += clamp(x) / Math.max(1, cards.length);
        const left = card.left - window.scrollX;
        const top = card.top - window.scrollY;
        const over = x > 0.9 && pointer.x > left && pointer.x < left + card.w && pointer.y > top && pointer.y < top + card.h;
        const nx = over ? ((pointer.x - left) / card.w) * 2 - 1 : 0;
        const ny = over ? ((pointer.y - top) / card.h) * 2 - 1 : 0;
        if (Math.abs(nx - card.lx) + Math.abs(ny - card.ly) > 1e-3) moving = true;
        const ease = 1 - Math.exp(-dt * 7);
        card.lx += (nx - card.lx) * ease;
        card.ly += (ny - card.ly) * ease;

        const lying = 1 - x;
        const rx = cardAngle * lying - card.ly * 5;
        const ry = card.side * 10 * lying + card.lx * 6;
        const rz = card.side * -3 * lying;
        const ty = card.h * 0.35 * clamp(lying);
        card.el.style.transform = `translateY(${ty.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
        card.el.style.filter = cardDim > 0 ? `brightness(${(1 - cardDim * (1 - clamp(x))).toFixed(3)})` : "";
      }

      el.style.setProperty("--rise", rise.toFixed(3));
      if (visible && moving && !reduced) raf = requestAnimationFrame(frame);
      else running = false;
    };

    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        wake();
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    addEventListener("scroll", wake, { passive: true });

    let timer = 0;
    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        measure();
        wake();
      }, 100);
    });
    resizeObserver.observe(el);
    measure();
    void document.fonts.ready.then(() => {
      if (!disposed) measure();
    });
    window.addEventListener("load", measure);

    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      wake();
    };
    const onLeave = () => {
      pointer = { x: -1e4, y: -1e4 };
      wake();
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    wake();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      removeEventListener("scroll", wake);
      clearTimeout(timer);
      resizeObserver.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("load", measure);
      cards.forEach(({ el: card }) => {
        card.style.transform = "";
        card.style.transformOrigin = "";
        card.style.willChange = "";
        card.style.backfaceVisibility = "";
        card.style.filter = "";
      });
    };
  }, []);

  return (
    <div
      ref={host}
      className={className}
      style={{ perspectiveOrigin: "50% -40%", "--rise": 0, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}

export default PopupCards;
