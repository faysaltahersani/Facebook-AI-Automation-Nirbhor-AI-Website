"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import FeatureDropdown from "../components/FeatureDropdown";
import SiteFooter from "../components/SiteFooter";
import SolutionDropdown from "../components/SolutionDropdown";
import styles from "./privacy-policy.module.css";

type PolicySectionId =
  | "overview"
  | "information-we-collect"
  | "how-we-use"
  | "information-sharing"
  | "data-security"
  | "data-retention"
  | "your-rights"
  | "third-party-services"
  | "changes-to-policy"
  | "contact-us";

type PolicyIconName =
  | "calendar"
  | "arrow"
  | "shieldCheck"
  | "calendar31"
  | "doc"
  | "home"
  | "layers"
  | "gear"
  | "share"
  | "clock"
  | "users"
  | "refresh"
  | "mail"
  | "whatsapp";

interface PolicySectionData {
  id: Exclude<PolicySectionId, "overview">;
  number: number;
  tocLabel: string;
  heading: string;
  icon: PolicyIconName;
  body: ReactNode;
}

function Icon({ name, size = 20 }: { name: PolicyIconName; size?: number }) {
  const paths: Record<PolicyIconName, ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    shieldCheck: (
      <>
        <path d="M12 3 4.5 6.2v5.3c0 5 3.2 8.7 7.5 10 4.3-1.3 7.5-5 7.5-10V6.2L12 3Z" />
        <path d="m9 12 2.2 2.2L15.5 10" />
      </>
    ),
    calendar31: (
      <>
        <rect x="3" y="4.5" width="18" height="16.5" rx="2.2" />
        <path d="M16 2.8v3.4M8 2.8v3.4M3 9.5h18" />
        <path d="M8.5 14h2.5v3.5M8.5 15.7h2M14.5 13.8v3.7" />
      </>
    ),
    doc: (
      <>
        <rect x="4.5" y="3" width="15" height="18" rx="2.2" />
        <path d="M8.5 8h7M8.5 12h7M8.5 16h4.5" />
      </>
    ),
    home: (
      <>
        <path d="m3.5 10.8 8.5-7 8.5 7" />
        <path d="M6 9.5V20h12V9.5M10 20v-5.5h4V20" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16.5l9 5 9-5" />
      </>
    ),
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
      </>
    ),
    share: (
      <>
        <circle cx="18" cy="5.5" r="2.6" />
        <circle cx="6" cy="12" r="2.6" />
        <circle cx="18" cy="18.5" r="2.6" />
        <path d="m8.4 10.7 7.2-3.9M8.4 13.3l7.2 3.9" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.8" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8.5" r="3.2" />
        <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
        <circle cx="17" cy="9.5" r="2.4" />
        <path d="M15.5 19a4.5 4.5 0 0 1 5-4.2" />
      </>
    ),
    refresh: (
      <>
        <path d="M20 11a8 8 0 0 0-14.6-4.5M4 4v4.5h4.5" />
        <path d="M4 13a8 8 0 0 0 14.6 4.5M20 20v-4.5h-4.5" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Z" />
        <path d="M9.5 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c.4.8 1.2 1.6 2.1 2l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .6-.5 1.2-1.1 1.4-.6.2-1.5.1-2.6-.4-1.8-.8-3.2-2.4-3.7-3.6-.4-.9-.4-2 .3-2.9Z" />
      </>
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

const policySections: PolicySectionData[] = [
  {
    id: "information-we-collect",
    number: 2,
    tocLabel: "Information We Collect",
    heading: "Information We Collect",
    icon: "layers",
    body: "We collect information you provide directly (such as name, email, business details), as well as usage data, device information, and data from connected platforms (Facebook, Instagram, WhatsApp) as permitted by you.",
  },
  {
    id: "how-we-use",
    number: 3,
    tocLabel: "How We Use Your Information",
    heading: "How We Use Your Information",
    icon: "gear",
    body: "We use your information to provide and improve our services, automate customer conversations, process orders, deliver support, and communicate important updates.",
  },
  {
    id: "information-sharing",
    number: 4,
    tocLabel: "Information Sharing",
    heading: "Information Sharing",
    icon: "share",
    body: "We do not sell your personal information. We may share limited data with trusted service providers (e.g., Meta platforms, hosting, analytics) only to operate and improve our services.",
  },
  {
    id: "data-security",
    number: 5,
    tocLabel: "Data Security",
    heading: "Data Security",
    icon: "shieldCheck",
    body: "We implement industry-standard security measures, including encryption, access controls, and regular monitoring, to keep your data safe and protected.",
  },
  {
    id: "data-retention",
    number: 6,
    tocLabel: "Data Retention",
    heading: "Data Retention",
    icon: "clock",
    body: "We retain your information only as long as necessary to provide our services, comply with legal obligations, and resolve disputes.",
  },
  {
    id: "your-rights",
    number: 7,
    tocLabel: "Your Rights & Choices",
    heading: "Your Rights & Choices",
    icon: "users",
    body: "You can access, update, or delete your information, revoke platform permissions, or contact us to make a privacy request at any time.",
  },
  {
    id: "third-party-services",
    number: 8,
    tocLabel: "Third-Party Services",
    heading: "Third-Party Services",
    icon: "doc",
    body: "Nirbhor AI connects with authorized third-party ecosystems such as Meta (Facebook, Instagram, WhatsApp), payment gateways, and courier APIs strictly under your explicit authorization and their respective privacy terms.",
  },
  {
    id: "changes-to-policy",
    number: 9,
    tocLabel: "Changes to This Policy",
    heading: "Changes to This Policy",
    icon: "refresh",
    body: "We may update this Privacy Policy periodically to reflect new features or regulatory requirements. Whenever material changes occur, we update the Effective Date above and notify workspace owners.",
  },
  {
    id: "contact-us",
    number: 10,
    tocLabel: "Contact Us",
    heading: "Contact Us",
    icon: "mail",
    body: (
      <>
        If you have any questions, data access requests, or privacy concerns, reach our privacy team
        anytime at <a href="mailto:info@deshit-bd.com">info@deshit-bd.com</a> or via our{" "}
        <Link href="/contact">Contact page</Link>.
      </>
    ),
  },
];

function Logo() {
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

function PrivacyHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Logo />
        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="Primary navigation">
          <Link href="/">Home</Link>
          <FeatureDropdown />
          <SolutionDropdown />
          <Link href="/use-cases">Use Cases</Link>
          <Link href="/success-stories">Success Stories</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Pricing</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className={styles.headerActions}>
          <Link className={styles.trialButton} href="/contact">
            <Icon name="calendar" size={14} />
            Start Free Trial
          </Link>
          <Link className={styles.demoButton} href="https://wa.me/8801537570379">
            Book a Demo
            <Icon name="arrow" size={14} />
          </Link>
        </div>
        <button
          type="button"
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

function PrivacyShieldIllustration() {
  return (
    <svg
      className={styles.shieldSvg}
      viewBox="0 0 380 280"
      fill="none"
      role="img"
      aria-label="3D security shield with padlock on an isometric platform"
    >
      <defs>
        <linearGradient id="shieldRim" x1="125" y1="22" x2="265" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFF9D5" />
          <stop offset="50%" stopColor="#A7EB32" />
          <stop offset="100%" stopColor="#A7EB32" />
        </linearGradient>
        <linearGradient id="shieldFace" x1="138" y1="34" x2="252" y2="196" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A7EB32" />
          <stop offset="55%" stopColor="#A7EB32" />
          <stop offset="100%" stopColor="#A7EB32" />
        </linearGradient>
        <linearGradient id="platformTop" x1="96" y1="204" x2="294" y2="246" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FCFB" />
          <stop offset="100%" stopColor="#F3FCF9" />
        </linearGradient>
        <linearGradient id="platformBase" x1="96" y1="226" x2="294" y2="264" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFF9D5" />
          <stop offset="50%" stopColor="#BCEE44" />
          <stop offset="100%" stopColor="#A7EB32" />
        </linearGradient>
        <linearGradient id="lockWhite" x1="175" y1="84" x2="215" y2="156" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#F8FCFB" />
        </linearGradient>
      </defs>

      {/* Isometric Base Platform */}
      <ellipse cx="196" cy="252" rx="122" ry="18" fill="#166534" opacity="0.2" />
      <path
        d="M92 224 196 200l104 24-104 28-104-28Z"
        fill="url(#platformBase)"
        transform="translate(0, 12)"
      />
      <path
        d="M96 220 196 196l100 24-100 26-100-26Z"
        fill="url(#platformTop)"
        stroke="#ffffff"
        strokeWidth="2"
      />
      <ellipse cx="196" cy="219" rx="44" ry="8" fill="#166534" opacity="0.18" />

      {/* Left Floating Frosted User Profile Card */}
      <g transform="rotate(-8 90 112)">
        <rect
          x="52"
          y="80"
          width="78"
          height="64"
          rx="14"
          fill="#F8FCFB"
          fillOpacity="0.92"
          stroke="#ffffff"
          strokeWidth="2"
        />
        <circle cx="91" cy="102" r="9" fill="#166534" />
        <path d="M75 123c2-7 8-10 16-10s14 3 16 10" fill="#166534" />
        <rect x="70" y="130" width="42" height="4.5" rx="2.2" fill="#DFF9D5" />
      </g>

      {/* Right Floating Frosted Document Card */}
      <g transform="rotate(8 302 126)">
        <rect
          x="266"
          y="90"
          width="70"
          height="74"
          rx="14"
          fill="#F8FCFB"
          fillOpacity="0.92"
          stroke="#ffffff"
          strokeWidth="2"
        />
        <rect x="281" y="110" width="40" height="5.5" rx="2.7" fill="#166534" />
        <rect x="281" y="123" width="40" height="5.5" rx="2.7" fill="#166534" />
        <rect x="281" y="136" width="26" height="5.5" rx="2.7" fill="#DFF9D5" />
      </g>

      {/* 3D Glossy Purple Shield */}
      <path
        d="M196 20 124 48v64c0 52 31 86 72 103 41-17 72-51 72-103V48L196 20Z"
        fill="url(#shieldRim)"
      />
      <path
        d="M196 31 135 55v55c0 44 26 74 61 89 35-15 61-45 61-89V55L196 31Z"
        fill="url(#shieldFace)"
      />
      {/* Left Half Subtle Highlight on Shield */}
      <path
        d="M196 31 135 55v55c0 44 26 74 61 89V31Z"
        fill="#ffffff"
        opacity="0.08"
      />

      {/* 3D White Padlock Inside Shield */}
      <path
        d="M178 106V91a18 18 0 0 1 36 0v15"
        stroke="url(#lockWhite)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <rect x="167" y="103" width="58" height="48" rx="12" fill="url(#lockWhite)" />
      <circle cx="196" cy="123" r="5.5" fill="#166534" />
      <path d="M196 127v11" stroke="#166534" strokeWidth="5" strokeLinecap="round" />

      {/* Bottom-Left Emerald Green Check Badge */}
      <rect
        x="110"
        y="162"
        width="38"
        height="38"
        rx="11"
        fill="#22c55e"
        stroke="#ffffff"
        strokeWidth="2.5"
      />
      <path
        d="m121 181 6 6 12-13"
        stroke="#ffffff"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PriorityPadlockSvg() {
  return (
    <svg className={styles.padlockSvg} viewBox="0 0 80 84" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="prioLockGrad" x1="16" y1="30" x2="64" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BCEE44" />
          <stop offset="100%" stopColor="#A7EB32" />
        </linearGradient>
      </defs>
      <path
        d="M26 36V24a14 14 0 0 1 28 0v12"
        stroke="#166534"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <rect x="16" y="34" width="48" height="42" rx="12" fill="url(#prioLockGrad)" />
      <circle cx="40" cy="51" r="5" fill="#ffffff" />
      <path d="M40 55v9" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

export default function PrivacyPolicyPage() {
  const [activeId, setActiveId] = useState<PolicySectionId>("overview");

  const tocItems: { id: PolicySectionId; label: string; icon: PolicyIconName }[] = [
    { id: "overview", label: "Overview", icon: "home" },
    ...policySections.map((sec) => ({
      id: sec.id,
      label: sec.tocLabel,
      icon: sec.icon,
    })),
  ];

  function handleJump(id: PolicySectionId) {
    setActiveId(id);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className={styles.page}>
      <PrivacyHeader />

      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <span className={styles.heroPill}>
                <Icon name="shieldCheck" size={15} />
                Legal &amp; Policies
              </span>

              <h1>
                Privacy <span>Policy</span>
              </h1>

              <p>
                Learn how Nirbhor AI collects, uses, protects, and manages your information when
                you use our platform.
              </p>

              <div className={styles.metaRow}>
                <span className={styles.metaItem}>
                  <Icon name="calendar31" size={16} />
                  <span>
                    <b>Last Updated:</b> November 2, 2026
                  </span>
                </span>
                <span className={styles.metaDivider} aria-hidden="true" />
                <span className={styles.metaItem}>
                  <Icon name="doc" size={16} />
                  <span>
                    <b>Effective Date:</b> November 2, 2026
                  </span>
                </span>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <PrivacyShieldIllustration />
            </div>
          </div>
        </section>

        <section className={styles.mainSection}>
          <div className={styles.container}>
            <div className={styles.contentGrid}>
              <aside className={styles.sidebarCol} aria-label="Privacy policy navigation">
                <div className={styles.tocCard}>
                  <h2 className={styles.tocTitle}>On This Page</h2>
                  <nav className={styles.tocList} aria-label="Table of contents">
                    {tocItems.map((item) => {
                      const isActive = activeId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className={`${styles.tocBtn} ${isActive ? styles.tocBtnActive : ""}`}
                          aria-current={isActive ? "true" : undefined}
                          onClick={() => handleJump(item.id)}
                        >
                          <Icon name={item.icon} size={17} />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className={styles.priorityCard}>
                  <PriorityPadlockSvg />
                  <h3>
                    Your Privacy
                    <br />
                    is Our <span>Priority</span>
                  </h3>
                  <p>
                    We are committed to keeping your data safe, secure, and confidential.
                  </p>
                </div>
              </aside>

              <div className={styles.policyContent}>
                <section id="overview" className={styles.overviewBlock}>
                  <h2>
                    <span className={styles.sectionNumber}>1.</span> Overview
                  </h2>
                  <p>
                    At Nirbhor AI, we value your privacy and are committed to protecting your
                    personal information. This Privacy Policy explains what information we collect,
                    how we use it, and the choices you have when using our platform, website, and
                    related services.
                  </p>
                </section>

                {policySections.map((sec) => (
                  <article
                    key={sec.id}
                    id={sec.id}
                    className={`${styles.policyCard} ${
                      activeId === sec.id ? styles.policyCardHighlighted : ""
                    }`}
                  >
                    <span className={styles.policyIconBox}>
                      <Icon name={sec.icon} size={24} />
                    </span>
                    <div>
                      <h3>
                        <span className={styles.sectionNumber}>{sec.number}.</span> {sec.heading}
                      </h3>
                      <p>{sec.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className={styles.container}>
            <div className={styles.ctaBanner}>
              <div className={styles.ctaCopy}>
                <h2>Have Questions About Our Privacy Policy?</h2>
                <p>
                  We&rsquo;re here to help. Get in touch with our team for any privacy-related
                  inquiries.
                </p>
              </div>

              <Link className={styles.ctaContactBtn} href="/contact">
                <Icon name="mail" size={16} />
                <span>Contact Us</span>
                <Icon name="arrow" size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
