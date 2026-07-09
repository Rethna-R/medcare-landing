import React from 'react'
import { Smartphone, MessageSquare, LayoutDashboard, LineChart, Pill, Globe2, ArrowUpRight } from 'lucide-react'

function PhoneMockup() {
  return (
    <div className="relative h-40 rounded-xl bg-brand-purple/10 flex items-center justify-center overflow-hidden">
      <div className="w-20 h-32 rounded-2xl bg-brand-purple shadow-lg p-2 flex flex-col gap-1.5">
        <div className="h-2 w-8 bg-white/40 rounded-full mx-auto" />
        <div className="flex-1 rounded-lg bg-white/10 mt-1 p-1.5 flex flex-col gap-1">
          <div className="h-2 w-full bg-white/50 rounded-full" />
          <div className="h-2 w-2/3 bg-white/30 rounded-full" />
          <div className="mt-auto h-5 w-full bg-white/80 rounded-md" />
        </div>
      </div>
    </div>
  )
}

function MessageMockup() {
  return (
    <div className="relative h-40 rounded-xl bg-sky-500/10 flex items-center justify-center overflow-hidden p-4">
      <div className="w-full space-y-2">
        <div className="max-w-[70%] rounded-2xl rounded-tl-sm bg-white shadow-sm px-3 py-2">
          <div className="h-1.5 w-16 bg-brand-ink/20 rounded-full" />
        </div>
        <div className="max-w-[70%] ml-auto rounded-2xl rounded-tr-sm bg-sky-500 px-3 py-2">
          <div className="h-1.5 w-20 bg-white/70 rounded-full" />
        </div>
        <div className="max-w-[55%] rounded-2xl rounded-tl-sm bg-white shadow-sm px-3 py-2">
          <div className="h-1.5 w-10 bg-brand-ink/20 rounded-full" />
        </div>
      </div>
    </div>
  )
}

function DashboardMockup() {
  return (
    <div className="relative h-40 rounded-xl bg-emerald-500/10 flex items-end justify-center overflow-hidden p-4 gap-2">
      {[40, 65, 50, 80, 60].map((h, i) => (
        <div
          key={i}
          className="w-6 rounded-t-md bg-emerald-500/70"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  )
}

function CalendarMockup() {
  return (
    <div className="relative h-40 rounded-xl bg-amber-500/10 grid grid-cols-4 gap-1.5 p-4 content-center overflow-hidden">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className={`aspect-square rounded-md ${i === 3 ? 'bg-amber-500' : 'bg-amber-500/25'}`}
        />
      ))}
    </div>
  )
}

const FEATURE_CARDS = [
  {
    icon: Smartphone,
    title: 'Mobile Health Apps',
    desc: 'Tools for patients to track symptoms, medications, and daily vitals.',
    mock: PhoneMockup,
  },
  {
    icon: MessageSquare,
    title: 'Secure Messaging Systems',
    desc: 'HIPAA-compliant platforms for private conversations with your provider.',
    mock: MessageMockup,
  },
  {
    icon: LayoutDashboard,
    title: 'Personal Health Dashboard',
    desc: 'One view for appointments, results, and an easy booking system.',
    mock: DashboardMockup,
  },
  {
    icon: LineChart,
    title: 'Progress Tracking',
    desc: 'Visualize trends over time so care decisions are backed by data.',
    mock: CalendarMockup,
  },
]

const SMALL_CARDS = [
  {
    icon: Pill,
    title: 'Online Prescription Services',
    desc: 'Refills and new prescriptions ordered from your phone.',
  },
  {
    icon: Globe2,
    title: 'Global Access',
    desc: 'Online services provided from any country, any timezone.',
  },
]

export default function Features() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
      <div className="text-center max-w-xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight">
          Discover Our Benefits &amp; Features
        </h2>
        <p className="mt-4 text-brand-muted">
          Everything patients and providers need to connect, communicate, and stay on top of care.
        </p>
      </div>

      <div className="mt-14 grid sm:grid-cols-2 gap-6">
        {FEATURE_CARDS.map(({ icon: Icon, title, desc, mock: Mock }) => (
          <div
            key={title}
            className="rounded-2xl bg-white shadow-card p-6 transition-transform hover:-translate-y-1"
          >
            <div className="flex items-start gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-lg bg-brand-purple/10 text-brand-purple shrink-0">
                <Icon size={20} />
              </span>
              <div>
                <h3 className="font-semibold text-brand-ink">{title}</h3>
                <p className="text-sm text-brand-muted mt-1">{desc}</p>
              </div>
            </div>
            <div className="mt-5">
              <Mock />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid sm:grid-cols-3 gap-6">
        {SMALL_CARDS.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-2xl bg-white shadow-card p-6">
            <span className="grid place-items-center w-10 h-10 rounded-lg bg-brand-purple/10 text-brand-purple">
              <Icon size={20} />
            </span>
            <h3 className="font-semibold text-brand-ink mt-4">{title}</h3>
            <p className="text-sm text-brand-muted mt-1">{desc}</p>
          </div>
        ))}

        <div className="rounded-2xl bg-brand-purple p-6 flex flex-col justify-between text-white">
          <p className="font-semibold leading-snug">
            Explore our more amazing features
          </p>
          <button
            aria-label="Explore more features"
            className="mt-6 grid place-items-center w-11 h-11 rounded-full bg-white text-brand-purple transition-transform hover:rotate-45"
          >
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
