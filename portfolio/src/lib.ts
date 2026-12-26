'use client';

import { RefObject, useEffect, useState } from 'react';
import { SECTIONS } from './data';

/** True while the element is on screen, so demos only run when seen. */
export function useInView(ref: RefObject<Element | null>, threshold = 0.35) {
    const [inView, setInView] = useState(false);
    useEffect(() => {
        if (!ref.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold },
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [ref, threshold]);
    return inView;
}

export const prefersStill = () =>
    matchMedia('(prefers-reduced-motion: reduce)').matches;

const PAGE_LOCK = 750; // ms, about one smooth scroll
const GESTURE_GAP = 140; // ms of silence that ends a wheel gesture

/**
 * One wheel or trackpad gesture moves one section. CSS snapping alone sends a
 * single mouse-wheel notch back to where it started. Only active where the
 * stylesheet turns snapping on; touch and keyboard keep the native behaviour.
 */
export function useSectionPaging() {
    useEffect(() => {
        const root = document.documentElement;
        let lastEvent = 0;
        let lastDelta = 0;
        let lastMove = 0;
        const onWheel = (e: WheelEvent) => {
            const snapping = getComputedStyle(root).scrollSnapType !== 'none';
            const inField = (e.target as Element).closest('textarea, select');
            if (!snapping || inField || e.ctrlKey || !e.deltaY) return;
            e.preventDefault();

            // Trackpads keep sending shrinking deltas after the fingers lift.
            // Only a pause or a clear speed-up counts as a new gesture.
            const size = Math.abs(e.deltaY);
            const fresh =
                e.timeStamp - lastEvent > GESTURE_GAP ||
                size > lastDelta * 1.6 + 4;
            lastEvent = e.timeStamp;
            lastDelta = size;
            if (!fresh || e.timeStamp - lastMove < PAGE_LOCK) return;

            lastMove = e.timeStamp;
            const now = Math.round(root.scrollTop / root.clientHeight);
            const next = SECTIONS[now + Math.sign(e.deltaY)];
            if (next) document.getElementById(next.id)?.scrollIntoView();
        };
        addEventListener('wheel', onWheel, { passive: false });
        return () => removeEventListener('wheel', onWheel);
    }, []);
}
