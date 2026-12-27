
import React from "react";
import {
  learningItems,
  marketStats,
  pricingItems,
  trustFeatures,
} from "../data/siteContent";

function ContentSections() {
  return (
    <>
      {/* About and Features Section */}
      <section className="section container" id="about">
        <div className="stats-grid" aria-label="Zerodha statistics">
          {marketStats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>

        <div className="section-intro">
          <p className="eyebrow">Why Zerodha</p>
          <h2>Trust with confidence</h2>
          <p>
            A straightforward investing experience with a focus on
            transparency and useful technology.
          </p>
        </div>

        <div className="feature-grid">
          {trustFeatures.map((feature, index) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-number">0{index + 1}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section" id="pricing">
        <div className="container section">
          <div className="section-intro centered">
            <p className="eyebrow">Transparent charges</p>
            <h2>Unbeatable pricing</h2>
            <p>Simple pricing with no hidden charges.</p>
          </div>

          <div className="pricing-grid">
            {pricingItems.map((item) => (
              <article className="pricing-card" key={item.title}>
                <strong className="price">{item.amount}</strong>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <a className="text-link" href="#pricing">
            See pricing <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* Learning Section */}
      <section
        className="section education-section container"
        id="education"
      >
        <div className="section-intro">
          <p className="eyebrow">Learn and connect</p>
          <h2>Free and open market education</h2>
          <p>
            Explore learning resources and a community for market-related
            discussions.
          </p>
        </div>

        <div className="learning-grid">
          {learningItems.map((item) => (
            <article className="learning-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a
                className="text-link"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                Explore <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Signup Section */}
      <section className="signup-banner">
        <div className="container signup-inner">
          <div>
            <p className="eyebrow">Get started</p>
            <h2>Open a Zerodha account</h2>
            <p>
              Modern platforms and apps, ₹0 investments, and flat ₹20
              intraday and F&O trades.
            </p>
          </div>

          <a
            className="primary-button"
            href="https://zerodha.com/open-account/"
          >
            Sign up for free
          </a>
        </div>
      </section>
    </>
  );
}

export default ContentSections;
