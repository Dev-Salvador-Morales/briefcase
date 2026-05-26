// app/layout.tsx
import Navbar from '@/components/Navbar';
import { ThemeProvider } from 'next-themes';
import './globals.css';

export const metadata = {
  title: 'Portafolio | Salvador Morales',
  description: 'Portafolio profesional minimalista',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="layout-base font-sans m-0">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="max-w-4xl mx-auto p-6 mt-8">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}