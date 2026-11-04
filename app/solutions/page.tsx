import Link from "next/link";
import {
  BrandIcon,
  HeadphoneSvg,
  SolutionFooter,
  SolutionHeader,
  SolutionIcon,
  SolutionTabs,
  type SolutionIconName,
} from "./SolutionShared";
import styles from "./solutions.module.css";

const goalItems: {
  icon: SolutionIconName;
  title: string;
  description: string;
  href: string;
}[] = [
  {
    icon: "chat",
    title: "Automate Customer Conversations",
    description: "Reply to common questions 24/7 with AI and save valuable time.",
    href: "/features",
  },
  {
    icon: "cart",
    title: "Capture & Manage Orders",
    description: "Take orders directly from chats and keep everything organized in one place.",
    href: "/features/order-management",
  },
  {
    icon: "filter",
    title: "Generate & Nurture Leads",
    description: "Turn inquiries into potential customers and follow up automatically.",
    href: "/features/lead-follow-up",
  },
  {
    icon: "robot",
    title: "Human Escalation",
    description: "Hand over complex conversations to your team when needed.",
    href: "/features/human-escalation",
  },
  {
    icon: "chart",
    title: "Analytics & Sales Reports",
    description: "Track conversations, orders, and sales performance in real time.",
    href: "/features/analytics-reports",
  },
  {
    icon: "layers",
    title: "Multi-Channel Integration",
    description: "Connect Facebook, Instagram, and WhatsApp for a unified experience.",
    href: "/features/multi-channel-integration",
  },
];

const workSteps: {
  icon: SolutionIconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "plug",
    title: "Connect Your Channels",
    description: "Link your Facebook, Instagram, and WhatsApp.",
  },
  {
    icon: "chip",
    title: "Set Up AI Agent",
    description: "Configure products, answers, and order flow in minutes.",
  },
  {
    icon: "chats",
    title: "Start Engaging Customers",
    description: "Let Nirbhor AI handle inquiries, orders, and follow-ups 24/7.",
  },
  {
    icon: "growth",
    title: "Grow Your Business",
    description: "Increase sales, save time, and deliver a better customer experience.",
  },
];

function GoalHeroVisual() {
  const menuItems = [
    "⌂ Dashboard",
    "💬 Conversations",
    "🛒 Orders",
    "👤 Leads",
    "📦 Products",
    "📊 Analytics",
  ];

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

      <div className={styles.laptopScene}>
        <div className={styles.laptopFrame}>
          <div className={styles.laptopScreen}>
            <aside className={styles.laptopSidebar}>
              <div className={styles.sideBrand}>
                <span>N</span>Nirbhor AI
              </div>
              {menuItems.map((item, idx) => (
                <div
                  key={item}
                  className={`${styles.sideItem} ${idx === 0 ? styles.sideItemActive : ""}`}
                >
                  {item}
                </div>
              ))}
            </aside>

            <div className={styles.laptopChat}>
              <div className={styles.userQueryRow}>
                <span className={styles.userQueryBubble}>Is this available?</span>
                <span className={styles.avatarCircle}>RK</span>
              </div>

              <div className={styles.productCardMini}>
                <div className={styles.headphoneThumb}>
                  <HeadphoneSvg size={34} />
                </div>
                <div>
                  <b>Wireless Headphone</b>
                  <strong>৳2,499</strong>
                </div>
              </div>

              <div className={styles.aiReplyRow}>
                <span className={styles.aiBadgeMini}>N</span>
                <div className={styles.aiReplyBubble}>
                  Yes! It&apos;s in stock. Would you like to place an order now? 😊
                </div>
              </div>

              <div className={styles.chatActionBtns}>
                <span className={styles.chatActionPrimary}>Place Order</span>
                <span className={styles.chatActionSecondary}>More Details</span>
              </div>
            </div>
          </div>
          <div className={styles.laptopBase} />
        </div>

        <div className={styles.socialStack}>
          <div className={styles.socialOrbCard}>
            <BrandIcon brand="facebook" size={30} />
          </div>
          <div className={styles.socialOrbCard}>
            <BrandIcon brand="instagram" size={30} />
          </div>
          <div className={styles.socialOrbCard}>
            <BrandIcon brand="whatsapp" size={30} />
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsCtaIllustration() {
  return (
    <svg width="142" height="104" viewBox="0 0 142 104" fill="none" aria-hidden="true">
      <rect
        x="14"
        y="12"
        width="112"
        height="80"
        rx="16"
        fill="url(#ctaCardBg)"
        stroke="#F3FCF9"
        strokeWidth="2"
      />
      <rect x="25" y="28" width="16" height="4" rx="2" fill="#DFF9D5" />
      <rect x="25" y="36" width="12" height="4" rx="2" fill="#DFF9D5" />
      <rect x="25" y="44" width="16" height="4" rx="2" fill="#DFF9D5" />
      <rect x="52" y="64" width="10" height="16" rx="3" fill="#166534" />
      <rect x="68" y="54" width="10" height="26" rx="3" fill="#166534" />
      <rect x="84" y="44" width="10" height="36" rx="3" fill="#166534" />
      <rect x="100" y="32" width="10" height="48" rx="3" fill="#166534" />
      <path
        d="M48 56 68 42l16-6 22-16"
        stroke="#166534"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M98 18h9v9"
        stroke="#166534"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="ctaCardBg" x1="14" y1="12" x2="126" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#F3FCF9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function SolutionsByGoalPage() {
  return (
    <main className={styles.page}>
      <SolutionHeader />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.heroPill}>
              <SolutionIcon name="layers" size={14} />
              Solutions
            </span>
            <h1>
              Solutions for Smarter
              <br />
              <span>Social Commerce</span>
            </h1>
            <p>
              Discover how Nirbhor AI helps you automate conversations, manage orders, and grow
              sales across Facebook, Instagram, and WhatsApp — all in one powerful solution.
            </p>
            <div className={styles.heroButtons}>
              <Link className={styles.primaryBtn} href="/contact">
                <SolutionIcon name="rocket" size={16} />
                Start Free Trial
                <SolutionIcon name="arrow" size={15} />
              </Link>
              <a className={styles.secondaryBtn} href="https://wa.me/8801537570379">
                <SolutionIcon name="play" size={16} />
                Watch How It Works
              </a>
            </div>
          </div>

          <GoalHeroVisual />
        </div>
      </section>

      <SolutionTabs active="goal" />

      <section className={styles.sectionBlock}>
        <div className={styles.container}>
          <header className={styles.sectionHeader}>
            <h2>
              Solutions by <span>Business Goal</span>
            </h2>
            <p>Choose the solution that fits your business needs and start seeing results faster.</p>
          </header>

          <div className={styles.goalGrid}>
            {goalItems.map((item) => (
              <Link className={styles.goalCard} href={item.href} key={item.title}>
                <div className={styles.goalIconBox}>
                  <SolutionIcon name={item.icon} size={24} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className={styles.cardArrowCircle} aria-hidden="true">
                  <SolutionIcon name="arrow" size={14} />
                </span>
              </Link>
            ))}
          </div>

          <div className={styles.howWorksPanel} id="how-it-works">
            <header className={styles.sectionHeader}>
              <h2>
                How Our <span>Solution</span> Works
              </h2>
              <p>Get started in just a few simple steps</p>
            </header>

            <div className={styles.stepsGrid}>
              {workSteps.map((step, index) => (
                <div key={step.title} style={{ display: "contents" }}>
                  <article className={styles.stepCard}>
                    <span className={styles.stepBadge}>{index + 1}</span>
                    <div className={styles.stepIconBox}>
                      <SolutionIcon name={step.icon} size={22} />
                    </div>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </article>
                  {index < workSteps.length - 1 && (
                    <span className={styles.stepConnector} aria-hidden="true">
                      <SolutionIcon name="arrow" size={18} />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <section className={styles.ctaBanner}>
            <div className={styles.ctaVisual}>
              <AnalyticsCtaIllustration />
            </div>
            <div className={styles.ctaCopy}>
              <h2>Ready to See Nirbhor AI in Action?</h2>
              <p>
                Automate chats, capture orders, and grow your sales — start your free trial today.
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
