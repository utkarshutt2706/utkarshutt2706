import About from '@/components/About';
import Contact from '@/components/Contact';
import CursorOrigin from '@/components/CursorOrigin';
import Hero from '@/components/Hero';
import Project from '@/components/Project';
import Rail from '@/components/Rail';
import Timeline from '@/components/Timeline';
import Tools from '@/components/Tools';
import { PROJECTS } from '@/data';

export default function Portfolio() {
    return (
        <>
            <a className='skip' href='#umang'>
                Skip to work
            </a>
            <CursorOrigin />
            <Rail />
            <Hero />
            <main>
                <Timeline />
                {PROJECTS.map((project) => (
                    <Project key={project.id} project={project} />
                ))}
                <Tools />
                <About />
                <Contact />
            </main>
        </>
    );
}
