'use client';

import { useEffect } from 'react';

/**
 * Tells the elements marked `from-cursor` where the pointer came in or went
 * out, as `--x`. The stylesheet grows their hover effect from that point.
 */
export default function CursorOrigin() {
    useEffect(() => {
        const mark = (e: PointerEvent) => {
            const el = (e.target as Element).closest<HTMLElement>('.from-cursor');
            // Moving between the icon and the label is not coming or going.
            if (!el || el.contains(e.relatedTarget as Node | null)) return;
            const { left, width } = el.getBoundingClientRect();
            const x = Math.min(1, Math.max(0, (e.clientX - left) / width));
            el.style.setProperty('--x', `${(x * 100).toFixed(1)}%`);
        };
        addEventListener('pointerover', mark);
        addEventListener('pointerout', mark);
        return () => {
            removeEventListener('pointerover', mark);
            removeEventListener('pointerout', mark);
        };
    }, []);
    return null;
}
