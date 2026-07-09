import React from 'react'
import { Play, Star } from 'lucide-react'

const AVATARS = [
  'https://randomuser.me/api/portraits/women/65.jpg',
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/44.jpg',
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-brand-pink to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="font-display font-extrabold text-brand-ink text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.1] tracking-tight">
            Get Premium medical care for your best health
          </h1>
          <p className="mt-5 max-w-md text-brand-muted text-base leading-relaxed">
            Book virtual visits, message your care team, and manage prescriptions
            from one simple, secure platform built around you.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-brand-purple px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-brand-purpleDark"
            >
              Book Appointment
            </a>
            <button className="inline-flex items-center gap-3 text-sm font-semibold text-brand-ink group">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-white shadow-card transition-transform group-hover:scale-105">
                <Play size={16} className="ml-0.5 text-brand-purple" fill="currentColor" />
              </span>
              Watch Video
            </button>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {AVATARS.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="text-xs text-brand-muted mt-0.5">Trusted by 25,000+ patients</p>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute right-6 top-6 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-brand-purple/25 to-brand-purple/5" />
          <img
            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop"
            alt="Doctor smiling with arms crossed"
            className="relative z-10 w-72 sm:w-96 h-auto object-cover rounded-3xl"
          />
        </div>
      </div>
    </section>
  )
}
