import { PROJECTS, ROLES } from '@/data';
import Climb from './Climb';

/** Months from October 2019 to the day the site was built. */
function monthsSoFar() {
    const today = new Date();
    return (
        (today.getFullYear() - 2019) * 12 +
        today.getMonth() -
        9 +
        today.getDate() / 31
    );
}

export default function Timeline() {
    return (
        <section className='journey screen' id='journey'>
            <Climb now={monthsSoFar()} />
            <ol className='climb-tall'>
                {ROLES.map(({ event, date, title, detail, from }, i) => {
                    const until = ROLES[i + 1]?.from ?? Infinity;
                    return (
                        <li key={title}>
                            <span>
                                {event}, {date}
                            </span>
                            <strong>{title}</strong>
                            <span>{detail}</span>
                            <div>
                                {PROJECTS.filter(
                                    (p) => p.from >= from && p.from < until,
                                ).map(({ id, name, dates }) => (
                                    <a
                                        key={id}
                                        href={`#${id}`}
                                        className={`chip on-${id}`}
                                    >
                                        <b>{name}</b> {dates}
                                    </a>
                                ))}
                            </div>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}
