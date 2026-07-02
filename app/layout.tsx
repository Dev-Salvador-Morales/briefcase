import Navbar from '@/components/Navbar';
import { ThemeProvider } from 'next-themes';
import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
});

export const metadata = {
  title: 'Portafolio | Salvador Morales',
  description: 'Portafolio profesional de evidencias — Ingeniero de Software & Docente',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${geist.variable} layout-base font-sans antialiased m-0`} style={{ fontFamily: 'var(--font-geist), sans-serif' }}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="max-w-4xl mx-auto p-6 mt-8">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
