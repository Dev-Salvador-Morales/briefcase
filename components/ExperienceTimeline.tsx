import type { Experience } from '@/lib/data';

type ExperienceTimelineProps = {
  items: Experience[];
};

export default function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <div className="timeline">
      {items.map((exp) => (
        <article key={`${exp.company}-${exp.period}`} className="timeline-item minimal-card !p-5 mb-6 last:mb-0">
          <div className="timeline-dot" aria-hidden="true" />

          <header className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent dark:text-blue-400 mb-1">
              {exp.period}
            </p>
            <h3 className="text-xl font-bold">
              {exp.role}{' '}
              <span className="text-zinc-400 dark:text-zinc-500 font-normal">|</span>{' '}
              {exp.company}
            </h3>
          </header>

          <div className="flex flex-wrap gap-2 mb-4">
            {exp.technologies.map((tech) => (
              <span key={tech} className="minimal-tag">
                {tech}
              </span>
            ))}
          </div>

          <ul className="space-y-3 minimal-text">
            {exp.highlights.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span className="text-accent mt-1.5 shrink-0" aria-hidden="true">
                  ▸
                </span>
                <span>
                  <strong className="text-zinc-800 dark:text-zinc-200">{item.title}</strong>
                  {' — '}
                  {item.description}
                </span>
              </li>
            ))}
          </ul>

          {exp.evidence && (
            <div className="evidence-badge">
              <span aria-hidden="true">📎</span>
              Evidencia: {exp.evidence}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
