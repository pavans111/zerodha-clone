import React from "react";
function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero-visual" aria-label="Illustration of investing platforms">
        <div className="visual-window">
          <div className="visual-topbar"><i /><i /><i /></div>
          <div className="visual-content">
            <div className="visual-sidebar">
              <b /><b /><b /><b />
            </div>
            <div className="visual-main">
              <div className="visual-heading" />
              <div className="visual-chart">
                <svg viewBox="0 0 520 190" role="img" aria-label="Decorative rising market chart">
                  <path d="M0 150 L65 125 L110 140 L165 82 L215 105 L275 55 L330 75 L390 28 L450 48 L520 8" />
                  <path className="chart-fill" d="M0 150 L65 125 L110 140 L165 82 L215 105 L275 55 L330 75 L390 28 L450 48 L520 8 L520 190 L0 190 Z" />
                </svg>
              </div>
              <div className="visual-metrics"><span /><span /><span /></div>
            </div>
          </div>
        </div>
        <div className="floating-card floating-card-one"><strong>₹0</strong><small>Equity delivery</small></div>
        <div className="floating-card floating-card-two"><strong>Invest</strong><small>At your pace</small></div>
      </div>

      <div className="hero-copy">
        <p className="eyebrow">A simpler way to invest</p>
        <h1>Invest in everything</h1>
        <p className="hero-description">
          Online platform to invest in stocks, IPOs, derivatives, mutual funds,
          ETFs, bonds, and more.
        </p>
        <a className="primary-button" href="https://zerodha.com/open-account/">
          Sign up for free
        </a>
      </div>
    </section>
  );
}

export default Hero;