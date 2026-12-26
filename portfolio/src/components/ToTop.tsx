/** Appears from the Journey section on. Opens into a label on hover or focus. */
export default function ToTop({ shown }: { shown: boolean }) {
    return (
        <a
            className='to-top'
            href='#top'
            data-shown={shown}
            aria-label='Scroll to top'
        >
            <svg viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M12 19.500V4.500M5 11.500l7-7 7 7' />
            </svg>
            <span className='to-top-label' aria-hidden='true'>
                <span>Scroll to Top</span>
            </span>
        </a>
    );
}
