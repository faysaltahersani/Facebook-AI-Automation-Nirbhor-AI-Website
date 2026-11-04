"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import FeatureDropdown from "../components/FeatureDropdown";
import SiteFooter from "../components/SiteFooter";
import SolutionDropdown from "../components/SolutionDropdown";
import styles from "./faq.module.css";

type CategoryId =
  | "general"
  | "features"
  | "setup"
  | "pricing"
  | "security"
  | "billing"
  | "support";

type IconName =
  | "calendar"
  | "arrow"
  | "search"
  | "layers"
  | "chat"
  | "grid"
  | "plug"
  | "tag"
  | "shield"
  | "card"
  | "headset"
  | "send"
  | "chevron"
  | "monitor"
  | "mail"
  | "whatsapp";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqCategory {
  id: CategoryId;
  label: string;
  heading: string;
  subtitle: string;
  icon: IconName;
  items: FaqItem[];
}

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.8-3.8" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 16.5 9 5 9-5" />
      </>
    ),
    chat: (
      <>
        <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H7l-4 3 1.2-4.5A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
      </>
    ),
    grid: (
      <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
      </>
    ),
    plug: (
      <>
        <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8Z" />
        <path d="M12 17v4" />
      </>
    ),
    tag: (
      <>
        <path d="M20.6 13.4 11 3.8H4v7l9.6 9.6a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8Z" />
        <circle cx="7.5" cy="7.5" r="1.2" />
      </>
    ),
    shield: <path d="M12 3 4.5 6.2v5.3c0 5 3.2 8.7 7.5 10 4.3-1.3 7.5-5 7.5-10V6.2L12 3Z" />,
    card: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2.2" />
        <path d="M3 10h18M7 15h4" />
      </>
    ),
    headset: (
      <>
        <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
        <path d="M4 13a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2v-2ZM20 13a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2v-2Z" />
        <path d="M19 17v1a3 3 0 0 1-3 3h-3" />
      </>
    ),
    send: (
      <>
        <path d="m21 3-9.5 18-2.8-7.7L1 10.5 21 3Z" />
        <path d="M21 3 8.7 13.3" />
      </>
    ),
    chevron: <path d="m6 9 6 6 6-6" />,
    monitor: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="m10 8.5 4 2.5-4 2.5v-5ZM8 20h8M12 16v4" />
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

const faqCategories: FaqCategory[] = [
  {
    id: "general",
    label: "General",
    heading: "General Questions",
    subtitle: "Get quick answers to the most common questions about Nirbhor AI.",
    icon: "chat",
    items: [
      {
        question: "What is Nirbhor AI?",
        answer:
          "Nirbhor AI is an AI-powered sales agent for social commerce. It automatically replies to customers on Messenger, WhatsApp, and Instagram, checks product availability, captures orders, and confirms payments — all in real time, 24/7.",
      },
      {
        question: "Which platforms does Nirbhor AI support?",
        answer:
          "Nirbhor AI natively supports Facebook Pages (comments and Messenger inbox), Instagram Direct Messages & Story replies, and WhatsApp Business API — managed together inside one unified dashboard.",
      },
      {
        question: "Do I need any coding skills to use Nirbhor AI?",
        answer:
          "Not at all. Nirbhor AI is built for business owners and sales teams with zero coding required. Connect your social channels, upload or sync your product catalog, and go live in minutes.",
      },
      {
        question: "How quickly can I set it up?",
        answer:
          "Most businesses connect their Facebook Page or WhatsApp account, import products, and activate their AI sales agent in under 10 minutes with our guided onboarding flow.",
      },
      {
        question: "Is my business data safe with Nirbhor AI?",
        answer:
          "Yes. We use encrypted connections, official Meta API integrations, and strict workspace isolation so your customer records, chats, and order history remain private and protected.",
      },
      {
        question: "Can I try Nirbhor AI for free?",
        answer:
          "Yes! Every new account can start with a 7-day free trial featuring AI chat automation, comment replies, order capture, and real-time analytics — with no credit card required.",
      },
      {
        question: "How can I get support if I need help?",
        answer:
          "Our dedicated support team is available 24/7 via WhatsApp, email (info@deshit-bd.com), and live onboarding calls to help you configure products, workflows, or custom integrations.",
      },
    ],
  },
  {
    id: "features",
    label: "Features",
    heading: "Features & Capabilities",
    subtitle: "Learn how AI chat, product recognition, order capture, and human handoff work.",
    icon: "grid",
    items: [
      {
        question: "Can Nirbhor AI understand Bangla, English, and Banglish messages?",
        answer:
          "Yes. Nirbhor AI naturally understands and replies in Bangla, English, and Banglish (mixed Romanized Bangla), matching your brand tone and local customer expressions.",
      },
      {
        question: "Can the AI recognize product photos and screenshots sent by customers?",
        answer:
          "Yes. Customers can send a screenshot from a Facebook post or story, and Nirbhor AI visually matches it against your catalog to share live price, sizes, colors, and stock status.",
      },
      {
        question: "How does automatic order capture work inside chat?",
        answer:
          "When a shopper decides to buy, Nirbhor AI collects their name, phone number, delivery address, and payment preference, then creates a structured order directly in your Order Management dashboard.",
      },
      {
        question: "When does Nirbhor AI escalate a chat to a human moderator?",
        answer:
          "Whenever a customer asks a complex custom query, requests a special wholesale quote, or asks to speak to an agent, Nirbhor AI smoothly hands over the thread with full conversation context.",
      },
      {
        question: "Does Nirbhor AI reply to public Facebook & Instagram comments too?",
        answer:
          "Yes. Nirbhor AI can automatically reply to post comments in seconds and simultaneously send a personalized inbox message with product details to close the sale.",
      },
    ],
  },
  {
    id: "setup",
    label: "Setup & Integration",
    heading: "Setup & Integration",
    subtitle: "Everything you need to know about connecting pages, catalogs, and couriers.",
    icon: "plug",
    items: [
      {
        question: "How do I connect my Facebook Page and Instagram account?",
        answer:
          "Simply click 'Connect Channel' in your dashboard, sign in with your official Facebook Business account, and select the Pages and linked Instagram profiles you want Nirbhor AI to manage.",
      },
      {
        question: "How do I add or sync my product catalog?",
        answer:
          "You can add products manually, bulk-upload via CSV/Excel, or sync directly from your existing e-commerce store so stock levels and pricing stay updated in real time.",
      },
      {
        question: "Can I connect multiple Facebook Pages under one account?",
        answer:
          "Yes. Depending on your plan, you can connect multiple Facebook Pages, Instagram accounts, and WhatsApp numbers and monitor every brand from one unified workspace.",
      },
      {
        question: "Does Nirbhor AI integrate with local delivery and courier services?",
        answer:
          "Yes. Confirmed orders can be pushed to popular Bangladesh courier partners for automated parcel booking, tracking updates, and delivery status notifications.",
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing & Plans",
    heading: "Pricing & Plans",
    subtitle: "Clear answers on plans, message limits, upgrades, and enterprise options.",
    icon: "tag",
    items: [
      {
        question: "What plans are available for Nirbhor AI?",
        answer:
          "We offer flexible plans for emerging shops, growing social commerce brands, and high-volume enterprises — scaling based on monthly AI conversations and connected channels.",
      },
      {
        question: "Is there any setup fee or hidden commission on orders?",
        answer:
          "No. Nirbhor AI charges zero commission on your sales. You pay a predictable subscription fee with full transparency on conversation allowances.",
      },
      {
        question: "Can I upgrade or downgrade my plan anytime?",
        answer:
          "Yes, you can switch plans at any point from your billing settings. Upgrades take effect immediately so your campaigns never pause during peak sales seasons.",
      },
      {
        question: "Do you offer custom Enterprise plans for large teams?",
        answer:
          "Yes. For agencies and multi-brand retailers handling high message volumes, we offer custom SLAs, dedicated account managers, and tailored integrations.",
      },
    ],
  },
  {
    id: "security",
    label: "Security & Privacy",
    heading: "Security & Privacy",
    subtitle: "How we safeguard your social accounts, customer conversations, and store data.",
    icon: "shield",
    items: [
      {
        question: "Does Nirbhor AI use official Meta APIs?",
        answer:
          "Yes. All Messenger, Instagram, and WhatsApp connections use official Meta Graph & Cloud APIs, ensuring compliance with platform policies and protecting your Page health.",
      },
      {
        question: "Do you share or use my customer data for other businesses?",
        answer:
          "Never. Your customer phone numbers, addresses, product catalog, and chat logs belong strictly to your business and are never shared with third parties.",
      },
      {
        question: "Can I control permissions for my human moderators?",
        answer:
          "Yes. Role-based access controls let you invite moderators and managers with specific permissions without sharing your Facebook admin password.",
      },
    ],
  },
  {
    id: "billing",
    label: "Billing & Payments",
    heading: "Billing & Payments",
    subtitle: "Supported subscription payment methods, invoices, and customer checkout options.",
    icon: "card",
    items: [
      {
        question: "Which payment methods can I use to pay for my Nirbhor AI subscription?",
        answer:
          "We accept bKash, Nagad, local bank transfers, and major Visa/Mastercard debit and credit cards, with instant digital VAT/tax invoices.",
      },
      {
        question: "Does Nirbhor AI support both Cash on Delivery (COD) and online payments for shoppers?",
        answer:
          "Yes. Your AI agent can confirm Cash on Delivery orders, collect advance delivery charges via bKash/Nagad, or share online payment links automatically in chat.",
      },
      {
        question: "What happens if my 7-day free trial ends?",
        answer:
          "You will never be charged automatically at the end of a free trial. You can pick a paid plan to continue automation or export your trial order data anytime.",
      },
    ],
  },
  {
    id: "support",
    label: "Support",
    heading: "Customer & Technical Support",
    subtitle: "How our onboarding specialists and 24/7 engineering support help you succeed.",
    icon: "headset",
    items: [
      {
        question: "Do you provide free onboarding and setup assistance?",
        answer:
          "Yes! Every customer receives guided onboarding where our specialists help connect your social channels, tune your AI prompt instructions, and test your first order flow.",
      },
      {
        question: "What are your support hours and response times?",
        answer:
          "Online technical support runs 24/7 via WhatsApp and email, while live consultation and office visits are available Saturday to Thursday from 9:00 AM to 6:00 PM.",
      },
      {
        question: "Can I book a live 1-on-1 demo before signing up?",
        answer:
          "Absolutely. Click 'Book a Demo' at the top or bottom of this page to schedule a live walkthrough tailored to your industry and product catalog.",
      },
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

function FaqHeader() {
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

function HeroBubblesIllustration() {
  return (
    <svg
      className={styles.heroBubbleSvg}
      viewBox="0 0 380 290"
      fill="none"
      role="img"
      aria-label="3D question mark and chat speech bubbles on a circular pedestal"
    >
      <defs>
        <radialGradient id="pedestalShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#A7EB32" stopOpacity="0.28" />
          <stop offset="70%" stopColor="#A7EB32" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#A7EB32" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="pedestalSide" x1="88" y1="222" x2="292" y2="256" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3FCF9" />
          <stop offset="45%" stopColor="#DFF9D5" />
          <stop offset="100%" stopColor="#BCEE44" />
        </linearGradient>

        <linearGradient id="pedestalTop" x1="110" y1="204" x2="270" y2="236" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FCFB" />
          <stop offset="100%" stopColor="#F3FCF9" />
        </linearGradient>

        <linearGradient id="purpleBubbleBody" x1="78" y1="30" x2="235" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BCEE44" />
          <stop offset="52%" stopColor="#A7EB32" />
          <stop offset="100%" stopColor="#A7EB32" />
        </linearGradient>

        <linearGradient id="purpleBubbleRim" x1="68" y1="32" x2="205" y2="184" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFF9D5" />
          <stop offset="100%" stopColor="#142B3B" />
        </linearGradient>

        <linearGradient id="questionGlyph" x1="145" y1="54" x2="175" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#F3FCF9" />
        </linearGradient>

        <linearGradient id="lightBubbleBody" x1="196" y1="108" x2="322" y2="212" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FCFB" />
          <stop offset="60%" stopColor="#F8FCFB" />
          <stop offset="100%" stopColor="#F3FCF9" />
        </linearGradient>

        <linearGradient id="lightBubbleDepth" x1="210" y1="108" x2="334" y2="216" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3FCF9" />
          <stop offset="100%" stopColor="#DFF9D5" />
        </linearGradient>
      </defs>

      {/* Soft ground glow & outer pedestal ring */}
      <ellipse cx="192" cy="256" rx="138" ry="24" fill="url(#pedestalShadow)" />
      <ellipse
        cx="192"
        cy="247"
        rx="116"
        ry="18"
        fill="#F8FCFB"
        stroke="#F3FCF9"
        strokeWidth="2"
      />

      {/* 3D Cylindrical Pedestal */}
      <path
        d="M104 218v22c0 9.5 39.4 17.2 88 17.2s88-7.7 88-17.2v-22H104Z"
        fill="url(#pedestalSide)"
      />
      <ellipse
        cx="192"
        cy="218"
        rx="88"
        ry="16.5"
        fill="url(#pedestalTop)"
        stroke="#F8FCFB"
        strokeWidth="1.5"
      />
      {/* Subtle shadow cast on pedestal top */}
      <ellipse cx="188" cy="218" rx="58" ry="8" fill="#166534" opacity="0.14" />

      {/* Top-right 3D burst/spark lines */}
      <g stroke="#166534" strokeWidth="4.5" strokeLinecap="round">
        <path d="M275 44 278 26" />
        <path d="M291 53 306 37" />
        <path d="M298 68 318 61" />
      </g>

      {/* Back-Left 3D Glossy Purple Question Bubble */}
      {/* 3D Left-side extrusion */}
      <rect x="64" y="34" width="174" height="134" rx="34" fill="url(#purpleBubbleRim)" />
      <path d="M98 164 84 196l34-24-20-8Z" fill="#166534" />

      {/* Main Front Face */}
      <rect x="74" y="30" width="172" height="132" rx="34" fill="url(#purpleBubbleBody)" />
      <path d="M104 158 90 193l38-28-24-7Z" fill="#166534" />

      {/* Glossy Specular Highlight */}
      <path
        d="M106 38h108c13 0 23 8 25 19-34-10-96-11-156 2 2-12 11-21 23-21Z"
        fill="#ffffff"
        opacity="0.18"
      />

      {/* 3D Question Mark inside Purple Bubble */}
      <path
        d="M144 76c0-11.5 9.2-19.5 21.8-19.5 12.2 0 21.2 7.6 21.2 18.4 0 7.6-4.1 12.8-11.4 17.2-5.4 3.3-7.4 5.8-7.4 10.6v2.3"
        stroke="#166534"
        strokeWidth="14"
        strokeLinecap="round"
        opacity="0.35"
        transform="translate(-3, 4)"
      />
      <path
        d="M144 76c0-11.5 9.2-19.5 21.8-19.5 12.2 0 21.2 7.6 21.2 18.4 0 7.6-4.1 12.8-11.4 17.2-5.4 3.3-7.4 5.8-7.4 10.6v2.3"
        stroke="url(#questionGlyph)"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <circle cx="164" cy="129" r="7.5" fill="#166534" opacity="0.32" />
      <circle cx="167" cy="126" r="7.5" fill="url(#questionGlyph)" />

      {/* Front-Right Overlapping 3D Lavender Speech Bubble */}
      {/* Shadow cast onto purple bubble */}
      <rect x="190" y="114" width="126" height="86" rx="26" fill="#166534" opacity="0.18" />

      {/* 3D Right-side extrusion */}
      <rect x="206" y="109" width="124" height="86" rx="26" fill="url(#lightBubbleDepth)" />
      <path d="M294 191 304 216l-26-20 16-5Z" fill="#DFF9D5" />

      {/* Main Front Face */}
      <rect
        x="198"
        y="107"
        width="122"
        height="86"
        rx="26"
        fill="url(#lightBubbleBody)"
        stroke="#ffffff"
        strokeWidth="1.5"
      />
      <path d="M286 189 298 214l-28-21 16-4Z" fill="#F3FCF9" />

      {/* Three Deep-Purple Typing Dots */}
      <circle cx="236" cy="150" r="7.5" fill="#166534" />
      <circle cx="259" cy="150" r="7.5" fill="#166534" />
      <circle cx="282" cy="150" r="7.5" fill="#166534" />
    </svg>
  );
}

function FaqHero({
  query,
  onQueryChange,
  onSearchSubmit,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  onSearchSubmit: (e: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={styles.heroPill}>
            <span className={styles.heroPillBadge} aria-hidden="true">
              ?
            </span>
            FAQ
          </span>

          <h1>Frequently Asked Questions</h1>
          <p>
            Find answers to common questions about Nirbhor AI, its features, setup, pricing, and
            more.
          </p>

          <form className={styles.searchBar} onSubmit={onSearchSubmit} role="search">
            <span className={styles.searchIcon}>
              <Icon name="search" size={19} />
            </span>
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Search for a question..."
              aria-label="Search frequently asked questions"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
            />
            <button type="submit" className={styles.searchButton}>
              Search
            </button>
          </form>
        </div>

        <div className={styles.heroVisual}>
          <HeroBubblesIllustration />
        </div>
      </div>
    </section>
  );
}

function CategorySidebar({
  activeCategory,
  onSelectCategory,
}: {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}) {
  return (
    <aside className={styles.sidebarCol} aria-label="FAQ categories and support">
      <div className={styles.categoryCard}>
        <div className={styles.categoryHeader}>
          <Icon name="layers" size={20} />
          <span>Browse by Category</span>
        </div>

        <nav className={styles.categoryNav} aria-label="Question categories">
          {faqCategories.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                className={`${styles.categoryBtn} ${isActive ? styles.categoryBtnActive : ""}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => onSelectCategory(cat.id)}
              >
                <Icon name={cat.icon} size={17} />
                <span>{cat.label}</span>
                <span className={styles.categoryChevron} aria-hidden="true">
                  ›
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className={styles.supportCard}>
        <div className={styles.supportIconWrap}>
          <Icon name="headset" size={34} />
        </div>
        <h3>Still Have a Question?</h3>
        <p>Can&rsquo;t find the answer you&rsquo;re looking for? Our team is here to help.</p>
        <Link className={styles.supportBtn} href="/contact">
          <Icon name="send" size={14} />
          <span>Contact Support</span>
          <Icon name="arrow" size={14} />
        </Link>
      </div>
    </aside>
  );
}

function QuestionsAccordion({
  heading,
  subtitle,
  items,
  openIndex,
  onToggle,
  onClearSearch,
  isSearching,
}: {
  heading: string;
  subtitle: string;
  items: FaqItem[];
  openIndex: number | null;
  onToggle: (idx: number) => void;
  onClearSearch: () => void;
  isSearching: boolean;
}) {
  return (
    <div id="faq-questions-panel">
      <header className={styles.questionsHeader}>
        <h2>{heading}</h2>
        <p>{subtitle}</p>
      </header>

      {items.length === 0 ? (
        <div className={styles.emptyState}>
          <h3>No matching questions found</h3>
          <p>
            We couldn&rsquo;t find any FAQ matching your search. Try another keyword or browse a
            category on the left.
          </p>
          {isSearching && (
            <button type="button" className={styles.clearBtn} onClick={onClearSearch}>
              Clear Search
            </button>
          )}
        </div>
      ) : (
        <div className={styles.accordionList}>
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article
                key={item.question}
                className={`${styles.accordionItem} ${isOpen ? styles.accordionItemOpen : ""}`}
              >
                <button
                  type="button"
                  className={styles.accordionTrigger}
                  aria-expanded={isOpen}
                  onClick={() => onToggle(idx)}
                >
                  <span className={styles.questionMarkCircle} aria-hidden="true">
                    ?
                  </span>
                  <span>{item.question}</span>
                  <span className={styles.accordionChevron}>
                    <Icon name="chevron" size={17} />
                  </span>
                </button>
                {isOpen && <div className={styles.answerPanel}>{item.answer}</div>}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function BottomActionCta() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaBanner}>
          <div className={styles.ctaLaptopWrap} aria-hidden="true">
            <div className={styles.ctaLaptopScreen}>
              <div className={styles.ctaLaptopSide}>
                <b>
                  <i>N</i> Nirbhor AI
                </b>
                <span>Dashboard</span>
                <span>Conversations</span>
                <span>Orders</span>
                <span>Customers</span>
                <span>Campaigns</span>
                <span>Analytics</span>
              </div>

              <div className={styles.ctaLaptopMain}>
                <div className={styles.ctaKpiRow}>
                  <div>
                    <strong>1,248</strong>
                    <small>Total Chats</small>
                  </div>
                  <div>
                    <strong>764</strong>
                    <small>Orders</small>
                  </div>
                  <div>
                    <strong>$12,450</strong>
                    <small>Sales</small>
                  </div>
                  <div>
                    <strong>24.9%</strong>
                    <small>Conversion</small>
                  </div>
                </div>

                <div className={styles.ctaChartsRow}>
                  <div className={styles.ctaChartBox}>
                    <small>Orders Over Time</small>
                    <svg viewBox="0 0 130 62" width="100%" height="58">
                      <defs>
                        <linearGradient id="ctaAreaFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#A7EB32" stopOpacity="0.38" />
                          <stop offset="100%" stopColor="#A7EB32" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>
                      <g stroke="#F8FCFB" strokeWidth="0.8">
                        <line x1="14" y1="12" x2="126" y2="12" />
                        <line x1="14" y1="26" x2="126" y2="26" />
                        <line x1="14" y1="40" x2="126" y2="40" />
                        <line x1="14" y1="54" x2="126" y2="54" />
                      </g>
                      <g fill="#64748B" fontSize="5" fontWeight="600">
                        <text x="2" y="14">80</text>
                        <text x="2" y="28">60</text>
                        <text x="2" y="42">40</text>
                        <text x="4" y="55">0</text>
                      </g>
                      <path
                        d="M16 49 L36 42 L56 44 L76 34 L98 27 L122 14 L122 54 L16 54 Z"
                        fill="url(#ctaAreaFill)"
                      />
                      <path
                        d="M16 49 L36 42 L56 44 L76 34 L98 27 L122 14"
                        fill="none"
                        stroke="#166534"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {[
                        [16, 49],
                        [36, 42],
                        [56, 44],
                        [76, 34],
                        [98, 27],
                        [122, 14],
                      ].map(([cx, cy]) => (
                        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.2" fill="#166534" />
                      ))}
                    </svg>
                  </div>

                  <div className={styles.ctaChartBox}>
                    <small>Orders by Channel</small>
                    <div className={styles.donutWrap}>
                      <svg viewBox="0 0 44 44" width="44" height="44">
                        <circle
                          cx="22"
                          cy="22"
                          r="15.5"
                          fill="none"
                          stroke="#F8FCFB"
                          strokeWidth="6"
                        />
                        {/* Messenger 52% */}
                        <circle
                          cx="22"
                          cy="22"
                          r="15.5"
                          fill="none"
                          stroke="#166534"
                          strokeWidth="6"
                          strokeDasharray="50.6 97.4"
                          transform="rotate(-90 22 22)"
                        />
                        {/* WhatsApp 28% */}
                        <circle
                          cx="22"
                          cy="22"
                          r="15.5"
                          fill="none"
                          stroke="#22c55e"
                          strokeWidth="6"
                          strokeDasharray="27.3 97.4"
                          strokeDashoffset="-50.6"
                          transform="rotate(-90 22 22)"
                        />
                        {/* Instagram 15% */}
                        <circle
                          cx="22"
                          cy="22"
                          r="15.5"
                          fill="none"
                          stroke="#ec4899"
                          strokeWidth="6"
                          strokeDasharray="14.6 97.4"
                          strokeDashoffset="-77.9"
                          transform="rotate(-90 22 22)"
                        />
                        {/* Others 5% */}
                        <circle
                          cx="22"
                          cy="22"
                          r="15.5"
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="6"
                          strokeDasharray="4.9 97.4"
                          strokeDashoffset="-92.5"
                          transform="rotate(-90 22 22)"
                        />
                        <text
                          x="22"
                          y="22"
                          textAnchor="middle"
                          fill="#0E1F2F"
                          fontSize="7"
                          fontWeight="900"
                        >
                          764
                        </text>
                        <text x="22" y="27.5" textAnchor="middle" fill="#64748B" fontSize="4.2">
                          Orders
                        </text>
                      </svg>

                      <ul className={styles.donutLegend}>
                        <li>
                          <span style={{ color: "#166534" }}>●</span> Messenger <b>52%</b>
                        </li>
                        <li>
                          <span style={{ color: "#22c55e" }}>●</span> WhatsApp <b>28%</b>
                        </li>
                        <li>
                          <span style={{ color: "#ec4899" }}>●</span> Instagram <b>15%</b>
                        </li>
                        <li>
                          <span style={{ color: "#f59e0b" }}>●</span> Others <b>5%</b>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.ctaLaptopBase} />
          </div>

          <div className={styles.ctaCopy}>
            <h2>Ready to See Nirbhor AI in Action?</h2>
            <p>
              Start your free trial today and experience how it can automate your sales and grow
              your business.
            </p>
            <div className={styles.ctaButtons}>
              <Link className={styles.ctaWhiteBtn} href="/contact">
                <Icon name="calendar" size={15} />
                <span>Start Free Trial</span>
                <Icon name="arrow" size={14} />
              </Link>
              <Link className={styles.ctaOutlineBtn} href="https://wa.me/8801537570379">
                <Icon name="monitor" size={15} />
                <span>Book a Demo</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqFooter() {
  return <SiteFooter />;
}

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("general");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const selectedCategory = useMemo(
    () => faqCategories.find((c) => c.id === activeCategory) ?? faqCategories[0],
    [activeCategory]
  );

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const displayedItems = useMemo(() => {
    if (!trimmedQuery) {
      return selectedCategory.items;
    }
    return faqCategories.flatMap((cat) =>
      cat.items.filter(
        (item) =>
          item.question.toLowerCase().includes(trimmedQuery) ||
          item.answer.toLowerCase().includes(trimmedQuery)
      )
    );
  }, [selectedCategory, trimmedQuery]);

  function handleSelectCategory(id: CategoryId) {
    setActiveCategory(id);
    setSearchQuery("");
    setOpenIndex(0);
  }

  function handleQueryChange(value: string) {
    setSearchQuery(value);
    setOpenIndex(0);
  }

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setOpenIndex(0);
    const panel = document.getElementById("faq-questions-panel");
    panel?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const heading = trimmedQuery
    ? `Search Results (${displayedItems.length})`
    : selectedCategory.heading;
  const subtitle = trimmedQuery
    ? `Showing answers matching "${searchQuery.trim()}" across all FAQ categories.`
    : selectedCategory.subtitle;

  return (
    <div className={styles.page}>
      <FaqHeader />
      <main>
        <FaqHero
          query={searchQuery}
          onQueryChange={handleQueryChange}
          onSearchSubmit={handleSearchSubmit}
        />

        <section className={styles.mainSection}>
          <div className={styles.container}>
            <div className={styles.contentGrid}>
              <CategorySidebar
                activeCategory={activeCategory}
                onSelectCategory={handleSelectCategory}
              />

              <QuestionsAccordion
                heading={heading}
                subtitle={subtitle}
                items={displayedItems}
                openIndex={openIndex}
                onToggle={(idx) => setOpenIndex(openIndex === idx ? null : idx)}
                onClearSearch={() => {
                  setSearchQuery("");
                  setOpenIndex(0);
                }}
                isSearching={Boolean(trimmedQuery)}
              />
            </div>
          </div>
        </section>

        <BottomActionCta />
      </main>
      <FaqFooter />
    </div>
  );
}
