'use client';

import { useInView } from '@/lib';
import { useEffect, useRef, useState } from 'react';

const STOPS = [
    [40, 150],
    [150, 150],
    [240, 60],
    [360, 60],
    [450, 150],
    [560, 150],
];
const ROUTE = 'M40 150H150L240 60H360L450 150H560';
const VISIBLE = 5;

interface Ticket {
    id: number;
    stop: number;
    tries: number;
    delivered: boolean;
}

interface State {
    step: number;
    tickets: Ticket[];
}

const START: State = {
    step: VISIBLE - 1,
    tickets: Array.from({ length: VISIBLE }, (_, i) => ({
        id: VISIBLE - 1 - i,
        stop: VISIBLE - i,
        tries: 1,
        delivered: true,
    })),
};

/** There and back along the route: 0 1 2 3 4 5 4 3 2 1 0 ... */
function stopAt(step: number) {
    const last = STOPS.length - 1;
    const n = step % (last * 2);
    return n > last ? last * 2 - n : n;
}

function advance({ step, tickets }: State, online: boolean): State {
    const ticket = {
        id: step + 1,
        stop: stopAt(step + 1) + 1,
        tries: 0,
        delivered: false,
    };
    return {
        step: step + 1,
        // Undelivered tickets are never dropped, however long the outage.
        tickets: [ticket, ...tickets]
            .map((t) =>
                t.delivered ? t : { ...t, tries: t.tries + 1, delivered: online },
            )
            .filter((t, i) => i < VISIBLE || !t.delivered),
    };
}

export default function RetryDemo() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref);
    const [online, setOnline] = useState(true);
    const [state, setState] = useState(START);

    useEffect(() => {
        if (!inView) return;
        const t = setInterval(() => setState((s) => advance(s, online)), 1300);
        return () => clearInterval(t);
    }, [inView, online]);

    const [x, y] = STOPS[stopAt(state.step)];
    const held = state.tickets.filter((t) => !t.delivered).length;

    return (
        <div className='demo' ref={ref}>
            <p className='demo-note'>
                A bus sends a fare event at every stop. Take the service offline
                and watch: events are held and retried, not lost.
            </p>
            <svg className='bus-route' viewBox='0 20 600 170' aria-hidden='true'>
                <path d={ROUTE} />
                {STOPS.map(([cx, cy]) => (
                    <circle key={cx} cx={cx} cy={cy} r='9' />
                ))}
                <g
                    className='bus'
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                >
                    <rect x='-30' y='-46' width='60' height='32' rx='7' />
                    <path d='M-22 -39H-6V-28H-22ZM-2 -39H14V-28H-2ZM18 -39H30V-28H18Z' />
                    <circle cx='-15' cy='-14' r='6' />
                    <circle cx='15' cy='-14' r='6' />
                </g>
            </svg>
            <ul className='tickets'>
                {state.tickets.slice(0, VISIBLE).map((t) => (
                    <li key={t.id} data-held={!t.delivered}>
                        <span>Fare event, stop {t.stop}</span>
                        <span>
                            {!t.delivered
                                ? `Held, try ${t.tries}`
                                : t.tries > 1
                                  ? `Delivered on try ${t.tries}`
                                  : 'Delivered'}
                        </span>
                    </li>
                ))}
            </ul>
            <div className='controls'>
                <button type='button' onClick={() => setOnline(!online)}>
                    {online ? 'Take the service offline' : 'Bring it back online'}
                </button>
                <span role='status'>
                    {online
                        ? 'Service online'
                        : `Service offline, ${held} held`}
                </span>
            </div>
        </div>
    );
}
