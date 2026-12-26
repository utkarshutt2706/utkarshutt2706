import { CV_FILE } from '@/data';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Fill from './Fill';
import Icon from './Icon';

/** Checked at build time, so the button never links to a missing file. */
export default function CvButton() {
    if (!existsSync(join(process.cwd(), 'public', CV_FILE))) {
        return (
            <button className='button outline' type='button' disabled>
                <Icon name='download' /> CV coming soon
            </button>
        );
    }
    return (
        <a
            className='button outline from-cursor'
            href={`${process.env.NEXT_PUBLIC_BASE_PATH}/${CV_FILE}`}
            download
        >
            <Fill>
                <Icon name='download' /> Download CV
            </Fill>
        </a>
    );
}
