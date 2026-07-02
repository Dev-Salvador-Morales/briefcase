import TagList from '@/components/TagList';
import { education } from '@/lib/data';

export default function EducationPage() {
  return (
    <div className="space-y-8 section-animate">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-accent dark:text-blue-400 mb-2">
          Formación académica
        </p>
        <h1 className="minimal-heading !mb-2">Educación</h1>
      </div>

      <article className="minimal-card relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-accent" aria-hidden="true" />

        <p className="text-xs font-semibold uppercase tracking-wider text-accent dark:text-blue-400 mb-2">
          {education.status}
        </p>
        <h3 className="text-2xl font-bold mb-1">{education.degree}</h3>
        <p className="minimal-text text-sm mb-4">{education.school}</p>

        <p className="minimal-text mb-6">{education.description}</p>

        <h4 className="font-semibold mb-3">Stack tecnológico</h4>
        <TagList items={education.technologies} />
      </article>

      <section>
        <h2 className="text-xl font-bold mb-4">Certificados y evidencias</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {education.certificates.map((cert) => (
            <div
              key={cert.title}
              className="image-placeholder h-40 p-4 text-center hover:border-accent dark:hover:border-blue-500 transition-colors cursor-pointer group"
            >
              <span className="text-2xl mb-2 group-hover:scale-110 transition-transform" aria-hidden="true">
                📄
              </span>
              <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">{cert.title}</span>
              <span className="text-xs mt-1">{cert.description}</span>
            </div>
          ))}
        </div>
        <p className="minimal-text text-sm mt-3">
          Sustituye estos placeholders con imágenes o PDFs de tus certificados en{' '}
          <code className="text-xs bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">public/</code>.
        </p>
      </section>
    </div>
  );
}
