
import React from "react";

const footerGroups = [
  {
    title: "Account",
    links: [
      ["Open demat account", "https://zerodha.com/open-account/"],
      ["Charges", "https://zerodha.com/charges/"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "#about"],
      ["Products", "#education"],
    ],
  },
  {
    title: "Support & learning",
    links: [
      ["Support", "https://support.zerodha.com/"],
      ["Varsity", "https://zerodha.com/varsity/"],
      ["TradingQ&A", "https://tradingqna.com/"],
    ],
  },
];

function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a className="brand" href="#home">
            <span className="brand-mark" aria-hidden="true">◢</span>
            <span>ZERODHA</span>
          </a>

          <p>© 2010–2026, Zerodha Broking Ltd. All rights reserved.</p>
        </div>

        {footerGroups.map((group) => (
          <div className="footer-column" key={group.title}>
            <h3>{group.title}</h3>

            {group.links.map(([label, href]) => (
              <a href={href} key={label}>
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="container legal-copy">
        <p>
          Investments in securities market are subject to market risks. Read
          all the related documents carefully before investing.
        </p>

        <p>
          This student project is a frontend clone for learning purposes and
          is not an official Zerodha website or a platform for placing trades.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
