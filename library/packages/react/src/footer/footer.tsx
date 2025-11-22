import * as React from "react";

// components/Footer.lite.tsx

export interface FooterProps {
  copyright?: any; // Slot for the "© 2025..." text
  linksColumn?: any; // Slot for the middle column (Pricing, Docs, etc.)
  socialsColumn?: any; // Slot for the right column (GitHub, X, etc.)
  legalLinks?: any; // Slot for the bottom row (Privacy, Terms)
  className?: string;
}

function Footer(props: FooterProps) {
  return (
    <footer className={`footer ${props.className || ""}`}>
      <div className="footer-menu">
        <div>{props.copyright ? <>{props.copyright}</> : null}</div>
        <div>
          <div className="link-list">{props.linksColumn}</div>
        </div>
        <div>
          <div className="link-list">{props.socialsColumn}</div>
        </div>
      </div>
      {props.legalLinks ? (
        <div className="link-list-horizontal">{props.legalLinks}</div>
      ) : null}
    </footer>
  );
}

export default Footer;
