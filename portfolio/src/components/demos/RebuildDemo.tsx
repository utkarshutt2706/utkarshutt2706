'use client';

import { useEffect, useState } from 'react';

const PARTS = [
    { id: 'ui', name: 'Front end', tech: 'React' },
    { id: 'service', name: 'Service', tech: 'Kotlin' },
] as const;
type PartId = (typeof PARTS)[number]['id'];

const EDITS: { label: string; affects: PartId[] }[] = [
    { label: 'Edit the front end', affects: ['ui'] },
    { label: 'Edit the service', affects: ['service'] },
    { label: 'Edit both', affects: ['ui', 'service'] },
];
const STAGES = [
    { tool: 'Nx', job: 'Finds what changed' },
    { tool: 'Docker', job: 'Builds the image' },
    { tool: 'Tilt', job: 'Pushes the update' },
    { tool: 'Kind', job: 'Runs it on a local cluster' },
];

export default function RebuildDemo() {
    const [affects, setAffects] = useState<PartId[]>([]);
    const [stage, setStage] = useState(STAGES.length);
    const running = stage < STAGES.length;

    useEffect(() => {
        if (!running) return;
        const t = setTimeout(() => setStage(stage + 1), 850);
        return () => clearTimeout(t);
    }, [running, stage]);

    return (
        <div className='demo'>
            <p className='demo-note'>
                One repository, two apps. Change one and only that one is
                rebuilt. This shows how the tools fit together in general, not
                Anaplan’s own setup.
            </p>
            <div className='lanes'>
                <div className='lane-tools' aria-hidden='true'>
                    <span />
                    {STAGES.map(({ tool, job }) => (
                        <span key={tool}>
                            <b>{tool}</b>
                            {job}
                        </span>
                    ))}
                </div>
                {PARTS.map(({ id, name, tech }) => {
                    const on = affects.includes(id);
                    return (
                        <div key={id} className='lane' data-on={on}>
                            <span>
                                <b>{name}</b>
                                {tech}
                            </span>
                            {STAGES.map(({ tool }, i) => (
                                <i
                                    key={tool}
                                    data-state={
                                        !on || i > stage
                                            ? 'idle'
                                            : i === stage
                                              ? 'busy'
                                              : 'done'
                                    }
                                />
                            ))}
                        </div>
                    );
                })}
            </div>
            <div className='controls'>
                {EDITS.map((edit) => (
                    <button
                        key={edit.label}
                        type='button'
                        disabled={running}
                        onClick={() => {
                            setAffects(edit.affects);
                            setStage(0);
                        }}
                    >
                        {edit.label}
                    </button>
                ))}
            </div>
            <p className='lane-status' role='status'>
                {running
                    ? `${STAGES[stage].tool}: ${STAGES[stage].job.toLowerCase()}`
                    : affects.length === 1
                      ? 'Live. The other app was never touched.'
                      : affects.length === 2
                        ? 'Live. Both were rebuilt side by side.'
                        : 'Make a change to start.'}
            </p>
        </div>
    );
}
