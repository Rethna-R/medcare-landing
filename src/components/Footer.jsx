import React from 'react'
import { HeartPulse, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Company',
    links: ['About us', 'Careers', 'Press', 'Blog'],
  },
  {
    title: 'Services',
    links: ['Virtual visits', 'Messaging', 'Prescriptions', 'Dashboard'],
  },
  {
    title: 'Resources',
    links: ['Help center', 'Guides', 'Partners', 'Status'],
  },
  {
    title: 'Legal',
    links: ['Privacy policy', 'Terms of service', 'HIPAA notice', 'Cookies'],
  },
]

const SOCIALS = [Facebook, Twitter, Instagram, Linkedin]

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-footer text-white/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <a href="#home" className="flex items-center gap-2 font-display font-bold text-lg text-white">
            <span className="grid place-items-center w-9 h-9 rounded-lg bg-brand-purple text-white">
              <HeartPulse size={18} strokeWidth={2.5} />
            </span>
            MedCare
          </a>
          <p className="mt-4 text-sm max-w-xs leading-relaxed">
            A single platform connecting patients and providers, anywhere they are.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {SOCIALS.map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid place-items-center w-9 h-9 rounded-full bg-white/5 transition-colors hover:bg-brand-purple hover:text-white"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="text-white font-semibold text-sm">{col.title}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} MedCare. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
          >
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
