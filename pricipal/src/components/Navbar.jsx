import React from 'react';

const links = [
  { href: '#acerca', label: 'Acerca de' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar() {
  return (
    <header className="flex items-center justify-between border-b border-[#f2f0f4] px-8 py-4 sticky top-0 bg-white/90 backdrop-blur z-50">
      <div className="flex items-center gap-3 text-ink">
        <div className="size-6 text-ink">
          <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z" fill="currentColor"></path></svg>
        </div>
        <h2 className="font-black tracking-tight">Martina Fallas</h2>
      </div>
      <nav className="flex gap-8 items-center">
        {links.map(l => (
          <a key={l.href} href={l.href} className="text-sm font-medium hover:text-violet transition-colors">{l.label}</a>
        ))}
        <a href="#cv" className="btn-band h-10 px-4 rounded-lg inline-flex items-center justify-center text-sm">Currículum</a>
      </nav>
    </header>
  );
}
