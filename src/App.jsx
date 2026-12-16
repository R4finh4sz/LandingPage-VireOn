import React from 'react'
import Nav from './components/Nav'
import HeroSection from './components/HeroSection'
import ResultsSection from './components/ResultsSection'
import ProcessSection from './components/ProcessSection'
import PainSection from './components/PainSection'
import PortfolioSection from './components/PortfolioSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { CursorGlow } from './components/ui'

export default function App() {
  return (
    <div className="min-h-screen bg-ink font-sans text-mute antialiased">
      <CursorGlow />
      <Nav />
      <main>
        <HeroSection />
        <ResultsSection />
        <ProcessSection />
        <PainSection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
