import { ReactNode } from 'react';

/**
 * A button label with a second, filled copy on top. The stylesheet uncovers
 * the copy from the cursor outwards, so the text changes colour exactly at
 * the edge of the fill.
 */
export default function Fill({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <span className='fill' aria-hidden='true'>
                {children}
            </span>
        </>
    );
}
