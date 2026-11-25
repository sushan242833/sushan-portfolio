"use client";
import { useEffect } from "react";

/** Page-wide effects: background canvas, cursor glow, reveals, counters, tilt, magnetic buttons, scroll progress. */
export default function Effects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof WindowEventMap>(t: K, fn: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      window.addEventListener(t, fn, o);
      cleanups.push(() => window.removeEventListener(t, fn));
    };

    // scroll reveal
    const rv = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    rv.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); });
    cleanups.push(() => io.disconnect());

    // counters
    const fmt = (n: number) => n.toLocaleString("en-US");
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    let raf = 0;
    const cio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const end = Number(el.dataset.count), suf = el.dataset.suffix || "", t0 = performance.now();
          cio.unobserve(el);
          const step = (t: number) => {
            const p = Math.min((t - t0) / 1600, 1);
            el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 3)))) + suf;
            if (p < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        }),
      { threshold: 0.6 }
    );
    // Server HTML holds the final values; only reset to zero once JS is running and motion is allowed.
    if (!reduce) counters.forEach((el) => { el.textContent = "0" + (el.dataset.suffix || ""); cio.observe(el); });
    cleanups.push(() => { cio.disconnect(); cancelAnimationFrame(raf); });

    // scroll progress, timeline fill, active nav
    const prog = document.getElementById("progress");
    const fill = document.getElementById("tlfill");
    const tl = document.getElementById("tl");
    const nav = document.querySelector<HTMLElement>(".nav");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav a"));
    const secs = links.map((a) => document.querySelector(a.getAttribute("href") || ""));
    let prevCur = -1;
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (prog) prog.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      if (tl && fill && !reduce) {
        const r = tl.getBoundingClientRect();
        const p = Math.min(Math.max((innerHeight * 0.7 - r.top) / r.height, 0), 1);
        fill.style.transform = `scaleY(${p})`;
      }
      let cur = 0;
      secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
      if (cur === prevCur) return;
      prevCur = cur;
      links.forEach((a, i) => a.classList.toggle("on", i === cur));
      // On narrow screens the nav scrolls sideways; keep the active link in view.
      if (nav && nav.scrollWidth > nav.clientWidth) {
        const a = links[cur];
        nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
      }
    };
    on("scroll", onScroll, { passive: true });
    onScroll();

    if (reduce) return () => cleanups.forEach((c) => c());

    // pointer tracking (cursor glow and particle repulsion only follow a real mouse)
    const hover = window.matchMedia("(hover: hover)").matches;
    const glow = document.getElementById("glow");
    let mx = innerWidth / 2, my = innerHeight / 2, gx = mx, gy = my, pointer = false;
    on("mousemove", (e) => { mx = e.clientX; my = e.clientY; pointer = true; });
    on("mouseout", (e) => { if (!e.relatedTarget) pointer = false; });

    // 3D tilt
    document.querySelectorAll<HTMLElement>(".tilt").forEach((c) => {
      const move = (e: MouseEvent) => {
        const b = c.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
        c.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
      };
      const leave = () => { c.style.transform = ""; };
      c.addEventListener("mousemove", move);
      c.addEventListener("mouseleave", leave);
      cleanups.push(() => { c.removeEventListener("mousemove", move); c.removeEventListener("mouseleave", leave); });
    });

    // magnetic buttons
    document.querySelectorAll<HTMLElement>(".magnetic").forEach((m) => {
      const move = (e: MouseEvent) => {
        const b = m.getBoundingClientRect();
        m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.25}px,${(e.clientY - b.top - b.height / 2) * 0.35}px)`;
      };
      const leave = () => { m.style.transform = ""; };
      m.addEventListener("mousemove", move);
      m.addEventListener("mouseleave", leave);
      cleanups.push(() => { m.removeEventListener("mousemove", move); m.removeEventListener("mouseleave", leave); });
    });

    // particle network
    const cv = document.getElementById("bg") as HTMLCanvasElement | null;
    const cx = cv?.getContext("2d");
    let draw = () => {};
    if (cv && cx) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const navInfo = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
      const lowPower = (navigator.hardwareConcurrency || 8) <= 4 || (navInfo.deviceMemory ?? 8) <= 4 || !!navInfo.connection?.saveData;
      let W = 0, H = 0, ps: { x: number; y: number; vx: number; vy: number }[] = [];
      const size = () => {
        const reseed = innerWidth !== W;
        W = innerWidth; H = innerHeight;
        cv.width = W * dpr; cv.height = H * dpr;
        cx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Mobile URL bars resize the viewport height while scrolling; only reseed when the width changes.
        if (!reseed) return;
        const small = W < 768;
        let n = Math.min(Math.floor((W * H) / (small ? 28000 : 16000)), small ? 40 : 90);
        if (lowPower) n = Math.floor(n / 2);
        ps = Array.from({ length: n }, () => ({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        }));
      };
      size();
      on("resize", size);
      draw = () => {
        cx.clearRect(0, 0, W, H);
        for (let i = 0; i < ps.length; i++) {
          const p = ps[i];
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
          if (pointer) {
            const dx = p.x - mx, dy = p.y - my, dd = Math.sqrt(dx * dx + dy * dy);
            if (dd < 140 && dd > 0) { p.x += (dx / dd) * 1.2; p.y += (dy / dd) * 1.2; }
          }
          cx.fillStyle = "rgba(255,255,255,.55)";
          cx.beginPath(); cx.arc(p.x, p.y, 1.6, 0, Math.PI * 2); cx.fill();
          for (let j = i + 1; j < ps.length; j++) {
            const q = ps[j], ex = p.x - q.x, ey = p.y - q.y, ed = ex * ex + ey * ey;
            if (ed < 14000) {
              cx.strokeStyle = `rgba(76,201,240,${0.28 * (1 - ed / 14000)})`;
              cx.lineWidth = 1; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke();
            }
          }
        }
      };
    }

    // one animation loop for glow and canvas, paused while the tab is hidden
    let loopRaf = 0;
    const frame = () => {
      if (hover && glow) {
        gx += (mx - gx) * 0.12; gy += (my - gy) * 0.12;
        glow.style.transform = `translate(${gx}px,${gy}px)`;
      }
      draw();
      loopRaf = requestAnimationFrame(frame);
    };
    const onVisibility = () => {
      cancelAnimationFrame(loopRaf);
      if (!document.hidden) loopRaf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();
    cleanups.push(() => { cancelAnimationFrame(loopRaf); document.removeEventListener("visibilitychange", onVisibility); });

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
