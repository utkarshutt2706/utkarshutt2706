export const SOCIAL_LINKS = {
    email: 'utkarshutt2706@gmail.com',
    linkedin: 'https://linkedin.com/in/utkarshutt2706',
    github: 'https://github.com/utkarshutt2706',
    instagram: 'https://www.instagram.com/utkarsh.utt',
};

/** Drop the PDF into `public/` under this name and the download buttons switch on. */
export const CV_FILE = 'Utkarsh-Srivastava-CV.pdf';

/** Names match the `tech` and `ALSO_USED` lists below, which is how the Tools section links them. */
export const TOOLS = [
    {
        group: 'Languages',
        tools: ['TypeScript', 'JavaScript', 'Kotlin', 'HTML', 'CSS'],
    },
    {
        group: 'Interface',
        tools: [
            'React',
            'Next.js',
            'Angular',
            'RxJS',
            'Ionic',
            'Lit',
            'Tailwind CSS',
            'Shadcn/ui',
        ],
    },
    {
        group: 'Services',
        tools: ['Node.js', 'NestJS', 'Express', 'RabbitMQ', 'Bull Queue'],
    },
    { group: 'Data', tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase'] },
    {
        group: 'Cloud and delivery',
        tools: [
            'Docker',
            'Kubernetes',
            'Kind',
            'Tilt',
            'AWS',
            'Nx',
            'GitHub Actions',
        ],
    },
    {
        group: 'AI',
        tools: [
            'Claude Code',
            'Codex',
            'GitHub Copilot',
            'Custom skills',
            'Custom agents',
        ],
    },
    {
        group: 'Design and testing',
        tools: ['Figma', 'Zeplin', 'Adobe XD', 'Postman'],
    },
];

export type ProjectId = 'umang' | 'seamfix' | 'chalo' | 'restopay' | 'anaplan';

export interface Project {
    id: ProjectId;
    name: string;
    kind: string;
    dates: string;
    /** A few words for the timeline. */
    short: string;
    /** Months since October 2019, for the timeline. No end means ongoing. */
    from: number;
    to?: number;
    summary: string;
    figures: { value: string; label: string }[];
    points: string[];
    tech: string[];
}

export const PROJECTS: Project[] = [
    {
        id: 'umang',
        name: 'Umang',
        kind: 'National digital governance platform, Government of India',
        dates: 'Dec 2019 – Jun 2021',
        short: 'Government services',
        from: 2,
        to: 21,
        summary:
            'I owned frontend modules for high-traffic citizen services, including DigiLocker, EPFO and Aaple Sarkar, used by millions of people nationwide.',
        figures: [
            { value: '60%', label: 'less form development and testing effort' },
            { value: '70%', label: 'lower translation cost' },
        ],
        points: [
            'Built a JSON-driven form engine with multi-page forms, dynamic validation and conditional steps. It replaced hundreds of hardcoded forms.',
            'Co-built the translation tool for 22 languages. It replaced searching for every phrase by hand in one enormous Excel sheet.',
        ],
        tech: ['Angular', 'TypeScript', 'RxJS', 'Node.js'],
    },
    {
        id: 'seamfix',
        name: 'Seamfix',
        kind: 'Enterprise SaaS platform',
        dates: 'Jul 2021 – Sep 2023',
        short: 'Enterprise SaaS',
        from: 21,
        to: 48,
        summary:
            'I led the backend end to end on a system processing thousands of records, with a focus on scalability and reliability.',
        figures: [
            { value: '40%', label: 'more data throughput from async pipelines' },
        ],
        points: [
            'Designed the Redis and Bull Queue processing architecture.',
            'Set up shared tooling in an Nx monorepo.',
            'Recognised by the client for code quality.',
        ],
        tech: [
            'NestJS',
            'Redis',
            'Bull Queue',
            'Nx',
            'PostgreSQL',
            'MongoDB',
            'React',
            'Angular',
            'Ionic',
            'Lit',
        ],
    },
    {
        id: 'chalo',
        name: 'Chalo',
        kind: 'Public transport platform',
        dates: 'Oct 2023 – Nov 2024',
        short: 'Bus networks',
        from: 48,
        to: 62,
        summary:
            'I owned backend and frontend modules for the fare collection dashboards that transport operators run their buses on.',
        figures: [
            { value: '1,000+', label: 'bus routes on the operator dashboards' },
        ],
        points: [
            'Built event-driven services on RabbitMQ, with retry mechanisms for critical workflows.',
            'Containerised with Docker and deployed on AWS.',
        ],
        tech: ['Node.js', 'RabbitMQ', 'Docker', 'AWS', 'Angular', 'PostgreSQL'],
    },
    {
        id: 'restopay',
        name: 'RestoPay',
        kind: 'Hospitality platform, with Intouch',
        dates: 'Dec 2024 – Sep 2026',
        short: 'Restaurants and hotels',
        from: 62,
        to: 83.4,
        summary:
            'One cross-platform app for the whole restaurant floor, where waiter, chef and manager each get their own workflow.',
        figures: [
            { value: '5×', label: 'faster first load' },
            { value: '30%+', label: 'better operational efficiency' },
        ],
        points: [
            'Took the first load from 10 seconds to 2 by finding slow query patterns and restructuring the Firebase data.',
            'Tuned it for tablets and low-powered devices.',
        ],
        tech: ['Angular', 'Ionic', 'Firebase', 'React', 'Node.js', 'PostgreSQL'],
    },
    {
        id: 'anaplan',
        name: 'Anaplan',
        kind: 'Platform Application Framework (PAF) team',
        dates: 'Since Sep 2026',
        short: 'Planning software',
        from: 83.5,
        summary:
            'PAF is the shared base for Anaplan’s planning applications: common patterns, reusable components and developer frameworks that other teams build on.',
        figures: [],
        points: [
            'I joined as Engineer III, working mainly on a React front end and the Kotlin service behind it.',
            'Both live in one monorepo managed with Nx.',
            'The stack runs in containers on Kubernetes, with Kind and Tilt for local development.',
        ],
        tech: ['React', 'TypeScript', 'Kotlin', 'Nx', 'Docker', 'Kubernetes', 'Tilt', 'Kind', 'AWS'],
    },
];

const EVERYWHERE = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Postman'];

/** Lit up in the Tools section, but left out of the short tech line on each project. */
export const ALSO_USED: Record<ProjectId, string[]> = {
    umang: [...EVERYWHERE, 'Express', 'Zeplin'],
    seamfix: [...EVERYWHERE, 'RxJS', 'GitHub Actions', 'Adobe XD'],
    chalo: [...EVERYWHERE, 'RxJS', 'Figma'],
    restopay: [
        ...EVERYWHERE,
        'RxJS',
        'Tailwind CSS',
        'Shadcn/ui',
        'Codex',
        'Figma',
    ],
    anaplan: [
        ...EVERYWHERE,
        'RabbitMQ',
        'MySQL',
        'Redis',
        'GitHub Actions',
        'Claude Code',
        'Custom skills',
        'Custom agents',
        'Figma',
    ],
};

/** `from` counts months since October 2019, like the projects. */
export const ROLES = [
    {
        event: 'Joined Unthinkable Solutions',
        date: 'Oct 2019',
        title: 'Junior Associate',
        detail: 'Software Engineer, 2 years',
        from: 0,
    },
    {
        event: 'Promoted',
        date: 'Oct 2021',
        title: 'Associate',
        detail: 'Software Engineer, 2 years 2 months',
        from: 24,
    },
    {
        event: 'Promoted',
        date: 'Dec 2023',
        title: 'Senior Associate',
        detail: 'Software Engineer, 2 years 9 months',
        from: 50,
    },
    {
        event: 'Joined Anaplan',
        date: '14 Sep 2026',
        title: 'Engineer III',
        detail: 'PAF team',
        from: 83.5,
    },
];

/** Every full-screen section, in scroll order. */
export const SECTIONS = [
    { id: 'top', name: 'Hello' },
    { id: 'journey', name: 'Journey' },
    ...PROJECTS.map(({ id, name }) => ({ id: id as string, name })),
    { id: 'tools', name: 'Tools' },
    { id: 'about', name: 'About' },
    { id: 'contact', name: 'Contact' },
];
