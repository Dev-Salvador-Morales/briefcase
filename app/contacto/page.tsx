import { contact, profile } from '@/lib/data';

export default function ContactPage() {
  return (
    <div className="space-y-8 section-animate">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-accent dark:text-blue-400 mb-2">
          Hablemos
        </p>
        <h1 className="minimal-heading !mb-2">Contacto</h1>
        <p className="minimal-text">
          ¿Interesado en colaborar o conocer más sobre mi trabajo? Contáctame por cualquiera de
          estos medios.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="minimal-card space-y-4">
          <h3 className="text-xl font-bold">Información de contacto</h3>
          <ul className="space-y-3 minimal-text">
            <li>
              <strong className="text-zinc-800 dark:text-zinc-200">Nombre:</strong> {profile.name}
            </li>
            <li>
              <strong className="text-zinc-800 dark:text-zinc-200">Email:</strong>{' '}
              <a href={`mailto:${contact.email}`} className="text-accent hover:underline">
                {contact.email}
              </a>
            </li>
            <li>
              <strong className="text-zinc-800 dark:text-zinc-200">LinkedIn:</strong>{' '}
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Ver perfil
              </a>
            </li>
            <li>
              <strong className="text-zinc-800 dark:text-zinc-200">GitHub:</strong>{' '}
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Ver repositorios
              </a>
            </li>
          </ul>
        </div>

        <div className="minimal-card flex flex-col justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold mb-2">Currículum</h3>
            <p className="minimal-text text-sm">
              Descarga mi CV en PDF con el detalle completo de experiencia, educación y habilidades.
            </p>
          </div>
          <a href={contact.cvPath} className="btn-primary w-full text-center" download>
            Descargar CV en PDF
          </a>
        </div>
      </div>

      <p className="minimal-text text-sm text-center">
        Actualiza email, LinkedIn y GitHub en{' '}
        <code className="text-xs bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">lib/data.ts</code>
      </p>
    </div>
  );
}
