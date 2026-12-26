import { Project as ProjectData, ProjectId } from '@/data';
import { ComponentType } from 'react';
import LoadRace from './demos/LoadRace';
import QueueDemo from './demos/QueueDemo';
import RebuildDemo from './demos/RebuildDemo';
import RetryDemo from './demos/RetryDemo';
import TranslationTool from './demos/TranslationTool';

const DEMOS: Record<ProjectId, ComponentType> = {
    umang: TranslationTool,
    seamfix: QueueDemo,
    chalo: RetryDemo,
    restopay: LoadRace,
    anaplan: RebuildDemo,
};

export default function Project({ project }: { project: ProjectData }) {
    const Demo = DEMOS[project.id];
    return (
        <article className='project screen' id={project.id}>
            <div className='project-text'>
                <h2>{project.name}</h2>
                <p className='project-kind'>
                    {project.kind}
                    <br />
                    {project.dates}
                </p>
                <p className='project-summary'>{project.summary}</p>
                {project.figures.length > 0 && (
                <dl>
                    {project.figures.map(({ value, label }) => (
                        <div key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
                )}
                <ul>
                    {project.points.map((point) => (
                        <li key={point}>{point}</li>
                    ))}
                </ul>
                <p className='project-tech'>{project.tech.join(', ')}</p>
            </div>
            <div className={`panel on-${project.id}`}>
                <Demo />
            </div>
        </article>
    );
}
