import Link from "next/link";
import {
  BrandIcon,
  SolutionFooter,
  SolutionHeader,
  SolutionIcon,
  SolutionTabs,
  type SolutionIconName,
} from "../SolutionShared";
import styles from "../solutions.module.css";

const industries: {
  icon: SolutionIconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "cart",
    title: "E-commerce & Online Store",
    description: "Automate product queries, orders, and delivery updates.",
  },
  {
    icon: "shirt",
    title: "Fashion & Lifestyle",
    description: "Manage size, color, stock, and orders with AI.",
  },
  {
    icon: "monitor",
    title: "Electronics & Gadgets",
    description: "Answer specs, check stock, and take orders 24/7.",
  },
  {
    icon: "beauty",
    title: "Beauty & Personal Care",
    description: "Recommend products, share offers, and process orders.",
  },
  {
    icon: "burger",
    title: "Food & Beverage",
    description: "Take orders, manage menus, and send delivery updates.",
  },
  {
    icon: "car",
    title: "Auto Parts & Accessories",
    description: "Help customers find the right parts, check availability, and place orders.",
  },
  {
    icon: "medical",
    title: "Healthcare & Pharmacy",
    description: "Handle product inquiries, medicine availability, and appointment requests.",
  },
  {
    icon: "cap",
    title: "Education & Training",
    description: "Respond to course inquiries, share details, and manage enrollments.",
  },
  {
    icon: "dumbbell",
    title: "Fitness & Wellness",
    description: "Share membership plans, class schedules, and take sign-ups.",
  },
  {
    icon: "lotus",
    title: "Salon & Spa",
    description: "Manage service bookings, share packages, and send reminders.",
  },
  {
    icon: "building",
    title: "Real Estate",
    description: "Provide property details, answer questions, and capture leads.",
  },
  {
    icon: "grid",
    title: "And Many More",
    description: "Works for any business that chats with customers and takes orders.",
  },
];

const stats: {
  icon: SolutionIconName;
  value: string;
  label: string;
}[] = [
  { icon: "users", value: "500+", label: "Businesses" },
  { icon: "chat", value: "2M+", label: "Customer Conversations" },
  { icon: "cart", value: "100K+", label: "Orders Processed" },
  { icon: "growth", value: "3X", label: "Average Sales Growth" },
];

function StorefrontIllustration() {
  return (
    <svg
      className={styles.storefrontSvg}
      viewBox="0 0 280 250"
      fill="none"
      aria-hidden="true"
    >
      {/* Base platform */}
      <ellipse cx="145" cy="226" rx="115" ry="16" fill="#DFF9D5" opacity="0.45" />
      <rect x="44" y="206" width="202" height="14" rx="7" fill="url(#storeBase)" />

      {/* Main shop body */}
      <rect
        x="56"
        y="68"
        width="178"
        height="138"
        rx="12"
        fill="url(#storeWall)"
        stroke="#F3FCF9"
        strokeWidth="2"
      />
      <rect x="56" y="68" width="178" height="22" rx="8" fill="url(#storeRoof)" />

      {/* Top Cart Badge */}
      <rect
        x="116"
        y="30"
        width="58"
        height="42"
        rx="12"
        fill="url(#cartSignGrad)"
        stroke="#F8FCFB"
        strokeWidth="2"
      />
      <path
        d="M133 43h4l2.4 11h11.6l2.2-8H137"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="141" cy="58" r="1.8" fill="#fff" />
      <circle cx="149" cy="58" r="1.8" fill="#fff" />

      {/* Striped Awning */}
      <g>
        <path d="M48 90h34l-6 26c-2 6-9 10-16 10s-13-4-12-10l0-26Z" fill="#166534" />
        <path d="M82 90h34l-3 26c-1 6-7 10-15 10s-14-4-16-10l0-26Z" fill="#F8FCFB" />
        <path d="M116 90h34v26c0 6-7 10-15 10s-15-4-19-10V90Z" fill="#166534" />
        <path d="M150 90h34l3 26c1 6-6 10-14 10s-15-4-23-10V90Z" fill="#F8FCFB" />
        <path d="M184 90h34l6 26c1 6-5 10-13 10s-15-4-27-10V90Z" fill="#166534" />
      </g>

      {/* Left Shop Window with Shopping Bag */}
      <rect
        x="72"
        y="134"
        width="64"
        height="54"
        rx="8"
        fill="#F8FCFB"
        stroke="#DFF9D5"
        strokeWidth="2"
      />
      <rect x="92" y="152" width="24" height="24" rx="4" fill="#fff" stroke="#166534" strokeWidth="1.8" />
      <path d="M98 152v-4a6 6 0 0 1 12 0v4" stroke="#166534" strokeWidth="1.8" />

      {/* Shop Door */}
      <rect
        x="152"
        y="130"
        width="56"
        height="76"
        rx="8"
        fill="url(#doorGrad)"
        stroke="#DFF9D5"
        strokeWidth="2"
      />
      <rect x="160" y="138" width="40" height="60" rx="5" fill="#166534" opacity="0.55" />
      <circle cx="194" cy="170" r="2.5" fill="#F8FCFB" />

      {/* Potted Plant on Left */}
      <ellipse cx="36" cy="182" rx="14" ry="8" fill="#22c55e" />
      <path d="M36 190c-8-10-12-22-4-28 6 4 8 14 4 28Z" fill="#16a34a" />
      <path d="M36 190c8-10 12-22 4-28-6 4-8 14-4 28Z" fill="#4ade80" />
      <path d="M26 188h20l-3 22H29l-3-22Z" fill="#F3FCF9" stroke="#DFF9D5" strokeWidth="1.5" />

      <defs>
        <linearGradient id="storeWall" x1="56" y1="68" x2="234" y2="206" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#F8FCFB" />
        </linearGradient>
        <linearGradient id="storeRoof" x1="56" y1="68" x2="234" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A7EB32" />
          <stop offset="1" stopColor="#A7EB32" />
        </linearGradient>
        <linearGradient id="cartSignGrad" x1="116" y1="30" x2="174" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#166534" />
          <stop offset="1" stopColor="#A7EB32" />
        </linearGradient>
        <linearGradient id="doorGrad" x1="152" y1="130" x2="208" y2="206" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A7EB32" />
          <stop offset="1" stopColor="#A7EB32" />
        </linearGradient>
        <linearGradient id="storeBase" x1="44" y1="206" x2="246" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A7EB32" />
          <stop offset="1" stopColor="#A7EB32" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function IndustryHeroVisual() {
  return (
    <div className={styles.visualWrap}>
      <svg
        className={styles.burstLines}
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M14 26 6 12M21 23 19 6M28 26l4-10"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      <div className={styles.industryScene}>
        <div className={styles.storefrontWrap}>
          <StorefrontIllustration />
        </div>

        <div className={styles.industryChatCard}>
          <div className={styles.queryPillRow}>
            <BrandIcon brand="messenger" size={30} />
            <span className={styles.queryPillText}>Product inquiry?</span>
          </div>
          <div className={styles.queryPillRow}>
            <BrandIcon brand="whatsapp" size={30} />
            <span className={styles.queryPillText}>Place an order?</span>
          </div>
          <div className={styles.queryPillRow}>
            <BrandIcon brand="instagram" size={30} />
            <span className={styles.queryPillText}>Check stock?</span>
          </div>

          <div className={styles.aiHelpBanner}>
            <span className={styles.aiSparkleBadge}>
              <SolutionIcon name="sparkle" size={17} />
            </span>
            <div>
              <b>Nirbhor AI</b>
              <span>
                I can help with that! <i className={styles.greenCheckMini}>✓</i>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BagCtaIllustration() {
  return (
    <svg width="142" height="108" viewBox="0 0 142 108" fill="none" aria-hidden="true">
      <ellipse cx="66" cy="92" rx="48" ry="11" fill="#166534" opacity="0.45" />
      <ellipse cx="66" cy="87" rx="42" ry="9" fill="#DFF9D5" />
      <path
        d="M40 34h52l5 48a6 6 0 0 1-6 6H41a6 6 0 0 1-6-6l5-48Z"
        fill="url(#bagBodyGrad)"
        stroke="#F8FCFB"
        strokeWidth="1.8"
      />
      <path
        d="M54 34v-7a12 12 0 0 1 24 0v7"
        stroke="#fff"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="96" cy="74" r="16" fill="#fff" />
      <path
        d="m89 74 4.5 4.5L103 69"
        stroke="#166534"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="bagBodyGrad" x1="36" y1="34" x2="96" y2="88" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3FCF9" />
          <stop offset="1" stopColor="#A7EB32" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function SolutionsByIndustryPage() {
  return (
    <main className={styles.page}>
      <SolutionHeader />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.heroPill}>
              <SolutionIcon name="layers" size={14} />
              Solutions by Industry
            </span>
            <h1>
              AI Solutions for
              <br />
              <span>Your Industry</span>
            </h1>
            <p>
              Ready-to-use AI sales solutions tailored for different businesses. Automate
              conversations, capture orders, and grow sales in your industry.
            </p>
            <div className={styles.heroButtons}>
              <Link className={styles.primaryBtn} href="/contact">
                <SolutionIcon name="rocket" size={16} />
                Start Free Trial
                <SolutionIcon name="arrow" size={15} />
              </Link>
              <a className={styles.secondaryBtn} href="https://wa.me/8801537570379">
                <SolutionIcon name="play" size={16} />
                Watch Industry Demo
              </a>
            </div>
          </div>

          <IndustryHeroVisual />
        </div>
      </section>

      <SolutionTabs active="industry" />

      <section className={styles.sectionBlock} id="industry-grid">
        <div className={styles.container}>
          <header className={styles.sectionHeader}>
            <h2>
              Explore Solutions <span>by Industry</span>
            </h2>
            <p>
              See how businesses like yours are using Nirbhor AI to save time, increase sales, and
              deliver better customer experiences.
            </p>
          </header>

          <div className={styles.industryGrid}>
            {industries.map((item) => (
              <Link className={styles.industryCard} href="/contact" key={item.title}>
                <div className={styles.industryIcon}>
                  <SolutionIcon name={item.icon} size={22} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className={styles.cardArrowCircle} aria-hidden="true">
                  <SolutionIcon name="arrow" size={13} />
                </span>
              </Link>
            ))}
          </div>

          <div className={styles.statsBand}>
            {stats.map((stat) => (
              <article className={styles.statItem} key={stat.label}>
                <span className={styles.statIcon}>
                  <SolutionIcon name={stat.icon} size={30} />
                </span>
                <div>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              </article>
            ))}
          </div>

          <section className={styles.ctaBanner}>
            <div className={styles.ctaVisual}>
              <BagCtaIllustration />
            </div>
            <div className={styles.ctaCopy}>
              <h2>Is Your Industry a Good Fit?</h2>
              <p>
                Most likely, yes! Nirbhor AI works for any business that sells products or services
                through chat.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Link className={styles.ctaPrimary} href="/contact">
                <SolutionIcon name="calendar" size={15} />
                Start Free Trial
                <SolutionIcon name="arrow" size={14} />
              </Link>
              <a className={styles.ctaSecondary} href="https://wa.me/8801537570379">
                <SolutionIcon name="play" size={15} />
                Book a Demo
              </a>
            </div>
          </section>
        </div>
      </section>

      <SolutionFooter />
    </main>
  );
}
