'use client';

import { SECTIONS } from '@/data';
import { useSectionPaging } from '@/lib';
import { useEffect, useRef, useState } from 'react';
import ToTop from './ToTop';

const LEG = 42;
const LAST = SECTIONS.length - 1;
const side = (i: number) => (i % 2 ? 32 : 16);
const TOP = 20;

// A winding road with a stop at every bend. Every leg has the same length, so
// distance along the road maps straight onto scroll position.
const ROAD = SECTIONS.slice(1).reduce((d, _, i) => {
    const y = TOP + i * LEG;
    return `${d}C${side(i)} ${y + LEG / 2} ${side(i + 1)} ${y + LEG / 2} ${side(i + 1)} ${y + LEG}`;
}, `M${side(0)} ${TOP}`);

/** How far through the page we are, counted in sections. */
function position() {
    const tops = SECTIONS.map(
        ({ id }) => document.getElementById(id)!.getBoundingClientRect().top,
    );
    const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
    if (scrollTop + clientHeight >= scrollHeight - 2) return LAST;
    const i = Math.max(0, tops.findLastIndex((top) => top <= 1));
    if (i === LAST) return LAST;
    return i + Math.max(0, -tops[i]) / (tops[i + 1] - tops[i]);
}

export default function Rail() {
    const ref = useRef<HTMLElement>(null);
    const [active, setActive] = useState(0);
    // Why the page is moving. After a click the pointer is already on the label,
    // so only plain scrolling needs to show one by itself.
    const [moving, setMoving] = useState<'scroll' | 'click'>();
    useSectionPaging();

    useEffect(() => {
        const rail = ref.current!;
        let timer: ReturnType<typeof setTimeout>;
        let clicked = false;
        const update = () => {
            const at = position();
            ref.current?.style.setProperty('--p', String(at / LAST));
            setActive(Math.round(at));
        };
        const onScroll = () => {
            update();
            setMoving(clicked ? 'click' : 'scroll');
            settle();
        };
        const settle = () => {
            clearTimeout(timer);
            timer = setTimeout(
                () => {
                    clicked = false;
                    setMoving(undefined);
                },
                clicked ? 300 : 1100,
            );
        };
        const onClick = () => {
            clicked = true;
            setMoving('click');
            settle();
        };
        update();
        rail.addEventListener('click', onClick);
        addEventListener('scroll', onScroll, { passive: true });
        addEventListener('resize', update);
        return () => {
            clearTimeout(timer);
            rail.removeEventListener('click', onClick);
            removeEventListener('scroll', onScroll);
            removeEventListener('resize', update);
        };
    }, []);

    return (
        <>
            <nav
                ref={ref}
                className='rail'
                aria-label='Page progress'
                data-moving={moving}
                style={{ height: LAST * LEG + TOP * 2 }}
            >
                <svg width='48' height={LAST * LEG + TOP * 2} aria-hidden='true'>
                    <path d={ROAD} />
                    <path className='travelled' d={ROAD} pathLength={1} />
                </svg>
                {SECTIONS.map(({ id, name }, i) => (
                    <a
                        key={id}
                        href={`#${id}`}
                        aria-current={i === active ? 'location' : undefined}
                        data-passed={i <= active}
                        style={{ left: side(i), top: TOP + i * LEG }}
                    >
                        <span>{name}</span>
                    </a>
                ))}
                <i
                    className='marker'
                    aria-hidden='true'
                    style={{ offsetPath: `path('${ROAD}')` }}
                />
            </nav>
            <ToTop shown={active > 0} />
        </>
    );
}
