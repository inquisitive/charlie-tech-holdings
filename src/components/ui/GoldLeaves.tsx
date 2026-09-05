import { useEffect, useRef } from "react";

/**
 * GoldLeaves — a self-authored canvas of drifting gold leaves/petals with a few
 * soft bokeh motes for depth. Leaves sway, tumble (a faked 3D flip via scaleX)
 * and drift gently downward, wrapping around the frame. Sized to its container.
 *
 * Under reduced motion it paints a single calm, static scatter and never loops.
 * The canvas is decorative (aria-hidden) and never intercepts pointer events.
 */
interface Leaf {
  x: number;
  y: number;
  len: number;
  vy: number;
  drift: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  rot: number;
  rotSpeed: number;
  flip: number;
  flipSpeed: number;
  alpha: number;
  hue: number; // 0..1 light→deep gold
  bokeh: boolean;
}

const GOLD_LIGHT = "#F0DCA0";
const GOLD_MID = "#C9A24B";
const GOLD_DEEP = "#9C7526";

export function GoldLeaves({ motionOff }: { motionOff: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let leaves: Leaf[] = [];
    let raf = 0;
    let t = 0;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const makeLeaves = () => {
      const area = w * h;
      const count = Math.round(Math.min(64, Math.max(22, area / 26000)));
      leaves = Array.from({ length: count }, () => {
        const bokeh = Math.random() < 0.22;
        return {
          x: rand(0, w),
          y: rand(0, h),
          len: bokeh ? rand(10, 26) : rand(12, 30),
          vy: rand(6, 22) / 60,
          drift: rand(-10, 10) / 60,
          swayAmp: rand(10, 46),
          swayFreq: rand(0.2, 0.7),
          swayPhase: rand(0, Math.PI * 2),
          rot: rand(0, Math.PI * 2),
          rotSpeed: rand(-0.5, 0.5) / 60,
          flip: rand(0, Math.PI * 2),
          flipSpeed: rand(0.4, 1.1) / 60,
          alpha: bokeh ? rand(0.05, 0.16) : rand(0.28, 0.72),
          hue: Math.random(),
          bokeh,
        };
      });
    };

    const resize = () => {
      w = parent.clientWidth;
      h = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!leaves.length) makeLeaves();
    };

    const goldFor = (hue: number) => (hue < 0.5 ? GOLD_LIGHT : GOLD_MID);
    const goldDeepFor = (hue: number) => (hue < 0.5 ? GOLD_MID : GOLD_DEEP);

    const drawLeaf = (lf: Leaf) => {
      const sway = Math.sin(t * lf.swayFreq + lf.swayPhase) * lf.swayAmp;
      const px = lf.x + sway;
      const py = lf.y;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(lf.rot);

      if (lf.bokeh) {
        const r = lf.len;
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
        g.addColorStop(0, GOLD_LIGHT);
        g.addColorStop(1, "rgba(201,162,75,0)");
        ctx.globalAlpha = lf.alpha;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      // faked tumble: horizontal squash via scaleX
      const flip = Math.cos(t * 0 + lf.flip);
      ctx.scale(Math.max(0.25, Math.abs(flip)), 1);

      const L = lf.len;
      const W = L * 0.52;
      const grad = ctx.createLinearGradient(0, -L / 2, 0, L / 2);
      grad.addColorStop(0, goldFor(lf.hue));
      grad.addColorStop(1, goldDeepFor(lf.hue));

      ctx.globalAlpha = lf.alpha;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -L / 2);
      ctx.quadraticCurveTo(W / 2, 0, 0, L / 2);
      ctx.quadraticCurveTo(-W / 2, 0, 0, -L / 2);
      ctx.fill();

      // subtle midrib
      ctx.globalAlpha = lf.alpha * 0.5;
      ctx.strokeStyle = "rgba(9,11,16,0.35)";
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -L / 2);
      ctx.lineTo(0, L / 2);
      ctx.stroke();

      ctx.restore();
    };

    const step = (dt: number) => {
      t += dt;
      ctx.clearRect(0, 0, w, h);
      for (const lf of leaves) {
        lf.y += lf.vy;
        lf.x += lf.drift;
        lf.rot += lf.rotSpeed;
        lf.flip += lf.flipSpeed;
        // wrap
        if (lf.y - lf.len > h) {
          lf.y = -lf.len;
          lf.x = rand(0, w);
        }
        if (lf.x < -60) lf.x = w + 40;
        if (lf.x > w + 60) lf.x = -40;
        drawLeaf(lf);
      }
    };

    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!document.hidden) step(dt);
      raf = requestAnimationFrame(loop);
    };

    resize();

    if (motionOff) {
      // one calm static frame
      t = 2;
      ctx.clearRect(0, 0, w, h);
      for (const lf of leaves) drawLeaf(lf);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [motionOff]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[5]"
    />
  );
}
