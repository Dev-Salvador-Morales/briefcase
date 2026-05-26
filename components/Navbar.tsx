// components/Navbar.tsx
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-xl font-bold tracking-widest">
          <Link href="/">SMA.</Link>
        </div>
        <div className="flex items-center gap-6">
          <ul className="flex space-x-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <li><Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Quién Soy</Link></li>
            <li><Link href="/educacion" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Estudios</Link></li>
            <li><Link href="/experiencia" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Experiencia</Link></li>
          </ul>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}