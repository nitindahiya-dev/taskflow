'use client';

import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';

export default function Navbar() {
  const { toggleSidebar, theme, toggleTheme } = useApp();

  return (
    <header className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
      <div>
        <h1 className="text-xl font-bold">TaskFlow</h1>
        <p className="text-sm text-neutral-500">React + Next.js practice project</p>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="secondary" onClick={toggleSidebar}>
          Toggle Sidebar
        </Button>
        <Button onClick={toggleTheme}>
          Theme: {theme}
        </Button>
      </div>
    </header>
  );
}