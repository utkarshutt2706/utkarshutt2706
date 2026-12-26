import { PROJECTS } from '@/data';
import Bits from './Bits';
import CvButton from './CvButton';
import Fill from './Fill';
import Socials from './Socials';

const CENTRE = [300, 330];
const RADIUS = 262;

// The five platforms sit around the portrait, clockwise from the first.
const STOPS = PROJECTS.map(({ id, name }, i) => {
    const angle = ((-164 + i * 37) * Math.PI) / 180;
    const [dx, dy] = [Math.cos(angle), Math.sin(angle)];
    return {
        id,
        name,
        x: Math.round(CENTRE[0] + dx * RADIUS),
        y: Math.round(CENTRE[1] + dy * RADIUS),
        tx: Math.round(CENTRE[0] + dx * (RADIUS + 26)),
        ty: Math.round(CENTRE[1] + dy * (RADIUS + 26) + 6),
        anchor: Math.abs(dx) < 0.3 ? 'middle' : dx < 0 ? 'end' : 'start',
    } as const;
});

export default function Hero() {
    return (
        <header className='hero screen' id='top'>
            <Bits />
            <nav aria-label='Main'>
                <a className='from-cursor' href='#journey'>Journey</a>
                <a className='from-cursor' href='#umang'>Work</a>
                <a className='from-cursor' href='#tools'>Tools</a>
                <a className='from-cursor' href='#about'>About</a>
                <a className='from-cursor' href='#contact'>Contact</a>
            </nav>
            <div className='hero-text'>
                <h1>
                    Utkarsh
                    <br />
                    Srivastava
                </h1>
                <p>
                    Full stack engineer, now at Anaplan. Since 2019 I’ve built
                    platforms that carry a lot of people: government services,
                    bus networks, enterprise software and busy restaurants.
                </p>
                <div className='actions'>
                    <a className='button from-cursor' href='#journey'>
                        <Fill>See the journey</Fill>
                    </a>
                    <CvButton />
                    <Socials show={['github', 'linkedin']} />
                </div>
            </div>
            <div className='stage'>
                <svg viewBox='0 0 600 560' role='group' aria-label='Platforms I have worked on'>
                    <linearGradient id='disc' x1='0' y1='1' x2='1' y2='0'>
                        <stop offset='0' stopColor='#2a5fae' />
                        <stop offset='1' stopColor='#8fe0dc' />
                    </linearGradient>
                    <circle className='disc' cx={CENTRE[0]} cy={CENTRE[1]} r='216' />
                    <circle
                        className='ring'
                        cx={CENTRE[0]}
                        cy={CENTRE[1]}
                        r={RADIUS}
                        pathLength={1}
                    />
                    {STOPS.map(({ id, name, x, y, tx, ty, anchor }) => (
                        <a key={id} href={`#${id}`}>
                            <circle
                                cx={x}
                                cy={y}
                                r='12'
                                style={{ fill: `var(--${id})` }}
                            />
                            <text x={tx} y={ty} textAnchor={anchor}>
                                {name}
                            </text>
                        </a>
                    ))}
                </svg>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export has no image optimiser */}
                <img
                    className='portrait'
                    src={`${process.env.NEXT_PUBLIC_BASE_PATH}/utkarsh.webp`}
                    width={488}
                    height={474}
                    alt='Utkarsh Srivastava, in glasses and a sand-coloured suit'
                    fetchPriority='high'
                />
            </div>
        </header>
    );
}
