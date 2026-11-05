"use client";

import Link from "next/link";
import { useState } from "react";
import FeatureDropdown from "./FeatureDropdown";
import SolutionDropdown from "./SolutionDropdown";

function HeaderIcon({ name, size = 14 }: { name: "calendar" | "arrow"; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "calendar" ? (
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </>
      ) : (
        <>
          <path d="M5 12h14" />
          <path d="m14 7 5 5-5 5" />
        </>
      )}
    </svg>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="logo" href="/" aria-label="Nirbhor AI home">
          <span className="logo-mark"><i /><i /></span>
          <span><b>Nirbhor AI</b><small>AI Sales Agent for Social Commerce</small></span>
        </Link>
        <nav className={open ? "main-nav open" : "main-nav"} aria-label="Primary navigation">
          <Link href="/">Home</Link>
          <FeatureDropdown />
          <SolutionDropdown />
          <Link href="/use-cases">Use Cases</Link>
          <Link href="/success-stories">Success Stories</Link>
          <Link href="/about">About Us</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="header-actions">
          <Link className="top-trial" href="/contact">
            <HeaderIcon name="calendar" />Start Free Trial <HeaderIcon name="arrow" size={13} />
          </Link>
          <a className="top-demo" href="https://wa.me/8801537570379">
            Book a Live Demo <HeaderIcon name="arrow" size={13} />
          </a>
        </div>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
