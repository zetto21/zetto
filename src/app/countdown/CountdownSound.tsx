"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Playback = {
  context: AudioContext;
  controller: AbortController;
  blastTimer?: number;
};

// Match selected bursts from the opening fireworks sequence.
const fireworks = [
  { offset: 0, volume: 0.32, rate: 1 },
  { offset: 0.38, volume: 0.22, rate: 1.16 },
  { offset: 1, volume: 0.27, rate: 0.94 },
  { offset: 1.64, volume: 0.20, rate: 1.12 },
  { offset: 2.38, volume: 0.25, rate: 1.08 },
  { offset: 3, volume: 0.27, rate: 0.9 },
  { offset: 3.64, volume: 0.19, rate: 1.2 },
  { offset: 4.38, volume: 0.25, rate: 1.04 },
];

function stop(playback: Playback) {
  playback.controller.abort();
  window.clearTimeout(playback.blastTimer);
  void playback.context.close().catch(() => {});
}

async function loadAudio(playback: Playback, file: string) {
  const response = await fetch(`/audio/countdown/${file}`, {
    signal: playback.controller.signal,
  });
  if (!response.ok) throw new Error("Could not load countdown audio");
  return playback.context.decodeAudioData(await response.arrayBuffer());
}

function play(
  playback: Playback,
  buffer: AudioBuffer,
  { volume, loop = false, when = 0, rate = 1 }: {
    volume: number;
    loop?: boolean;
    when?: number;
    rate?: number;
  },
) {
  const { context } = playback;
  const source = context.createBufferSource();
  const gain = context.createGain();
  source.buffer = buffer;
  source.loop = loop;
  source.playbackRate.value = rate;
  if (loop) {
    gain.gain.setValueAtTime(0, context.currentTime);
    gain.gain.linearRampToValueAtTime(volume, context.currentTime + 0.6);
  } else {
    gain.gain.value = volume;
  }
  source.connect(gain).connect(context.destination);
  source.start(when);
}

export function CountdownSound({ deadline }: { deadline: number }) {
  const active = useRef<Playback | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => () => {
    if (active.current) stop(active.current);
    active.current = null;
  }, []);

  async function toggle() {
    if (active.current) {
      stop(active.current);
      active.current = null;
      setEnabled(false);
      setNotice("");
      return;
    }

    if (typeof AudioContext !== "function") {
      setNotice("이 브라우저에서는 카운트다운 소리를 재생할 수 없어요.");
      return;
    }

    setNotice("");
    const armed = Date.now() < deadline;
    const playback: Playback = { context: new AudioContext(), controller: new AbortController() };
    active.current = playback;
    setEnabled(true);

    try {
      await playback.context.resume();
      if (active.current !== playback) return;

      if (armed) {
        void loadAudio(playback, "fireworks.wav").then(buffer => {
          function playAtMidnight() {
            if (active.current !== playback) return;
            const delay = deadline - Date.now();
            if (delay > 0) {
              playback.blastTimer = window.setTimeout(playAtMidnight, Math.min(delay, 2_147_483_647));
              return;
            }

            const { currentTime } = playback.context;
            for (const burst of fireworks) {
              const secondsUntilBurst = burst.offset + delay / 1000;
              if (secondsUntilBurst < -0.2) continue;
              play(playback, buffer, {
                volume: burst.volume,
                rate: burst.rate,
                when: currentTime + Math.max(0, secondsUntilBurst),
              });
            }
          }

          playAtMidnight();
        }).catch(() => {
          if (active.current === playback) setNotice("폭죽 소리를 불러오지 못했어요.");
        });
      }

      const music = await loadAudio(playback, "night-loop.wav");
      if (active.current === playback) play(playback, music, { volume: 0.2, loop: true });
    } catch {
      if (active.current !== playback) return;
      stop(playback);
      active.current = null;
      setEnabled(false);
      setNotice("배경음악을 재생하지 못했어요.");
    }
  }

  return (
    <>
      <button type="button" onClick={toggle} aria-label="카운트다운 소리" aria-pressed={enabled}
        title={enabled ? "소리 끄기" : "소리 켜기"}>
        {enabled ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
      </button>
      <span className="sr-only" role="status">{notice}</span>
    </>
  );
}
