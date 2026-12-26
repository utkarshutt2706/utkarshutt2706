'use client';

import { SOCIAL_LINKS } from '@/data';
import { FormEvent, useState } from 'react';
import Socials from './Socials';

export default function Contact() {
    const [opened, setOpened] = useState(false);

    // GitHub Pages has no server, so the form hands a finished draft to the
    // visitor's own mail app instead of posting to an API.
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = String(data.get('name')).trim();
        const message = String(data.get('message')).trim();
        const subject = encodeURIComponent(`Hello from ${name}`);
        const body = encodeURIComponent(`${message}\n\n${name}`);
        window.location.href = `mailto:${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
        setOpened(true);
    };

    return (
        <section className='contact screen' id='contact'>
            <div>
                <h2>Where to next?</h2>
                <p>
                    Have a question about something here, or a problem you’d
                    like to talk through? I’d be glad to hear from you.
                </p>
                <a className='mail' href={`mailto:${SOCIAL_LINKS.email}`}>
                    {SOCIAL_LINKS.email}
                </a>
                <Socials show={['github', 'linkedin', 'instagram']} />
            </div>
            <form onSubmit={handleSubmit}>
                <label htmlFor='name'>Your name</label>
                <input
                    id='name'
                    name='name'
                    autoComplete='name'
                    required
                    pattern='.*\S.*'
                />
                <label htmlFor='message'>Your message</label>
                <textarea id='message' name='message' rows={5} required />
                <button className='button' type='submit'>
                    Write the email
                </button>
                <p role='status'>
                    {opened
                        ? `Your mail app should have opened with the draft. If it didn’t, write to ${SOCIAL_LINKS.email}.`
                        : 'This opens a draft in your mail app, ready to send.'}
                </p>
            </form>
        </section>
    );
}
