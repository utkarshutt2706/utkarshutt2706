import CvButton from './CvButton';

const FACTS = [
    { name: 'Now', detail: 'Engineer III on the PAF team at Anaplan' },
    {
        name: 'Before',
        detail: 'Unthinkable Solutions, Oct 2019 – Sep 2026, with two promotions',
    },
    {
        name: 'Education',
        detail: 'B.Tech in Computer Science, AKTU, 2016 – 2020',
    },
    {
        name: 'Off screen',
        detail: 'Volleyball, table tennis, films and web series',
    },
];

export default function About() {
    return (
        <section className='about screen' id='about'>
            <div>
                <h2>I like building things other people reuse</h2>
                <p>
                    At Unthinkable Solutions I worked across the stack for
                    government, SaaS, transport and hospitality clients. A lot
                    of that became shared tools: the form engine, the
                    translation tool, the monorepo setup. At Anaplan, a shared
                    framework is the whole job.
                </p>
                <CvButton />
            </div>
            <div>
                <p className='mentored'>
                    <b>30+</b> engineers mentored along the way, in JavaScript,
                    Angular, React and Node.js
                </p>
                <dl>
                    {FACTS.map(({ name, detail }) => (
                        <div key={name}>
                            <dt>{name}</dt>
                            <dd>{detail}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
