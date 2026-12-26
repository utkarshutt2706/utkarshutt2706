'use client';

import { useInView } from '@/lib';
import { useEffect, useRef } from 'react';

const CELL = 24; // px between bits
const FRAME = 1000 / 30;

/** A steady pseudo-random number from 0 to 1 for a pair of integers. */
function noise(a: number, b: number) {
    const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return n - Math.floor(n);
}

function draw(canvas: HTMLCanvasElement, seconds: number) {
    const { clientWidth: w, clientHeight: h } = canvas;
    const ratio = Math.min(2, devicePixelRatio || 1);
    if (canvas.width !== Math.round(w * ratio)) canvas.width = w * ratio;
    if (canvas.height !== Math.round(h * ratio)) canvas.height = h * ratio;
    const ctx = canvas.getContext('2d')!;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.font = '500 15px ui-monospace, Menlo, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#d5f1ff';

    for (let row = 0; row * CELL < h; row++) {
        const y = row * CELL + CELL * 0.75;
        // Each row drifts at its own pace and fades out at its own distance.
        const drift = seconds * (12 + noise(row, 1) * 16);
        const reach = w * (0.55 + noise(row, 2) * 0.45);
        const fall = 1 - y / h;
        const first = Math.floor(drift / CELL);
        for (let i = 0; i <= w / CELL + 1; i++) {
            const id = first + i; // stays with the bit as it moves left
            const x = id * CELL - drift;
            const near = 1 - (w - x) / reach;
            if (near <= 0 || noise(id, row) < 0.3) continue;
            const glow =
                0.55 + 0.45 * Math.sin(seconds * 0.9 + noise(row, id) * 40);
            ctx.globalAlpha = Math.min(1, near ** 1.4 * fall ** 0.8 * glow);
            // A bit flips now and then.
            const turn = Math.floor(seconds / 5 + noise(id, row + 9) * 7);
            ctx.fillText(noise(id + turn, row * 3) > 0.5 ? '1' : '0', x, y);
        }
    }
}

/** Bits that enter from the right edge and dissolve as they drift left. */
export default function Bits() {
    const ref = useRef<HTMLCanvasElement>(null);
    const inView = useInView(ref, 0);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas || !inView) return;
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        let frame = 0;
        let last = -FRAME;
        const loop = (now: number) => {
            if (now - last >= FRAME - 2) {
                last = now;
                draw(canvas, now / 1000);
            }
            frame = requestAnimationFrame(loop);
        };
        const redraw = () => draw(canvas, 20);
        if (still) {
            redraw();
            addEventListener('resize', redraw);
        } else {
            frame = requestAnimationFrame(loop);
        }
        return () => {
            cancelAnimationFrame(frame);
            removeEventListener('resize', redraw);
        };
    }, [inView]);

    return <canvas className='bits' ref={ref} aria-hidden='true' />;
}
