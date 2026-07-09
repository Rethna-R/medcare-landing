import React from 'react'

export default function CTA() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-14 lg:pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-purple via-brand-purpleDark to-brand-purpleDeep px-8 py-14 sm:py-16 text-center">
        <div className="absolute -left-16 -top-16 w-56 h-56 rounded-full border border-white/10" />
        <div className="absolute -right-10 -bottom-20 w-72 h-72 rounded-full border border-white/10" />
        <div className="absolute right-10 top-6 w-24 h-24 rounded-full bg-white/5" />

        <h2 className="relative text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white max-w-2xl mx-auto leading-tight">
          Bring your customer service to the next level of experience
        </h2>
        <p className="relative mt-4 text-white/70 max-w-lg mx-auto text-sm sm:text-base">
          Join hundreds of clinics already delivering faster, friendlier care with MedCare.
        </p>
        <a
          href="#contact"
          className="relative mt-8 inline-flex items-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-purple shadow-lg transition-transform hover:-translate-y-0.5"
        >
          Get Started Today
        </a>
      </div>
    </section>
  )
}
