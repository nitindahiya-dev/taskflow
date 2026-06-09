import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '../src/context/AppContext';
import Navbar from '../src/components/layout/Navbar';

export const metadata: Metadata = {
  title: 'TaskFlow',
  description: 'A practical React and Next.js learning project',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <Navbar />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}