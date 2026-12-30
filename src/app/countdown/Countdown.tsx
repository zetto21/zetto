"use client";

import { ArrowLeft, Pause, Play } from "lucide-react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Visitors } from "./Visitors";
import { AsciiSky } from "./AsciiSky";
import styles from "./countdown.module.css";

const digits: Record<string, string[]> = {
  "0": [
    " ##### ",
    "##   ##",
    "##   ##",
    "##   ##",
    "##   ##",
    "##   ##",
    "##   ##",
    "##   ##",
    " ##### ",
  ],
  "1": [
    "   ##  ",
    "  ###  ",
    " ####  ",
    "   ##  ",
    "   ##  ",
    "   ##  ",
    "   ##  ",
    "   ##  ",
    " ######",
  ],
  "2": [
    " ##### ",
    "##   ##",
    "     ##",
    "     ##",
    "   ### ",
    "  ##   ",
    " ##    ",
    "##     ",
    "#######",
  ],
  "3": [
    "###### ",
    "     ##",
    "     ##",
    "     ##",
    "  #### ",
    "     ##",
    "     ##",
    "     ##",
    "###### ",
  ],
  "4": [
    "    ## ",
    "   ### ",
    "  #### ",
    " ## ## ",
    "##  ## ",
    "##  ## ",
    "#######",
    "    ## ",
    "    ## ",
  ],
  "5": [
    "#######",
    "##     ",
    "##     ",
    "##     ",
    "###### ",
    "     ##",
    "     ##",
    "##   ##",
    " ##### ",
  ],
  "6": [
    " ##### ",
    "##     ",
    "##     ",
    "##     ",
    "###### ",
    "##   ##",
    "##   ##",
    "##   ##",
    " ##### ",
  ],
  "7": [
    "#######",
    "     ##",
    "     ##",
    "    ## ",
    "   ##  ",
    "  ##   ",
    "  ##   ",
    "  ##   ",
    "  ##   ",
  ],
  "8": [
    " ##### ",
    "##   ##",
    "##   ##",
    "##   ##",
    " ##### ",
    "##   ##",
    "##   ##",
    "##   ##",
    " ##### ",
  ],
  "9": [
    " ##### ",
    "##   ##",
    "##   ##",
    "##   ##",
    " ######",
    "     ##",
    "     ##",
    "     ##",
    " ##### ",
  ],
  "-": Array.from({ length: 9 }, (_, row) => row === 4 ? " ##### " : "       "),
};

const units = [
  { label: "일", duration: 86400, cycle: Infinity },
  { label: "시간", duration: 3600, cycle: 24 },
  { label: "분", duration: 60, cycle: 60 },
  { label: "초", duration: 1, cycle: 60 },
];

const koreaTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Seoul",
  timeStyle: "medium",
});

function NumberArt({ value }: { value: string }) {
  return (
    <span className={styles.number} aria-hidden="true">
      {Array.from(value, (digit, index) => (
        <span className={styles.digit} key={index + digit}>
          {digits[digit].join("\n")}
        </span>
      ))}
    </span>
  );
}

export function Countdown({ target, previewTime }: { target: string; previewTime?: number }) {
  const [now, setNow] = useState(previewTime);
  const [visitorCount, setVisitorCount] = useState<number>();
  const [paused, setPaused] = useState(previewTime !== undefined);
  const reducedMotion = useReducedMotion();
  const deadline = Date.parse(target);
  const year = target.slice(0, 4);

  useEffect(() => {
    if (previewTime !== undefined) return;

    let timeout: number;
    function update() {
      clearTimeout(timeout);
      const now = Date.now();
      setNow(now);
      timeout = window.setTimeout(update, 1000 - now % 1000);
    }

    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", update);
    };
  }, [previewTime]);

  const remaining = now === undefined ? null : Math.max(0, Math.ceil((deadline - now) / 1000));
  const showDays = remaining === null || remaining >= units[0].duration;
  const currentTime = now === undefined ? "--:--:--" : koreaTime.format(now);
  const hour = Number(currentTime.slice(0, 2));
  const scene = hour >= 6 && hour < 11 ? "morning"
    : hour >= 11 && hour < 17 ? "day"
    : hour >= 17 && hour < 20 ? "evening"
    : "night";
  const layoutDuration = paused || reducedMotion ? 0 : 0.35;
  const finished = remaining === 0;
  const finale = remaining !== null && remaining <= 10;
  const motionLabel = paused ? "애니메이션 재생" : "애니메이션 일시 정지";

  return (
    <main className={styles.page} data-paused={paused} data-finished={finished} data-scene={scene}>
      <AsciiSky deadline={deadline} paused={paused} />
      <header className={styles.topbar}>
        <Link href="/"><ArrowLeft size={17} aria-hidden /> 포트폴리오</Link>
        {visitorCount !== undefined && (
          <span className={styles.visitorCount}>접속 중 {visitorCount}명</span>
        )}
        <span className={styles.clock}>
          {currentTime} <span>KST</span>
        </span>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={motionLabel} title={motionLabel}>
          {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
        </button>
      </header>

      <section className={styles.stage} aria-labelledby="countdown-title">
        <h1 id="countdown-title" aria-live="polite">
          <span aria-hidden="true">&gt;</span>
          {finished ? "새해 복 많이 받으세요!" : `${year} 새해 카운트다운`}
        </h1>
        {finale ? (
          <div className={styles.finale} role="timer">
            <span className="sr-only">{finished ? year + "년" : remaining + "초"}</span>
            <NumberArt value={finished ? year : String(remaining)} />
          </div>
        ) : (
          <motion.dl
            layout="position"
            transition={{ duration: layoutDuration }}
            className={styles.timer}
            data-show-days={showDays}
            aria-label="남은 시간"
          >
            <AnimatePresence initial={false} mode="popLayout">
              {units.slice(showDays ? 0 : 1).map(({ label, duration, cycle }) => {
                const value = remaining === null ? "--" : String(
                  Math.floor(remaining / duration) % cycle
                ).padStart(2, "0");
                return (
                  <motion.div
                    layout="position"
                    key={label}
                    className={styles.unit}
                    exit={{ opacity: 0 }}
                    transition={{ duration: layoutDuration }}
                  >
                    <dt>{label}</dt>
                    <dd>
                      <span className="sr-only">{value}</span>
                      <NumberArt value={value} />
                    </dd>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.dl>
        )}
        <time className={styles.target} dateTime={target}>
          {target.slice(0, 10)} {target.slice(11, 19)} KST
        </time>
      </section>
      {previewTime === undefined && <Visitors duration={layoutDuration} onCountChange={setVisitorCount} />}
    </main>
  );
}
