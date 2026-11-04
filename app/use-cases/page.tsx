"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import FeatureDropdown from "../components/FeatureDropdown";
import SiteFooter from "../components/SiteFooter";
import SolutionDropdown from "../components/SolutionDropdown";
import { BrandIcon } from "../solutions/SolutionShared";
import styles from "./use-cases.module.css";

type UseCaseIconName =
  | "calendar"
  | "arrow"
  | "layers"
  | "bolt"
  | "users"
  | "growth"
  | "cart"
  | "shirt"
  | "monitor"
  | "beauty"
  | "cloche"
  | "car"
  | "pill"
  | "cap"
  | "building"
  | "dumbbell"
  | "lotus"
  | "grid"
  | "rocket"
  | "gear"
  | "sliders"
  | "shieldCheck"
  | "demoScreen"
  | "mail"
  | "whatsapp";

interface IndustryUseCase {
  icon: UseCaseIconName;
  title: string;
  description: string;
  sampleChat: string;
  workflows: string[];
}

interface WhyPointItem {
  icon: UseCaseIconName;
  title: string;
  subtitle: string;
}

function Icon({ name, size = 22 }: { name: UseCaseIconName; size?: number }) {
  const paths: Record<UseCaseIconName, ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16.5l9 5 9-5" />
      </>
    ),
    bolt: <path d="m13 2-8.5 11.5h7.5L11 22l8.5-11.5H12L13 2Z" />,
    users: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M3 19a6 6 0 0 1 12 0" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M15.5 19a4.5 4.5 0 0 1 5.5-4.3" />
      </>
    ),
    growth: (
      <>
        <path d="M4 20v-5M9 20v-8M14 20v-6M19 20v-9" />
        <path d="m4 11 5-4 4 2 7-6M16 3h4v4" />
      </>
    ),
    cart: (
      <>
        <path d="M3 4h2l2.3 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6" />
        <circle cx="10" cy="20" r="1.4" />
        <circle cx="18" cy="20" r="1.4" />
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
        <rect x="5" y="11" width="6" height="9" rx="1.2" />
        <path d="M6.5 11V7c0-1 .7-1.6 1.5-1.6S9.5 6 9.5 7v4" />
        <rect x="13.5" y="5.5" width="5.5" height="14.5" rx="1.5" />
        <path d="M13.5 10h5.5" />
      </>
    ),
    cloche: (
      <>
        <path d="M4 16a8 8 0 0 1 16 0H4Z" />
        <path d="M12 8V5.5" />
        <circle cx="12" cy="4.5" r="1" />
        <path d="M2.5 19h19" />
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
    pill: (
      <>
        <path d="m8.5 19.5-4-4a4.95 4.95 0 0 1 0-7l7-7a4.95 4.95 0 0 1 7 7l-7 7a4.95 4.95 0 0 1-7 0Z" />
        <path d="m8.5 8.5 7 7" />
      </>
    ),
    cap: (
      <>
        <path d="m2 9 10-5 10 5-10 5-10-5Z" />
        <path d="M6 11.5V16c0 1.8 2.7 3.2 6 3.2s6-1.4 6-3.2v-4.5M22 9v6" />
      </>
    ),
    building: (
      <>
        <path d="M4 20V6l8-3v17M12 9h8v11M3 20h18" />
        <path d="M7 9h2M7 13h2M7 17h2M15 13h2M15 17h2" />
      </>
    ),
    dumbbell: <path d="M6.5 8v8M17.5 8v8M4 9.5v5M20 9.5v5M6.5 12h11" />,
    lotus: (
      <>
        <path d="M12 5c2.5 3 3 6.5 0 11-3-4.5-2.5-8 0-11Z" />
        <path d="M12 16c3.5-1 6.5-4 7-8.5-3.5.5-5.8 2.8-7 8.5ZM12 16c-3.5-1-6.5-4-7-8.5 3.5.5 5.8 2.8 7 8.5Z" />
        <path d="M6 19h12" />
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
    rocket: (
      <>
        <path d="M4.5 16.5c-1.4 1.1-1.8 4.7-1.8 4.7s3.6-.4 4.7-1.8c.6-.7.6-1.8-.1-2.5-.7-.7-1.9-.8-2.8-.4Z" />
        <path d="m9 15-3-3s2-5 5-7c3-2 8-2 8-2s0 5-2 8c-2 3-7 5-7 5Z" />
        <circle cx="14" cy="8" r="1.8" />
      </>
    ),
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
      </>
    ),
    sliders: (
      <>
        <path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1" />
        <circle cx="15" cy="6" r="2" />
        <circle cx="9" cy="12" r="2" />
        <circle cx="17" cy="18" r="2" />
      </>
    ),
    shieldCheck: (
      <>
        <path d="M12 3 4.5 6.2v5.3c0 5 3.2 8.7 7.5 10 4.3-1.3 7.5-5 7.5-10V6.2L12 3Z" />
        <path d="m9 12 2.2 2.2L15.5 10" />
      </>
    ),
    demoScreen: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M9.5 10.5c.8 1 1.6 1.5 2.5 1.5s1.7-.5 2.5-1.5M8 20h8M12 16v4" />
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

const industriesList: IndustryUseCase[] = [
  {
    icon: "cart",
    title: "E-commerce & Online Stores",
    description: "Automate product inquiries, orders, and delivery updates.",
    sampleChat:
      "Instant catalog lookup, live stock verification, automated checkout capture, and courier status updates inside Messenger & WhatsApp.",
    workflows: [
      "Instant reply to comment & DM price queries",
      "Automated COD & bKash/Nagad order collection",
      "Real-time parcel & delivery status notifications",
    ],
  },
  {
    icon: "shirt",
    title: "Fashion & Lifestyle",
    description: "Manage product queries, size, color, and orders instantly.",
    sampleChat:
      "Recognizes outfit screenshots from Facebook & Instagram posts and guides shoppers through available sizes, colors, and fabric care.",
    workflows: [
      "Visual product recognition from customer screenshots",
      "Size chart & color variant availability check",
      "One-chat order confirmation & exchange assistance",
    ],
  },
  {
    icon: "monitor",
    title: "Electronics & Gadgets",
    description: "Answer specs, check stock, and take orders 24/7.",
    sampleChat:
      "Answers detailed technical specifications, warranty coverage, compatibility questions, and captures pre-orders around the clock.",
    workflows: [
      "Instant technical spec & model comparison replies",
      "Official warranty & EMI availability guidance",
      "24/7 high-intent order & pre-order capture",
    ],
  },
  {
    icon: "beauty",
    title: "Beauty & Personal Care",
    description: "Recommend products, share offers, and process orders.",
    sampleChat:
      "Recommends skincare & cosmetics tailored to skin type, highlights bundle offers, and automates repeat replenishment orders.",
    workflows: [
      "Personalized routine & shade recommendations",
      "Automated combo & promotional offer upsells",
      "Repeat customer reorder reminders",
    ],
  },
  {
    icon: "cloche",
    title: "Food & Beverage",
    description: "Take orders, manage menus, and send delivery updates.",
    sampleChat:
      "Shares daily menus, customizes meal combos or cake bookings, confirms delivery zones, and dispatches instant kitchen orders.",
    workflows: [
      "Interactive menu & combo sharing in chat",
      "Custom cake/catering & delivery slot booking",
      "Automated preparation & rider dispatch updates",
    ],
  },
  {
    icon: "car",
    title: "Auto Parts & Accessories",
    description: "Help customers find the right parts, check availability, and place orders.",
    sampleChat:
      "Matches parts by vehicle make, model, and year—or from part photos—before confirming stock and nationwide shipping.",
    workflows: [
      "Vehicle model & year compatibility matching",
      "Part photo/number lookup from catalog",
      "Instant wholesale & retail order confirmation",
    ],
  },
  {
    icon: "pill",
    title: "Healthcare & Pharmacy",
    description: "Handle product inquiries, medicine availability, and orders.",
    sampleChat:
      "Checks medicine and wellness stock quickly, escalates prescription reviews to licensed pharmacists, and schedules doorstep delivery.",
    workflows: [
      "Fast medicine & healthcare availability check",
      "Seamless human pharmacist escalation for prescriptions",
      "Scheduled home delivery & refill reminders",
    ],
  },
  {
    icon: "cap",
    title: "Education & Training",
    description: "Respond to course inquiries, share details, and manage enrollments.",
    sampleChat:
      "Shares course syllabuses, batch schedules, fee structures, and collects student admission registrations automatically.",
    workflows: [
      "Instant syllabus, batch timing & fee answers",
      "Automated student lead & enrollment capture",
      "Class schedule & webinar reminder follow-ups",
    ],
  },
  {
    icon: "building",
    title: "Real Estate",
    description: "Provide property details, answer questions, and capture leads.",
    sampleChat:
      "Shares floor plans, location highlights, pricing brochures, and books qualified site visits directly for your sales advisors.",
    workflows: [
      "Instant apartment/plot brochure & price sharing",
      "Budget & preferred location lead qualification",
      "Automated property viewing appointment booking",
    ],
  },
  {
    icon: "dumbbell",
    title: "Fitness & Wellness",
    description: "Share membership plans, class, schedules, and take sign-ups.",
    sampleChat:
      "Answers gym & studio membership packages, trainer availability, class timings, and captures trial pass sign-ups.",
    workflows: [
      "Membership tier & personal training package info",
      "Class timetable & free trial booking",
      "Automated renewal & follow-up reminders",
    ],
  },
  {
    icon: "lotus",
    title: "Salon & Spa",
    description: "Manage service bookings, share packages, and send reminders.",
    sampleChat:
      "Presents bridal & grooming packages, checks preferred time slots, confirms appointments, and sends automated visit reminders.",
    workflows: [
      "Service menu & seasonal package recommendations",
      "24/7 appointment slot booking via chat",
      "Automated confirmation & reminder messages",
    ],
  },
  {
    icon: "grid",
    title: "And Many More...",
    description: "Works for any business that chats with customers and takes orders.",
    sampleChat:
      "Whether you sell handmade crafts, travel packages, home decor, or B2B supplies, Nirbhor AI adapts to your exact products and chat flow.",
    workflows: [
      "Custom AI knowledge base for any catalog or service",
      "Works across Facebook, Instagram & WhatsApp",
      "Instant human handover whenever personal care is needed",
    ],
  },
];

const whyPoints: WhyPointItem[] = [
  {
    icon: "rocket",
    title: "Works on",
    subtitle: "Your Existing Channels",
  },
  {
    icon: "gear",
    title: "Fits Any",
    subtitle: "Business Model",
  },
  {
    icon: "sliders",
    title: "Customizable",
    subtitle: "for Your Products & Services",
  },
  {
    icon: "shieldCheck",
    title: "Scales with",
    subtitle: "Your Business",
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

function UseCasesHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Logo />
        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="Primary navigation">
          <Link href="/">Home</Link>
          <FeatureDropdown />
          <SolutionDropdown />
          <Link className={styles.navActive} href="/use-cases" aria-current="page">
            Use Cases
          </Link>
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

function HeadphoneMiniSvg({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M16 34v-4a16 16 0 0 1 32 0v4"
        stroke="#0E1F2F"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="11" y="31" width="11" height="18" rx="5.5" fill="#0E1F2F" />
      <rect x="42" y="31" width="11" height="18" rx="5.5" fill="#0E1F2F" />
      <ellipse cx="16.5" cy="40" rx="3" ry="6" fill="#475569" />
      <ellipse cx="47.5" cy="40" rx="3" ry="6" fill="#475569" />
    </svg>
  );
}

function UseCasesHeroScene() {
  return (
    <div className={styles.heroSceneWrap} aria-label="Nirbhor AI mobile chat order automation preview">
      {/* 3D Pedestal Platform */}
      <svg className={styles.pedestalSvg} viewBox="0 0 440 84" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="ucPedestalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#166534" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#A7EB32" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ucPedestalSide" x1="56" y1="30" x2="384" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3FCF9" />
            <stop offset="50%" stopColor="#DFF9D5" />
            <stop offset="100%" stopColor="#A7EB32" />
          </linearGradient>
          <linearGradient id="ucPedestalTop" x1="80" y1="12" x2="360" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F8FCFB" />
            <stop offset="100%" stopColor="#F3FCF9" />
          </linearGradient>
        </defs>
        <ellipse cx="220" cy="64" rx="196" ry="20" fill="url(#ucPedestalGlow)" />
        <path
          d="M58 30v16c0 12 72.5 21 162 21s162-9 162-21V30H58Z"
          fill="url(#ucPedestalSide)"
        />
        <ellipse
          cx="220"
          cy="30"
          rx="162"
          ry="19"
          fill="url(#ucPedestalTop)"
          stroke="#F8FCFB"
          strokeWidth="1.5"
        />
      </svg>

      {/* 3D Purple Shopping Bag with Checkmark */}
      <svg className={styles.bagBadgeSvg} viewBox="0 0 112 108" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="ucBagGrad" x1="18" y1="28" x2="84" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A7EB32" />
            <stop offset="55%" stopColor="#A7EB32" />
            <stop offset="100%" stopColor="#A7EB32" />
          </linearGradient>
        </defs>
        <path
          d="M36 32v-9a14 14 0 0 1 28 0v9"
          stroke="#166534"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M20 30h60l6 58a7 7 0 0 1-7 7H21a7 7 0 0 1-7-7l6-58Z"
          fill="url(#ucBagGrad)"
        />
        <circle cx="38" cy="40" r="2.6" fill="#F3FCF9" />
        <circle cx="62" cy="40" r="2.6" fill="#F3FCF9" />
        {/* Overlapping White Check Circle */}
        <circle cx="84" cy="80" r="18" fill="#ffffff" />
        <path
          d="m76.5 80 5 5 10.5-11"
          stroke="#166534"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Floating Social Channel Orbs */}
      <div className={styles.orbMessenger} aria-hidden="true">
        <BrandIcon brand="messenger" size={40} />
      </div>
      <div className={styles.orbWhatsapp} aria-hidden="true">
        <BrandIcon brand="whatsapp" size={44} />
      </div>
      <div className={styles.orbInstagram} aria-hidden="true">
        <BrandIcon brand="instagram" size={40} />
      </div>

      {/* Upright Smartphone Chat Mockup */}
      <div className={styles.phoneMockup}>
        <div className={styles.phoneScreen}>
          <div className={styles.phoneNotch} />
          <div className={styles.phoneHeader}>
            <span className={styles.phoneBrandBadge}>N</span>
            <div>
              <b>Nirbhor AI</b>
              <small>AI Sales Agent</small>
            </div>
          </div>

          <div className={styles.phoneCustomerBubble}>Do you have this product in stock?</div>

          <div className={styles.phoneProductThumb}>
            <HeadphoneMiniSvg size={36} />
          </div>

          <div className={styles.phoneAiRow}>
            <span className={styles.phoneAiMiniBadge}>N</span>
            <div className={styles.phoneAiBubble}>
              Yes! It&rsquo;s in stock. Would you like to place an order now? 🎉
            </div>
          </div>

          <div className={styles.phoneOrderBtn}>Order Now</div>
        </div>
      </div>
    </div>
  );
}

function UseCasesHero() {
  const highlights: { icon: UseCaseIconName; line1: string; line2: string }[] = [
    { icon: "bolt", line1: "Automate", line2: "Sales" },
    { icon: "users", line1: "Handle More", line2: "Customers" },
    { icon: "growth", line1: "Grow Your", line2: "Revenue" },
  ];

  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={styles.heroPill}>
            <Icon name="layers" size={15} />
            Use Cases &amp; Industries
          </span>

          <h1>
            Perfect for Businesses
            <br />
            Across <span>Multiple Industries</span>
          </h1>

          <p>
            Nirbhor AI works for any business that receives customer inquiries, takes orders, or
            sells products through Facebook, Instagram, or WhatsApp.
          </p>

          <div className={styles.heroHighlights}>
            {highlights.map((item) => (
              <div className={styles.highlightItem} key={item.line1}>
                <span className={styles.highlightIcon}>
                  <Icon name={item.icon} size={19} />
                </span>
                <div>
                  <strong>{item.line1}</strong>
                  <strong>{item.line2}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.heroVisual}>
          <UseCasesHeroScene />
        </div>
      </div>
    </section>
  );
}

function IndustryBenefitSection() {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryUseCase | null>(null);

  return (
    <section className={styles.industriesSection} id="industries">
      <div className={styles.container}>
        <header className={styles.sectionHeader}>
          <h2>
            Which Businesses Can Benefit from <span>Nirbhor AI?</span>
          </h2>
          <p>
            From retail to services, Nirbhor AI is built for any business that wants to automate
            customer conversations, capture orders, and increase sales.
          </p>
        </header>

        <div className={styles.industryGrid}>
          {industriesList.map((item) => (
            <button
              key={item.title}
              type="button"
              className={styles.industryCard}
              onClick={() => setSelectedIndustry(item)}
            >
              <span className={styles.industryIconWrap}>
                <Icon name={item.icon} size={24} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <span className={styles.cardArrowBadge} aria-hidden="true">
                <Icon name="arrow" size={14} />
              </span>
            </button>
          ))}
        </div>

        {selectedIndustry && (
          <div
            className={styles.modalBackdrop}
            role="dialog"
            aria-modal="true"
            aria-labelledby="industry-modal-title"
            onClick={() => setSelectedIndustry(null)}
          >
            <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <div className={styles.modalTitleGroup}>
                  <span className={styles.industryIconWrap}>
                    <Icon name={selectedIndustry.icon} size={24} />
                  </span>
                  <h3 id="industry-modal-title">{selectedIndustry.title}</h3>
                </div>
                <button
                  type="button"
                  className={styles.modalClose}
                  aria-label="Close industry preview"
                  onClick={() => setSelectedIndustry(null)}
                >
                  ×
                </button>
              </div>

              <div className={styles.modalBody}>
                <p>{selectedIndustry.sampleChat}</p>
                <ul className={styles.modalWorkflowList}>
                  {selectedIndustry.workflows.map((wf) => (
                    <li key={wf}>
                      <i aria-hidden="true">✓</i>
                      <span>{wf}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.modalActions}>
                <Link className={styles.trialButton} href="https://wa.me/8801537570379">
                  Book a Demo
                </Link>
                <Link className={styles.demoButton} href="/contact">
                  Start Free Trial
                  <Icon name="arrow" size={14} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function WhyItWorksBand() {
  return (
    <section className={styles.whyBandSection}>
      <div className={styles.container}>
        <div className={styles.whyBand}>
          <div className={styles.whyHeading}>
            <h2>
              Why It Works
              <br />
              for All These <span>Businesses</span>
            </h2>
          </div>

          {whyPoints.map((point) => (
            <div className={styles.whyPoint} key={point.title}>
              <span className={styles.whyPointIcon}>
                <Icon name={point.icon} size={24} />
              </span>
              <div>
                <strong>{point.title}</strong>
                <span>{point.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudioHeadphoneCardSvg() {
  return (
    <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hpBg" x1="0" y1="0" x2="140" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FCFB" />
          <stop offset="100%" stopColor="#F3FCF9" />
        </linearGradient>
        <linearGradient id="hpBand" x1="30" y1="20" x2="110" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#142B3B" />
          <stop offset="50%" stopColor="#0E1F2F" />
          <stop offset="100%" stopColor="#0E1F2F" />
        </linearGradient>
      </defs>
      <rect width="140" height="140" fill="url(#hpBg)" />
      <ellipse cx="72" cy="122" rx="36" ry="7" fill="#166534" opacity="0.18" />
      <path
        d="M36 74v-9c0-21 15.2-37 34-37s34 16 34 37v9"
        stroke="url(#hpBand)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <rect x="24" y="66" width="22" height="40" rx="11" fill="url(#hpBand)" transform="rotate(-8 35 86)" />
      <rect x="92" y="66" width="22" height="40" rx="11" fill="url(#hpBand)" transform="rotate(8 103 86)" />
      <ellipse cx="42" cy="86" rx="6" ry="15" fill="#475569" transform="rotate(-8 42 86)" />
      <ellipse cx="96" cy="86" rx="6" ry="15" fill="#475569" transform="rotate(8 96 86)" />
    </svg>
  );
}

function SkincareBottlesCardSvg() {
  return (
    <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="skinBg" x1="0" y1="0" x2="140" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8f6f2" />
          <stop offset="100%" stopColor="#e8e1d5" />
        </linearGradient>
        <linearGradient id="amberGlass" x1="0" y1="45" x2="0" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#652b06" />
        </linearGradient>
      </defs>
      <rect width="140" height="140" fill="url(#skinBg)" />
      <ellipse cx="70" cy="118" rx="54" ry="11" fill="#d6cec2" />
      {/* Frosted Spray Bottle */}
      <rect x="26" y="54" width="24" height="58" rx="6" fill="#d8e2dc" stroke="#b7c6be" />
      <path d="M33 54v-9h10v9M28 45h16l5-5H32l-4 5Z" fill="#27272a" />
      {/* Tall Amber Pump Bottle */}
      <rect x="58" y="48" width="26" height="64" rx="7" fill="url(#amberGlass)" />
      <rect x="61" y="66" width="20" height="28" rx="2" fill="#fef3c7" />
      <path d="M68 48v-9h6v9M65 39h15" stroke="#1f2937" strokeWidth="3.5" strokeLinecap="round" />
      {/* Small Amber Dropper Bottle */}
      <rect x="90" y="64" width="22" height="48" rx="6" fill="url(#amberGlass)" />
      <rect x="93" y="78" width="16" height="20" rx="2" fill="#fef3c7" />
      <rect x="97" y="54" width="8" height="10" rx="2" fill="#1f2937" />
      {/* Warm Botanical Accents */}
      <circle cx="52" cy="114" r="5" fill="#f59e0b" />
      <circle cx="64" cy="116" r="4.5" fill="#fbbf24" />
      <circle cx="76" cy="115" r="5" fill="#d97706" />
    </svg>
  );
}

function FoodRealEstateCardSvg() {
  return (
    <svg viewBox="0 0 140 140" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="skyBg" x1="0" y1="0" x2="0" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#e0f2fe" />
        </linearGradient>
      </defs>
      <rect width="140" height="140" fill="url(#skyBg)" />
      {/* Green Lawn */}
      <rect x="0" y="88" width="140" height="52" fill="#86efac" />
      {/* Modern Suburban House */}
      <path d="M52 54 92 28l40 26H52Z" fill="#334155" />
      <rect x="60" y="54" width="64" height="40" fill="#f8fafc" stroke="#cbd5e1" />
      <rect x="70" y="62" width="14" height="14" rx="2" fill="#38bdf8" />
      <rect x="100" y="62" width="14" height="14" rx="2" fill="#38bdf8" />
      <rect x="87" y="72" width="10" height="22" fill="#475569" />
      {/* Gourmet Cheeseburger in Foreground Left */}
      <ellipse cx="44" cy="126" rx="32" ry="6" fill="#14532d" opacity="0.28" />
      <path d="M16 116h56a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8Z" fill="#d97706" />
      <rect x="14" y="108" width="60" height="8" rx="4" fill="#5c2808" />
      <path d="M14 108h60l-6 5-8-4-9 5-9-5-9 4-9-4-10-1Z" fill="#facc15" />
      <path d="M13 105c6-3 12 2 18 0s12-3 18 0 12 2 18 0 6-2 8 0" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
      <path d="M16 102c0-14 12-23 28-23s28 9 28 23H16Z" fill="#ea8a2a" />
      <circle cx="34" cy="88" r="1.4" fill="#fef3c7" />
      <circle cx="44" cy="85" r="1.4" fill="#fef3c7" />
      <circle cx="54" cy="89" r="1.4" fill="#fef3c7" />
    </svg>
  );
}

function UseCasesCtaBanner() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaBanner}>
          <div className={styles.ctaCopy}>
            <h2>
              See How Nirbhor AI Can
              <br />
              Work for Your Business
            </h2>
            <p>
              Automate conversations, capture orders, and grow your sales — no matter your
              industry.
            </p>
          </div>

          <div className={styles.ctaCollage} aria-hidden="true">
            <div className={`${styles.collageCard} ${styles.collageCard1}`}>
              <Image
                src="/images/use-cases/fashion-rack.jpg"
                width={120}
                height={120}
                alt="Fashion boutique clothing rack"
              />
            </div>
            <div className={`${styles.collageCard} ${styles.collageCard2}`}>
              <StudioHeadphoneCardSvg />
            </div>
            <div className={`${styles.collageCard} ${styles.collageCard3}`}>
              <SkincareBottlesCardSvg />
            </div>
            <div className={`${styles.collageCard} ${styles.collageCard4}`}>
              <FoodRealEstateCardSvg />
            </div>
          </div>

          <div className={styles.ctaActions}>
            <Link className={styles.ctaWhiteBtn} href="/contact">
              <Icon name="calendar" size={16} />
              <span>Start Free Trial</span>
              <Icon name="arrow" size={15} />
            </Link>
            <Link className={styles.ctaOutlineBtn} href="https://wa.me/8801537570379">
              <Icon name="demoScreen" size={16} />
              <span>Book a Demo</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function UseCasesFooter() {
  return <SiteFooter />;
}

export default function UseCasesPage() {
  return (
    <div className={styles.page}>
      <UseCasesHeader />
      <main>
        <UseCasesHero />
        <IndustryBenefitSection />
        <WhyItWorksBand />
        <UseCasesCtaBanner />
      </main>
      <UseCasesFooter />
    </div>
  );
}
