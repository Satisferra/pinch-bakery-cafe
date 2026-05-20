"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

// Top navigation bar — logo left, links right, hamburger on mobile
export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "About" },
    { href: "/find-us", label: "Find Us" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-cream border-b border-warmgray sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="font-display text-2xl text-espresso tracking-wide leading-tight">
          Pinch<span className="block text-xs font-sans font-semibold uppercase tracking-widest text-terracotta" style={{fontSize:"10px"}}>Bakery Cafe</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-espresso hover:text-terracotta transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-espresso"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-cream border-t border-warmgray px-4 pb-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-3 text-base font-medium text-espresso hover:text-terracotta"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
