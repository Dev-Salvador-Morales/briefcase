import TagList from '@/components/TagList';
import { projects } from '@/lib/data';

export default function ProjectsPage() {
  return (
    <div className="space-y-8 section-animate">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-accent dark:text-blue-400 mb-2">
          Trabajo destacado
        </p>
        <h1 className="minimal-heading !mb-2">Proyectos</h1>
        <p className="minimal-text">
          Proyectos representativos con espacio para evidencias visuales — capturas, diagramas y
          métricas.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {projects.map((project) => (
          <article key={project.title} className="minimal-card group">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="image-placeholder w-full md:w-48 h-36 shrink-0 group-hover:border-accent dark:group-hover:border-blue-500 transition-colors">
                <span className="text-2xl" aria-hidden="true">
                  🖼️
                </span>
                <span className="text-xs mt-1 px-2 text-center">{project.evidence}</span>
              </div>

              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent dark:text-blue-400 mb-1">
                  {project.company}
                </p>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="minimal-text mb-4">{project.description}</p>
                <TagList items={project.technologies} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
