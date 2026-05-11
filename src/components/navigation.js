import React from 'react'
import { Link } from 'react-router-dom'

import Script from 'dangerous-html/react'

import './navigation.css'

const Navigation = (props) => {
  return (
    <div className="navigation-container1">
      <nav
        role="navigation"
        aria-label="Main Navigation"
        className="navigation-container"
      >
        <div className="navigation-wrapper">
          <Link to="/">
            <div aria-label="Alma Aesthetic Home" className="navigation-logo">
              <svg
                viewBox="0 0 520 90"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Alma Aesthetic &amp; Facial Bar"
                className="navigation-logo-image"
              >
                <text
                  x="0"
                  y="48"
                  fontFamily="'Libre Baskerville', 'Baskerville', 'Georgia', serif"
                  fontSize="52"
                  fontWeight="400"
                  fill="#ffffff"
                  letterSpacing="0.08em"
                >
                  <span>ALMA AESTHETIC</span>
                </text>
                <line
                  x1="0"
                  y1="62"
                  x2="340"
                  y2="62"
                  stroke="#ffffff"
                  strokeWidth="0.8"
                ></line>
                <text
                  x="355"
                  y="66"
                  fontFamily="'Open Sans', system-ui, sans-serif"
                  fontSize="14"
                  fontWeight="400"
                  fill="#ffffff"
                  letterSpacing="0.28em"
                >
                  <span>&amp; FACIAL BAR</span>
                </text>
              </svg>
            </div>
          </Link>
          <div className="navigation-desktop-links">
            <Link to="/">
              <div className="navigation-link">
                <span>Home</span>
              </div>
            </Link>
            <Link to="**">
              <div className="navigation-link">
                <span>Treatments</span>
              </div>
            </Link>
            <a href="Home#alma-method">
              <div className="navigation-link">
                <span>The Alma Method</span>
              </div>
            </a>
            <Link to="/cosmetic-consultation">
              <div className="navigation-link">
                <span>Cosmetic Consultation</span>
              </div>
            </Link>
            <a href="Home#contact">
              <div className="navigation-link">
                <span>Contact</span>
              </div>
            </a>
            <Link to="/book">
              <div className="btn-sm btn-primary navigation-cta btn">
                <span>Book Now</span>
              </div>
            </Link>
          </div>
          <button
            id="mobile-nav-toggle"
            aria-label="Open Menu"
            aria-controls="mobile-overlay"
            aria-expanded="false"
            className="navigation-mobile-toggle"
          >
            <svg
              width="24"
              xmlns="http://www.w3.org/2000/svg"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 6h16M4 12h16M4 18h16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </button>
        </div>
      </nav>
      <div
        id="mobile-overlay"
        aria-hidden="true"
        className="navigation-mobile-overlay"
      >
        <div className="navigation-mobile-header">
          <Link to="/">
            <div aria-label="Alma Aesthetic Home" className="navigation-logo">
              <svg
                viewBox="0 0 520 90"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Alma Aesthetic &amp; Facial Bar"
                className="navigation-logo-image"
              >
                <text
                  x="0"
                  y="48"
                  fontFamily="'Libre Baskerville', 'Baskerville', 'Georgia', serif"
                  fontSize="52"
                  fontWeight="400"
                  fill="#ffffff"
                  letterSpacing="0.08em"
                >
                  <span>ALMA AESTHETIC</span>
                </text>
                <line
                  x1="0"
                  y1="62"
                  x2="340"
                  y2="62"
                  stroke="#ffffff"
                  strokeWidth="0.8"
                ></line>
                <text
                  x="355"
                  y="66"
                  fontFamily="'Open Sans', system-ui, sans-serif"
                  fontSize="14"
                  fontWeight="400"
                  fill="#ffffff"
                  letterSpacing="0.28em"
                >
                  <span>&amp; FACIAL BAR</span>
                </text>
              </svg>
            </div>
          </Link>
          <button
            id="mobile-nav-close"
            aria-label="Close Menu"
            className="navigation-mobile-close"
          >
            <svg
              width="24"
              xmlns="http://www.w3.org/2000/svg"
              height="24"
              viewBox="0 0 24 24"
            >
              <g
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" rx="2" width="18" height="18"></rect>
                <path d="m9 9l6 6m0-6l-6 6"></path>
              </g>
            </svg>
          </button>
        </div>
        <div className="navigation-mobile-content">
          <div className="navigation-mobile-links">
            <Link to="/">
              <div className="navigation-mobile-link">
                <span>Home</span>
              </div>
            </Link>
            <Link to="**">
              <div className="navigation-mobile-link">
                <span>Treatments</span>
              </div>
            </Link>
            <a href="Home#alma-method">
              <div className="navigation-mobile-link">
                <span>The Alma Method</span>
              </div>
            </a>
            <Link to="/cosmetic-consultation">
              <div className="navigation-mobile-link">
                <span>Cosmetic Consultation</span>
              </div>
            </Link>
            <a href="Home#contact">
              <div className="navigation-mobile-link">
                <span>Contact</span>
              </div>
            </a>
          </div>
          <div className="navigation-mobile-footer">
            <Link to="/book">
              <div className="navigation-mobile-cta btn-primary btn btn-lg">
                <span>Book Your Facial</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
      <Link to="/book">
        <div
          aria-label="Book Facial Now"
          className="btn-accent navigation-sticky-cta btn btn-lg"
        >
          <span>Book Facial</span>
        </div>
      </Link>
      <div className="navigation-container2">
        <div className="navigation-container3">
          <Script
            html={`<script defer data-name="navigation-logic">
(function(){
  const mobileToggle = document.getElementById("mobile-nav-toggle")
  const mobileClose = document.getElementById("mobile-nav-close")
  const mobileOverlay = document.getElementById("mobile-overlay")
  const body = document.body

  const openMenu = () => {
    mobileOverlay.style.display = "flex"
    mobileOverlay.setAttribute("aria-hidden", "false")
    mobileToggle.setAttribute("aria-expanded", "true")
    body.style.overflow = "hidden"
  }

  const closeMenu = () => {
    mobileOverlay.style.display = "none"
    mobileOverlay.setAttribute("aria-hidden", "true")
    mobileToggle.setAttribute("aria-expanded", "false")
    body.style.overflow = ""
  }

  mobileToggle.addEventListener("click", openMenu)
  mobileClose.addEventListener("click", closeMenu)

  const mobileLinks = document.querySelectorAll(".navigation-mobile-link")
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu()
    })
  })

  window.addEventListener("resize", () => {
    if (window.innerWidth > 767) {
      closeMenu()
    }
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
    </div>
  )
}

export default Navigation
