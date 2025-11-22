"use client";
import * as React from "react";
import { useState } from "react";

// components/Navbar.lite.tsx

export interface NavbarProps {
  logo?: any; // Slot for the logo image/svg
  links?: any; // Slot for nav links
  actions?: any; // Slot for right-side buttons (Sign In/Up)
  className?: string;
}

import { Placeholder } from "../index";

function Navbar(props: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(() => false);

  function toggleMenu() {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  }

  function navClasses() {
    return `nav-menu ${isMobileMenuOpen ? "open" : ""}`;
  }

  return (
    <header className={`nav-container ${props.className || ""}`}>
      {props.logo ? (
        <>{props.logo}</>
      ) : (
        <>
          <Placeholder width="132px" height="28px" text="Logo" />
        </>
      )}
      <nav role="navigation" className={navClasses()} data-navigation>
        {props.links}
        <div className="button-group stacked margin-top-l mobile-only">
          {props.actions}
        </div>
      </nav>
      <div className="button-group">
        <div className="hide-on-mobile">{props.actions}</div>
        <button
          className="button ghost compact nav-hamburger"
          aria-label="Show menu"
          onClick={(event) => toggleMenu()}
        >
          <span className="fa-solid fa-bars icon m" />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
