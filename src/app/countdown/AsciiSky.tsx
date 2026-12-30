"use client";

import { useEffect, useRef } from "react";
import styles from "./countdown.module.css";

type Context = CanvasRenderingContext2D;

const colors = ["#70ffcd", "#ffcf74", "#b499ff", "#83dfff", "#ffa3ae"];

// Keep each shell on the same trajectory across frames and window resizes.
function noise(seed: number) {
  const value = Math.sin(seed * 138.37 + 43) * 42637;
  return value - Math.floor(value);
}

function firework(ctx: Context, w: number, h: number, index: number, age: number, low = false) {
  if (age < -.85 || age >= 2.6) return;
  const narrow = w <= 670 && h >= w;
  const offset = .14 + .15 * noise(index * 3);
  const left = index % 2 === 0 ? offset : 1 - offset;
  const x = left * w;
  const y = (low ? .78 : .16 + noise(index * 5) * .07) * h;
  const size = Math.min(w * .22, h * .2, 225) * (low ? .6 : .77 + .32 * noise(index));
  const color = colors[Math.abs(index) % colors.length];
  ctx.fillStyle = color;

  if (age < 0) {
    for (let i = 0; i < 15; i++) {
      const t = 1 + age / .85 - i * .013;
      if (t < 0) break;
      const px = x + (left - .5) * size * (1 - t);
      const py = y + (h * .92 - y) * (1 - t) * (1 - .55 * t);
      ctx.globalAlpha = (1 - i / 15) ** 2;
      ctx.fillText(i === 0 ? "*" : ":", px, py);
    }
    return;
  }

  const life = age / 2.6;
  const glow = ctx.createRadialGradient(x, y, 0, x, y, size);
  glow.addColorStop(0, color);
  glow.addColorStop(1, color + "00");
  ctx.globalAlpha = .3 * (1 - life) ** 3;
  ctx.fillStyle = glow;
  ctx.fillRect(x - size, y - size, size * 2, size * 2);
  ctx.fillStyle = color;

  // Exponential drag spreads the sparks quickly before gravity bends their trails.
  const rays = narrow || low ? 24 : 42;
  for (let ray = 0; ray < rays; ray++) {
    const angle = (ray + .4 * noise(ray)) * 2 * Math.PI / rays;
    const speed = size * (.6 + .46 * noise(index * 89 + ray));
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;
    const light = (1 - life ** 1.6) * (.85 + .15 * Math.cos(ray * 9 + age * 12));
    for (let i = 0; i < 7; i++) {
      const t = age * (1 - i * .12);
      const distance = 1 - Math.exp(-t * 2.5);
      ctx.globalAlpha = light * (1 - i / 7);
      ctx.fillText("*+::..."[i], x + vx * distance, y + vy * distance + size * t * t * .13);
    }
  }
}

function drawSky(ctx: Context, w: number, h: number, seconds: number) {
  ctx.clearRect(0, 0, w, h);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "12px monospace";
  ctx.fillStyle = "#b3dbff";
  const count = Math.min(540, w * h / 2900);
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = .34 + .24 * Math.cos(seconds * 1.6 + i * 8);
    const y = (noise(i * 2) + seconds * (.002 + i % 5 * .001)) % 1;
    ctx.fillText(i % 13 ? "." : "+", noise(i * 2 + 1) * w, (y < 0 ? y + 1 : y) * h);
  }

  if (seconds < 0) return;

  ctx.font = w < 670 ? "10px monospace" : "13px monospace";
  // Schedule by impact time so active trails survive the change of pace at midnight.
  for (let beat = Math.max(0, Math.floor(seconds) - 3); beat <= seconds + 1; beat++) {
    const age = seconds - beat;
    firework(ctx, w, h, beat, age);
    if (beat % 3 === 0 || beat < 5) {
      firework(ctx, w, h, beat + 17, age - .38, true);
    }
    if (beat < 5) {
      firework(ctx, w, h, beat + 23, age - .16);
      firework(ctx, w, h, beat + 32, age - .64);
    }
  }
}

function drawCity(ctx: Context, w: number, h: number) {
  const ground = Math.floor(h * .8);
  const step = Math.max(3, Math.min(6, h / 28));
  ctx.font = `${step * 1.5}px monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let layer = 0; layer < 2; layer++) {
    let x = 0;
    while (x < w) {
      const seed = x + layer * 113;
      const columns = 3 + Math.floor(noise(seed) * 6);
      const rows = Math.floor((.12 + noise(seed + 1) ** 2 * .35) * ground / step);
      const roof = ground - rows * step;
      ctx.fillStyle = layer === 0 ? "#122439" : "#070f1b";
      ctx.fillRect(x, roof, columns * step, ground - roof);
      for (let col = 0; col < columns; col++) {
        const px = x + (col + .5) * step;
        for (let row = 0; row < rows; row++) {
          const light = noise(seed + col * 571 + row * 43);
          ctx.fillStyle = light > .94 ? "#eabb78" : light > .75 ? "#6296b0" : "#263f54";
          ctx.fillText(light > .75 ? ":" : ".", px, roof + (row + .5) * step);
        }
      }
      x += (columns + noise(seed + 42)) * step;
    }
  }

  const tower = ["+", "|", "|", ":", "[===]", "|###|", "===", "||", "||", "||", "||", "/||\\", "/ || \\", "/  ||  \\"];
  tower.forEach((line, i) => {
    ctx.fillStyle = i === 0 ? "#ff939d" : i < 7 ? "#99dfd2" : "#5e8ca9";
    ctx.fillText(line, w * .21, ground * (.06 + i * .058));
  });

  for (let i = 0; i < w / 2; i++) {
    const x = noise(i) * w;
    const y = noise(i + 351);
    ctx.fillStyle = noise(Math.floor(x / 16)) > .7 ? "#ffce8a" : "#72beda";
    ctx.globalAlpha = (1 - y) * .65;
    ctx.fillText(i % 3 ? "-" : "=", x, ground + y * (h - ground));
  }
}

export function AsciiSky({ deadline, paused }: { deadline: number; paused: boolean }) {
  const sky = useRef<HTMLCanvasElement>(null);
  const city = useRef<HTMLCanvasElement>(null);
  const lastScene = useRef(-11.3);

  useEffect(() => {
    const context = sky.current?.getContext("2d");
    const skyline = city.current?.getContext("2d");
    if (!context || !skyline) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number;
    let last = -Infinity;
    let width = 0;
    let height = 0;

    const animate = (now: number) => {
      if (now - last >= 1000 / 30) {
        lastScene.current = (Date.now() - deadline) / 1000;
        drawSky(context, width, height, lastScene.current);
        last = now;
      }
      frame = requestAnimationFrame(animate);
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      for (const ctx of [context, skyline]) {
        const { clientWidth, clientHeight } = ctx.canvas;
        ctx.canvas.width = Math.round(clientWidth * ratio);
        ctx.canvas.height = Math.round(clientHeight * ratio);
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      }
      width = context.canvas.clientWidth;
      height = context.canvas.clientHeight;
      drawCity(skyline, skyline.canvas.clientWidth, skyline.canvas.clientHeight);
      cancelAnimationFrame(frame);
      if (reduced.matches || paused) drawSky(context, width, height, lastScene.current);
      else frame = requestAnimationFrame(animate);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(context.canvas);
    reduced.addEventListener("change", resize);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", resize);
      cancelAnimationFrame(frame);
    };
  }, [deadline, paused]);

  return (
    <>
      <canvas className={styles.sky} ref={sky} aria-hidden="true" />
      <canvas className={styles.city} ref={city} aria-hidden="true" />
    </>
  );
}
