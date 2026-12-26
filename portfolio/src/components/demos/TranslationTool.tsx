'use client';

import { useEffect, useState } from 'react';

interface Phrase {
    key: string;
    en: string;
    /** What the vendor sends back, or what the database already holds. */
    hi: string;
    known?: boolean;
    similar?: { en: string; hi: string }[];
}

const PHRASES: Phrase[] = [
    { key: 'login', en: 'Log in', hi: 'लॉग इन करें', known: true },
    { key: 'submit', en: 'Submit', hi: 'जमा करें', known: true },
    {
        key: 'error',
        en: 'Oops, something went wrong',
        hi: 'ओह, कुछ गलत हो गया',
        similar: [
            { en: 'Something went wrong', hi: 'कुछ गलत हो गया' },
            {
                en: 'Something went wrong, try again',
                hi: 'कुछ गलत हो गया, फिर से कोशिश करें',
            },
        ],
    },
    { key: 'cert', en: 'Download certificate', hi: 'प्रमाणपत्र डाउनलोड करें' },
    { key: 'balance', en: 'Check your balance', hi: 'अपना बैलेंस देखें' },
];

const STEPS = ['Upload', 'Match', 'Vendor', 'Import', 'Done'];
const NOTES = [
    'A developer’s en.json has five phrases to translate. Upload it and the tool checks each one against every translation ever paid for.',
    'Exact matches are filled in. For a near match, the developer picks an existing sentence or sends it to the vendor.',
    'Only the missing phrases go out, in their own Excel sheet. The vendor is translating them.',
    'The sheet is back. Importing it saves the new phrases to the database, so nobody pays for them twice.',
    'With the same en.json uploaded again, every phrase matches and the full hi.json comes out. The other languages work the same way.',
];
const VENDOR = 'vendor';

export default function TranslationTool() {
    const [step, setStep] = useState(0);
    const [choice, setChoice] = useState('');

    const near = PHRASES.find((p) => p.similar)!;
    const reused = near.similar!.find((s) => s.en === choice);
    const toVendor = (p: Phrase) => !p.known && !(p.similar && reused);
    const missing = PHRASES.filter(toVendor).length;

    useEffect(() => {
        if (step !== 2) return;
        const t = setTimeout(() => setStep(3), 2200);
        return () => clearTimeout(t);
    }, [step]);

    const result = (p: Phrase) => {
        if (step === 0) return <em>Not checked</em>;
        if (p.known) return <span lang='hi'>{p.hi}</span>;
        if (p.similar && step === 1) {
            return (
                <select
                    aria-label={`Similar sentences for “${p.en}”`}
                    value={choice}
                    onChange={(e) => setChoice(e.target.value)}
                >
                    <option value='' disabled>
                        {p.similar.length} similar, choose one
                    </option>
                    {p.similar.map((s) => (
                        <option key={s.en}>{s.en}</option>
                    ))}
                    <option value={VENDOR}>None, send to vendor</option>
                </select>
            );
        }
        if (p.similar && reused) return <span lang='hi'>{reused.hi}</span>;
        if (step === 4) return <span lang='hi'>{p.hi}</span>;
        return <em>{step === 1 ? 'Missing' : step === 2 ? 'With vendor' : 'In the sheet'}</em>;
    };

    const state = (p: Phrase) => {
        if (step === 0) return 'idle';
        if (step === 4 || !toVendor(p)) return 'ok';
        return p.similar && step === 1 && choice === '' ? 'near' : 'missing';
    };

    const reset = () => {
        setStep(0);
        setChoice('');
    };
    const [label, action, ready] = (
        [
            ['Upload en.json', () => setStep(1), true],
            [
                choice ? `Export ${missing} missing to Excel` : 'Choose a match for “Oops…” first',
                () => setStep(2),
                choice !== '',
            ],
            ['Waiting for the vendor', reset, false],
            ['Import sheet, upload en.json again', () => setStep(4), true],
            ['Start again', reset, true],
        ] as [string, () => void, boolean][]
    )[step];

    return (
        <div className='demo'>
            <ol className='steps'>
                {STEPS.map((name, i) => (
                    <li
                        key={name}
                        data-done={i <= step}
                        aria-current={i === step ? 'step' : undefined}
                    >
                        {name}
                    </li>
                ))}
            </ol>
            <p className='demo-note tool-note' role='status'>
                {NOTES[step]}
            </p>
            <div className='sheet'>
                <div className='sheet-head'>
                    <span>en.json</span>
                    <span>hi.json</span>
                </div>
                {PHRASES.map((p) => (
                    <div key={p.key} className='sheet-row' data-state={state(p)}>
                        <span>{p.en}</span>
                        {result(p)}
                    </div>
                ))}
            </div>
            <div className='controls'>
                <button type='button' disabled={!ready} onClick={action}>
                    {label}
                </button>
                {step === 4 && (
                    <span>
                        Paid for {missing} of {PHRASES.length} phrases
                    </span>
                )}
            </div>
        </div>
    );
}
