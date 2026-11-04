import Link from "next/link";
import {
  BrandIcon,
  HeadphoneSvg,
  SolutionFooter,
  SolutionHeader,
  SolutionIcon,
  SolutionTabs,
  type SolutionIconName,
} from "../SolutionShared";
import styles from "../solutions.module.css";

const channels: {
  theme: "facebook" | "whatsapp" | "instagram" | "messenger";
  title: string;
  description: string;
  checks: string[];
  buttonLabel: string;
}[] = [
  {
    theme: "facebook",
    title: "Facebook",
    description: "Turn comments and inbox chats into orders automatically.",
    checks: [
      "Auto-reply to comments & inbox",
      "Product recommendation",
      "Order capture & confirmation",
      "Facebook Page integration",
    ],
    buttonLabel: "Explore Facebook Solution",
  },
  {
    theme: "whatsapp",
    title: "WhatsApp",
    description: "Provide a fast, personal, and automated shopping experience.",
    checks: [
      "24/7 automated responses",
      "Product catalog & quick reply",
      "Order taking & status updates",
      "Official WhatsApp (Meta) support",
    ],
    buttonLabel: "Explore WhatsApp Solution",
  },
  {
    theme: "instagram",
    title: "Instagram",
    description: "Convert DMs and story inquiries into confirmed sales.",
    checks: [
      "Auto-reply to DMs & story replies",
      "Share product details & price",
      "Capture orders in chat",
      "Boost sales from social engagement",
    ],
    buttonLabel: "Explore Instagram Solution",
  },
  {
    theme: "messenger",
    title: "Messenger",
    description: "Automate customer conversations on Facebook Messenger.",
    checks: [
      "Instant, intelligent replies",
      "Product search & recommendations",
      "Order placement in chat",
      "Works seamlessly with your Page",
    ],
    buttonLabel: "Explore Messenger Solution",
  },
];

const benefitStripItems: {
  icon: SolutionIconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "layers",
    title: "One AI, All Channels",
    description: "Manage Facebook, WhatsApp, Instagram & Messenger from a single dashboard.",
  },
  {
    icon: "bolt",
    title: "Faster Response",
    description: "Reply instantly to customer inquiries, 24/7.",
  },
  {
    icon: "chart",
    title: "Higher Conversions",
    description: "Turn more conversations into confirmed orders.",
  },
  {
    icon: "users",
    title: "Better Customer Experience",
    description: "Give customers a quick, consistent, and personalized shopping experience.",
  },
];

const acrossSteps: {
  icon: SolutionIconName;
  label: string;
}[] = [
  { icon: "link", label: "Connect Your Channels" },
  { icon: "chip", label: "Set Up Your AI Agent" },
  { icon: "chats", label: "Chat & Take Orders Automatically" },
  { icon: "growth", label: "Track Sales & Grow" },
];

function ChannelHeroVisual() {
  const menuItems = [
    "💬 Conversations",
    "📦 Orders",
    "🛒 Products",
    "👥 Customers",
    "📊 Analytics",
  ];

  return (
    <div className={styles.visualWrap}>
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
                <span className={styles.userQueryBubble}>Do you have this in stock?</span>
                <span className={styles.avatarCircle}>SA</span>
              </div>

              <div className={styles.userQueryRow}>
                <div className={styles.headphoneThumb} style={{ background: "#fff", border: "1px solid #E2E8F0" }}>
                  <HeadphoneSvg size={32} />
                </div>
              </div>

              <div className={styles.aiReplyRow}>
                <span className={styles.aiBadgeMini}>N</span>
                <div className={styles.aiReplyBubble}>
                  Yes! It&apos;s in stock. Would you like to place an order now? 🛒
                </div>
              </div>

              <div className={styles.chatActionBtns}>
                <span className={styles.chatActionPrimary}>Place Order</span>
              </div>
            </div>
          </div>
          <div className={styles.laptopBase} />
        </div>

        <div className={styles.socialStack} style={{ gap: "10px" }}>
          <div className={styles.socialOrbCard} style={{ width: 48, height: 48 }}>
            <BrandIcon brand="facebook" size={26} />
          </div>
          <div className={styles.socialOrbCard} style={{ width: 48, height: 48 }}>
            <BrandIcon brand="whatsapp" size={26} />
          </div>
          <div className={styles.socialOrbCard} style={{ width: 48, height: 48 }}>
            <BrandIcon brand="instagram" size={26} />
          </div>
          <div className={styles.socialOrbCard} style={{ width: 48, height: 48 }}>
            <BrandIcon brand="messenger" size={26} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TargetCtaIllustration() {
  return (
    <svg width="136" height="106" viewBox="0 0 136 106" fill="none" aria-hidden="true">
      <circle cx="62" cy="55" r="40" fill="url(#targetOuter)" stroke="#F8FCFB" strokeWidth="2" />
      <circle cx="62" cy="55" r="28" fill="#F8FCFB" />
      <circle cx="62" cy="55" r="17" fill="#166534" />
      <circle cx="62" cy="55" r="7" fill="#fff" />
      <path
        d="M64 53 106 14"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="m98 12 14-4-4 14-10-10Z" fill="#F3FCF9" />
      <defs>
        <linearGradient id="targetOuter" x1="22" y1="15" x2="102" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DFF9D5" />
          <stop offset="1" stopColor="#A7EB32" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function SolutionsByChannelPage() {
  return (
    <main className={styles.page}>
      <SolutionHeader />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.heroPill}>
              <SolutionIcon name="nodes" size={14} />
              Solutions by Channel
            </span>
            <h1>
              AI Sales Solutions by
              <br />
              Your <span>Preferred Channel</span>
            </h1>
            <p>
              Meet your customers where they already are. Nirbhor AI works across Facebook,
              WhatsApp, Instagram, and Messenger to turn conversations into confirmed orders.
            </p>
            <div className={styles.heroButtons}>
              <Link className={styles.primaryBtn} href="/contact">
                <SolutionIcon name="rocket" size={16} />
                Start Free Trial
                <SolutionIcon name="arrow" size={15} />
              </Link>
              <a className={styles.secondaryBtn} href="https://wa.me/8801537570379">
                <SolutionIcon name="play" size={16} />
                See It in Action
              </a>
            </div>
          </div>

          <ChannelHeroVisual />
        </div>
      </section>

      <SolutionTabs active="channel" />

      <section className={styles.sectionBlock} id="channel-grid">
        <div className={styles.container}>
          <header className={styles.sectionHeader}>
            <h2>
              Multi-Channel <span>AI Sales Agent</span>
            </h2>
            <p>
              A single AI system to manage customer conversations, orders, and sales across all
              your social channels.
            </p>
          </header>

          <div className={styles.channelGrid}>
            {channels.map((channel) => (
              <article
                className={styles.channelCard}
                data-theme={channel.theme}
                key={channel.title}
              >
                <div>
                  <div className={styles.channelTop}>
                    <div className={styles.channelBrandIcon}>
                      <BrandIcon brand={channel.theme} size={32} />
                    </div>
                    <div>
                      <h3>{channel.title}</h3>
                      <p>{channel.description}</p>
                    </div>
                  </div>

                  <ul className={styles.channelChecks}>
                    {channel.checks.map((item) => (
                      <li key={item}>
                        <span className={styles.checkIconGreen}>
                          <SolutionIcon name="check" size={14} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link className={styles.channelBtn} href="/features/multi-channel-integration">
                  {channel.buttonLabel}
                  <SolutionIcon name="arrow" size={13} />
                </Link>
              </article>
            ))}
          </div>

          <div className={styles.benefitStrip}>
            {benefitStripItems.map((item) => (
              <article className={styles.benefitStripItem} key={item.title}>
                <div className={styles.benefitStripIcon}>
                  <SolutionIcon name={item.icon} size={20} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.acrossSection}>
            <div className={styles.acrossCopy}>
              <h2>
                How It Works
                <br />
                Across <span>Channels</span>
              </h2>
              <p>
                Connect your social channels, set up your AI agent, and start taking orders
                automatically.
              </p>
            </div>

            <div className={styles.acrossSteps}>
              {acrossSteps.map((step, index) => (
                <div key={step.label} style={{ display: "contents" }}>
                  <article className={styles.acrossStepCard}>
                    <div className={styles.acrossStepIcon}>
                      <SolutionIcon name={step.icon} size={22} />
                    </div>
                    <b>{step.label}</b>
                  </article>
                  {index < acrossSteps.length - 1 && (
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
              <TargetCtaIllustration />
            </div>
            <div className={styles.ctaCopy}>
              <h2>Activate Your AI Sales Agent Today</h2>
              <p>
                Connect your social channels and start turning conversations into real sales —
                automatically.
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
