'use client';

import { useInView } from '@/lib';
import { useEffect, useRef, useState } from 'react';

const TICKS = 10; // ticks a worker needs for one batch
const BATCH = 40;
const TICK = 100; // ms, so a worker clears 40 records a second
const MAX_WORKERS = 48;
const LOADS = [1_000, 10_000, 100_000];

interface Worker {
    size: number; // records in hand, 0 when idle
    ticks: number;
}
const IDLE: Worker = { size: 0, ticks: 0 };
const START = {
    waiting: 2_000,
    done: 0,
    workers: [IDLE, IDLE, IDLE, IDLE] as Worker[],
};
type State = typeof START;

function tick({ waiting, done, workers }: State): State {
    const next = workers.map(({ size, ticks }) => {
        if (size && ticks < TICKS) return { size, ticks: ticks + 1 };
        done += size;
        const taken = Math.min(BATCH, waiting);
        waiting -= taken;
        return { size: taken, ticks: taken ? 1 : 0 };
    });
    return { waiting, done, workers: next };
}

function resize(s: State, by: number): State {
    if (by > 0) {
        const added = Array<Worker>(Math.min(by, MAX_WORKERS - s.workers.length));
        return { ...s, workers: [...s.workers, ...added.fill(IDLE)] };
    }
    // Removed workers hand their unfinished batch back to the queue.
    const keep = Math.max(1, s.workers.length + by);
    const returned = s.workers.slice(keep).reduce((n, w) => n + w.size, 0);
    return {
        ...s,
        waiting: s.waiting + returned,
        workers: s.workers.slice(0, keep),
    };
}

/** Fills the canvas with one square per record, or per group once they get tiny. */
function draw(canvas: HTMLCanvasElement, count: number) {
    const { clientWidth: w, clientHeight: h } = canvas;
    const ratio = devicePixelRatio || 1;
    const room = (s: number) => Math.floor(w / s) * Math.floor(h / s);
    let size = 16;
    while (size > 4 && room(size) < count) size--;
    const perSquare = Math.max(1, Math.ceil(count / Math.max(1, room(size))));
    const squares = Math.ceil(count / perSquare);

    // Most ticks of a huge queue look the same, so skip those.
    const picture = [w, h, ratio, size, squares].join();
    if (canvas.dataset.picture === picture) return;
    canvas.dataset.picture = picture;

    canvas.width = w * ratio;
    canvas.height = h * ratio;
    const ctx = canvas.getContext('2d')!;
    ctx.scale(ratio, ratio);
    ctx.fillStyle = getComputedStyle(canvas).color;
    const columns = Math.floor(w / size);
    const side = size - (size > 6 ? 2 : 1);
    for (let i = 0; i < squares; i++) {
        ctx.fillRect(
            (i % columns) * size,
            Math.floor(i / columns) * size,
            side,
            side,
        );
    }
}

const format = (n: number) => n.toLocaleString('en-US');
const duration = (s: number) =>
    s < 120 ? `${Math.max(1, s)} seconds` : `${format(Math.round(s / 60))} minutes`;

export default function QueueDemo() {
    const ref = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const inView = useInView(ref);
    const [state, setState] = useState(START);
    const { waiting, done, workers } = state;
    const busy = waiting > 0 || workers.some((w) => w.size > 0);
    const seconds = Math.ceil(waiting / (workers.length * BATCH));

    useEffect(() => {
        if (!inView || !busy) return;
        const t = setInterval(() => setState(tick), TICK);
        return () => clearInterval(t);
    }, [inView, busy]);

    useEffect(() => {
        if (!canvas.current) return;
        const el = canvas.current;
        const redraw = () => draw(el, waiting);
        redraw();
        addEventListener('resize', redraw);
        return () => removeEventListener('resize', redraw);
    }, [waiting]);

    return (
        <div className='demo' ref={ref}>
            <p className='demo-note'>
                A queue you can load up as far as you like. Records wait their
                turn, and adding workers clears them faster.
            </p>
            <div className='queue'>
                <h3>
                    Waiting <b>{format(waiting)}</b>
                </h3>
                <h3>
                    Workers <b>{workers.length}</b>
                </h3>
                <h3>
                    Done <b>{format(done)}</b>
                </h3>
            </div>
            <canvas className='jobs' ref={canvas} aria-hidden='true' />
            <p className='queue-time'>
                {busy
                    ? `About ${duration(seconds)} to clear`
                    : 'All clear. Add some more.'}
            </p>
            <div className='workers' aria-hidden='true'>
                {workers.map(({ ticks }, i) => (
                    <i key={i}>
                        <span style={{ transform: `scaleX(${ticks / TICKS})` }} />
                    </i>
                ))}
            </div>
            <div className='controls' role='group' aria-label='Add records'>
                {LOADS.map((n) => (
                    <button
                        key={n}
                        type='button'
                        onClick={() =>
                            setState((s) => ({ ...s, waiting: s.waiting + n }))
                        }
                    >
                        +{format(n)} records
                    </button>
                ))}
            </div>
            <div className='controls' role='group' aria-label='Change workers'>
                <button
                    type='button'
                    disabled={workers.length >= MAX_WORKERS}
                    onClick={() => setState((s) => resize(s, 4))}
                >
                    Add 4 workers
                </button>
                <button
                    type='button'
                    disabled={workers.length <= 1}
                    onClick={() => setState((s) => resize(s, -4))}
                >
                    Remove 4
                </button>
            </div>
        </div>
    );
}
