"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import FeatureDropdown from "../components/FeatureDropdown";
import SiteFooter from "../components/SiteFooter";
import SolutionDropdown from "../components/SolutionDropdown";
import styles from "./success-stories.module.css";

type IconName =
  | "calendar"
  | "arrow"
  | "check"
  | "cart"
  | "users"
  | "bolt"
  | "layers"
  | "clock"
  | "bag"
  | "lipstick"
  | "monitor"
  | "bars"
  | "headset"
  | "coins"
  | "mail"
  | "phone";

interface GlanceMetric {
  icon: IconName;
  value: string;
  label: string;
}

interface KpiMetric {
  icon: IconName;
  value: string;
  label: string;
}

interface CaseStudy {
  brand: string;
  category: string;
  brandIcon: IconName;
  photo: string;
  photoAlt: string;
  quote: ReactNode;
  authorName: string;
  authorRole: string;
  impacts: string[];
  kpis: KpiMetric[];
}

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    check: <path d="m5 12.5 4.2 4.2L19 7" />,
    cart: (
      <>
        <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.5L21 7H6" />
        <circle cx="10" cy="20" r="1.3" />
        <circle cx="18" cy="20" r="1.3" />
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
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16.5l9 5 9-5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    bag: (
      <>
        <path d="M6 8h12l1 12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L6 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
    lipstick: (
      <>
        <rect x="8" y="11" width="8" height="10" rx="1.5" />
        <path d="M9.5 11V6.5c0-1.8 2.2-3.5 5-2.5V11" />
        <path d="M8 15h8" />
      </>
    ),
    monitor: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
    bars: <path d="M5 19v-4M10 19v-7M15 19V9M20 19V5" />,
    headset: (
      <>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <path d="M4 14a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2v-2ZM20 14a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2v-2Z" />
      </>
    ),
    coins: (
      <>
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v5c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 11v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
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

const glanceMetrics: GlanceMetric[] = [
  { icon: "users", value: "500+", label: "Businesses Automating Sales" },
  { icon: "cart", value: "3.8X", label: "Average Order Growth" },
  { icon: "layers", value: "87%", label: "Reduction in Support Cost" },
  { icon: "clock", value: "< 10 sec", label: "Average Response Time" },
];

const caseStudies: CaseStudy[] = [
  {
    brand: "TrendStyle BD",
    category: "Fashion & Lifestyle",
    brandIcon: "bag",
    photo: "/images/success/rahat-ahmed.png",
    photoAlt: "Rahat Ahmed, Founder of TrendStyle BD",
    quote: (
      <>
        &ldquo;Nirbhor AI handles 90% of our customer queries automatically. We&rsquo;ve reduced our
        moderator team from 15 to just 2 and our orders have increased significantly.&rdquo;
      </>
    ),
    authorName: "— Rahat Ahmed",
    authorRole: "Founder, TrendStyle BD",
    impacts: [
      "Automated comment & message replies",
      "24/7 AI sales support",
      "Quick order collection",
      "Seamless handover to human agents",
      "Real-time performance analytics",
    ],
    kpis: [
      { icon: "bars", value: "+320%", label: "Order Increase" },
      { icon: "users", value: "-87%", label: "Support Cost" },
      { icon: "clock", value: "< 8 sec", label: "Response Time" },
    ],
  },
  {
    brand: "GlowCare Cosmetics",
    category: "Beauty & Personal Care",
    brandIcon: "lipstick",
    photo: "/images/success/nabila-islam.png",
    photoAlt: "Nabila Islam, CEO of GlowCare Cosmetics",
    quote: (
      <>
        &ldquo;Customer response is now instant, accurate, and personalized. Our customers love the
        fast support, and our conversion rate has improved by <strong>4X.</strong>&rdquo;
      </>
    ),
    authorName: "— Nabila Islam",
    authorRole: "CEO, GlowCare Cosmetics",
    impacts: [
      "AI understands product questions",
      "Suggests relevant products",
      "Handles images & screenshots",
      "Follow-up with interested customers",
      "Complete order management",
    ],
    kpis: [
      { icon: "bars", value: "+400%", label: "Conversion Rate" },
      { icon: "layers", value: "-70%", label: "Operational Cost" },
      { icon: "headset", value: "24/7", label: "Active Sales Support" },
    ],
  },
  {
    brand: "TechZone BD",
    category: "Electronics & Gadgets",
    brandIcon: "monitor",
    photo: "/images/success/fahim-chowdhury.png",
    photoAlt: "Fahim Chowdhury, Owner of TechZone BD",
    quote: (
      <>
        &ldquo;We used to miss many leads during peak hours. With Nirbhor AI, every comment and
        message gets an instant reply, and we never lose a potential customer anymore.&rdquo;
      </>
    ),
    authorName: "— Fahim Chowdhury",
    authorRole: "Owner, TechZone BD",
    impacts: [
      "Handles high volume of comments",
      "Checks real-time stock & price",
      "Captures and tracks orders",
      "Supports multiple Facebook Pages",
      "Detailed sales & customer analytics",
    ],
    kpis: [
      { icon: "bars", value: "+275%", label: "Qualified Leads" },
      { icon: "users", value: "-80%", label: "Moderator Workload" },
      { icon: "coins", value: "3.5X", label: "ROI in 3 Months" },
    ],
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

function SuccessHeader() {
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
          <Link className={styles.navActive} href="/success-stories" aria-current="page">
            Success Stories
          </Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Pricing</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className={styles.headerActions}>
          <Link className={styles.trialButton} href="/contact">
            <Icon name="calendar" size={14} />
            Start Free Trial
          </Link>
          <a className={styles.demoButton} href="https://wa.me/8801537570379">
            Book a Demo
            <Icon name="arrow" size={14} />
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

function BusinessImpactCard() {
  const miniStats: { icon: IconName; value: string; label: string }[] = [
    { icon: "cart", value: "+3.8X", label: "Order Growth" },
    { icon: "users", value: "-87%", label: "Moderator Cost" },
    { icon: "bolt", value: "< 10 sec", label: "Avg. Response Time" },
  ];

  return (
    <div className={styles.impactHeroCard}>
      <div className={styles.impactChartCol}>
        <h3>Business Impact</h3>
        <small>(After Using Nirbhor AI)</small>
        <svg className={styles.impactChartSvg} viewBox="0 0 185 112" fill="none" aria-hidden="true">
          <line x1="12" y1="30" x2="172" y2="30" stroke="#F8FCFB" strokeWidth="1" />
          <line x1="12" y1="58" x2="172" y2="58" stroke="#F8FCFB" strokeWidth="1" />
          <line x1="12" y1="86" x2="172" y2="86" stroke="#F8FCFB" strokeWidth="1" />
          <rect x="20" y="76" width="22" height="28" rx="4" fill="#F3FCF9" />
          <rect x="56" y="64" width="22" height="40" rx="4" fill="#DFF9D5" />
          <rect x="92" y="48" width="22" height="56" rx="4" fill="#166534" />
          <rect x="128" y="30" width="22" height="74" rx="4" fill="#166534" />
          <path
            d="M18 68 C 58 60, 98 44, 150 14"
            stroke="#166534"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M140 12h12v11"
            stroke="#166534"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className={styles.impactMetricsCol}>
        {miniStats.map((stat) => (
          <div className={styles.impactMiniStat} key={stat.label}>
            <span className={styles.impactMiniIcon}>
              <Icon name={stat.icon} size={19} />
            </span>
            <div>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HeroSection() {
  const checks = ["Higher Sales", "Lower Cost", "Faster Response"];

  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={styles.heroPill}>Success Stories</span>
          <h1>
            Real Businesses,
            <br />
            Real Results with
            <br />
            <span>Nirbhor AI</span>
          </h1>
          <p>
            See how e-commerce brands are increasing sales, reducing support costs, and handling
            thousands of customer conversations automatically.
          </p>
          <div className={styles.heroChecks}>
            {checks.map((item) => (
              <span key={item}>
                <i className={styles.heroCheckDot}>
                  <Icon name="check" size={11} />
                </i>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.leaderPortraitWrap}>
            <Image
              className={styles.leaderPortrait}
              src="/images/success/hero-businesswoman.jpg"
              width={248}
              height={310}
              alt="E-commerce business leader using Nirbhor AI"
              priority
            />
          </div>
          <BusinessImpactCard />
        </div>
      </div>
    </section>
  );
}

function SuccessAtGlance() {
  return (
    <section className={styles.glanceSection}>
      <div className={styles.container}>
        <header className={styles.sectionHeader}>
          <h2>
            <span>Success</span> at a Glance
          </h2>
          <p>Real results from real businesses using Nirbhor AI.</p>
        </header>

        <div className={styles.glanceGrid}>
          {glanceMetrics.map((metric) => (
            <article className={styles.glanceCard} key={metric.label}>
              <span className={styles.glanceIcon}>
                <Icon name={metric.icon} size={26} />
              </span>
              <b>{metric.value}</b>
              <span>{metric.label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryCard({ story }: { story: CaseStudy }) {
  return (
    <article className={styles.storyCard}>
      <div className={styles.storyPhotoWrap}>
        <Image
          className={styles.storyPhoto}
          src={story.photo}
          width={220}
          height={200}
          alt={story.photoAlt}
        />
      </div>

      <div className={styles.storyQuoteCol}>
        <div>
          <div className={styles.brandHeader}>
            <span className={styles.brandIconBox}>
              <Icon name={story.brandIcon} size={20} />
            </span>
            <div>
              <h3>{story.brand}</h3>
              <span className={styles.categoryTag}>{story.category}</span>
            </div>
          </div>
          <p className={styles.quoteText}>{story.quote}</p>
        </div>

        <div className={styles.authorMeta}>
          <b>{story.authorName}</b>
          <span>{story.authorRole}</span>
        </div>
      </div>

      <div className={styles.impactBox}>
        <h4>The Impact</h4>
        <ul className={styles.impactList}>
          {story.impacts.map((item) => (
            <li key={item}>
              <span className={styles.impactCheck}>
                <Icon name="check" size={14} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.kpiStack}>
        {story.kpis.map((kpi) => (
          <div className={styles.kpiCard} key={kpi.label}>
            <span className={styles.kpiIcon}>
              <Icon name={kpi.icon} size={21} />
            </span>
            <div>
              <b>{kpi.value}</b>
              <span>{kpi.label}</span>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function CustomerSuccessStories() {
  return (
    <section className={styles.storiesSection}>
      <div className={styles.container}>
        <header className={styles.sectionHeader}>
          <h2>Customer Success Stories</h2>
          <p>
            How businesses are growing faster, saving costs, and serving customers better with
            Nirbhor AI.
          </p>
        </header>

        <div className={styles.storyStack}>
          {caseStudies.map((story) => (
            <StoryCard key={story.brand} story={story} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BottomCtaSection() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaBanner}>
          <div className={styles.ctaLaptopWrap}>
            <span className={styles.sparkleStar} aria-hidden="true">
              ✦
            </span>
            <div className={styles.ctaLaptopScreen}>
              <aside className={styles.ctaLaptopSide}>
                <b>
                  <i>N</i>Nirbhor AI
                </b>
                <span>Dashboard</span>
                <span>Conversations</span>
                <span>Orders</span>
                <span>Customers</span>
                <span>Analytics</span>
              </aside>
              <div className={styles.ctaLaptopMain}>
                <div className={styles.ctaMiniStats}>
                  <div>
                    <strong>2.50M</strong>
                    <small>Chats Handled</small>
                  </div>
                  <div>
                    <strong>3.8X</strong>
                    <small>Order Growth</small>
                  </div>
                  <div>
                    <strong>87%</strong>
                    <small>Cost Saved</small>
                  </div>
                </div>
                <div className={styles.ctaChartCard}>
                  <small>Revenue Growth</small>
                  <svg viewBox="0 0 180 62" fill="none" aria-hidden="true">
                    <path
                      d="M4 54 32 45 60 47 90 34 118 36 146 21 176 8v50H4Z"
                      fill="url(#ctaAreaFill)"
                    />
                    <path
                      d="M4 54 32 45 60 47 90 34 118 36 146 21 176 8"
                      stroke="#166534"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="ctaAreaFill" x1="90" y1="8" x2="90" y2="58" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#A7EB32" stopOpacity="0.42" />
                        <stop offset="1" stopColor="#A7EB32" stopOpacity="0.03" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
            <div className={styles.ctaLaptopBase} />
          </div>

          <div className={styles.ctaCopy}>
            <h2>Be Our Next Success Story</h2>
            <p>
              Automate your customer conversations, increase orders, and reduce operational costs —
              just like hundreds of other growing businesses.
            </p>
            <div className={styles.ctaButtons}>
              <Link className={styles.ctaOutlineBtn} href="/contact">
                <Icon name="calendar" size={15} />
                Start 7-Day Free Trial
              </Link>
              <a className={styles.ctaWhiteBtn} href="https://wa.me/8801537570379">
                Book a Demo
                <Icon name="arrow" size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SuccessFooter() {
  return <SiteFooter />;
}

export default function SuccessStoriesPage() {
  return (
    <main className={styles.page}>
      <SuccessHeader />
      <HeroSection />
      <SuccessAtGlance />
      <CustomerSuccessStories />
      <BottomCtaSection />
      <SuccessFooter />
    </main>
  );
}
