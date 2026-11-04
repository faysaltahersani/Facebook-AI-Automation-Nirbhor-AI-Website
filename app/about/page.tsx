"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import FeatureDropdown from "../components/FeatureDropdown";
import SiteFooter from "../components/SiteFooter";
import SolutionDropdown from "../components/SolutionDropdown";
import styles from "./about.module.css";

type AboutIconName =
  | "calendar"
  | "arrow"
  | "info"
  | "rocket"
  | "play"
  | "users"
  | "chat"
  | "cart"
  | "trendUp"
  | "target"
  | "eye"
  | "bolt"
  | "shieldCheck"
  | "growthBars"
  | "mail"
  | "whatsapp";

interface StatItem {
  icon: AboutIconName;
  value: string;
  label: string;
}

interface CoreValueItem {
  icon: AboutIconName;
  title: string;
  description: string;
}

function Icon({ name, size = 22 }: { name: AboutIconName; size?: number }) {
  const paths: Record<AboutIconName, ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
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
        <path d="m10.5 8.8 5 3.2-5 3.2V8.8Z" fill="currentColor" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3.4" />
        <path d="M3 19a6 6 0 0 1 12 0" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M15.5 19a4.5 4.5 0 0 1 5.5-4.3" />
      </>
    ),
    chat: (
      <>
        <path d="M21 12a8.5 8.5 0 0 1-8.5 8.5H7l-4 3 1.3-4.6A8.5 8.5 0 1 1 21 12Z" />
        <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
      </>
    ),
    cart: (
      <>
        <path d="M3 4h2l2.3 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6" />
        <circle cx="10" cy="20" r="1.4" />
        <circle cx="18" cy="20" r="1.4" />
      </>
    ),
    trendUp: (
      <>
        <path d="m3 17 6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" />
        <path d="m16 8 4.5-4.5" />
      </>
    ),
    eye: (
      <>
        <path d="M2.5 12s3.8-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.8 6.5-9.5 6.5S2.5 12 2.5 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    bolt: <path d="m13 2-8.5 11.5h7.5L11 22l8.5-11.5H12L13 2Z" />,
    shieldCheck: (
      <>
        <path d="M12 3 4.5 6.2v5.3c0 5 3.2 8.7 7.5 10 4.3-1.3 7.5-5 7.5-10V6.2L12 3Z" />
        <path d="m9 12 2.2 2.2L15.5 10" />
      </>
    ),
    growthBars: (
      <>
        <path d="M4 20v-5M9 20v-8M14 20v-6M19 20v-9" />
        <path d="m4 11 5-4 4 2 7-6M16 3h4v4" />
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

const trustStats: StatItem[] = [
  { icon: "users", value: "500+", label: "Businesses Trust Us" },
  { icon: "chat", value: "2M+", label: "Customer Conversations" },
  { icon: "cart", value: "100K+", label: "Orders Processed" },
  { icon: "trendUp", value: "3X", label: "Average Sales Growth" },
];

const coreValues: CoreValueItem[] = [
  {
    icon: "bolt",
    title: "Innovation",
    description: "We use modern AI to solve real business challenges.",
  },
  {
    icon: "users",
    title: "Customer First",
    description: "Our success comes from the success of our customers.",
  },
  {
    icon: "shieldCheck",
    title: "Trust & Security",
    description: "We protect your data and keep your business safe.",
  },
  {
    icon: "growthBars",
    title: "Growth Together",
    description: "We grow with our customers through long-term partnership.",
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

function AboutHeader() {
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
          <Link className={styles.navActive} href="/about" aria-current="page">
            About Us
          </Link>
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

function AboutHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroPhotoWrap} aria-hidden="true">
        <Image
          className={styles.heroPhoto}
          src="/images/about/office-lobby.jpg"
          width={760}
          height={386}
          alt="Nirbhor AI modern office reception"
          priority
        />
        <div className={styles.heroPhotoFade} />
      </div>

      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={styles.heroPill}>
            <Icon name="info" size={15} />
            About Nirbhor AI
          </span>

          <h1>About Us</h1>

          <p>
            We are building the next generation of AI sales technology to help businesses grow on
            social media — faster, smarter, and more efficiently.
          </p>

          <div className={styles.heroActions}>
            <Link className={styles.primaryHeroBtn} href="/contact">
              <Icon name="rocket" size={16} />
              <span>Start Free Trial</span>
              <Icon name="arrow" size={15} />
            </Link>
            <Link className={styles.secondaryHeroBtn} href="https://wa.me/8801537570379">
              <Icon name="play" size={16} />
              <span>Book a Demo</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutStatsStrip() {
  return (
    <section className={styles.statsSection} aria-label="Nirbhor AI key milestones">
      <div className={styles.container}>
        <div className={styles.statsBand}>
          {trustStats.map((stat) => (
            <div className={styles.statItem} key={stat.label}>
              <span className={styles.statIcon}>
                <Icon name={stat.icon} size={32} />
              </span>
              <div>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OurStorySection() {
  return (
    <section className={styles.storySection}>
      <div className={styles.container}>
        <div className={styles.storyGrid}>
          <div className={styles.storyPhotoWrap}>
            <Image
              className={styles.storyPhoto}
              src="/images/about/team-story.jpg"
              width={540}
              height={388}
              alt="Nirbhor AI team collaborating around a laptop"
            />
          </div>

          <div className={styles.storyCopy}>
            <h2>
              Our <span>Story</span>
            </h2>

            <p>
              Nirbhor AI was created to solve a simple but powerful problem — how businesses can
              handle customer conversations, sales, and orders across Facebook, Instagram, and
              WhatsApp automatically. We believe AI can make social commerce easier, more efficient,
              and more profitable for businesses of all sizes.
            </p>

            <div className={styles.missionVisionGrid}>
              <article className={styles.mvCard}>
                <div className={styles.mvHeader}>
                  <Icon name="target" size={22} />
                  <h3>Our Mission</h3>
                </div>
                <p>
                  To empower businesses with AI that turns every customer conversation into sales,
                  effortlessly.
                </p>
              </article>

              <article className={styles.mvCard}>
                <div className={styles.mvHeader}>
                  <Icon name="eye" size={22} />
                  <h3>Our Vision</h3>
                </div>
                <p>
                  To become the leading AI sales platform for social commerce in emerging and global
                  markets.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CoreValuesSection() {
  return (
    <section className={styles.valuesSection}>
      <div className={styles.container}>
        <header className={styles.valuesHeader}>
          <h2>
            Our <span>Core Values</span>
          </h2>
          <p>The principles that guide everything we build, do, and deliver.</p>
        </header>

        <div className={styles.valuesGrid}>
          {coreValues.map((val) => (
            <article className={styles.valueItem} key={val.title}>
              <span className={styles.valueIconCircle}>
                <Icon name={val.icon} size={21} />
              </span>
              <div>
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutCtaBanner() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaBanner}>
          <div className={styles.ctaCopy}>
            <h2>Let&rsquo;s Grow Your Business Together</h2>
            <p>
              Join hundreds of businesses that are already using Nirbhor AI to convert more chats
              into orders.
            </p>
          </div>

          <div className={styles.ctaActions}>
            <Link className={styles.ctaWhiteBtn} href="/contact">
              <Icon name="calendar" size={16} />
              <span>Start Free Trial</span>
              <Icon name="arrow" size={15} />
            </Link>
            <Link className={styles.ctaOutlineBtn} href="https://wa.me/8801537570379">
              <Icon name="play" size={16} />
              <span>Book a Demo</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutFooter() {
  return <SiteFooter />;
}

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <AboutHeader />
      <main>
        <AboutHero />
        <AboutStatsStrip />
        <OurStorySection />
        <CoreValuesSection />
        <AboutCtaBanner />
      </main>
      <AboutFooter />
    </div>
  );
}
