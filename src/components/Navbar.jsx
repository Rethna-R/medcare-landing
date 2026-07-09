import React, { useState } from 'react'
import { HeartPulse, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-black/5">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8 h-20">
        <a href="#home" className="flex items-center gap-2 font-display font-bold text-lg text-brand-ink">
          <span className="grid place-items-center w-9 h-9 rounded-lg bg-brand-purple text-white">
            <HeartPulse size={18} strokeWidth={2.5} />
          </span>
          MedCare
        </a>

        <ul className="hidden md:flex items-center gap-9 text-sm font-medium text-brand-ink/70">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="transition-colors hover:text-brand-purple">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-brand-purple px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-brand-purpleDark"
          >
            Get Started
          </a>
        </div>

        <button
          className="md:hidden p-2 text-brand-ink"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-black/5 bg-white px-6 py-4">
          <ul className="flex flex-col gap-4 text-sm font-medium text-brand-ink/80">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-brand-purple px-6 py-2.5 text-sm font-semibold text-white"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  )
}
