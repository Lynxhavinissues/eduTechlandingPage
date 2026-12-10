import React, { useState } from 'react'
import Navbar from './Navbar'
import SpinningCardRing from './SpinningCardRing'
import GetStartedModal from './GetStartedModal'
import './HeroSection.css'

export default function HeroSection() {
  const [showEnrollModal, setShowEnrollModal] = useState(false)

  return (
    <section className="hero-section">
      <Navbar />

      <div className="hero-content">
        <h1 className="hero-title">Learn What Matters</h1>
        <p className="hero-subtitle-italic">Build What Industry Needs.</p>
        <p className="hero-description">
          Develop the technical depth, engineering mindset, and practical expertise to create intelligent products from the ground up.
        </p>
        <button
          type="button"
          className="hero-cta-btn"
          onClick={() => setShowEnrollModal(true)}
        >
          Get Started
        </button>
      </div>

      <div className="hero-stage">
        {/* Delicate curved connector lines */}
        <svg
          className="hero-connectors"
          viewBox="0 0 1000 460"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M 186 145 Q 204 235 305 245"
            stroke="rgba(0, 0, 0, 0.08)"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M 818 195 Q 796 286 688 292"
            stroke="rgba(0, 0, 0, 0.08)"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>

        {/* Left & right frosted floating cards */}
        <div className="floating-tile floating-tile--left">
          <div className="floating-tile-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#9ca3af">
              <circle cx="8" cy="7.5" r="3" />
              <path d="M3 18c0-2.8 2.2-4.5 5-4.5s5 1.7 5 4.5v1H3v-1Z" />
              <path d="M15 6l6 3.5L15 13V6Z" />
              <rect x="14.5" y="13" width="1.6" height="6" rx="0.8" />
            </svg>
          </div>
          <h3 className="floating-tile-title">Turn learning into real skills.</h3>
          <p className="floating-tile-copy">
            Learn, practise and build real-world skills through hands-on projects.
          </p>
        </div>

        <div className="floating-tile floating-tile--right">
          <div className="floating-tile-avatars" aria-hidden="true">
            <img src="/assets/niranjan.svg" alt="" className="floating-avatar" />
            <img src="/assets/vijayalakshmi.svg" alt="" className="floating-avatar" />
            <span className="floating-avatar floating-avatar--accent">M</span>
          </div>
          <h3 className="floating-tile-title">Learn Directly from Mentors</h3>
          <p className="floating-tile-copy">
            Get guidance, feedback, and support at every step.
          </p>
        </div>

        {/* Subtle background ghost tiles behind the portrait */}
        <div className="ghost-tile ghost-tile--top-right" aria-hidden="true" />
        <div className="ghost-tile ghost-tile--mid-right" aria-hidden="true" />
        <div className="ghost-tile ghost-tile--bottom-right" aria-hidden="true" />

        {/* Central portrait */}
        <img
          src="/assets/blackkman.svg"
          alt="AI Builder Portrait"
          className="hero-portrait"
          draggable={false}
        />

        {/* Continuous 3D spinning cylindrical card ring (back + front layers) */}
        <SpinningCardRing />
      </div>

      {showEnrollModal && (
        <GetStartedModal onClose={() => setShowEnrollModal(false)} />
      )}
    </section>
  )
}
