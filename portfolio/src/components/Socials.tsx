import { SOCIAL_LINKS } from '@/data';
import Icon from './Icon';

const NAMES = {
    github: 'GitHub',
    linkedin: 'LinkedIn',
    instagram: 'Instagram',
} as const;

export default function Socials({ show }: { show: (keyof typeof NAMES)[] }) {
    return (
        <div className='socials'>
            {show.map((key) => (
                <a
                    key={key}
                    href={SOCIAL_LINKS[key]}
                    aria-label={NAMES[key]}
                    title={NAMES[key]}
                >
                    <Icon name={key} />
                </a>
            ))}
        </div>
    );
}
