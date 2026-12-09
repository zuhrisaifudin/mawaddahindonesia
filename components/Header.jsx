"use client";

import { useState } from "react";

const links = [
  ["Beranda", "#beranda"],
  ["Fitur", "#fitur"],
  ["Proses", "#proses"],
  ["Galeri", "#galeri"],
  ["Nilai Mawaddah", "#testimoni"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12" aria-label="Navigasi utama">
        <a className="inline-flex items-center" href="#beranda" aria-label="Mawaddah Indonesia, beranda">
          <img className="h-9 w-auto sm:h-11" src="/assets/img/dekstop/logo_header.png" alt="Mawaddah Indonesia" />
        </a>
        <button
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white md:hidden"
          type="button"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            {menuOpen ? <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
        <div id="main-menu" className={`menu-panel absolute left-5 right-5 top-[calc(100%-4px)] rounded-2xl border border-white/15 bg-[#392a48]/95 p-5 shadow-2xl backdrop-blur-xl md:static md:flex md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none ${menuOpen ? "flex flex-col" : "hidden"}`}>
          {links.map(([label, href]) => (
            <a className="menu-link" href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <div className="mt-4 flex gap-3 md:mt-0">
            <a className="button button-ghost flex-1 md:flex-none" href="#kontak" onClick={() => setMenuOpen(false)}>Masuk</a>
            <a className="button button-light flex-1 md:flex-none" href="#kontak" onClick={() => setMenuOpen(false)}>Daftar</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
