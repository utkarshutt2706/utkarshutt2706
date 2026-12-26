'use client';

import { PROJECTS, ROLES } from '@/data';
import { Point, toPath } from '@/geometry';
import { prefersStill, useInView } from '@/lib';
import { CSSProperties, PointerEvent, useEffect, useRef, useState } from 'react';

// Horizontal position is true to time: 12 units a month from October 2019.
const START_X = 24;
const x = (month: number) => START_X + month * 12;
const LEVELS = [262, 206, 150, 94];
const END = 1240;
const BARS = 306;
const REPLAY = 3200; // ms to run through all the years
const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];

// The line climbs one level at every promotion and at the move to Anaplan.
const CLIMB: Point[] = ROLES.flatMap(({ from }, i): Point[] =>
    i === 0
        ? [[x(from), LEVELS[0]]]
        : [
              [x(from) - 22, LEVELS[i - 1]],
              [x(from) + 6, LEVELS[i]],
          ],
);
const TRACK = toPath([...CLIMB, [END, LEVELS[3]]], 12);

/** Height of the line at a horizontal position. */
function levelAt(at: number) {
    const next = CLIMB.findIndex(([px]) => px > at);
    if (next === -1) return LEVELS[3];
    if (next === 0) return LEVELS[0];
    const [[x0, y0], [x1, y1]] = [CLIMB[next - 1], CLIMB[next]];
    return y0 + ((y1 - y0) * (at - x0)) / (x1 - x0);
}

/** The career line, with a handle to drag through the years. */
export default function Climb({ now }: { now: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, 0.3);
    const [month, setMonth] = useState(0);
    const [touched, setTouched] = useState(false);

    // Plays through once by itself, until someone takes the handle.
    useEffect(() => {
        if (!inView || touched) return;
        const still = prefersStill();
        let frame = 0;
        let start = 0;
        const step = (time: number) => {
            start ||= time;
            const t = still ? 1 : Math.min(1, (time - start) / REPLAY);
            setMonth(now * (1 - (1 - t) ** 2));
            if (t < 1) frame = requestAnimationFrame(step);
            else setTouched(true);
        };
        frame = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frame);
    }, [inView, touched, now]);

    const go = (to: number) => {
        setTouched(true);
        setMonth(Math.min(now, Math.max(0, to)));
    };
    const drag = (e: PointerEvent<SVGSVGElement>) => {
        const box = e.currentTarget.getBoundingClientRect();
        go((((e.clientX - box.left) / box.width) * END - START_X) / 12);
    };

    const whole = Math.floor(month) + 9;
    const date = `${MONTHS[whole % 12]} ${2019 + Math.floor(whole / 12)}`;
    const role = ROLES.findLast(({ from }) => from <= month)!;
    const company = role === ROLES.at(-1) ? 'Anaplan' : 'Unthinkable Solutions';
    const project = PROJECTS.find(
        ({ from, to = Infinity }) => from <= month && month < to,
    );
    const at = x(month);

    return (
        <div className='climb-wrap' ref={ref}>
            <div className='journey-head'>
                <div>
                    <h2>Seven years, still climbing</h2>
                    <p>
                        Drag through them. Every step up is a promotion or a new
                        job, and the bars are the platforms I worked on at the
                        time.
                    </p>
                </div>
                <div className={`readout ${project ? `on-${project.id}` : ''}`}>
                    <b>{date}</b>
                    <p>
                        {role.title}, {company}
                    </p>
                    {project ? (
                        <a href={`#${project.id}`}>
                            {/* Anaplan is the employer, the others were client projects. */}
                            Working {project.id === 'anaplan' ? 'at' : 'on'}{' '}
                            {project.name}
                        </a>
                    ) : (
                        <span>Between platforms</span>
                    )}
                </div>
            </div>

            <div className='climb-chart'>
                <svg
                    className='climb'
                    viewBox={`0 0 ${END} 440`}
                    role='group'
                    aria-label='Career timeline from October 2019 to today'
                    onPointerDown={(e) => {
                        if ((e.target as Element).closest('a')) return;
                        e.currentTarget.setPointerCapture(e.pointerId);
                        drag(e);
                    }}
                    onPointerMove={(e) =>
                        e.currentTarget.hasPointerCapture(e.pointerId) && drag(e)
                    }
                >
                    <clipPath id='so-far'>
                        <rect width={at} height='440' />
                    </clipPath>
                    <path className='plumb' d={`M${at} ${levelAt(at)}V440`} />
                    <path className='ahead' d={TRACK} />
                    <path className='track' d={TRACK} clipPath='url(#so-far)' />

                    {ROLES.map(({ event, date, title, detail, from }, i) => {
                        const left = x(from) + (i ? 14 : 0);
                        return (
                            <g key={title} className='role' data-past={from <= month}>
                                <circle
                                    cx={x(from) + (i ? 10 : 0)}
                                    cy={LEVELS[i]}
                                    r='8'
                                />
                                <text x={left} y={LEVELS[i] - 66}>
                                    {date}
                                </text>
                                <text
                                    className='role-title'
                                    x={left}
                                    y={LEVELS[i] - 40}
                                >
                                    {title}
                                </text>
                                <text x={left} y={LEVELS[i] - 19}>
                                    {detail}
                                </text>
                                <text
                                    className='role-event'
                                    x={left}
                                    y={LEVELS[i] + 28}
                                >
                                    {event}
                                </text>
                            </g>
                        );
                    })}

                    {PROJECTS.map(({ id, name, dates, short, from, to }) => {
                        const left = x(from) + 2;
                        const bar = {
                            x: left,
                            y: BARS,
                            width: (to ? x(to) : END) - left - 2,
                            height: 50,
                            rx: 10,
                        };
                        const label = { x: left + 16, y: BARS + 33 };
                        return (
                            <a key={id} href={`#${id}`} className={`on-${id}`}>
                                <rect className='bar-ahead' {...bar} />
                                <text className='bar-name' {...label}>
                                    {name}
                                </text>
                                <g clipPath='url(#so-far)' aria-hidden='true'>
                                    <rect className='bar-past' {...bar} />
                                    <text className='bar-name past' {...label}>
                                        {name}
                                    </text>
                                </g>
                                <text x={left + 2} y={BARS + 76}>
                                    {short}
                                </text>
                                <text x={left + 2} y={BARS + 98}>
                                    {dates}
                                </text>
                            </a>
                        );
                    })}

                    <circle className='handle' cx={at} cy={levelAt(at)} r='12' />
                </svg>

                <div
                    className='years'
                    style={
                        {
                            '--start': x(0) / END,
                            '--span': (now * 12) / END,
                        } as CSSProperties
                    }
                >
                    <input
                        type='range'
                        min={0}
                        max={now}
                        step='any'
                        value={month}
                        aria-label='Move through the years'
                        aria-valuetext={`${date}, ${role.title}${project ? `, ${project.name}` : ''}`}
                        onChange={(e) => go(Number(e.target.value))}
                        onKeyDown={(e) => {
                            const by = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
                            if (!by) return;
                            e.preventDefault();
                            go(month + by);
                        }}
                    />
                    {YEARS.map((year) => (
                        <span
                            key={year}
                            style={{ left: `${(x((year - 2019) * 12 - 9) / END) * 100}%` }}
                        >
                            {year}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
