import Link from 'next/link';
import TagList from '@/components/TagList';
import { contact, interests, profile, skills } from '@/lib/data';

export default function About() {
  const allTechnologies = skills.flatMap((group) => group.items);

  return (
    <div className="flex flex-col gap-12 section-animate">
      <section className="flex flex-col md:flex-row gap-10 items-start">
        <div className="flex-1 space-y-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent dark:text-blue-400 mb-2">
              Portafolio de evidencias
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-3 text-center md:text-left leading-tight">
              {profile.name}
            </h1>
            <h2 className="text-xl minimal-text font-medium text-center md:text-left">
              {profile.title}
            </h2>
          </div>

          <p className="minimal-text text-lg">{profile.bio}</p>
          <p className="minimal-text text-sm italic border-l-4 border-accent pl-4">
            {profile.bioExtended}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/experiencia" className="btn-primary">
              Ver experiencia
            </Link>
            <Link href="/proyectos" className="btn-secondary">
              Ver proyectos
            </Link>
            <a href={contact.cvPath} className="btn-secondary" download>
              Descargar CV
            </a>
          </div>
        </div>

        <div className="w-full md:w-80 flex-shrink-0 self-start">
          <div className="image-placeholder w-full shadow-lg rounded-3xl flex flex-col items-center justify-center p-6 md:min-h-[380px]">
            <span className="text-4xl mb-4" aria-hidden="true">
              📸
            </span>
            <span className="text-sm px-4 text-center">Agrega tu fotografía profesional aquí</span>
          </div>
        </div>
      </section>

      <section className="minimal-card">
        <h3 className="text-xl font-bold mb-4">Stack tecnológico</h3>
        <TagList items={allTechnologies} />
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <div className="minimal-card w-full">
          <h3 className="text-xl font-bold mb-4">Habilidades</h3>
          <ul className="space-y-4 minimal-text">
            {skills.map((group) => (
              <li key={group.category}>
                <strong className="text-zinc-800 dark:text-zinc-200">{group.category}:</strong>{' '}
                {group.items.join(', ')}
              </li>
            ))}
          </ul>
        </div>

        <div className="minimal-card w-full">
          <h3 className="text-xl font-bold mb-4">Intereses</h3>
          <ul className="space-y-3 minimal-text">
            {interests.map((item) => (
              <li key={item.label} className="flex gap-2">
                <span aria-hidden="true">{item.icon}</span>
                <span>
                  <strong className="text-zinc-800 dark:text-zinc-200">{item.label}:</strong>{' '}
                  {item.description}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
