'use client';

import Link from 'next/link';
import { useApp } from '../../context/AppContext';

const links = [
  { href: '/', label: 'Home' },
  { href: '/dashboard', label: 'Dashboard' },
];

export default function Sidebar() {
  const { sidebarOpen } = useApp();

  if (!sidebarOpen) return null;

  return (
    <aside className="w-64 border-r border-neutral-200 p-4">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-neutral-500">
        Navigation
      </h2>

      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-xl px-3 py-2 text-sm hover:bg-neutral-100"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}