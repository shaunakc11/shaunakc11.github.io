"use client";

import { useEffect, useRef, useState } from "react";

// Internal resolution. Same as the original Wolfenstein 3D, scaled up with nearest-neighbour.
const W = 320;
const H = 200;
const FOV_PLANE = 0.66;
const RADIUS = 0.2;

// 0 = empty, 1..3 = wall types
const MAP_SRC = [
  "1111111111111111",
  "1......1.......1",
  "1......1..2.2..1",
  "1..3...........1",
  "1......1..2.2..1",
  "1......1.......1",
  "11.11111111.1111",
  "1..............1",
  "1..2...3...2...1",
  "1..............1",
  "1..2...3...2...1",
  "1..............1",
  "1111.11111.11111",
  "1.......1......1",
  "1...3...1......1",
  "1111111111111111",
];
const MAP = MAP_SRC.map((row) => Array.from(row, (c) => (c === "." ? 0 : Number(c))));
const MAP_H = MAP.length;
const MAP_W = MAP[0].length;

type RGB = [number, number, number];
type Palette = {
  ceil: RGB;
  floor: RGB;
  fog: RGB;
  walls: RGB[];
  mm: RGB;
};

function hexToRgb(hex: string, fallback: RGB): RGB {
  const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function readPalette(): Palette {
  const cs = getComputedStyle(document.documentElement);
  const v = (name: string, fb: RGB) => hexToRgb(cs.getPropertyValue(name), fb);
  return {
    ceil: v("--rc-ceil", [233, 232, 227]),
    floor: v("--rc-floor", [214, 212, 205]),
    fog: v("--rc-fog", [241, 240, 236]),
    walls: [v("--rc-w1", [125, 135, 148]), v("--rc-w2", [168, 144, 124]), v("--rc-w3", [139, 154, 134])],
    mm: v("--rc-mm", [24, 24, 27]),
  };
}

const rgb = (c: RGB, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

function isWall(x: number, y: number) {
  const mx = Math.floor(x);
  const my = Math.floor(y);
  if (mx < 0 || my < 0 || mx >= MAP_W || my >= MAP_H) return true;
  return MAP[my][mx] !== 0;
}

// DDA ray cast. With a non-normalised (dir + plane * camX) ray this returns the
// perpendicular distance, which is what avoids the fisheye effect.
function cast(px: number, py: number, rdx: number, rdy: number) {
  let mapX = Math.floor(px);
  let mapY = Math.floor(py);
  const ddx = rdx === 0 ? 1e30 : Math.abs(1 / rdx);
  const ddy = rdy === 0 ? 1e30 : Math.abs(1 / rdy);
  const stepX = rdx < 0 ? -1 : 1;
  const stepY = rdy < 0 ? -1 : 1;
  let sdx = rdx < 0 ? (px - mapX) * ddx : (mapX + 1 - px) * ddx;
  let sdy = rdy < 0 ? (py - mapY) * ddy : (mapY + 1 - py) * ddy;
  let side = 0;
  for (let i = 0; i < 64; i++) {
    if (sdx < sdy) {
      sdx += ddx;
      mapX += stepX;
      side = 0;
    } else {
      sdy += ddy;
      mapY += stepY;
      side = 1;
    }
    if (mapX < 0 || mapY < 0 || mapX >= MAP_W || mapY >= MAP_H) break;
    const t = MAP[mapY][mapX];
    if (t > 0) {
      return { dist: side === 0 ? sdx - ddx : sdy - ddy, side, type: t };
    }
  }
  return { dist: 32, side, type: 1 };
}

const KEYS = new Set(["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", "q", "e", " "]);

export function Raycaster() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const player = { x: 1.6, y: 7.5, a: 0.06 };
    const keys = new Set<string>();
    const rayHits = new Float32Array(W);
    let palette = readPalette();
    let bgGrad: { ceil: CanvasGradient; floor: CanvasGradient } | null = null;
    let raf = 0;
    let last = 0;
    let t = 0;
    let visible = true;
    let hasFocus = false;
    let turning = 0;

    const buildGradients = () => {
      const ceil = ctx.createLinearGradient(0, 0, 0, H / 2);
      ceil.addColorStop(0, rgb(palette.ceil));
      ceil.addColorStop(1, rgb(palette.fog));
      const floor = ctx.createLinearGradient(0, H / 2, 0, H);
      floor.addColorStop(0, rgb(palette.fog));
      floor.addColorStop(1, rgb(palette.floor));
      bgGrad = { ceil, floor };
    };
    buildGradients();

    const render = () => {
      const dx = Math.cos(player.a);
      const dy = Math.sin(player.a);
      const plx = -dy * FOV_PLANE;
      const ply = dx * FOV_PLANE;

      ctx.fillStyle = bgGrad!.ceil;
      ctx.fillRect(0, 0, W, H / 2);
      ctx.fillStyle = bgGrad!.floor;
      ctx.fillRect(0, H / 2, W, H / 2);

      for (let x = 0; x < W; x++) {
        const camX = (2 * x) / W - 1;
        const hit = cast(player.x, player.y, dx + plx * camX, dy + ply * camX);
        const dist = Math.max(hit.dist, 0.0001);
        rayHits[x] = dist;
        const lineH = Math.min(H * 4, H / dist);
        const top = Math.floor((H - lineH) / 2);
        let c = palette.walls[(hit.type - 1) % palette.walls.length];
        if (hit.side === 1) c = [c[0] * 0.78, c[1] * 0.78, c[2] * 0.78];
        c = mix(c, palette.fog, Math.min(1, dist / 14) * 0.85);
        ctx.fillStyle = rgb(c);
        ctx.fillRect(x, top, 1, Math.ceil(lineH));
      }

      // Minimap with the ray fan, like the one in Raycore.
      const s = 3;
      const ox = 6;
      const oy = 6;
      ctx.fillStyle = rgb(palette.fog, 0.85);
      ctx.fillRect(ox - 2, oy - 2, MAP_W * s + 4, MAP_H * s + 4);
      ctx.fillStyle = rgb(palette.mm, 0.55);
      for (let y = 0; y < MAP_H; y++) {
        for (let x = 0; x < MAP_W; x++) {
          if (MAP[y][x]) ctx.fillRect(ox + x * s, oy + y * s, s, s);
        }
      }
      ctx.strokeStyle = rgb(palette.mm, 0.22);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < W; x += 16) {
        const camX = (2 * x) / W - 1;
        const rx = dx + plx * camX;
        const ry = dy + ply * camX;
        ctx.moveTo(ox + player.x * s, oy + player.y * s);
        ctx.lineTo(ox + (player.x + rx * rayHits[x]) * s, oy + (player.y + ry * rayHits[x]) * s);
      }
      ctx.stroke();
      ctx.fillStyle = rgb(palette.mm);
      ctx.fillRect(Math.round(ox + player.x * s) - 1, Math.round(oy + player.y * s) - 1, 2, 2);
    };

    const tryMove = (mx: number, my: number) => {
      const nx = player.x + mx;
      const ny = player.y + my;
      if (!isWall(nx + Math.sign(mx) * RADIUS, player.y)) player.x = nx;
      if (!isWall(player.x, ny + Math.sign(my) * RADIUS)) player.y = ny;
    };

    const probe = (a: number) => cast(player.x, player.y, Math.cos(a), Math.sin(a)).dist;

    const update = (dt: number) => {
      t += dt;
      if (hasFocus) {
        const fwd = (keys.has("w") || keys.has("arrowup") ? 1 : 0) - (keys.has("s") || keys.has("arrowdown") ? 1 : 0);
        const rot = (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0);
        const strafe = (keys.has("e") ? 1 : 0) - (keys.has("q") ? 1 : 0);
        player.a += rot * 2.4 * dt;
        const sp = 2.6 * dt;
        const cx = Math.cos(player.a);
        const cy = Math.sin(player.a);
        tryMove((cx * fwd - cy * strafe) * sp, (cy * fwd + cx * strafe) * sp);
        return;
      }
      // Wander: walk forward, drift a little, turn towards open space near walls.
      const ahead = probe(player.a);
      if (turning === 0 && ahead < 1.4) {
        turning = probe(player.a - 0.9) > probe(player.a + 0.9) ? -1 : 1;
      } else if (turning !== 0 && ahead > 2.6) {
        turning = 0;
      }
      if (turning !== 0) {
        player.a += turning * 1.1 * dt;
        tryMove(Math.cos(player.a) * 0.25 * dt, Math.sin(player.a) * 0.25 * dt);
      } else {
        player.a += Math.sin(t * 0.35) * 0.22 * dt;
        tryMove(Math.cos(player.a) * 0.9 * dt, Math.sin(player.a) * 0.9 * dt);
      }
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      update(dt);
      render();
      schedule();
    };

    const shouldRun = () => visible && !document.hidden && (hasFocus || !reduced.matches);

    function schedule() {
      if (shouldRun()) {
        if (!raf) raf = requestAnimationFrame(frame);
      } else {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
      }
    }

    render();
    schedule();

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      schedule();
    });
    io.observe(canvas);

    const onVisibility = () => schedule();
    document.addEventListener("visibilitychange", onVisibility);

    const onMotionChange = () => {
      render();
      schedule();
    };
    reduced.addEventListener?.("change", onMotionChange);

    // Re-read colours when the theme class flips.
    const mo = new MutationObserver(() => {
      palette = readPalette();
      buildGradients();
      render();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "escape") {
        canvas.blur();
        return;
      }
      if (KEYS.has(k)) {
        e.preventDefault();
        keys.add(k);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase());
    const onFocus = () => {
      hasFocus = true;
      setFocused(true);
      schedule();
    };
    const onBlur = () => {
      hasFocus = false;
      keys.clear();
      setFocused(false);
      schedule();
    };
    canvas.addEventListener("keydown", onKeyDown);
    canvas.addEventListener("keyup", onKeyUp);
    canvas.addEventListener("focus", onFocus);
    canvas.addEventListener("blur", onBlur);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener?.("change", onMotionChange);
      canvas.removeEventListener("keydown", onKeyDown);
      canvas.removeEventListener("keyup", onKeyUp);
      canvas.removeEventListener("focus", onFocus);
      canvas.removeEventListener("blur", onBlur);
    };
  }, []);

  return (
    <div className="flex flex-col">
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        tabIndex={0}
        onMouseDown={(e) => e.currentTarget.focus()}
        aria-label="Raycaster demo. Click or focus it, then walk with the arrow keys or WASD. Press Escape to leave."
        className={`pixelated block aspect-[8/5] w-full cursor-pointer bg-cell-alt outline-none transition-shadow ${focused ? "shadow-[inset_0_0_0_1px_var(--ink)]" : ""}`}
      />
    </div>
  );
}
