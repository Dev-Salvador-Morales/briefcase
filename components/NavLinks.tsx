'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Quién Soy' },
  { href: '/experiencia', label: 'Experiencia' },
  { href: '/educacion', label: 'Estudios' },
  { href: '/proyectos', label: 'Proyectos' },
  { href: '/contacto', label: 'Contacto' },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
      {links.map(({ href, label }) => {
        const isActive = pathname === href;
        return (
          <li key={href}>
            <Link
              href={href}
              className={`transition-colors hover:text-zinc-900 dark:hover:text-white ${
                isActive
                  ? 'text-accent dark:text-blue-400 font-semibold border-b-2 border-accent pb-0.5'
                  : ''
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
