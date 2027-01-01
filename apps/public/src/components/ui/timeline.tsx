"use client";
// Adapted from beui.dev/components/motion/timeline for HODOS LAB

import {
  animate,
  type AnimationPlaybackControls,
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useLocale, useMessages } from "@/components/ui/timeline-utils/i18n";
import {
  capturePointer,
  releasePointer,
  TOUCH_GESTURE_CLASS,
} from "@/components/ui/timeline-utils/touch";
import { cn } from "@/lib/utils";

const GLIDE_SPRING = { stiffness: 150, damping: 28, mass: 0.7 };
const FLICK_MOMENTUM = 0.3;
const MAX_FLICK_EVENTS = 4;
const DRAG_THRESHOLD = 4;
const RUBBER_BAND = 0.3;
const SIDE_SCALE = 0.94;
const SIDE_Y_OFFSET = 22;
const SIDE_DIM = 0.08;
const YEAR_PARALLAX = 0.9;
const YEAR_INSET = 0.08;
const CARD_CENTER = 0.5;
const GAP_TICKS = 5;
const GAP_TICK_SPAN = 0.7;
const TICK_SHORT = 0.13;
const TICK_TALL = 0.2;

export type TimelineEvent = {
  id: string;
  date: string | Date;
  /** Optional custom eyebrow label (e.g. "STAGE 01") instead of formatted date. */
  eyebrow?: string;
  /** Optional custom background parallax watermark (e.g. "01"). */
  watermark?: string;
  /** Visual polarity of the card artwork so overlay text always has crisp contrast. */
  theme?: "dark" | "light";
  /** Optional distinct base surface color for the card (prevents duplicate adjacent colors). */
  accentBg?: string;
  title: string;
  media?: ReactNode;
  meta?: ReactNode;
};

export const timelineMessages = {
  label: "Timeline",
  hint: "Use the left and right arrow keys to move between events.",
};

export type TimelineMessages = typeof timelineMessages;

export interface TimelineProps {
  events: TimelineEvent[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Optional external MotionValue [0 .. events.length - 1] driven directly by vertical scroll (0 React re-renders). */
  externalScroll?: MotionValue<number>;
  /** Optional callback when user clicks a card or uses arrow keys while externally controlled. */
  onSelectIndex?: (index: number) => void;
  itemWidth?: number;
  height?: number;
  years?: boolean;
  ruler?: boolean;
  cables?: boolean;
  formatDate?: (date: Date) => string;
  formatYear?: (date: Date) => string;
  "aria-label"?: string;
  labels?: Partial<TimelineMessages>;
  className?: string;
}

const MONTH = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});

function toDate(date: string | Date) {
  return typeof date === "string" ? new Date(date) : date;
}

function defaultFormatYear(date: Date) {
  return `’${String(date.getUTCFullYear()).slice(-2)}`;
}

function defaultFormatDate(date: Date) {
  return `${MONTH.format(date)} ${date.getUTCDate()} ${defaultFormatYear(date)}`;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function cardX(o: number, { step, near }: Geometry) {
  const a = Math.abs(o);
  return Math.sign(o) * (a <= 1 ? a * near : near + (a - 1) * step);
}

function cardY(o: number) {
  return SIDE_Y_OFFSET * Math.min(Math.abs(o), 1);
}

function cardScale(o: number) {
  return 1 - (1 - SIDE_SCALE) * Math.min(Math.abs(o), 1);
}

type Geometry = {
  step: number;
  cardWidth: number;
  near: number;
  halfWidth: number;
};

function TimelineCard({
  scroll,
  index,
  geometry,
  event,
  dateLabel,
  active,
  onSelect,
  onKeyDown,
  buttonRef,
}: {
  scroll: MotionValue<number>;
  index: number;
  geometry: Geometry;
  event: TimelineEvent;
  dateLabel: string;
  active: boolean;
  onSelect: (index: number) => void;
  onKeyDown: (e: ReactKeyboardEvent<HTMLButtonElement>, index: number) => void;
  buttonRef: (node: HTMLButtonElement | null) => void;
}) {
  const id = useId();
  const { cardWidth } = geometry;
  const offset = useTransform(scroll, (s) => index - s);
  const x = useTransform(offset, (o) => cardX(o, geometry));
  const y = useTransform(offset, cardY);
  const scale = useTransform(offset, cardScale);
  const rotate = useTransform(offset, (o) => clamp(o, -1.5, 1.5) * -1.4);
  const mediaScale = useTransform(
    offset,
    (o) => 1.03 + 0.06 * Math.min(Math.abs(o), 1),
  );
  const mediaX = useTransform(offset, (o) => clamp(o, -1.5, 1.5) * -12);
  const zIndex = useTransform(
    offset,
    (o) => 100 - Math.round(Math.abs(o) * 10),
  );
  const veilOpacity = useTransform(
    offset,
    (o) => SIDE_DIM * Math.min(Math.abs(o), 1),
  );

  const isLight = event.theme === "light";

  return (
    <motion.li
      data-slot="timeline-event"
      data-active={active || undefined}
      className="group/card absolute left-1/2 will-change-transform"
      style={{
        top: `${CARD_CENTER * 100}%`,
        x,
        y,
        scale,
        rotate,
        zIndex,
        width: cardWidth,
        marginLeft: -cardWidth / 2,
      }}
    >
      <div className="relative -translate-y-1/2">
        <div
          style={{
            backgroundColor:
              event.accentBg ?? (isLight ? "#EAD7C7" : "#4B0118"),
          }}
          className="relative aspect-[5/4] w-full overflow-hidden rounded-[20px] [clip-path:inset(0_round_20px)] [transform:translateZ(0)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.015]"
        >
          {/* Full-bleed card artwork with subtle scroll parallax */}
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{ scale: mediaScale, x: mediaX }}
          >
            {event.media}
          </motion.div>

          {/* Soft feathery scrim — preserves vivid card colors while keeping text legible */}
          <div
            aria-hidden="true"
            style={{
              background: isLight
                ? "linear-gradient(180deg, rgba(234,215,199,0.42) 0%, rgba(234,215,199,0) 26%, rgba(234,215,199,0) 64%, rgba(234,215,199,0.72) 100%)"
                : "linear-gradient(180deg, rgba(16,4,8,0.24) 0%, rgba(16,4,8,0) 26%, rgba(16,4,8,0) 64%, rgba(16,4,8,0.38) 100%)",
            }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Unified ReadingMorphCard typography with crisp pure white text on dark cards */}
          <div className="relative z-10 flex size-full flex-col justify-between p-5 sm:p-6">
            <div>
              <h3
                id={`${id}-title`}
                className={cn(
                  "truncate font-display text-[19px] font-bold leading-[1.18] tracking-[-0.025em] antialiased sm:text-[21px]",
                  isLight
                    ? "text-[#4B0118]"
                    : "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]",
                )}
              >
                {event.title}
              </h3>
              <p
                id={`${id}-date`}
                className={cn(
                  "mt-0.5 font-body text-[11.5px] font-medium leading-[1.3] antialiased",
                  isLight
                    ? "text-[#8F351C]"
                    : "text-white/88 drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]",
                )}
              >
                {event.eyebrow ?? dateLabel}
              </p>
            </div>

            {event.meta ? (
              <p
                className={cn(
                  "font-body text-[12.5px] font-medium leading-[1.45] antialiased sm:text-[13px]",
                  isLight
                    ? "text-[#2E0A14]"
                    : "text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]",
                )}
              >
                {event.meta}
              </p>
            ) : null}
          </div>

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-[#F5F0E7]"
            style={{ opacity: veilOpacity }}
          />
        </div>

        <button
          ref={buttonRef}
          type="button"
          tabIndex={active ? 0 : -1}
          aria-current={active ? "step" : undefined}
          aria-labelledby={`${id}-date ${id}-title`}
          onClick={() => onSelect(index)}
          onKeyDown={(e) => onKeyDown(e, index)}
          className="absolute inset-0 cursor-pointer rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#D56630]"
        />
      </div>
    </motion.li>
  );
}

const CABLE_REACH = 0.8;
const CABLE_HOLD = 1;
const CABLE_FADE = 1.6;

function Cables({
  scroll,
  index,
  geometry,
  height,
}: {
  scroll: MotionValue<number>;
  index: number;
  geometry: Geometry;
  height: number;
}) {
  const { halfWidth, cardWidth } = geometry;
  const offset = useTransform(scroll, (s) => index - s);
  const reach = (o: number) => (cardWidth / 2) * cardScale(o) * CABLE_REACH;
  const left = useTransform(
    offset,
    (o) => halfWidth + cardX(o, geometry) - reach(o),
  );
  const right = useTransform(
    offset,
    (o) => halfWidth + cardX(o, geometry) + reach(o),
  );
  const opacity = useTransform(offset, (o) =>
    clamp((CABLE_FADE - Math.abs(o)) / (CABLE_FADE - CABLE_HOLD), 0, 1),
  );
  const y = height * CARD_CENTER;
  return (
    <motion.g style={{ opacity }}>
      <motion.line x1={halfWidth} y1={0} x2={left} y2={y} />
      <motion.line x1={halfWidth} y1={0} x2={right} y2={y} />
      <motion.line x1={halfWidth} y1={height} x2={left} y2={y} />
      <motion.line x1={halfWidth} y1={height} x2={right} y2={y} />
    </motion.g>
  );
}

function YearMark({
  scroll,
  position,
  step,
  label,
  fontSize,
}: {
  scroll: MotionValue<number>;
  position: number;
  step: number;
  label: string;
  fontSize: number;
}) {
  const x = useTransform(scroll, (s) => (position - s) * step * YEAR_PARALLAX);
  return (
    <motion.div
      aria-hidden="true"
      className="absolute left-1/2"
      style={{ x, top: fontSize * YEAR_INSET }}
    >
      <span
        className="block -translate-x-1/2 font-display font-extrabold leading-none tracking-tighter text-[#4B0118]/25 tabular-nums"
        style={{ fontSize }}
      >
        {label}
      </span>
    </motion.div>
  );
}

function GapTicks({
  scroll,
  index,
  geometry,
  gap,
}: {
  scroll: MotionValue<number>;
  index: number;
  geometry: Geometry;
  gap: number;
}) {
  const { cardWidth } = geometry;
  const x = useTransform(scroll, (s) => {
    const o = index - s;
    const right = cardX(o, geometry) + (cardWidth * cardScale(o)) / 2;
    const left = cardX(o + 1, geometry) - (cardWidth * cardScale(o + 1)) / 2;
    return (right + left) / 2;
  });
  const spacing = (gap * GAP_TICK_SPAN) / (GAP_TICKS - 1);
  const middle = (GAP_TICKS - 1) / 2;
  return (
    <motion.div
      aria-hidden="true"
      className="absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center"
      style={{ x, top: `${CARD_CENTER * 100}%`, gap: spacing - 1 }}
    >
      {Array.from({ length: GAP_TICKS }, (_, i) => (
        <span
          key={i}
          className={cn(
            "block w-px rounded-full",
            i === middle ? "bg-[#D56630]" : "bg-[#4B0118]/25",
          )}
          style={{
            height: cardWidth * (i === middle ? TICK_TALL : TICK_SHORT),
          }}
        />
      ))}
    </motion.div>
  );
}

export function Timeline({
  events,
  value,
  defaultValue,
  onValueChange,
  externalScroll,
  onSelectIndex,
  itemWidth = 360,
  height = 540,
  years = true,
  ruler = true,
  cables = true,
  formatDate,
  formatYear = defaultFormatYear,
  "aria-label": ariaLabel,
  labels,
  className,
}: TimelineProps) {
  const reduce = useReducedMotion() ?? false;
  const t = useMessages("timeline", timelineMessages, labels);
  const { locale } = useLocale();

  const formatDateLabel = useMemo(() => {
    if (formatDate) return formatDate;
    if (!locale) return defaultFormatDate;
    const format = new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
      year: "2-digit",
      timeZone: "UTC",
    });
    return (date: Date) => format.format(date);
  }, [formatDate, locale]);

  const hintId = useId();
  const count = events.length;
  const last = Math.max(0, count - 1);

  const [innerValue, setInnerValue] = useState(defaultValue ?? events[0]?.id);
  const activeId = value ?? innerValue;
  const found = events.findIndex((e) => e.id === activeId);
  const activeIndex = found === -1 ? 0 : found;

  const stageRef = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stageWidth = width || 800;
  const stageHeight = stageWidth < 640 ? Math.min(height, 380) : height;
  const cardWidth = Math.min(
    itemWidth,
    stageWidth * (stageWidth < 640 ? 0.68 : 0.36),
  );
  const gap = clamp(cardWidth * 0.22, 36, 72);
  const geometry: Geometry = {
    step: cardWidth * SIDE_SCALE + gap,
    cardWidth,
    near: (cardWidth * (1 + SIDE_SCALE)) / 2 + gap,
    halfWidth: stageWidth / 2,
  };
  const { step } = geometry;

  const internalScroll = useMotionValue(activeIndex);
  const scroll = externalScroll ?? internalScroll;
  const glideRef = useRef<AnimationPlaybackControls | null>(null);
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const latest = useRef({ events, activeIndex, onValueChange, step, last });
  useLayoutEffect(() => {
    latest.current = { events, activeIndex, onValueChange, step, last };
  });

  const commit = useCallback((index: number) => {
    const { events, activeIndex, onValueChange } = latest.current;
    const event = events[index];
    if (!event || index === activeIndex) return;
    latest.current.activeIndex = index;
    setInnerValue(event.id);
    onValueChange?.(event.id);
  }, []);

  const glidingRef = useRef(false);

  useEffect(() => {
    if (externalScroll) return;
    return scroll.on("change", (v) => {
      if (glidingRef.current) return;
      commit(clamp(Math.round(v), 0, latest.current.last));
    });
  }, [externalScroll, scroll, commit]);

  const stopGlide = useCallback(() => {
    glidingRef.current = false;
    glideRef.current?.stop();
    glideRef.current = null;
  }, []);

  const glideTo = useCallback(
    (to: number, velocity = scroll.getVelocity()) => {
      stopGlide();
      commit(to);
      if (reduce) {
        scroll.set(to);
        return;
      }
      glidingRef.current = true;
      glideRef.current = animate(scroll, to, {
        type: "spring",
        ...GLIDE_SPRING,
        velocity,
        restDelta: 0.001,
        onComplete: () => {
          glidingRef.current = false;
          glideRef.current = null;
        },
      });
    },
    [scroll, stopGlide, commit, reduce],
  );

  const settle = useCallback(
    (velocity: number) => {
      const projected =
        scroll.get() +
        clamp(velocity * FLICK_MOMENTUM, -MAX_FLICK_EVENTS, MAX_FLICK_EVENTS);
      glideTo(clamp(Math.round(projected), 0, latest.current.last), velocity);
    },
    [scroll, glideTo],
  );

  const draggingRef = useRef(false);
  useEffect(() => {
    if (externalScroll) return;
    if (draggingRef.current || glidingRef.current) return;
    if (clamp(Math.round(scroll.get()), 0, last) === activeIndex) return;
    glideTo(activeIndex);
  }, [externalScroll, activeIndex, last, scroll, glideTo]);

  const select = useCallback(
    (index: number, focus = false) => {
      const target = clamp(index, 0, latest.current.last);
      if (onSelectIndex) {
        onSelectIndex(target);
      } else {
        glideTo(target);
      }
      if (focus) buttonsRef.current[target]?.focus({ preventScroll: true });
    },
    [glideTo, onSelectIndex],
  );

  const onKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
      const next =
        e.key === "ArrowRight"
          ? index + 1
          : e.key === "ArrowLeft"
            ? index - 1
            : e.key === "Home"
              ? 0
              : e.key === "End"
                ? latest.current.last
                : null;
      if (next === null) return;
      e.preventDefault();
      select(next, true);
    },
    [select],
  );

  const drag = useRef({
    id: -1,
    startX: 0,
    startScroll: 0,
    moved: false,
    lastX: 0,
    lastT: 0,
    prevX: 0,
    prevT: 0,
  });

  const onPointerDown = (e: ReactPointerEvent) => {
    if (externalScroll || e.button !== 0) return;
    stopGlide();
    const now = performance.now();
    drag.current = {
      id: e.pointerId,
      startX: e.clientX,
      startScroll: scroll.get(),
      moved: false,
      lastX: e.clientX,
      lastT: now,
      prevX: e.clientX,
      prevT: now,
    };
    draggingRef.current = true;
  };

  const onPointerMove = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!draggingRef.current || e.pointerId !== d.id) return;
    const dx = e.clientX - d.startX;
    if (!d.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      d.moved = true;
      capturePointer(e.currentTarget, e.pointerId);
    }
    const raw = d.startScroll - dx / step;
    scroll.set(
      raw < 0
        ? raw * RUBBER_BAND
        : raw > last
          ? last + (raw - last) * RUBBER_BAND
          : raw,
    );
    d.prevX = d.lastX;
    d.prevT = d.lastT;
    d.lastX = e.clientX;
    d.lastT = performance.now();
  };

  const onPointerUp = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!draggingRef.current || e.pointerId !== d.id) return;
    draggingRef.current = false;
    if (!d.moved) return;
    releasePointer(e.currentTarget, e.pointerId);
    const dt = d.lastT - d.prevT;
    const vpx = dt > 0 ? (d.lastX - d.prevX) / dt : 0;
    settle((-vpx * 1000) / step);
  };

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let settleTimer: number | undefined;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      stopGlide();
      const { step, last } = latest.current;
      scroll.set(clamp(scroll.get() + e.deltaX / step, -0.3, last + 0.3));
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(
        () =>
          glideTo(clamp(Math.round(scroll.get()), 0, latest.current.last), 0),
        140,
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(settleTimer);
    };
  }, [scroll, stopGlide, glideTo]);

  useEffect(() => stopGlide, [stopGlide]);

  const dates = useMemo(() => events.map((e) => toDate(e.date)), [events]);

  const yearMarks = useMemo(() => {
    const marks: { key: string; label: string; position: number }[] = [];
    let previous: string | null = null;
    events.forEach((event, i) => {
      const label = event.watermark ?? formatYear(dates[i]);
      if (label === previous) return;
      previous = label;
      marks.push({
        key: `${event.id}-${label}`,
        label,
        position: i,
      });
    });
    return marks;
  }, [events, dates, formatYear]);

  return (
    <section
      ref={stageRef}
      aria-label={ariaLabel ?? t("label")}
      aria-describedby={hintId}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={cn(
        "[mask-image:linear-gradient(to_right,transparent,black_2%,black_98%,transparent)]",
        "relative w-full cursor-grab touch-pan-y overscroll-x-contain [clip-path:inset(0)] active:cursor-grabbing",
        TOUCH_GESTURE_CLASS,
        className,
      )}
      style={{ height: stageHeight }}
    >
      <p id={hintId} className="sr-only">
        {t("hint")}
      </p>
      {years
        ? yearMarks.map((mark) => (
            <YearMark
              key={mark.key}
              scroll={scroll}
              position={mark.position}
              step={step}
              label={mark.label}
              fontSize={stageHeight * 0.16}
            />
          ))
        : null}
      {cables ? (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full stroke-[#4B0118]/[0.16] [mask-image:linear-gradient(to_bottom,transparent,black_6%,black_94%,transparent)]"
          fill="none"
          strokeWidth={1}
        >
          {events.map((event, i) => (
            <Cables
              key={event.id}
              scroll={scroll}
              index={i}
              geometry={geometry}
              height={stageHeight}
            />
          ))}
        </svg>
      ) : null}
      {/* Copper playhead line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 text-[#D56630]/80"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, transparent, currentColor 6%, currentColor 94%, transparent)",
        }}
      />
      {ruler
        ? events
            .slice(0, -1)
            .map((event, i) => (
              <GapTicks
                key={event.id}
                scroll={scroll}
                index={i}
                geometry={geometry}
                gap={gap}
              />
            ))
        : null}
      <ul className="absolute inset-0">
        {events.map((event, i) => (
          <TimelineCard
            key={event.id}
            scroll={scroll}
            index={i}
            geometry={geometry}
            event={event}
            dateLabel={formatDateLabel(dates[i])}
            active={i === activeIndex}
            onSelect={select}
            onKeyDown={onKeyDown}
            buttonRef={(node) => {
              buttonsRef.current[i] = node;
            }}
          />
        ))}
      </ul>
    </section>
  );
}

export default Timeline;
