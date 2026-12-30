"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { CountdownPresence } from "./event";
import styles from "./countdown.module.css";

const endpoint = "/countdown/presence";
const palette = [
  "#efa681", "#f0c575", "#8bd1b1", "#93c7ee",
  "#b9a3e7", "#ef9db4", "#e6dec1", "#a7cf81",
];

export function Visitors({
  duration,
  finished,
  onCountChange,
}: {
  duration: number;
  finished: boolean;
  onCountChange: (count: number) => void;
}) {
  const [characters, setCharacters] = useState<CountdownPresence["characters"]>([]);
  const greet = useRef<(() => void) | null>(null);

  useEffect(() => {
    let id = "";
    let timer: number;
    let request: AbortController;

    async function sync(action: "join" | "greet" = "join") {
      if (!id) return;
      const activeId = id;
      window.clearTimeout(timer);
      request?.abort();
      const controller = new AbortController();
      request = controller;
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: JSON.stringify({ id: activeId, action }),
          signal: controller.signal,
        });
        if (!response.ok) return;
        const active: CountdownPresence = await response.json();
        if (id === activeId && request === controller) {
          setCharacters(active.characters);
          onCountChange(active.total);
        }
      } catch {
        // Retry at the next heartbeat.
      } finally {
        if (id === activeId && request === controller) timer = window.setTimeout(() => void sync(), 3000);
      }
    }

    function join() {
      if (id) return;
      id = Array.from(crypto.getRandomValues(new Uint8Array(16)), byte =>
        byte.toString(16).padStart(2, "0")
      ).join("");
      void sync();
    }

    function leave() {
      if (!id) return;
      const body = JSON.stringify({ id, action: "leave" });
      id = "";
      window.clearTimeout(timer);
      request?.abort();
      if (!navigator.sendBeacon(endpoint, body)) {
        void fetch(endpoint, { method: "POST", body, keepalive: true }).catch(() => {});
      }
    }

    greet.current = () => void sync("greet");
    join();
    window.addEventListener("pagehide", leave);
    window.addEventListener("pageshow", join);
    return () => {
      greet.current = null;
      window.removeEventListener("pagehide", leave);
      window.removeEventListener("pageshow", join);
      leave();
    };
  }, [onCountChange]);

  if (characters.length === 0) return null;

  return (
    <aside className={styles.visitors}>
      <button type="button" className={styles.greetingButton} onClick={() => greet.current?.()}>
        {finished ? "새해 복 보내기" : "손인사 보내기"}
      </button>
      <ul className={styles.crowd} aria-hidden="true">
        {characters.map(({ id, greeting }) => {
          const hue = parseInt(id.slice(0, 4), 16);
          const pace = 12 + hue % 10;
          const color = palette[parseInt(id.slice(4, 6), 16) % palette.length];
          const shape = parseInt(id[6], 16) % 4;
          const expression = parseInt(id[7], 16) % 4;
          const accessory = parseInt(id[8], 16) % 4;
          const walkStyle = {
            "--fur": color,
            "--walk-duration": `${pace}s`,
            "--walk-delay": `-${(hue / 65536) * pace * 2}s`,
            "--walk-direction": hue % 2 === 0 ? "alternate" : "alternate-reverse",
          } as CSSProperties;
          return (
            <motion.li
              key={id}
              data-greeting={greeting?.kind}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration }}
              style={walkStyle}
            >
              <span
                key={greeting?.at}
                className={styles.mascot}
                data-greeting={greeting?.kind}
                data-shape={shape}
                data-expression={expression}
                data-accessory={accessory}
              >
                <span className={styles.mascotBody} />
                <span className={styles.mascotEyes} />
                <span className={styles.mascotFoot} />
                <span className={styles.mascotFoot} />
                <span className={styles.mascotAccessory} />
                {greeting && (
                  <span className={styles.greetingBubble}>{greeting.kind === "bow" ? "새해 복!" : "👋"}</span>
                )}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </aside>
  );
}
