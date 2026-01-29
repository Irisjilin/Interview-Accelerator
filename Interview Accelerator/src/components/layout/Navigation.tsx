'use client';

import React from 'react';
import { ChevronRight, Home, FileText, FolderOpen, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export const Navigation: React.FC = () => {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/resume', icon: FileText, label: 'Resume' },
    { href: '/companies', icon: FolderOpen, label: 'Companies' },
  ];
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-purple border-t border-lavender-400/20 backdrop-blur-md px-4 py-3">
      <div className="flex justify-around items-center">
        {navItems.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className={clsx(
              'flex flex-col items-center gap-1 py-2 px-3 rounded-card transition-all duration-300',
              pathname === href
                ? 'text-lavender-400'
                : 'text-lavender-200/60 hover:text-lavender-300'
            )}
          >
            <Icon size={24} />
            <span className="text-xs font-medium">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export const Header: React.FC<{ title?: string; backHref?: string }> = ({
  title,
  backHref,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-gradient-purple border-b border-lavender-400/20 backdrop-blur-md px-4 py-4">
      <div className="flex items-center gap-3">
        {backHref && (
          <Link href={backHref}>
            <ChevronRight size={24} className="text-lavender-400 rotate-180 cursor-pointer hover:text-lavender-300" />
          </Link>
        )}
        <h1 className="text-xl font-semibold text-white flex-1">{title}</h1>
      </div>
    </header>
  );
};
