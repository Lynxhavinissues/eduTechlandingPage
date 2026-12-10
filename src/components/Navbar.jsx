import React from 'react'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#" className="navbar-brand" aria-label="Kódefaber Home">
          <img
            src="/assets/kodefaber-logo.svg"
            alt="Kódefaber"
            className="navbar-logo-img"
            draggable={false}
          />
        </a>

        <nav className="navbar-nav" aria-label="Main Navigation">
          <a href="#pricing" className="nav-link">
            Pricing
          </a>
          <button type="button" className="nav-link nav-dropdown">
            <span>Case Studies</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button type="button" className="nav-link nav-dropdown">
            <span>Resources</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </nav>

        <div className="navbar-actions">
          <a href="#login" className="login-btn">
            Log in
          </a>
        </div>
      </div>
    </header>
  )
}

