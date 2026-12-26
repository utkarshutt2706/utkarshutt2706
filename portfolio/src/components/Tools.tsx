'use client';

import { ALSO_USED, ProjectId, PROJECTS, TOOLS } from '@/data';
import { useState } from 'react';

const USED_ON = new Map(
    PROJECTS.map(({ id, tech }) => [id, new Set([...tech, ...ALSO_USED[id]])]),
);

export default function Tools() {
    const [picked, setPicked] = useState<ProjectId | null>(null);
    const [hovered, setHovered] = useState<string | null>(null);
    const used = picked && USED_ON.get(picked);

    return (
        <section className='tools screen' id='tools'>
            <div className='tools-head'>
                <h2>What I build with</h2>
                <div>
                    <p id='tools-hint'>
                        Pick a platform to see which of these went into it.
                    </p>
                    <div
                        className='tools-filter'
                        data-picked={!!picked}
                        role='group'
                        aria-labelledby='tools-hint'
                    >
                        {PROJECTS.map(({ id, name }) => (
                            <button
                                key={id}
                                type='button'
                                className={`on-${id}`}
                                aria-pressed={picked === id}
                                // A picked platform stays put. Hovering a tool
                                // only points at platforms when none is picked.
                                data-dim={
                                    !picked &&
                                    !!hovered &&
                                    !USED_ON.get(id)!.has(hovered)
                                }
                                onClick={() =>
                                    setPicked(picked === id ? null : id)
                                }
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            <dl className={picked ? `on-${picked}` : undefined}>
                {TOOLS.map(({ group, tools }) => (
                    <div key={group}>
                        <dt>{group}</dt>
                        <dd>
                            <ul>
                                {tools.map((tool) => (
                                    <li
                                        key={tool}
                                        data-used={used ? used.has(tool) : undefined}
                                        onPointerEnter={(e) =>
                                            e.pointerType === 'mouse' &&
                                            setHovered(tool)
                                        }
                                        onPointerLeave={() => setHovered(null)}
                                    >
                                        {tool}
                                    </li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
