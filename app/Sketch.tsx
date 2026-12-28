"use client";
import { Pause, Play, Shuffle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { geometry } from "./geometry";

const shapes = ["Trefoil knot", "Twisted ring", "Cinquefoil knot", "Möbius strip"];

export default function Sketch() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const angle = useRef(0.32);
  const orbit = useRef({ x: 0, y: 0 });
  const pointer = useRef({ x: 0, y: 0 });
  const tilt = useRef({ x: 0, y: 0 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(true);
  useEffect(() => setPaused(matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) {
      return;
    }
    const rings = geometry(index);
    let frame = 0,
      last = 0;
    function draw() {
      if (!el || !ctx) {
        return;
      }
      const w = el.width,
        h = el.height;
      ctx.clearRect(0, 0, w, h);
      const s = Math.sin(angle.current),
        c = Math.cos(angle.current);
      const scale = Math.min(w / 7.7, h / 7.6);
      const pitch = 0.49 + orbit.current.y - tilt.current.y * 0.55;
      const yaw = orbit.current.x + tilt.current.x * 0.75;
      const sp = Math.sin(pitch),
        cp = Math.cos(pitch);
      const sy = Math.sin(yaw),
        cy = Math.cos(yaw);
      const depth = ({ center: [x, y, z] }: (typeof rings)[number]) =>
        cy * (sp * (x * s + y * c) + cp * z) - sy * (x * c - y * s);
      rings.sort((a, b) => depth(a) - depth(b));
      ctx.fillStyle = "white";
      ctx.strokeStyle = "#244fff";
      ctx.lineWidth = scale * 0.019;
      for (const { ring } of rings) {
        ctx.beginPath();
        for (const [x, y, z] of ring) {
          const rotatedY = x * s + y * c;
          const projectedX = cy * (x * c - y * s) + sy * (sp * rotatedY + cp * z);
          ctx.lineTo(w / 2 + scale * projectedX, h / 2 + scale * (cp * rotatedY - sp * z));
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }
    let drag: { id: number; x: number; y: number } | undefined;
    function startDrag(event: PointerEvent) {
      if (!el || event.button !== 0 || drag) {
        return;
      }
      el.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }
    function rotate(event: PointerEvent) {
      if (!el || drag?.id !== event.pointerId) {
        return;
      }
      orbit.current.x += ((event.clientX - drag.x) * 2 * Math.PI) / el.clientWidth;
      orbit.current.y -= ((event.clientY - drag.y) * 2 * Math.PI) / el.clientHeight;
      drag.x = event.clientX;
      drag.y = event.clientY;
      draw();
    }
    function endDrag(event: PointerEvent) {
      if (drag?.id === event.pointerId) {
        drag = undefined;
      }
    }
    el.addEventListener("pointerdown", startDrag);
    el.addEventListener("pointermove", rotate);
    el.addEventListener("lostpointercapture", endDrag);
    function animate(now: number) {
      if (drag) {
        last = now;
        frame = requestAnimationFrame(animate);
        return;
      }
      if (now - last >= 32) {
        const dt = Math.min(now - last, 60);
        const ease = 1 - Math.exp(-dt / 145);
        tilt.current.x += (pointer.current.x - tilt.current.x) * ease;
        tilt.current.y += (pointer.current.y - tilt.current.y) * ease;
        angle.current += dt * 0.00016;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(animate);
    }
    const observer = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      el.width = el.clientWidth * ratio;
      el.height = el.clientHeight * ratio;
      draw();
    });
    observer.observe(el);
    if (!paused) {
      frame = requestAnimationFrame(animate);
    }
    return () => {
      el.removeEventListener("pointerdown", startDrag);
      el.removeEventListener("pointermove", rotate);
      el.removeEventListener("lostpointercapture", endDrag);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused, index]);
  return (
    <figure>
      <canvas
        ref={canvas}
        aria-label={shapes[index]}
        title="Drag to rotate 360°"
        onPointerMove={(event) => {
          if (event.buttons || event.pointerType === "touch") {
            return;
          }
          const rect = event.currentTarget.getBoundingClientRect();
          pointer.current = {
            x: (2 * (event.clientX - rect.left)) / rect.width - 1,
            y: (2 * (event.clientY - rect.top)) / rect.height - 1,
          };
        }}
        onPointerLeave={() => {
          pointer.current = { x: 0, y: 0 };
        }}
      />
      <figcaption>
        <button
          type="button"
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        <span aria-live="polite">
          Fig. 0{index + 1} — {shapes[index]}
        </span>
        <button type="button" aria-label="Change shape" onClick={() => setIndex((index + 1) % shapes.length)}>
          <Shuffle />
        </button>
      </figcaption>
    </figure>
  );
}
