"use client";

import { useEffect, useState } from "react";

const launchTime = new Date("2027-01-14T16:23:26.000Z").getTime();

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getCountdown(): Countdown {
  const remaining = Math.max(0, launchTime - Date.now());
  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining / 3_600_000) % 24),
    minutes: Math.floor((remaining / 60_000) % 60),
    seconds: Math.floor((remaining / 1000) % 60),
  };
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-mark${compact ? " brand-mark--compact" : ""}`}>
      <span className="brand-monogram" aria-hidden="true">
        BB
      </span>
      <span className="brand-name">BoozerBay</span>
    </span>
  );
}

export default function Home() {
  const [countdown, setCountdown] = useState<Countdown>({
    days: 45,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [introExiting, setIntroExiting] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);

  useEffect(() => {
    const updateCountdown = () => setCountdown(getCountdown());
    updateCountdown();
    const countdownInterval = window.setInterval(updateCountdown, 1000);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const introDelay = reducedMotion ? 50 : 1450;
    const exitTimer = window.setTimeout(
      () => setIntroExiting(true),
      introDelay,
    );
    const removeTimer = window.setTimeout(
      () => setIntroVisible(false),
      introDelay + 650,
    );

    return () => {
      window.clearInterval(countdownInterval);
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  const countdownItems = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Minutes", value: countdown.minutes },
    { label: "Seconds", value: countdown.seconds },
  ];

  return (
    <>
      {introVisible && (
        <div
          className={`intro-screen${introExiting ? " intro-screen--exiting" : ""}`}
          aria-hidden="true"
        >
          <div className="intro-content">
            <BrandMark compact />
            <span className="intro-caption">A new point of view</span>
            <span className="intro-progress">
              <span />
            </span>
          </div>
        </div>
      )}

      <div className="coming-soon" aria-hidden={introVisible}>
        <div className="announcement-bar">
          <span>BOOZERBAY · OPENING JANUARY 14, 2027</span>
          <span>A fresh point of view is on its way.</span>
          <a href="#countdown">
            Mark your calendar <span aria-hidden="true">↘</span>
          </a>
        </div>

        <header className="site-header">
          <a className="brand-link" href="#top" aria-label="BoozerBay home">
            <BrandMark />
          </a>
          <div className="header-actions">
            <a className="header-icon" href="#about" aria-label="About BoozerBay">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.3" />
                <path d="m15.4 15.4 4 4" />
              </svg>
            </a>
            <a
              className="header-icon"
              href="#countdown"
              aria-label="See when the BoozerBay shop opens"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 8h14l1 13H4L5 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
            </a>
            <a
              className="header-icon menu-icon"
              href="#category-nav"
              aria-label="Jump to navigation"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </a>
          </div>
        </header>

        <nav className="category-nav" id="category-nav" aria-label="Main navigation">
          <a href="#top">The BoozerBay Edit</a>
          <a href="#about">Our Point of View</a>
          <a href="#countdown">Coming Soon</a>
          <a href="#countdown">Opening Date</a>
        </nav>

        <main id="top">
          <section className="hero" aria-labelledby="hero-title">
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=2200&q=90"
              alt="A modern, tailored look styled for everyday wear"
              fetchPriority="high"
            />
            <div className="hero-shade" />
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-rule" />
                A new season, your way
              </p>
              <h1 id="hero-title">
                Good style
                <br />
                is on its way.
              </h1>
              <p className="hero-description">
                A thoughtful edit of modern clothing and everyday essentials.
                BoozerBay is nearly here.
              </p>
              <a className="hero-link" href="#countdown">
                The wait is almost over <span aria-hidden="true">↓</span>
              </a>
            </div>
            <span className="hero-caption">THE BOOZERBAY EDIT · 01</span>
          </section>

          <section
            className="countdown-section"
            id="countdown"
            aria-labelledby="countdown-title"
          >
            <div className="countdown-heading">
              <p className="eyebrow">MARK YOUR CALENDAR</p>
              <h2 id="countdown-title">
                Something good is <em>coming.</em>
              </h2>
              <p className="opening-date">Opening January 14, 2027</p>
            </div>
            <div
              className="countdown-grid"
              role="timer"
              aria-label={`${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds until BoozerBay opens`}
            >
              {countdownItems.map(({ label, value }) => (
                <div className="countdown-unit" key={label}>
                  <span className="countdown-value">
                    {String(value).padStart(2, "0")}
                  </span>
                  <span className="countdown-label">{label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="brand-note" id="about" aria-label="About BoozerBay">
            <p className="brand-note-kicker">BOOZERBAY, IN GOOD COMPANY</p>
            <p className="brand-note-copy">
              Considered pieces. A little unexpected. Made for wherever the day
              takes you.
            </p>
          </section>
        </main>

        <footer className="site-footer">
          <a className="footer-brand" href="#top">
            BoozerBay
          </a>
          <p>Good style is personal.</p>
          <div className="footer-credit">
            <span className="studio-logo-window">
              <img src="/hb-software-solutions.png" alt="H & B Software Solutions logo" />
            </span>
            <p>
              <span>BUILT BY</span>
              H &amp; B Software Solutions
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
