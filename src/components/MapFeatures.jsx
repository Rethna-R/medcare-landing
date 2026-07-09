import React from 'react'
import { CheckCircle2, MapPin } from 'lucide-react'

const ADDITIONAL_FEATURES = [
  'Real-time appointment availability across all specialists',
  'Encrypted video consultations from any device',
  'Automatic reminders for follow-ups and refills',
  'Insurance and billing handled in one place',
]

export default function MapFeatures() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-20">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div className="relative rounded-2xl bg-emerald-50 h-72 sm:h-80 overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full opacity-70">
            <path d="M0 40 L60 20 L140 60 L220 30 L300 70 L400 40 L400 300 L0 300 Z" fill="#bbf7d0" />
            <path d="M0 120 L80 100 L160 140 L260 110 L400 150 L400 300 L0 300 Z" fill="#86efac" />
          </svg>
          {[
            { top: '30%', left: '25%' },
            { top: '50%', left: '55%' },
            { top: '65%', left: '35%' },
            { top: '40%', left: '75%' },
          ].map((pos, i) => (
            <span
              key={i}
              style={pos}
              className="absolute -translate-x-1/2 -translate-y-full grid place-items-center w-8 h-8 rounded-full bg-brand-purple text-white shadow-soft"
            >
              <MapPin size={16} fill="currentColor" />
            </span>
          ))}
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink tracking-tight">
            Additional Medical Features
          </h2>
          <p className="mt-3 text-brand-muted text-sm max-w-md">
            Find nearby partner clinics and unlock more tools built to keep care connected.
          </p>

          <ul className="mt-6 space-y-4">
            {ADDITIONAL_FEATURES.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-brand-purple shrink-0 mt-0.5" />
                <span className="text-sm text-brand-ink/80">{item}</span>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center rounded-full bg-brand-purple px-7 py-3 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5"
          >
            Explore Features
          </a>
        </div>
      </div>
    </section>
  )
}
