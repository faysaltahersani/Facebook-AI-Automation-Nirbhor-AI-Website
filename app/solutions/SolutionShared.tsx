"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import FeatureDropdown from "../components/FeatureDropdown";
import SiteFooter from "../components/SiteFooter";
import SolutionDropdown from "../components/SolutionDropdown";
import styles from "./solutions.module.css";

export type SolutionTabKey = "goal" | "industry" | "channel";

export type SolutionIconName =
  | "layers"
  | "target"
  | "nodes"
  | "rocket"
  | "play"
  | "calendar"
  | "arrow"
  | "chat"
  | "cart"
  | "filter"
  | "robot"
  | "chart"
  | "plug"
  | "chip"
  | "chats"
  | "growth"
  | "shirt"
  | "monitor"
  | "beauty"
  | "burger"
  | "car"
  | "medical"
  | "cap"
  | "dumbbell"
  | "lotus"
  | "building"
  | "grid"
  | "users"
  | "bolt"
  | "link"
  | "check"
  | "mail"
  | "phone"
  | "sparkle";

export function SolutionIcon({ name, size = 22 }: { name: SolutionIconName; size?: number }) {
  const paths: Record<SolutionIconName, ReactNode> = {
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16.5l9 5 9-5" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
        <path d="m16 8 5-5" />
      </>
    ),
    nodes: (
      <>
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="18" cy="18" r="2.5" />
        <path d="m8.3 10.9 7.4-3.8M8.3 13.1l7.4 3.8" />
      </>
    ),
    rocket: (
      <>
        <path d="M4.5 16.5c-1.4 1.1-1.8 4.7-1.8 4.7s3.6-.4 4.7-1.8c.6-.7.6-1.8-.1-2.5-.7-.7-1.9-.8-2.8-.4Z" />
        <path d="m9 15-3-3s2-5 5-7c3-2 8-2 8-2s0 5-2 8c-2 3-7 5-7 5Z" />
        <circle cx="14" cy="8" r="1.8" />
      </>
    ),
    play: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m10 8.5 6 3.5-6 3.5v-7Z" fill="currentColor" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    chat: (
      <>
        <path d="M21 12a8 8 0 0 1-8 8H7l-4 3 1.3-4.6A8 8 0 1 1 21 12Z" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" />
      </>
    ),
    cart: (
      <>
        <path d="M3 4h2l2.3 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6" />
        <circle cx="10" cy="20" r="1.3" />
        <circle cx="18" cy="20" r="1.3" />
      </>
    ),
    filter: <path d="M4 5h16l-6.2 7.2V19l-3.6 2v-8.8L4 5Z" />,
    robot: (
      <>
        <rect x="4" y="7" width="16" height="12" rx="4" />
        <path d="M12 3v4M9 12h.01M15 12h.01M9 16h6" />
        <circle cx="12" cy="3" r="1" />
      </>
    ),
    chart: <path d="M4 20V12M9.5 20V7M15 20v-9M20 20V4" />,
    plug: (
      <>
        <path d="M9 3v5M15 3v5M7 8h10v4a5 5 0 0 1-10 0V8Z" />
        <path d="M12 17v4" />
      </>
    ),
    chip: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2.5" />
        <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        <path d="M9.5 14 11 10l1.5 4M9.8 13h2.4M14.5 10v4" />
      </>
    ),
    chats: (
      <>
        <path d="M18 10a6 6 0 0 1-6 6H7l-3.5 2.5L4.6 15A6 6 0 1 1 18 10Z" />
        <path d="M15 15.5c.8.3 1.7.5 2.6.5h2l2.4 1.8-.8-2.8a5 5 0 0 0-2.2-8" />
      </>
    ),
    growth: (
      <>
        <path d="M4 20v-5M9 20v-8M14 20v-6M19 20v-9" />
        <path d="m4 11 5-4 4 2 7-6M16 3h4v4" />
      </>
    ),
    shirt: <path d="m8 4 4 2 4-2 5 4-2.5 3L16 9v11H8V9l-2.5 2L3 8l5-4Z" />,
    monitor: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
    beauty: (
      <>
        <rect x="5" y="10" width="6" height="10" rx="1" />
        <path d="M6.5 10V6.5c0-1 .8-1.5 1.5-1.5s1.5.5 1.5 1.5V10" />
        <rect x="14" y="6" width="5" height="14" rx="1.5" />
        <path d="M14 10h5" />
      </>
    ),
    burger: (
      <>
        <path d="M4 11a8 6 0 0 1 16 0H4Z" />
        <path d="M3 14h18M4 17h16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
      </>
    ),
    car: (
      <>
        <path d="m5 11 2-5h10l2 5" />
        <rect x="3" y="11" width="18" height="6" rx="2" />
        <circle cx="7.5" cy="14" r="1" />
        <circle cx="16.5" cy="14" r="1" />
        <path d="M5 17v2M19 17v2" />
      </>
    ),
    medical: (
      <>
        <path d="M12 21s7-3.5 7-9.5V5.5L12 3 5 5.5v6C5 17.5 12 21 12 21Z" />
        <path d="M12 8.5v6M9 11.5h6" />
      </>
    ),
    cap: (
      <>
        <path d="m2 9 10-5 10 5-10 5-10-5Z" />
        <path d="M6 11.5V16c0 1.8 2.7 3.2 6 3.2s6-1.4 6-3.2v-4.5M22 9v6" />
      </>
    ),
    dumbbell: (
      <>
        <path d="M6.5 8v8M17.5 8v8M4 9.5v5M20 9.5v5M6.5 12h11" />
      </>
    ),
    lotus: (
      <>
        <path d="M12 5c2.5 3 3 6.5 0 11-3-4.5-2.5-8 0-11Z" />
        <path d="M12 16c3.5-1 6.5-4 7-8.5-3.5.5-5.8 2.8-7 8.5ZM12 16c-3.5-1-6.5-4-7-8.5 3.5.5 5.8 2.8 7 8.5Z" />
        <path d="M6 19h12" />
      </>
    ),
    building: (
      <>
        <path d="M4 20V6l8-3v17M12 9h8v11M3 20h18" />
        <path d="M7 9h2M7 13h2M7 17h2M15 13h2M15 17h2" />
      </>
    ),
    grid: (
      <>
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M3 19a6 6 0 0 1 12 0" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M15.5 19a4.5 4.5 0 0 1 5.5-4.3" />
      </>
    ),
    bolt: <path d="m13 2-8.5 11.5h7.5L11 22l8.5-11.5H12L13 2Z" />,
    link: (
      <>
        <path d="M10 13a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11.2 4.7" />
        <path d="M14 11a5 5 0 0 0-7.1 0l-2.8 2.8a5 5 0 0 0 7.1 7.1l1.6-1.6" />
      </>
    ),
    check: <path d="m5 12.5 4.2 4.2L19 7" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    ),
    sparkle: (
      <path
        d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"
        fill="currentColor"
      />
    ),
  };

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
      {paths[name]}
    </svg>
  );
}

export function BrandIcon({
  brand,
  size = 28,
}: {
  brand: "facebook" | "instagram" | "whatsapp" | "messenger";
  size?: number;
}) {
  if (brand === "facebook") {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="16" fill="#1877F2" />
        <path
          d="M20.2 28v-8.8h3l.5-3.5h-3.5v-2.2c0-1 .3-1.7 1.8-1.7h1.9v-3.1c-.4-.1-1.5-.2-2.7-.2-2.7 0-4.6 1.6-4.6 4.7v2.5h-3v3.5h3V28h3.6Z"
          fill="#fff"
        />
      </svg>
    );
  }
  if (brand === "whatsapp") {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="16" fill="#25D366" />
        <path
          d="M18 9.2a8.6 8.6 0 0 0-7.4 13l-1.1 4.1 4.2-1.1a8.6 8.6 0 1 0 4.3-16Zm4.9 12.1c-.2.6-1.2 1.1-1.7 1.2-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.8-.7-3.1-1.3-5.1-4.5-5.2-4.7-.2-.2-1.3-1.7-1.3-3.2 0-1.5.8-2.3 1.1-2.6.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5.2.5.8 1.9.8 2 .1.2.1.3 0 .5-.1.2-.2.3-.3.5-.2.2-.3.4-.5.5-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.8.8 2.1 1 .3.2.5.2.6.4.1.1.1.7-.1 1.3Z"
          fill="#fff"
        />
      </svg>
    );
  }
  if (brand === "instagram") {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
        <defs>
          <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#feda75" />
            <stop offset="30%" stopColor="#fa7e1e" />
            <stop offset="60%" stopColor="#d62976" />
            <stop offset="100%" stopColor="#A7EB32" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="30" height="30" rx="9" fill="url(#igGrad)" />
        <rect
          x="8.5"
          y="8.5"
          width="19"
          height="19"
          rx="5.5"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
        />
        <circle cx="18" cy="18" r="4.5" fill="none" stroke="#fff" strokeWidth="2.2" />
        <circle cx="23.5" cy="12.5" r="1.4" fill="#fff" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <defs>
        <linearGradient id="msgGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#006AFF" />
          <stop offset="55%" stopColor="#A7EB32" />
          <stop offset="100%" stopColor="#FF5280" />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="16" fill="url(#msgGrad)" />
      <path d="m10 21.5 5.4-5.7 3 2.8 5.6-3.1-5.4 5.7-3-2.8-5.6 3.1Z" fill="#fff" />
    </svg>
  );
}

export function HeadphoneSvg({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M11 26v-3a13 13 0 0 1 26 0v3"
        stroke="#0E1F2F"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="8" y="23" width="7" height="13" rx="3.5" fill="#0E1F2F" />
      <rect x="33" y="23" width="7" height="13" rx="3.5" fill="#0E1F2F" />
      <rect x="10" y="25" width="3" height="9" rx="1.5" fill="#64748B" />
      <rect x="35" y="25" width="3" height="9" rx="1.5" fill="#64748B" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link className={styles.logo} href="/" aria-label="Nirbhor AI home">
      <span className={styles.logoMark}>
        <i />
        <i />
      </span>
      <span>
        <b>Nirbhor AI</b>
        <small>AI Sales Agent for Social Commerce</small>
      </span>
    </Link>
  );
}

export function SolutionHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Logo />
        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="Primary navigation">
          <Link href="/">Home</Link>
          <FeatureDropdown />
          <SolutionDropdown active />
          <Link href="/use-cases">Use Cases</Link>
          <Link href="/success-stories">Success Stories</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Pricing</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className={styles.headerActions}>
          <Link className={styles.trialButton} href="/contact">
            <SolutionIcon name="calendar" size={14} />
            Start Free Trial
          </Link>
          <a className={styles.demoButton} href="https://wa.me/8801537570379">
            Book a Demo
            <SolutionIcon name="arrow" size={14} />
          </a>
        </div>
        <button
          className={styles.menuButton}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export function SolutionTabs({ active }: { active: SolutionTabKey }) {
  const items: { key: SolutionTabKey; label: string; href: string; icon: SolutionIconName }[] = [
    { key: "goal", label: "By Business Goal", href: "/solutions", icon: "target" },
    { key: "industry", label: "By Industry", href: "/solutions/by-industry", icon: "layers" },
    { key: "channel", label: "By Channel", href: "/solutions/by-channel", icon: "nodes" },
  ];

  return (
    <div className={styles.tabSection}>
      <div className={styles.container}>
        <nav className={styles.tabBar} aria-label="Solutions categories">
          {items.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`${styles.tabItem} ${active === item.key ? styles.tabItemActive : ""}`}
              aria-current={active === item.key ? "page" : undefined}
            >
              <SolutionIcon name={item.icon} size={18} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

export function SolutionFooter() {
  return <SiteFooter />;
}
