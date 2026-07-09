import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import TrustedBy from './components/TrustedBy.jsx'
import Consultants from './components/Consultants.jsx'
import MapFeatures from './components/MapFeatures.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <TrustedBy />
        <Consultants />
        <MapFeatures />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
