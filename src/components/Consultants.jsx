import React, { useState } from 'react'
import { MessageCircle } from 'lucide-react'

const CONSULTANTS = [
  {
    name: 'Dr. Mike Bennett',
    role: 'Cardiologist',
    photo: 'https://randomuser.me/api/portraits/men/54.jpg',
  },
  {
    name: 'Dr. Han Nguyen',
    role: 'Pediatrician',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    name: 'Dr. James Foster',
    role: 'General Physician',
    photo: 'https://randomuser.me/api/portraits/men/76.jpg',
  },
]

export default function Consultants() {
  const [enabled, setEnabled] = useState(true)

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-20">
      <div className="text-center max-w-lg mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink tracking-tight">
          Collaborate with our best consultants online
        </h2>
        <p className="mt-3 text-brand-muted text-sm">
          Pick a specialist and start a video visit in minutes, no waiting room required.
        </p>
      </div>

      <div className="mt-12 grid sm:grid-cols-3 gap-6">
        {CONSULTANTS.map(({ name, role, photo }) => (
          <div key={name} className="rounded-2xl bg-white shadow-card p-6 text-center">
            <img
              src={photo}
              alt={name}
              className="w-16 h-16 rounded-full object-cover mx-auto"
            />
            <h3 className="mt-4 font-semibold text-brand-ink">{name}</h3>
            <p className="text-sm text-brand-muted">{role}</p>
            <button className="mt-4 grid place-items-center mx-auto w-10 h-10 rounded-full bg-brand-purple/10 text-brand-purple transition-colors hover:bg-brand-purple hover:text-white">
              <MessageCircle size={17} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl bg-brand-pink px-8 py-8">
        <p className="text-brand-ink/80 text-sm sm:text-base max-w-xl text-center md:text-left">
          Patients can consult with healthcare providers from the comfort of their homes,
          eliminating travel time and costs.
        </p>
        <div className="flex items-center gap-4 shrink-0">
          <button
            role="switch"
            aria-checked={enabled}
            onClick={() => setEnabled((v) => !v)}
            className={`relative w-12 h-7 rounded-full transition-colors ${
              enabled ? 'bg-brand-purple' : 'bg-black/15'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow transition-transform ${
                enabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-brand-purple px-6 py-3 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5"
          >
            Get Started
          </a>
        </div>
      </div>
    </section>
  )
}
