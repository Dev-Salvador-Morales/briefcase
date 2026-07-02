import Link from 'next/link';
import NavLinks from './NavLinks';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <Link
          href="/"
          className="text-xl font-bold tracking-widest hover:text-accent transition-colors"
        >
          SMA.
        </Link>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
          <NavLinks />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
