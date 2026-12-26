'use client';

import { useInView } from '@/lib';
import { useEffect, useRef, useState } from 'react';

const RUNS = [
    { name: 'Before', seconds: 10 },
    { name: 'After', seconds: 2 },
];
const LONGEST = 10;
const MENU = [
    { dish: 'Paneer tikka', price: 280 },
    { dish: 'Masala dosa', price: 160 },
    { dish: 'Veg biryani', price: 240 },
    { dish: 'Gulab jamun', price: 90 },
];

export default function LoadRace() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref);
    const [run, setRun] = useState(0);
    const [elapsed, setElapsed] = useState(0);
    const finished = elapsed >= LONGEST;

    useEffect(() => {
        if (!inView || finished) return;
        let last = performance.now();
        const t = setInterval(() => {
            const now = performance.now();
            const passed = (now - last) / 1000;
            last = now;
            setElapsed((e) => Math.min(LONGEST, e + passed));
        }, 100);
        return () => clearInterval(t);
    }, [inView, finished, run]);

    return (
        <div className='demo' ref={ref}>
            <p className='demo-note'>
                Opening the restaurant’s menu for the first time, before and after, replayed in real time.
                Yes, ten seconds is this long.
            </p>
            <div className='race'>
                {RUNS.map(({ name, seconds }) => {
                    const ready = elapsed >= seconds;
                    return (
                        <div className='tablet' key={name} data-ready={ready}>
                            <h3>
                                {name}
                                <b>{Math.min(elapsed, seconds).toFixed(1)} s</b>
                            </h3>
                            <div className='bar' aria-hidden='true'>
                                <span
                                    style={{
                                        transform: `scaleX(${Math.min(1, elapsed / seconds)})`,
                                    }}
                                />
                            </div>
                            <ul>
                                {MENU.map(({ dish, price }) => (
                                    <li key={dish}>
                                        <span>{ready ? dish : 'Loading'}</span>
                                        {ready && <span>₹{price}</span>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
            <div className='controls'>
                <button
                    type='button'
                    onClick={() => {
                        setElapsed(0);
                        setRun(run + 1);
                    }}
                >
                    Start again
                </button>
            </div>
        </div>
    );
}
