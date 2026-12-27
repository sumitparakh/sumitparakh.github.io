"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { useSignalMode } from "@/hooks/useSignalMode";

interface SignalScopeProps {
  paused?: boolean;
}

const ACCENT = "#c6f25a";
const AMBER = "#e6b34b";
const GRID = "rgba(241, 243, 235, 0.1)";

export function SignalScope({ paused = false }: SignalScopeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { effective } = useMotionPreference();
  const musicMode = useSignalMode();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const shouldAnimate = effective === "standard" && !paused;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let animating = false;
    let time = 0;
    const pointer = { x: 0.5, y: 0.45, targetX: 0.5, targetY: 0.45 };

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      context!.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(time);
    }

    function draw(t: number) {
      if (!width || !height) return;
      context!.clearRect(0, 0, width, height);

      context!.lineWidth = 1;
      context!.strokeStyle = GRID;

      for (let x = 24; x < width; x += 48) {
        context!.beginPath();
        context!.moveTo(x + 0.5, 0);
        context!.lineTo(x + 0.5, height);
        context!.stroke();
      }
      for (let y = 24; y < height; y += 36) {
        context!.beginPath();
        context!.moveTo(0, y + 0.5);
        context!.lineTo(width, y + 0.5);
        context!.stroke();
      }

      const centerY = height * 0.52;
      const amp = musicMode
        ? height * (effective === "standard" && !paused ? 0.3 : 0.26)
        : height * 0.22;
      const speed = musicMode ? 2.2 : 1.1;
      const energy = 0.45 + pointer.y * 0.45;

      if (musicMode) {
        const bars = Math.max(18, Math.floor(width / 15));
        const barWidth = width / bars;
        for (let i = 0; i < bars; i += 1) {
          const wave = Math.sin(i * 0.62 + t * speed * 1.6) * 0.5 + 0.5;
          const env = Math.sin((i / (bars - 1)) * Math.PI);
          const barHeight = Math.max(
            3,
            (wave * env * height * 0.34 + height * 0.05) * (energy + 0.3),
          );
          context!.fillStyle = i % 4 === 1 ? AMBER : ACCENT;
          context!.fillRect(
            i * barWidth + barWidth * 0.25,
            height - barHeight - 10,
            Math.max(2, barWidth * 0.5),
            barHeight,
          );
        }
      }

      const drawWave = (
        color: string,
        amplitude: number,
        frequency: number,
        phase: number,
        lineWidth: number,
      ) => {
        context!.beginPath();
        for (let x = 0; x <= width; x += 2) {
          const norm = x / width;
          const envelope = 0.55 + 0.45 * Math.sin(norm * Math.PI);
          const mouseBump = Math.exp(
            -Math.pow((norm - pointer.x) * 5.5, 2),
          );
          const value =
            Math.sin(norm * Math.PI * frequency + t * speed + phase) *
              (0.55 + mouseBump * 0.45 * energy) +
            Math.sin(norm * Math.PI * frequency * 2.3 - t * speed * 0.7) * 0.28 +
            Math.sin(norm * Math.PI * frequency * 0.35 + phase) * 0.3;
          const y = centerY + value * amplitude * envelope;
          if (x === 0) context!.moveTo(x, y);
          else context!.lineTo(x, y);
        }
        context!.strokeStyle = color;
        context!.lineWidth = lineWidth;
        context!.stroke();
      };

      drawWave(AMBER, amp * 0.72, musicMode ? 5.2 : 3.4, 1.6, 1.1);
      drawWave(ACCENT, amp, musicMode ? 7.8 : 4.6, 0, 1.6);

      if (!musicMode) {
        const markerX = pointer.x * width;
        context!.beginPath();
        context!.moveTo(markerX, 0);
        context!.lineTo(markerX, height);
        context!.strokeStyle = "rgba(198, 242, 90, 0.28)";
        context!.lineWidth = 1;
        context!.stroke();
      }
    }

    function loop(now: number) {
      if (!animating) return;
      const delta = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      time += delta;
      pointer.x += (pointer.targetX - pointer.x) * 0.07;
      pointer.y += (pointer.targetY - pointer.y) * 0.07;
      draw(time);
      frame = window.requestAnimationFrame(loop);
    }

    let lastFrame = performance.now();

    function start() {
      if (animating || !shouldAnimate || !visible) return;
      animating = true;
      lastFrame = performance.now();
      frame = window.requestAnimationFrame(loop);
    }

    function stop() {
      animating = false;
      window.cancelAnimationFrame(frame);
    }

    function handlePointerMove(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.targetX = Math.min(
        1,
        Math.max(0, (event.clientX - rect.left) / Math.max(rect.width, 1)),
      );
      pointer.targetY = Math.min(
        1,
        Math.max(0, (event.clientY - rect.top) / Math.max(rect.height, 1)),
      );
    }

    function handlePointerLeave() {
      pointer.targetX = 0.5;
      pointer.targetY = 0.45;
    }

    function handleVisibility() {
      if (document.hidden) stop();
      else start();
    }

    resize();
    if (shouldAnimate) {
      start();
    } else {
      draw(0.7);
    }

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(canvas);

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [effective, paused, musicMode]);

  return (
    <canvas
      ref={canvasRef}
      className="signal-canvas"
      aria-hidden="true"
    />
  );
}
