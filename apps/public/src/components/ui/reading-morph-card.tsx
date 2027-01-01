"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Reading Morph Card — HODOS LAB edition.
 *
 * One card with two real measured faces driven by a single critically damped
 * spring (zero overshoot, fully reversible mid-flight):
 *   - Rest (dark face): full-bleed cover photo with Deep Burgundy scrim, title
 *     and location/date top-left, frosted glass pill top-right, 4 stats along
 *     the bottom with hairline dividers.
 *   - Active (hover / focus / tap): morphs smoothly onto a Warm Cream (#FBF7EF)
 *     face — photo insets into a rounded multi-scene carousel frame with prev/next
 *     arrows & dots, title travels down and grows, synopsis and carousel controls
 *     settle in, stats reflow beside the raised Deep Burgundy (#4B0118) button.
 *
 * Dual-ink clip-path splitting at the frame's bottom edge keeps every glyph
 * and pill razor-sharp with crisp contrast through the entire morph.
 */

export interface ReadingStat {
  value: string;
  label: string;
  /** Shown only on the dark face (light face keeps 3 stats beside the button). */
  restOnly?: boolean;
}

export interface ReadingScene {
  src: string;
  alt: string;
}

export interface ReadingMorphCardProps {
  title?: string;
  author?: string;
  synopsis?: string;
  stats?: ReadingStat[];
  /** First scene is the cover photo; remaining scenes populate the carousel. */
  scenes?: ReadingScene[];
  resumeLabel?: string;
  onResume?: () => void;
  /** Force a face: true = light open face, false = dark cover face. */
  open?: boolean;
  /** Card width; never grows past its container. */
  width?: string;
  /** Card height. Must be a definite CSS length. */
  height?: string;
  /** Optional stylesheet URL (defaults to null to use HODOS LAB loaded fonts). */
  fontHref?: string | null;
  className?: string;
}

// #region motion
export const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Progress of x through [a, b], eased in and out. */
export function seg(x: number, a: number, b: number) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
/** One exact step of a critically damped spring: no overshoot, reversible mid-flight. */
export function springStep(
  x: number,
  v: number,
  target: number,
  omega: number,
  dt: number,
) {
  const d = x - target;
  const c = v + omega * d;
  const e = Math.exp(-omega * dt);
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e];
}
/** Offset, in slide widths, of slide j from carousel position s on a ring of n slides. */
export function ringOffset(j: number, s: number, n: number) {
  const k = j + n * Math.round((s - j) / n);
  return k - s;
}
/** Leading curve: reaches its end before p does. */
export const lead = (p: number, k: number) => 1 - Math.pow(1 - clamp01(p), k);
/** Clip insets for a box split at frame bottom edge fb: [light bottom inset, dark top inset]. */
export function inkCut(y: number, h: number, fb: number) {
  const cut = Math.min(Math.max(fb - y, 0), h);
  return [h - cut, cut];
}
// #endregion motion

type Box = { x: number; y: number; w: number; h: number };
type Geo = {
  frame: [Box, Box];
  title: [Box, Box];
  author: [Box, Box];
  btn: [Box, Box];
  stats: [Box, Box][];
  dividers: Box[];
  synopsis: Box;
};

const R_OUT = 20;
const INSET = 6;
const R_IN = R_OUT - INSET;
const OMEGA = 6;

const css =
  ".rmc-card{position:relative;flex:none;max-width:100%;overflow:hidden;border-radius:20px;clip-path:inset(0 round 20px);transform:translateZ(0);contain:layout paint;isolation:isolate;background:transparent;font-family:var(--font-body,'Manrope',ui-sans-serif,system-ui,sans-serif);-webkit-tap-highlight-color:transparent;outline:none;box-shadow:0 8px 22px -16px rgba(75,1,24,.18);cursor:pointer}" +
  ".rmc-card-bg{position:absolute;inset:0;border-radius:inherit;background:#FBF7EF;opacity:0;pointer-events:none;z-index:-1;transition:opacity .28s ease}" +
  ".rmc-card *,.rmc-card *::before,.rmc-card *::after{box-sizing:border-box}" +
  ".rmc-card img{max-width:none}" +
  ".rmc-card:focus-visible{box-shadow:0 8px 22px -16px rgba(75,1,24,.18),0 0 0 2px #D56630}" +
  ".rmc-ghost{position:absolute;inset:0;visibility:hidden;pointer-events:none;display:flex;flex-direction:column}" +
  ".rmc-ghost-a{padding:18px 20px 18px;container-type:inline-size}" +
  ".rmc-ghost-a .rmc-head{display:flex;align-items:center;gap:12px}" +
  ".rmc-ghost-a .rmc-headtxt{flex:1;min-width:0}" +
  ".rmc-ghost-a .rmc-gstats{margin-top:auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}" +
  ".rmc-ghost-a .rmc-gstat{padding:0 8px 0 10px}" +
  ".rmc-ghost-a .rmc-gstat:first-child{padding-left:0}" +
  ".rmc-ghost-b{padding:7px;container-type:inline-size}" +
  ".rmc-ghost-b .rmc-gframe{flex:1 1 auto;min-height:112px}" +
  ".rmc-ghost-b .rmc-body{flex:none;padding:12px 12px 10px 12px}" +
  ".rmc-ghost-b .rmc-foot{display:flex;flex-wrap:nowrap;align-items:center;gap:10px 14px;margin-top:12px}" +
  ".rmc-ghost-b .rmc-gstats{display:flex;gap:16px}" +
  ".rmc-ghost-b .rmc-gbtn{margin-left:auto}" +
  ".rmc-t{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:var(--font-display,'Sora',ui-sans-serif,system-ui,sans-serif);font-weight:700;letter-spacing:-.025em;line-height:1.18}" +
  ".rmc-a{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11.5px;font-weight:500;line-height:1.3;margin-top:3px}" +
  ".rmc-ghost-b .rmc-a{margin-top:3px}" +
  ".rmc-syn{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:12px;line-height:1.45;margin:8px 0 0;color:#5A4746;font-weight:400}" +
  ".rmc-gs{display:inline-block;vertical-align:top}" +
  ".rmc-sv{display:block;font-family:var(--font-display,'Sora',ui-sans-serif,system-ui,sans-serif);font-size:13.5px;font-weight:700;line-height:1.2;letter-spacing:-.015em;white-space:nowrap}" +
  ".rmc-sl{display:block;font-size:10px;font-weight:600;line-height:1.25;margin-top:2px;white-space:nowrap}" +
  ".rmc-gbtn{flex:none;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-family:var(--font-heading,'Sora',ui-sans-serif,system-ui,sans-serif);font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;line-height:1;white-space:nowrap}" +
  ".rmc-ghost-a .rmc-gbtn{height:32px;padding:0 15px}" +
  ".rmc-ghost-b .rmc-gbtn{height:36px;padding:0 18px}" +
  ".rmc-live{position:absolute;left:0;top:0;will-change:transform}" +
  ".rmc-ink>span{display:block}" +
  ".rmc-ink>.rmc-inkd{position:absolute;left:0;top:0;width:100%}" +
  ".rmc-inkl .rmc-t,.rmc-inkl .rmc-sv{color:#FEE7D1}.rmc-inkd .rmc-t,.rmc-inkd .rmc-sv{color:#4B0118}" +
  ".rmc-inkl .rmc-a{color:rgba(254,231,209,.82)}.rmc-inkd .rmc-a{color:#D56630}" +
  ".rmc-inkl .rmc-sl{color:rgba(254,231,209,.68)}.rmc-inkd .rmc-sl{color:#6E5754}" +
  ".rmc-div{background:rgba(254,231,209,.28)}" +
  ".rmc-frame{position:absolute;left:0;top:0;overflow:hidden;background:#4B0118;z-index:0}" +
  ".rmc-slide{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%;display:block;user-select:none;-webkit-user-drag:none}" +
  ".rmc-scrim{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(75,1,24,.54) 0%,rgba(75,1,24,.08) 36%,rgba(75,1,24,.08) 58%,rgba(75,1,24,.68) 100%)}" +
  ".rmc-ctl{position:absolute;inset:0;pointer-events:none}" +
  ".rmc-arrow{position:absolute;top:50%;width:28px;height:28px;margin-top:-14px;border-radius:999px;border:1px solid rgba(254,231,209,.48);background:rgba(75,1,24,.62);color:#FFFFFF;display:grid;place-items:center;cursor:pointer;padding:0;transition:background-color .22s,border-color .22s}" +
  ".rmc-arrow:hover{background:#D56630;border-color:#D56630}" +
  ".rmc-dots{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);display:flex;gap:2px}" +
  ".rmc-dot{width:14px;height:14px;padding:0;border:0;background:none;cursor:pointer;display:grid;place-items:center}" +
  ".rmc-dot::before{content:'';width:5px;height:5px;border-radius:999px;background:rgba(254,231,209,.55);transition:background-color .3s,transform .3s}" +
  ".rmc-dot[aria-current=true]::before{background:#FFFFFF;transform:scale(1.25)}" +
  ".rmc-btn{position:absolute;left:0;top:0;border:0;padding:0;border-radius:999px;cursor:pointer;font-family:var(--font-heading,'Sora',ui-sans-serif,system-ui,sans-serif);font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;line-height:1;white-space:nowrap;display:grid;place-items:center;overflow:visible;background:none;z-index:3;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:geometricPrecision}" +
  ".rmc-btn-clip{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none}" +
  ".rmc-btn-clip>.rmc-glass{position:absolute;inset:0;border-radius:inherit;background:rgba(36,4,14,.52);box-shadow:inset 0 0 0 1px rgba(254,231,209,.52)}" +
  ".rmc-btn-clip>.rmc-solid{position:absolute;inset:0;border-radius:inherit;background:#4B0118;box-shadow:inset 0 0 0 1px rgba(75,1,24,.15)}" +
  ".rmc-btn>.rmc-bl{position:absolute;inset:0;display:grid;place-items:center;z-index:2;pointer-events:none;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:geometricPrecision}.rmc-btn>.rmc-bl-l{color:#FFFFFF}.rmc-btn>.rmc-bl-d{color:#FFFFFF}" +
  ".rmc-btn:focus-visible,.rmc-arrow:focus-visible,.rmc-dot:focus-visible{outline:2px solid #D56630;outline-offset:2px}" +
  ".rmc-btnshadow{position:absolute;left:0;top:0;border-radius:999px;pointer-events:none;box-shadow:0 6px 14px -8px rgba(75,1,24,.26);z-index:2}" +
  "@container (max-width:340px){.rmc-ghost-b .rmc-foot{flex-wrap:wrap;gap:8px 10px}.rmc-ghost-b .rmc-gstats{width:100%;justify-content:space-between}.rmc-ghost-b .rmc-gbtn{flex:1 1 100%;margin-left:0}}";

type Live = {
  frame: HTMLDivElement | null;
  scrim: HTMLDivElement | null;
  ctl: HTMLDivElement | null;
  title: HTMLDivElement | null;
  author: HTMLDivElement | null;
  btn: HTMLButtonElement | null;
  btnShadow: HTMLDivElement | null;
  glass: HTMLSpanElement | null;
  solid: HTMLSpanElement | null;
  labelL: HTMLSpanElement | null;
  labelD: HTMLSpanElement | null;
  syn: HTMLParagraphElement | null;
  slides: (HTMLImageElement | null)[];
  stats: (HTMLDivElement | null)[];
  dividers: (HTMLDivElement | null)[];
};

export function ReadingMorphCard({
  title = "Workshop Title",
  author = "HODOS LAB · Cyberjaya",
  synopsis = "Hands-on technical workshop guiding students from concept to shipped outcome.",
  stats = [],
  scenes = [],
  resumeLabel = "Explore",
  onResume,
  open,
  width = "100%",
  height = "510px",
  fontHref = null,
  className,
}: ReadingMorphCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const ghostA = React.useRef<HTMLDivElement>(null);
  const ghostB = React.useRef<HTMLDivElement>(null);
  const live = React.useRef<Live>({
    frame: null,
    scrim: null,
    ctl: null,
    title: null,
    author: null,
    btn: null,
    btnShadow: null,
    glass: null,
    solid: null,
    labelL: null,
    labelD: null,
    syn: null,
    slides: [],
    stats: [],
    dividers: [],
  });
  const geo = React.useRef<Geo | null>(null);
  const anim = React.useRef({
    m: 0,
    mv: 0,
    s: 0,
    sv: 0,
    raf: 0,
    last: 0,
    reduced: false,
  });
  const target = React.useRef({ m: 0, s: 0 });

  const [hovered, setHovered] = React.useState(false);
  const [btnHovered, setBtnHovered] = React.useState(false);
  const [focusOpen, setFocusOpen] = React.useState(false);
  const [tapped, setTapped] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const isOpen = open ?? (hovered || focusOpen || tapped);
  const n = Math.max(scenes.length, 1);
  const shownStats = stats.filter((s) => !s.restOnly);

  const draw = React.useCallback(() => {
    const g = geo.current;
    const L = live.current;
    const card = cardRef.current;
    if (!g || !card) return;
    const { s } = anim.current;
    const m = seg(anim.current.m, 0, 1);
    const mf = lead(m, 1.5);
    const mt = lead(m, 2.4);
    const mb = lead(m, 3);
    const at = (p: [Box, Box], k: number) => ({
      x: lerp(p[0].x, p[1].x, k),
      y: lerp(p[0].y, p[1].y, k),
      w: lerp(p[0].w, p[1].w, k),
      h: lerp(p[0].h, p[1].h, k),
    });
    const place = (el: HTMLElement, b: Box) => {
      el.style.transform = "translate3d(" + b.x + "px," + b.y + "px,0)";
    };
    const ink = (el: HTMLElement, b: Box, fb: number) => {
      const c = inkCut(b.y, b.h, fb);
      const l = el.children[0] as HTMLElement;
      const d = el.children[1] as HTMLElement;
      if (l) l.style.clipPath = "inset(0 -40px " + c[0] + "px -40px)";
      if (d) d.style.clipPath = "inset(" + c[1] + "px -40px 0 -40px)";
    };

    const f = at(g.frame, mf);
    const fb = f.y + f.h;
    if (L.frame) {
      place(L.frame, f);
      L.frame.style.width = f.w + "px";
      L.frame.style.height = f.h + "px";
      L.frame.style.borderRadius = lerp(R_OUT + 1, R_IN, mf) + "px";
    }
    if (L.scrim) L.scrim.style.opacity = String(1 - seg(m, 0, 0.52));
    const ctl = seg(m, 0.88, 1);
    if (L.ctl) {
      L.ctl.style.opacity = String(ctl);
      L.ctl.style.pointerEvents = ctl > 0.6 ? "auto" : "none";
    }
    L.slides.forEach((img, j) => {
      if (!img) return;
      const o = ringOffset(j, s, n);
      const near = Math.abs(o) < 0.999;
      img.style.transform =
        "translate3d(" + (near ? o * f.w : 2 * f.w) + "px,0,0)";
      img.style.visibility = near ? "visible" : "hidden";
    });

    const t = at(g.title, mt);
    if (L.title) {
      place(L.title, t);
      L.title.style.width = t.w + 1 + "px";
      L.title.style.fontSize = lerp(16, 18.5, mt) + "px";
      ink(L.title, t, fb);
    }
    const a = at(g.author, mt);
    if (L.author) {
      place(L.author, a);
      L.author.style.width = a.w + 1 + "px";
      ink(L.author, a, fb);
    }
    const b = at(g.btn, mb);
    const cut = inkCut(b.y, b.h, fb);
    if (L.btn) {
      place(L.btn, b);
      L.btn.style.width = b.w + "px";
      L.btn.style.height = b.h + "px";
    }
    if (L.btnShadow) {
      place(L.btnShadow, b);
      L.btnShadow.style.width = b.w + "px";
      L.btnShadow.style.height = b.h + "px";
      L.btnShadow.style.opacity = String(cut[1] / Math.max(b.h, 1));
    }
    const top = "inset(0 0 " + cut[0] + "px 0)";
    const bottom = "inset(" + cut[1] + "px 0 0 0)";
    if (L.glass) L.glass.style.clipPath = top;
    if (L.labelL) L.labelL.style.clipPath = top;
    if (L.solid) L.solid.style.clipPath = bottom;
    if (L.labelD) L.labelD.style.clipPath = bottom;

    g.stats.forEach((p, i) => {
      const el = L.stats[i];
      if (!el) return;
      const r = at(p, m);
      place(el, r);
      el.style.opacity = String(
        stats[i] && stats[i].restOnly ? 1 - seg(m, 0, 0.25) : 1,
      );
      ink(el, r, fb);
    });
    g.dividers.forEach((d, i) => {
      const el = L.dividers[i];
      if (!el) return;
      place(el, d);
      el.style.height = d.h + "px";
      el.style.opacity = String(1 - seg(m, 0, 0.2));
    });
    const syn = seg(m, 0.82, 1);
    if (L.syn) {
      L.syn.style.transform =
        "translate3d(" +
        g.synopsis.x +
        "px," +
        (g.synopsis.y + (1 - syn) * 8) +
        "px,0)";
      L.syn.style.width = g.synopsis.w + "px";
      L.syn.style.opacity = String(syn);
    }
  }, [n, stats]);

  const measure = React.useCallback(() => {
    const card = cardRef.current;
    const A = ghostA.current;
    const B = ghostB.current;
    if (!card || !A || !B) return;
    const cr = card.getBoundingClientRect();
    const cw = card.offsetWidth || cr.width;
    const ch = card.offsetHeight || cr.height;
    // Compensate for any ancestor CSS transform scale (e.g., scroll-linked sheet morph)
    const sx = cw > 0 ? cr.width / cw : 1;
    const sy = ch > 0 ? cr.height / ch : 1;
    const r = (el: Element | null): Box => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 };
      const q = el.getBoundingClientRect();
      return {
        x: (q.left - cr.left) / sx,
        y: (q.top - cr.top) / sy,
        w: q.width / sx,
        h: q.height / sy,
      };
    };
    const q = (root: HTMLElement, sel: string) => root.querySelector(sel);
    const qa = (root: HTMLElement, sel: string) =>
      Array.prototype.slice.call(root.querySelectorAll(sel)) as Element[];
    const statsA = qa(A, ".rmc-gs").map(r);
    const statsBEls = qa(B, ".rmc-gs").map(r);
    let bi = 0;
    const pairs: [Box, Box][] = statsA.map((sa, i) => {
      if (stats[i] && stats[i].restOnly) {
        const prev = statsBEls[Math.max(bi - 1, 0)] || sa;
        const prevA = statsA[Math.max(i - 1, 0)];
        return [
          sa,
          { x: prev.x + (sa.x - prevA.x), y: prev.y, w: sa.w, h: sa.h },
        ];
      }
      const sb = statsBEls[bi++] || sa;
      return [sa, sb];
    });
    const dividers = qa(A, ".rmc-gdiv").map(r);
    geo.current = {
      frame: [
        { x: -1, y: -1, w: cw + 2, h: ch + 2 },
        r(q(B, ".rmc-gframe")),
      ],
      title: [r(q(A, ".rmc-t")), r(q(B, ".rmc-t"))],
      author: [r(q(A, ".rmc-a")), r(q(B, ".rmc-a"))],
      btn: [r(q(A, ".rmc-gbtn")), r(q(B, ".rmc-gbtn"))],
      stats: pairs,
      dividers,
      synopsis: r(q(B, ".rmc-syn")),
    };
    draw();
  }, [draw, stats]);

  const kick = React.useCallback(() => {
    const st = anim.current;
    if (st.raf) return;
    st.last = 0;
    const step = (now: number) => {
      const dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60;
      st.last = now;
      const tg = target.current;
      if (st.reduced) {
        st.m = tg.m;
        st.mv = 0;
        st.s = tg.s;
        st.sv = 0;
      } else {
        const mm = springStep(st.m, st.mv, tg.m, OMEGA, dt);
        st.m = mm[0];
        st.mv = mm[1];
        const ss = springStep(st.s, st.sv, tg.s, 7.5, dt);
        st.s = ss[0];
        st.sv = ss[1];
      }
      const settled =
        Math.abs(st.m - tg.m) < 5e-4 &&
        Math.abs(st.mv) < 5e-3 &&
        Math.abs(st.s - tg.s) < 5e-4 &&
        Math.abs(st.sv) < 5e-3;
      if (settled) {
        st.m = tg.m;
        st.mv = 0;
        st.s = tg.s;
        st.sv = 0;
      }
      draw();
      st.raf = settled ? 0 : requestAnimationFrame(step);
    };
    st.raf = requestAnimationFrame(step);
  }, [draw]);

  React.useEffect(() => {
    target.current.m = isOpen ? 1 : 0;
    kick();
  }, [isOpen, kick]);

  React.useEffect(() => {
    target.current.s = index;
    kick();
  }, [index, kick]);

  React.useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => {
      anim.current.reduced = mq.matches;
    };
    onMq();
    mq.addEventListener("change", onMq);
    if (open) {
      anim.current.m = 1;
      target.current.m = 1;
    }
    measure();
    const ro = new ResizeObserver(() => measure());
    if (cardRef.current) ro.observe(cardRef.current);
    for (const gh of [ghostA.current, ghostB.current]) {
      if (gh)
        gh.querySelectorAll(
          ".rmc-t,.rmc-a,.rmc-gbtn,.rmc-gs,.rmc-syn,.rmc-gframe",
        ).forEach((el) => ro.observe(el));
    }
    let alive = true;
    const onFonts = () => {
      if (alive) measure();
    };
    if (document.fonts && document.fonts.ready)
      document.fonts.ready.then(onFonts);
    if (document.fonts)
      document.fonts.addEventListener("loadingdone", onFonts);
    const st = anim.current;
    return () => {
      alive = false;
      ro.disconnect();
      if (document.fonts)
        document.fonts.removeEventListener("loadingdone", onFonts);
      mq.removeEventListener("change", onMq);
      if (st.raf) cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, [measure, open]);

  React.useEffect(() => {
    if (!tapped) return;
    const onDown = (e: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node))
        setTapped(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [tapped]);

  const go = (d: number) => setIndex((i) => i + d);
  const goTo = (j: number) =>
    setIndex((i) => {
      const cur = ((i % n) + n) % n;
      let d = j - cur;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return i + d;
    });
  const current = ((index % n) + n) % n;
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();

  const L = live.current;
  const statBlock = (s: ReadingStat) => (
    <>
      <span className="rmc-sv">{s.value}</span>
      <span className="rmc-sl">{s.label}</span>
    </>
  );

  return (
    <div
      ref={cardRef}
      className={"rmc-card" + (className ? " " + className : "")}
      style={{ width, height }}
      tabIndex={0}
      role="group"
      aria-roledescription="workshop card"
      aria-label={title + ", " + author}
      data-open={isOpen ? "true" : "false"}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setHovered(false);
      }}
      onPointerUp={(e) => {
        if (e.pointerType === "mouse") return;
        if ((e.target as Element).closest("button")) return;
        setTapped((v) => !v);
      }}
      onFocus={(e) => {
        let visible = false;
        try {
          visible = (e.target as Element).matches(":focus-visible");
        } catch {
          visible = true;
        }
        if (visible) setFocusOpen(true);
      }}
      onBlur={(e) => {
        if (!cardRef.current || !cardRef.current.contains(e.relatedTarget as Node))
          setFocusOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setFocusOpen(false);
          setTapped(false);
          return;
        }
        if (!isOpen) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(1);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      <style>{css}</style>
      {fontHref ? <link rel="stylesheet" href={fontHref} /> : null}
      {/* Cream reading surface fades in only when morphing open — zero corner fringes on dark backgrounds */}
      <div
        aria-hidden="true"
        className="rmc-card-bg"
        style={{ opacity: isOpen ? 1 : 0 }}
      />

      {/* Ghost A (Rest — Dark Full-Bleed Face) */}
      <div ref={ghostA} className="rmc-ghost rmc-ghost-a" aria-hidden="true">
        <div className="rmc-head">
          <div className="rmc-headtxt">
            <span className="rmc-t" style={{ fontSize: 16 }}>
              {title}
            </span>
            <span className="rmc-a">{author}</span>
          </div>
          <span className="rmc-gbtn">{resumeLabel}</span>
        </div>
        <div className="rmc-gstats">
          {stats.map((s, i) => (
            <div key={i} style={{ position: "relative" }}>
              {i > 0 ? (
                <span
                  className="rmc-gdiv"
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 2,
                    bottom: 2,
                    width: 1,
                  }}
                />
              ) : null}
              <div className="rmc-gstat">
                <span className="rmc-gs">{statBlock(s)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ghost B (Open — Warm Cream Carousel Face) */}
      <div ref={ghostB} className="rmc-ghost rmc-ghost-b" aria-hidden="true">
        <div className="rmc-gframe" />
        <div className="rmc-body">
          <span className="rmc-t" style={{ fontSize: 18.5 }}>
            {title}
          </span>
          <span className="rmc-a">{author}</span>
          <p className="rmc-syn">{synopsis}</p>
          <div className="rmc-foot">
            <div className="rmc-gstats">
              {shownStats.map((s, i) => (
                <div key={i} className="rmc-gstat">
                  <span className="rmc-gs">{statBlock(s)}</span>
                </div>
              ))}
            </div>
            <span className="rmc-gbtn">{resumeLabel}</span>
          </div>
        </div>
      </div>

      {/* Live Carousel Frame */}
      <div
        className="rmc-frame"
        ref={(el) => {
          L.frame = el;
        }}
      >
        {scenes.map((sc, j) => (
          <img
            key={sc.src + j}
            ref={(el) => {
              L.slides[j] = el;
            }}
            className="rmc-slide"
            src={sc.src}
            alt={j === current ? sc.alt : ""}
            aria-hidden={j === current ? undefined : true}
            loading={j === 0 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            style={{ maxWidth: "none", width: "100%", height: "100%" }}
          />
        ))}
        <div
          className="rmc-scrim"
          ref={(el) => {
            L.scrim = el;
          }}
        />
        {n > 1 && (
          <div
            className="rmc-ctl"
            ref={(el) => {
              L.ctl = el;
            }}
            style={{ opacity: 0 }}
          >
            <button
              type="button"
              className="rmc-arrow"
              style={{ left: 10 }}
              aria-label="Previous photo"
              onClick={() => go(-1)}
              onPointerUp={stop}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="rmc-arrow"
              style={{ right: 10 }}
              aria-label="Next photo"
              onClick={() => go(1)}
              onPointerUp={stop}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="rmc-dots">
              {scenes.map((_, j) => (
                <button
                  key={j}
                  type="button"
                  className="rmc-dot"
                  aria-label={"Show photo " + (j + 1) + " of " + n}
                  aria-current={j === current ? "true" : "false"}
                  onClick={() => goTo(j)}
                  onPointerUp={stop}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Dual-Ink Live Layers */}
      <div
        className="rmc-live rmc-ink"
        ref={(el) => {
          L.title = el;
        }}
        style={{ zIndex: 2 }}
      >
        <span className="rmc-inkl">
          <span className="rmc-t" style={{ fontSize: "inherit" }}>
            {title}
          </span>
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          <span className="rmc-t" style={{ fontSize: "inherit" }}>
            {title}
          </span>
        </span>
      </div>
      <div
        className="rmc-live rmc-ink"
        ref={(el) => {
          L.author = el;
        }}
        style={{ zIndex: 2 }}
      >
        <span className="rmc-inkl">
          <span className="rmc-a" style={{ marginTop: 0 }}>
            {author}
          </span>
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          <span className="rmc-a" style={{ marginTop: 0 }}>
            {author}
          </span>
        </span>
      </div>
      <p
        className="rmc-live rmc-syn"
        ref={(el) => {
          L.syn = el;
        }}
        style={{ margin: 0, opacity: 0, zIndex: 1 }}
      >
        {synopsis}
      </p>
      {stats.map((s, i) => (
        <div
          key={i}
          className="rmc-live rmc-ink"
          ref={(el) => {
            L.stats[i] = el;
          }}
          style={{ zIndex: 2 }}
        >
          <span className="rmc-inkl">{statBlock(s)}</span>
          <span className="rmc-inkd" aria-hidden="true">
            {statBlock(s)}
          </span>
        </div>
      ))}
      {stats.slice(1).map((_, i) => (
        <div
          key={i}
          className="rmc-live rmc-div"
          ref={(el) => {
            L.dividers[i] = el;
          }}
          style={{ width: 1, zIndex: 2 }}
          aria-hidden="true"
        />
      ))}
      <div
        className="rmc-btnshadow"
        ref={(el) => {
          L.btnShadow = el;
        }}
        aria-hidden="true"
      />
      <button
        type="button"
        className="rmc-btn"
        ref={(el) => {
          L.btn = el;
        }}
        onClick={() => {
          if (onResume) onResume();
        }}
        onPointerUp={stop}
        onMouseEnter={() => setBtnHovered(true)}
        onMouseLeave={() => setBtnHovered(false)}
      >
        {/* Clipped inner pill surface: glass + solid + rising copper dome fill */}
        <span className="rmc-btn-clip">
          <span
            className="rmc-glass"
            ref={(el) => {
              L.glass = el;
            }}
          />
          <span
            className="rmc-solid"
            ref={(el) => {
              L.solid = el;
            }}
          />
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={
              btnHovered
                ? { y: "0%", borderRadius: "0% 0% 0% 0%" }
                : { y: "105%", borderRadius: "50% 50% 0% 0%" }
            }
            transition={{ duration: 0.45, ease: [0.31, 0.88, 0.52, 1] }}
            style={{
              position: "absolute",
              inset: 0,
              background: "#D56630",
              pointerEvents: "none",
            }}
          />
        </span>

        {/* Crisp equilateral HODOS triangle bursts tucked tightly beside pill so they never collide with titles */}
        {([-1, 1] as const).map((dir) => (
          <span
            key={dir}
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "50%",
              [dir === -1 ? "left" : "right"]: -16,
              width: 16,
              height: 32,
              transform: "translateY(-50%)",
              pointerEvents: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1,
            }}
          >
            {[
              { x: 8 * dir, y: -9, rot: dir * 28, color: "#D56630", size: 7, delay: 0 },
              { x: 11 * dir, y: 0, rot: dir * 90, color: isOpen ? "#4B0118" : "#FEE7D1", size: 6.5, delay: 0.04 },
              { x: 8 * dir, y: 9, rot: dir * 145, color: "#A2432D", size: 6.5, delay: 0.08 },
            ].map((t, ti) => (
              <motion.svg
                key={ti}
                viewBox="0 0 16 14"
                fill="none"
                shapeRendering="geometricPrecision"
                style={{ width: t.size, height: t.size, position: "absolute" }}
                initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
                animate={
                  btnHovered
                    ? {
                        x: [0, t.x * 0.75, t.x],
                        y: [0, t.y * 0.75, t.y],
                        scale: [0.4, 1.05, 0],
                        opacity: [0, 1, 1, 0],
                        rotate: [0, t.rot, t.rot + 20 * dir],
                      }
                    : { x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }
                }
                transition={{
                  duration: 0.56,
                  delay: t.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <polygon points="8,1 15,13 1,13" fill={t.color} />
              </motion.svg>
            ))}
          </span>
        ))}

        <span
          className="rmc-bl rmc-bl-l"
          ref={(el) => {
            L.labelL = el;
          }}
        >
          {resumeLabel}
        </span>
        <span
          className="rmc-bl rmc-bl-d"
          ref={(el) => {
            L.labelD = el;
          }}
          aria-hidden="true"
        >
          {resumeLabel}
        </span>
      </button>
    </div>
  );
}

export default ReadingMorphCard;
