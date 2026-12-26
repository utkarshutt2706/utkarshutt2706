'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const REDIRECT_AFTER = 5;

export default function NotFound() {
    const router = useRouter();
    const [count, setCount] = useState(REDIRECT_AFTER);

    useEffect(() => {
        if (count <= 0) {
            router.push('/');
            return;
        }
        const t = setTimeout(() => setCount((c) => c - 1), 1000);
        return () => clearTimeout(t);
    }, [count, router]);

    return (
        <main className='lost'>
            <svg viewBox='0 0 600 120' aria-hidden='true'>
                <path d='M0 60H400' />
                <path className='lost-gap' d='M440 60H600' />
                <circle cx='400' cy='60' r='20' />
            </svg>
            <h1>This line doesn’t go any further</h1>
            <p>
                The page doesn’t exist or has moved. Taking you home in {count}{' '}
                {count === 1 ? 'second' : 'seconds'}.
            </p>
            <Link className='button' href='/'>
                Go home now
            </Link>
        </main>
    );
}
