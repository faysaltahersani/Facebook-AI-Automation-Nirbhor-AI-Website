"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import FeatureDropdown from "../components/FeatureDropdown";
import SiteFooter from "../components/SiteFooter";
import SolutionDropdown from "../components/SolutionDropdown";
import styles from "./contact.module.css";

type IconName =
  | "calendar"
  | "arrow"
  | "check"
  | "chat"
  | "headset"
  | "tag"
  | "whatsapp"
  | "mail"
  | "phone"
  | "pin"
  | "send"
  | "office"
  | "clock"
  | "chevron"
  | "monitor";

interface QuickChannelItem {
  title: string;
  subtitle: string;
  icon: IconName;
  buttonLabel: string;
  buttonIcon?: IconName;
  href: string;
  isWhatsApp?: boolean;
}

interface FaqEntry {
  question: string;
  answer: string;
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    check: <path d="m5 12.5 4.2 4.2L19 7" />,
    chat: (
      <>
        <path d="M21 12a8 8 0 0 1-8 8H7l-4 3 1.3-4.6A8 8 0 1 1 21 12Z" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" />
      </>
    ),
    headset: (
      <>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <path d="M4 14a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2v-2ZM20 14a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2v-2Z" />
      </>
    ),
    tag: (
      <>
        <path d="M20.6 13.4 11 3.8H4v7l9.6 9.6a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8Z" />
        <circle cx="7.5" cy="7.5" r="1.2" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Z" />
        <path d="M9.5 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c.4.8 1.2 1.6 2.1 2l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .6-.5 1.2-1.1 1.4-.6.2-1.5.1-2.6-.4-1.8-.8-3.2-2.4-3.7-3.6-.4-.9-.4-2 .3-2.9Z" />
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
    pin: (
      <>
        <path d="M12 21s7-5.8 7-11a7 7 0 1 0-14 0c0 5.2 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    send: (
      <>
        <path d="m21 3-9.5 18-2.8-7.7L1 10.5 21 3Z" />
        <path d="M21 3 8.7 13.3" />
      </>
    ),
    office: (
      <>
        <path d="M4 10h16v10H4V10ZM3 10l2-6h14l2 6" />
        <path d="M9 20v-5h6v5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    chevron: <path d="m6 9 6 6 6-6" />,
    monitor: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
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

const quickChannels: QuickChannelItem[] = [
  {
    title: "WhatsApp",
    subtitle: "Chat with our sales team",
    icon: "whatsapp",
    buttonLabel: "01537570379",
    buttonIcon: "whatsapp",
    href: "https://wa.me/8801537570379",
    isWhatsApp: true,
  },
  {
    title: "Email Us",
    subtitle: "Send us a message anytime",
    icon: "mail",
    buttonLabel: "info@deshit-bd.com",
    href: "mailto:info@deshit-bd.com",
  },
  {
    title: "Call Us",
    subtitle: "Speak with our team",
    icon: "phone",
    buttonLabel: "01537570379",
    buttonIcon: "calendar",
    href: "tel:+8801537570379",
  },
  {
    title: "Office Location",
    subtitle: "Visit our office",
    icon: "pin",
    buttonLabel: "Lalmatia, Dhaka",
    href: "https://maps.app.goo.gl/ktrgjJXDzM8NGBdS7",
  },
];

const faqItems: FaqEntry[] = [
  {
    question: "How does the 7-day free trial work?",
    answer:
      "You get full access to Nirbhor AI for 7 days, including AI automation, comment & message replies, order management, and analytics—no credit card required.",
  },
  {
    question: "Do I need technical knowledge to set it up?",
    answer:
      "No technical or coding knowledge is required. You can connect your Facebook Page, Instagram, or WhatsApp and start automating replies in under 10 minutes.",
  },
  {
    question: "Can I connect multiple Facebook Pages?",
    answer:
      "Yes! Our Growth plan supports up to 5 Facebook Pages and our Enterprise plan supports unlimited Facebook and Instagram pages from one unified inbox.",
  },
  {
    question: "What happens after the free trial?",
    answer:
      "After your 7-day trial, you can choose the Starter, Growth, or Enterprise plan that fits your business volume—or cancel anytime with zero obligation.",
  },
  {
    question: "Do you provide onboarding and training?",
    answer:
      "Yes, our team provides guided onboarding, catalog setup assistance, and 24/7 online technical support to make sure you get results right away.",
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

function ContactHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Logo />
        <nav
          className={`${styles.nav} ${open ? styles.navOpen : ""}`}
          aria-label="Primary navigation"
        >
          <Link href="/">Home</Link>
          <FeatureDropdown />
          <SolutionDropdown />
          <Link href="/use-cases">Use Cases</Link>
          <Link href="/success-stories">Success Stories</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Pricing</Link>
          <Link href="/contact" aria-current="page">
            Contact
          </Link>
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

function ContactHero() {
  const heroChecks = [
    "Expert Consultation",
    "Demo & Setup Support",
    "Quick Response",
  ];
  const helpActions: { icon: IconName; label: string }[] = [
    { icon: "chat", label: "Ask about features" },
    { icon: "calendar", label: "Book a live demo" },
    { icon: "headset", label: "Get technical support" },
    { icon: "tag", label: "Discuss pricing & plans" },
  ];

  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={styles.heroPill}>Contact Us</span>
          <h1>
            Get in Touch with
            <br />
            <span>Our Team</span>
          </h1>
          <p>
            Have questions, need a demo, or want to learn how Nirbhor AI can
            grow your business? Our team is here to help you anytime.
          </p>
          <ul className={styles.heroCheckList}>
            {heroChecks.map((item) => (
              <li key={item}>
                <span className={styles.greenCheckCircle}>
                  <Icon name="check" size={11} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.specialistWrap}>
            <Image
              className={styles.specialistImg}
              src="/images/contact/support-specialist.jpg"
              width={340}
              height={326}
              alt="Nirbhor AI customer support specialist"
              priority
            />
          </div>

          <aside
            className={styles.needHelpCard}
            aria-label="Online team support options"
          >
            <div className={styles.needHelpHeader}>
              <span className={styles.agentOnlineAvatar}>
                <Icon name="headset" size={17} />
              </span>
              <div>
                <b>Need Help?</b>
                <small>Our team is online</small>
              </div>
            </div>

            <ul className={styles.needHelpList}>
              {helpActions.map((action) => (
                <li key={action.label}>
                  <Icon name={action.icon} size={15} />
                  <span>{action.label}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

function QuickContactCards() {
  return (
    <section className={styles.quickCardsSection}>
      <div className={styles.container}>
        <div className={styles.quickCardsGrid}>
          {quickChannels.map((item) => (
            <article className={styles.quickCard} key={item.title}>
              <div className={styles.quickCardTop}>
                <span
                  className={`${styles.quickIconBox} ${
                    item.isWhatsApp ? styles.quickIconWhatsApp : ""
                  }`}
                >
                  <Icon name={item.icon} size={21} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
              </div>

              <a className={styles.quickActionPill} href={item.href}>
                {item.buttonIcon && <Icon name={item.buttonIcon} size={14} />}
                <span>{item.buttonLabel}</span>
                <Icon name="arrow" size={13} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MessageFormCard() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setTopic("");
    setMessage("");
  }

  return (
    <div className={styles.formCard}>
      <h2>Send Us a Message</h2>
      <p className={styles.formSubtitle}>
        Tell us about your business and how we can help.
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label htmlFor="contact-name">Your Name *</label>
            <input
              id="contact-name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-company">Company Name</label>
            <input
              id="contact-company"
              type="text"
              placeholder="Your company (optional)"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label htmlFor="contact-email">Email Address *</label>
            <input
              id="contact-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-phone">Phone Number *</label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-topic">How can we help you? *</label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          >
            <option value="" disabled>
              Select an option
            </option>
            <option value="demo">Book a Live Demo</option>
            <option value="features">Ask About Features</option>
            <option value="pricing">Discuss Pricing &amp; Plans</option>
            <option value="support">Technical &amp; Setup Support</option>
            <option value="enterprise">Custom Enterprise Solution</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-message">Your Message *</label>
          <textarea
            id="contact-message"
            placeholder="Tell us about your requirements..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        {submitted && (
          <div className={styles.successNotice} role="status">
            <Icon name="check" size={16} />
            Thank you! Your message has been sent to our team. We will get back
            to you shortly.
          </div>
        )}

        <button className={styles.submitButton} type="submit">
          <Icon name="send" size={16} />
          Send Message
        </button>
      </form>
    </div>
  );
}

function OfficeMapCard() {
  return (
    <div className={styles.officeCard} id="office-map">
      <div className={styles.mapBox}>
        <iframe
          className={styles.mapFrame}
          title="Desh-IT BD office location on Google Maps"
          src="https://www.google.com/maps?q=Desh-IT%20BD%2C%20House%20D%2F36%2C%20Block%20E%2C%20Lalmatia%2C%20Dhaka-1207&output=embed"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
        <svg
          className={styles.mapSvg}
          viewBox="0 0 460 222"
          fill="none"
          role="img"
          aria-label="Map showing DeshIT-BD office in Lalmatia, Dhaka"
        >
          <rect width="460" height="222" fill="#f3f5f8" />
          {/* Parks & green zones */}
          <path d="M0 0h118l-22 72H0V0Z" fill="#dcfce7" />
          <path d="M312 18h118l20 68-108 16-30-84Z" fill="#dcfce7" />
          <path d="M48 156h94l22 66H28l20-66Z" fill="#dcfce7" />
          {/* Nearby water channel */}
          <path
            d="M356 0c-12 44-4 88 18 128 16 30 22 62 12 94h34c10-36 4-70-14-102-18-34-24-74-14-120h-36Z"
            fill="#bae6fd"
          />
          {/* Secondary white streets */}
          <g stroke="#ffffff" strokeWidth="5">
            <path d="M0 54 460 118" />
            <path d="M0 132 460 66" />
            <path d="M92 0 156 222" />
            <path d="M214 0 168 222" />
            <path d="M310 0 266 222" />
            <path d="M24 188 430 168" />
          </g>
          {/* Main neighborhood roads */}
          <path d="M58 222 256 0" stroke="#fde047" strokeWidth="8" />
          <path d="M112 0 318 222" stroke="#facc15" strokeWidth="6.5" />
          {/* Subtle map labels */}
          <text x="26" y="106" fill="#64748b" fontSize="9" fontWeight="700">
            Dhanmondi
          </text>
          <text x="242" y="182" fill="#64748b" fontSize="9" fontWeight="700">
            Lalmatia
          </text>
          <text x="348" y="152" fill="#64748b" fontSize="9" fontWeight="700">
            Mohammadpur
          </text>

          {/* Map Pin Shadow & Marker */}
          <ellipse
            cx="222"
            cy="144"
            rx="11"
            ry="4"
            fill="#166534"
            opacity="0.24"
          />
          <path
            d="M222 142s14-13.5 14-24a14 14 0 1 0-28 0c0 10.5 14 24 14 24Z"
            fill="#166534"
          />
          <circle cx="222" cy="118" r="5" fill="#fff" />

          {/* Floating DeshIT-BD Pill Label */}
          <rect
            x="208"
            y="68"
            width="104"
            height="32"
            rx="16"
            fill="url(#pinPillGrad)"
          />
          <text
            x="260"
            y="88"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="800"
          >
            DeshIT-BD
          </text>
          <defs>
            <linearGradient
              id="pinPillGrad"
              x1="208"
              y1="68"
              x2="312"
              y2="100"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#A7EB32" />
              <stop offset="1" stopColor="#A7EB32" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <h2>Visit Our Office</h2>

      <div className={styles.officeInfoList}>
        <div className={styles.officeInfoRow}>
          <span className={styles.officeIconWrap}>
            <Icon name="office" size={18} />
          </span>
          <div>
            <b>DeshIT-BD</b>
            <span>Software &amp; Business Solutions</span>
          </div>
        </div>

        <div className={styles.officeInfoRow}>
          <span className={styles.officeIconWrap}>
            <Icon name="pin" size={18} />
          </span>
          <div>
            <a
              className={styles.officeAddressLink}
              href="https://maps.app.goo.gl/ktrgjJXDzM8NGBdS7"
              target="_blank"
              rel="noreferrer"
            >
              House D/36, Block E, Lalmatia, Dhaka-1207
            </a>
          </div>
        </div>
      </div>

      <div className={styles.officeMetaGrid}>
        <div className={styles.officeMetaItem}>
          <Icon name="clock" size={19} />
          <div>
            <b>Office Hours</b>
            <small>9:00 AM – 9:00 PM</small>
          </div>
        </div>

        <div className={styles.officeMetaItem}>
          <Icon name="calendar" size={19} />
          <div>
            <b>Support</b>
            <small>24/7 Online Support</small>
          </div>
        </div>
      </div>
    </div>
  );
}

function FaqVisualIllustration() {
  return (
    <svg
      className={styles.faqLaptopSvg}
      viewBox="0 0 360 250"
      fill="none"
      aria-hidden="true"
    >
      <ellipse
        cx="188"
        cy="212"
        rx="135"
        ry="20"
        fill="#F3FCF9"
        opacity="0.65"
      />
      <circle cx="190" cy="126" r="95" fill="#F8FCFB" opacity="0.6" />

      {/* Angled Laptop Screen */}
      <path
        d="M126 74 298 62c6 0 10 4 9 10l-16 112c-1 5-5 8-10 8H110c-5 0-8-4-7-9L118 82c1-5 4-8 8-8Z"
        fill="url(#faqScreenGrad)"
        stroke="#0E1F2F"
        strokeWidth="5"
      />
      {/* Brand inside Laptop */}
      <rect x="158" y="118" width="20" height="20" rx="5" fill="#fff" />
      <text
        x="168"
        y="132"
        textAnchor="middle"
        fill="#166534"
        fontSize="12"
        fontWeight="900"
      >
        N
      </text>
      <text x="185" y="133" fill="#ffffff" fontSize="16" fontWeight="800">
        Nirbhor AI
      </text>

      {/* Laptop Metallic Base */}
      <path d="M66 196h222l-18 11H84l-18-11Z" fill="url(#faqBaseGrad)" />

      {/* Top-Left Floating Chat Bubble */}
      <rect
        x="78"
        y="54"
        width="66"
        height="42"
        rx="11"
        fill="url(#bubblePurple)"
      />
      <path d="m94 96 10-8h-12l2 8Z" fill="#166534" />
      <circle cx="96" cy="75" r="3.5" fill="#fff" />
      <rect x="106" y="73" width="22" height="4" rx="2" fill="#F3FCF9" />

      {/* Top-Right Floating Headset Support Bubble */}
      <rect
        x="274"
        y="42"
        width="58"
        height="48"
        rx="13"
        fill="url(#bubblePurple)"
      />
      <path d="m286 90 10-7h-12l2 7Z" fill="#166534" />
      <path
        d="M292 68v-2a11 11 0 0 1 22 0v2"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect x="289" y="66" width="5" height="9" rx="2.5" fill="#fff" />
      <rect x="312" y="66" width="5" height="9" rx="2.5" fill="#fff" />

      <defs>
        <linearGradient
          id="faqScreenGrad"
          x1="120"
          y1="66"
          x2="288"
          y2="190"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#166534" />
          <stop offset="1" stopColor="#0E1F2F" />
        </linearGradient>
        <linearGradient
          id="faqBaseGrad"
          x1="66"
          y1="196"
          x2="288"
          y2="207"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F3FCF9" />
          <stop offset="0.5" stopColor="#F8FCFB" />
          <stop offset="1" stopColor="#64748B" />
        </linearGradient>
        <linearGradient id="bubblePurple" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A7EB32" />
          <stop offset="100%" stopColor="#A7EB32" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FaqDeviceMockup() {
  return (
    <Image
      className={styles.faqLaptopMockup}
      src="/images/mockups/contact-faq-laptop-v2.png"
      width={1536}
      height={1024}
      sizes="(max-width: 760px) 88vw, 34vw"
      alt="Nirbhor AI customer support and FAQ dashboard shown on a laptop"
    />
  );
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        <header className={styles.sectionHeader}>
          <h2>
            Frequently Asked <span>Questions</span>
          </h2>
          <p>Find quick answers to common questions about Nirbhor AI.</p>
        </header>

        <div className={styles.faqLayout}>
          <div className={styles.faqList}>
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <article
                  key={item.question}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ""}`}
                >
                  <button
                    type="button"
                    className={styles.faqTrigger}
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span className={styles.faqChevron}>
                      <Icon name="chevron" size={17} />
                    </span>
                  </button>
                  {isOpen && <p className={styles.faqAnswer}>{item.answer}</p>}
                </article>
              );
            })}
          </div>

          <div className={styles.faqVisualWrap}>
            <FaqDeviceMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCtaSection() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.ctaBanner}>
          <div className={styles.ctaCopy}>
            <h2>Ready to Automate Your Sales?</h2>
            <p>
              Start your 7-day free trial today and see how Nirbhor AI can
              increase orders, reduce costs, and save your team&rsquo;s time.
            </p>
          </div>

          <div className={styles.ctaActions}>
            <Link className={styles.ctaWhiteBtn} href="/contact">
              Start 7-Day Free Trial
              <Icon name="arrow" size={14} />
            </Link>
            <a
              className={styles.ctaOutlineBtn}
              href="https://wa.me/8801537570379"
            >
              <Icon name="monitor" size={15} />
              Book a Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactFooter() {
  return <SiteFooter />;
}

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <ContactHero />
      <QuickContactCards />

      <section className={styles.mainGridSection}>
        <div className={styles.container}>
          <div className={styles.mainGrid}>
            <MessageFormCard />
            <OfficeMapCard />
          </div>
        </div>
      </section>

      <FaqSection />
      <ContactCtaSection />
      <ContactFooter />
    </main>
  );
}
