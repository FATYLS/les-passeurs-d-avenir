"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const HEADER = 72;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Toutes les animations liées au défilement : barre de progression, en-tête compact,
 * apparition des blocs, parallaxe, spirale qui se dessine, aides en défilement horizontal
 * et carrousel de témoignages. Relancé à chaque changement de page.
 */
export default function ScrollFx() {
  const pathname = usePathname();

  useEffect(() => {
    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const topb = document.querySelector<HTMLElement>(".top");
    const pbar = document.getElementById("pbar");
    const cleanups: Array<() => void> = [];

    // Défilement horizontal des 4 aides
    const hs = document.getElementById("hs");
    const hsStick = hs?.querySelector<HTMLElement>(".hs-stick");
    const hsTrack = document.getElementById("hs-track");
    const hsBar = document.getElementById("hs-bar");
    let hsDist = 0;
    const setupHS = () => {
      if (!hs || !hsStick || !hsTrack) return;
      hs.style.height = "";
      hsTrack.style.transform = "";
      const fits = hsStick.offsetHeight <= window.innerHeight - HEADER;
      hsDist = hsTrack.scrollWidth - hsStick.clientWidth + parseFloat(getComputedStyle(hsTrack).paddingLeft);
      if (RM || window.innerWidth < 900 || !fits || hsDist <= 0) {
        hs.classList.add("native");
        hsDist = 0;
        return;
      }
      hs.classList.remove("native");
      hs.style.height = `${hsStick.offsetHeight + hsDist}px`;
    };

    const pars = Array.from(document.querySelectorAll<HTMLElement>("[data-par]"));
    const spirals = Array.from(document.querySelectorAll<SVGPathElement>(".scrollp")).map((p) => {
      const L = p.getTotalLength();
      p.style.strokeDasharray = String(L);
      p.style.strokeDashoffset = RM ? "0" : String(L);
      return { p, L };
    });

    const tick = () => {
      const y = window.scrollY;
      const H = document.documentElement.scrollHeight - window.innerHeight;
      if (pbar) pbar.style.transform = `scaleX(${H > 0 ? clamp(y / H) : 0})`;
      topb?.classList.toggle("sc", y > 30);
      if (RM) return;
      for (const el of pars) {
        const f = Number(el.dataset.par);
        if (el.closest(".hb")) el.style.transform = `translateY(${y * f}px)`;
        else {
          const r = el.getBoundingClientRect();
          el.style.transform = `translateY(${(r.top + r.height / 2 - window.innerHeight / 2) * f}px) scale(1.14)`;
        }
      }
      for (const s of spirals) {
        const sec = s.p.closest("section");
        if (!sec) continue;
        const r = sec.getBoundingClientRect();
        const p = clamp(((window.innerHeight - r.top) / (window.innerHeight + r.height)) * 1.5);
        s.p.style.strokeDashoffset = String(s.L * (1 - p));
      }
      if (hs && hsStick && hsTrack && hsDist > 0) {
        const r = hs.getBoundingClientRect();
        const p = clamp((HEADER - r.top) / (hs.offsetHeight - hsStick.offsetHeight));
        hsTrack.style.transform = `translateX(${-p * hsDist}px)`;
        if (hsBar) hsBar.style.transform = `scaleX(${p})`;
      }
    };

    let raf = 0;
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          tick();
        });
    };
    const onResize = () => {
      setupHS();
      tick();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    document.fonts?.ready.then(onResize);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      cancelAnimationFrame(raf);
    });

    // Apparition des blocs au défilement
    if (!RM && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries)
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
        },
        { rootMargin: "0px 0px -8% 0px" }
      );
      const sel =
        ".band h2,.band .kick,.band .lede,.split .txt>*,.cv,.gov,.tm,.form,.don,.frame,.prop,.ticks li,.steps li,.quote figure,.coord li,.roles,.ways,.hs-head";
      for (const e of Array.from(document.querySelectorAll<HTMLElement>(sel))) {
        if (e.closest(".hb") || e.classList.contains("rv")) continue;
        e.classList.add("rv");
        const i = e.parentElement ? Array.from(e.parentElement.children).indexOf(e) : 0;
        e.style.transitionDelay = `${Math.min(i, 5) * 80}ms`;
        io.observe(e);
      }
      cleanups.push(() => io.disconnect());
    }

    // Carrousel des témoignages
    const car = document.getElementById("car");
    const prev = document.getElementById("c-prev");
    const next = document.getElementById("c-next");
    if (car && prev && next) {
      const step = (d: number) => {
        const c = car.querySelector<HTMLElement>(".tm");
        if (c) car.scrollBy({ left: d * (c.offsetWidth + 20), behavior: RM ? "auto" : "smooth" });
      };
      const onPrev = () => step(-1);
      const onNext = () => step(1);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          step(1);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          step(-1);
        }
      };
      prev.addEventListener("click", onPrev);
      next.addEventListener("click", onNext);
      car.addEventListener("keydown", onKey);
      cleanups.push(() => {
        prev.removeEventListener("click", onPrev);
        next.removeEventListener("click", onNext);
        car.removeEventListener("keydown", onKey);
      });
    }

    setupHS();
    tick();
    return () => cleanups.forEach((c) => c());
  }, [pathname]);

  return null;
}
