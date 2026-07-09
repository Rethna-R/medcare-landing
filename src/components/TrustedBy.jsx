import React from 'react'
import { Building2, HeartPulse, Cross, Stethoscope, ShieldPlus } from 'lucide-react'

const LOGOS = [
  { icon: Building2, name: 'Northwell' },
  { icon: HeartPulse, name: 'VitalCare' },
  { icon: Cross, name: 'HealPoint' },
  { icon: Stethoscope, name: 'CarePlus' },
  { icon: ShieldPlus, name: 'WellGuard' },
]

export default function TrustedBy() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
      <div className="text-center max-w-lg mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink tracking-tight">
          Trusted by 100+ Global top companies
        </h2>
        <p className="mt-3 text-brand-muted text-sm">
          Health networks and clinics around the world connect their teams through MedCare.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
        {LOGOS.map(({ icon: Icon, name }) => (
          <div key={name} className="flex items-center gap-2 text-brand-ink/40">
            <Icon size={22} />
            <span className="font-display font-semibold text-sm">{name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
