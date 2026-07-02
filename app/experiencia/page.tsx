import ExperienceTimeline from '@/components/ExperienceTimeline';
import { experiences } from '@/lib/data';

export default function Experience() {
  return (
    <div className="space-y-8 section-animate">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-accent dark:text-blue-400 mb-2">
          Trayectoria profesional
        </p>
        <h1 className="minimal-heading !mb-2">Experiencia — Desarrollo Web</h1>
        <p className="minimal-text">
          Más de 2 años construyendo soluciones frontend y full-stack en sectores médico, bancario y
          consultoría tecnológica.
        </p>
      </div>

      <ExperienceTimeline items={experiences} />
    </div>
  );
}
