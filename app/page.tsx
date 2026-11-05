"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import SiteFooter from "./components/SiteFooter";
import styles from "./home.module.css";

type IconName =
  | "spark"
  | "image"
  | "cart"
  | "target"
  | "headset"
  | "chart"
  | "layers"
  | "check"
  | "arrow"
  | "calendar"
  | "bolt"
  | "clock"
  | "users"
  | "shield"
  | "message"
  | "pin"
  | "phone"
  | "play"
  | "plus";
const WHATSAPP_URL = "https://wa.me/8801537570379";

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    spark: (
      <>
        <path d="m12 3-1.6 5.4L5 10l5.4 1.6L12 17l1.6-5.4L19 10l-5.4-1.6L12 3Z" />
        <path d="m5 3-.7 2.3L2 6l2.3.7L5 9l.7-2.3L8 6l-2.3-.7L5 3ZM19 16l-.8 2.2L16 19l2.2.8L19 22l.8-2.2L22 19l-2.2-.8L19 16Z" />
      </>
    ),
    image: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-5-5L5 20" />
      </>
    ),
    cart: (
      <>
        <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.5L21 7H6" />
        <circle cx="10" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
        <path d="m15 9 6-6M17 3h4v4" />
      </>
    ),
    headset: (
      <>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <path d="M18 19c0 1.1-.9 2-2 2h-4M4 14h3v5H5a2 2 0 0 1-2-2v-1a2 2 0 0 1 1-2ZM20 14h-3v5h2a2 2 0 0 0 2-2v-1a2 2 0 0 0-1-2Z" />
      </>
    ),
    chart: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20V7" />
        <path d="m3 9 6-5 6 5 6-7" />
      </>
    ),
    layers: (
      <>
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m14 7 5 5-5 5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    bolt: <path d="m13 2-9 12h8l-1 8 9-12h-8l1-8Z" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    message: (
      <>
        <path d="M21 14a4 4 0 0 1-4 4H8l-5 3 1.7-5.1A7 7 0 0 1 3 11c0-4.4 4-8 9-8s9 3.6 9 8v3Z" />
        <path d="M8 11h.01M12 11h.01M16 11h.01" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    phone: (
      <>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5 13 13 0 0 0 2.8.7 2 2 0 0 1 1.7 2.1Z" />
      </>
    ),
    play: <path d="m8 5 11 7-11 7V5Z" />,
    plus: <path d="M12 5v14M5 12h14" />,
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

const features: Array<{
  icon: IconName;
  title: string;
  text: string;
  href: string;
}> = [
  {
    icon: "message",
    title: "AI Comment & Message Automation",
    text: "Reply instantly, qualify intent and keep every conversation moving toward a sale.",
    href: "/features",
  },
  {
    icon: "image",
    title: "Image & Screenshot Understanding",
    text: "Recognize products, extract details and answer customers from the image they send.",
    href: "/features/image-screenshot-understanding",
  },
  {
    icon: "cart",
    title: "Order Management",
    text: "Capture, organize and track social orders from conversation to delivery.",
    href: "/features/order-management",
  },
  {
    icon: "target",
    title: "Lead Follow-Up",
    text: "Nurture interested customers with relevant, timely and personalized follow-ups.",
    href: "/features/lead-follow-up",
  },
  {
    icon: "headset",
    title: "Human Escalation",
    text: "Pass sensitive or complex conversations to your team with full context.",
    href: "/features/human-escalation",
  },
  {
    icon: "chart",
    title: "Analytics & Reports",
    text: "Understand performance across conversations, orders, leads and revenue.",
    href: "/features/analytics-reports",
  },
  {
    icon: "layers",
    title: "Multi-Channel Integration",
    text: "Bring Messenger, Instagram, WhatsApp and web conversations into one workspace.",
    href: "/features/multi-channel-integration",
  },
];
const showcases = [
  {
    label: "AI Conversations",
    title: "Turn comments into confident, helpful replies",
    text: "Monitor public comments, send instant AI responses and hand over to Messenger without losing the conversation context.",
    image: "/images/mockups/autonomous-comments-devices-transparent.png",
    alt: "AI comment automation dashboard on laptop and phone",
  },
  {
    label: "Image AI",
    title: "Understand the product customers are showing you",
    text: "Identify product information from photos and screenshots, then return stock, price and variant details in the same chat.",
    image: "/images/mockups/inventory-management-devices-transparent.png",
    alt: "Inventory management dashboard on laptop and phone",
  },
  {
    label: "Orders",
    title: "Keep every social order organized",
    text: "Capture customer details, review payment state and track fulfillment from one focused order workspace.",
    image: "/images/mockups/order-fulfillment-devices-transparent.png",
    alt: "Order fulfillment dashboard on laptop and phone",
  },
  {
    label: "Lead Follow-Up",
    title: "Move promising conversations toward conversion",
    text: "See lead stages clearly and keep follow-ups personal, timely and easy for your team to manage.",
    image: "/images/mockups/lead-discovery-devices-transparent.png",
    alt: "Lead discovery dashboard on laptop and phone",
  },
  {
    label: "Analytics",
    title: "See the story behind your sales activity",
    text: "Bring conversations, customer activity, orders and revenue into a clear business overview that supports faster decisions.",
    image: "/images/mockups/business-overview-devices-transparent.png",
    alt: "Business analytics dashboard on laptop and phone",
  },
  {
    label: "Multi-Channel",
    title: "One inbox for every important conversation",
    text: "Manage customer chats and order context across connected social channels without switching between tools.",
    image: "/images/mockups/customer-inbox-devices-transparent.png",
    alt: "Multi-channel inbox dashboard on laptop and phone",
  },
];
const faqs = [
  [
    "Which channels can Nirbhor AI support?",
    "Nirbhor AI is designed for social-commerce workflows across Facebook, Instagram, WhatsApp and website live chat, with channel availability based on your selected setup.",
  ],
  [
    "Can a human agent take over a conversation?",
    "Yes. Human Escalation is designed to transfer the conversation with its relevant customer context so your team can continue naturally.",
  ],
  [
    "Do I need technical experience to get started?",
    "No coding is required for the standard setup. The Nirbhor AI team can guide you through onboarding and channel configuration.",
  ],
  [
    "Where do trial and pricing requests go?",
    "All trial, pricing and sales requests open the Contact page so the team can recommend the right setup for your business.",
  ],
  [
    "How do I book a live demo?",
    "Use any Book a Live Demo button to open WhatsApp and speak directly with the Nirbhor AI team.",
  ],
];
const plans = [
  {
    name: "Starter",
    audience: "For small social sellers",
    price: "৳4,999",
    items: [
      "1 Facebook Page",
      "AI comment and message replies",
      "Basic order collection",
      "Sales and chat reports",
    ],
  },
  {
    name: "Growth",
    audience: "For growing commerce teams",
    price: "৳9,999",
    popular: true,
    items: [
      "Up to 5 Facebook Pages",
      "Advanced AI sales agent",
      "Order and lead management",
      "Performance analytics",
      "Multi-platform support",
    ],
  },
  {
    name: "Enterprise",
    audience: "For established operations",
    price: "৳19,999",
    items: [
      "Unlimited connected pages",
      "Custom automation workflows",
      "Team roles and access",
      "Dedicated account manager",
      "Custom integrations and SLA",
    ],
  },
];

function Counter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setDisplay(value);
          return;
        }
        const started = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - started) / 1100, 1);
          setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);
  return (
    <span ref={ref} aria-label={`${prefix}${value}${suffix}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function Home() {
  const [activeShowcase, setActiveShowcase] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [formState, setFormState] = useState<"idle" | "sending" | "success">(
    "idle",
  );
  const [showBackTop, setShowBackTop] = useState(false);
  useEffect(() => {
    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.05, rootMargin: "0px 0px -24px" },
    );
    items.forEach((item) => observer.observe(item));
    const revealVisible = () => {
      const revealLine = window.innerHeight * 0.94;
      items.forEach((item) => {
        const bounds = item.getBoundingClientRect();
        if (bounds.top < revealLine && bounds.bottom > 0) {
          item.classList.add(styles.visible);
          observer.unobserve(item);
        }
      });
    };
    const onScroll = () => {
      setShowBackTop(window.scrollY > 700);
      revealVisible();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", revealVisible, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", revealVisible);
    };
  }, []);
  const submitLead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setFormState("sending");
    window.setTimeout(() => {
      setFormState("success");
      form.reset();
    }, 850);
  };
  const current = showcases[activeShowcase];
  return (
    <main className={styles.page}>
      <section className={styles.hero} id="home">
        <div className={styles.heroGlow} />
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy} data-reveal>
            <span className={styles.eyebrow}>
              <Icon name="spark" size={16} /> AI sales automation for social
              commerce
            </span>
            <h1>
              Turn every conversation into a <em>sales opportunity.</em>
            </h1>
            <p>
              Nirbhor AI helps social-commerce teams answer customers,
              understand product requests, collect orders and follow up—across
              every important channel.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/contact">
                Start 7-Day Free Trial <Icon name="arrow" size={17} />
              </Link>
              <a className={styles.secondaryButton} href={WHATSAPP_URL}>
                <Icon name="calendar" size={17} /> Book a Live Demo
              </a>
            </div>
            <div className={styles.heroTrust}>
              <span>
                <Icon name="check" size={13} /> No coding required
              </span>
              <span>
                <Icon name="clock" size={13} /> Guided setup
              </span>
              <span>
                <Icon name="shield" size={13} /> Human support available
              </span>
            </div>
          </div>
          <div className={styles.heroVisual} data-reveal>
            <div className={styles.orbitOne} />
            <div className={styles.orbitTwo} />
            <Image
              src="/images/mockups/fraud-shield-devices-transparent.png"
              width={1672}
              height={940}
              sizes="(max-width: 850px) 94vw, 52vw"
              alt="Nirbhor AI Fraud Shield dashboard on laptop and mobile"
              priority
            />
            <span className={styles.floatingBadge}>
              <i>
                <Icon name="bolt" size={15} />
              </i>
              <b>AI agent active</b>
              <small>Responding 24/7</small>
            </span>
          </div>
        </div>
      </section>
      <section
        className={styles.channelStrip}
        aria-label="Supported social commerce channels"
      >
        <span>Built for modern social commerce</span>
        {[
          ["f", "Facebook"],
          ["◎", "Instagram"],
          ["◔", "WhatsApp"],
          ["◇", "Website Chat"],
        ].map(([mark, label]) => (
          <div key={label}>
            <i>{mark}</i>
            {label}
          </div>
        ))}
      </section>
      <section className={styles.section} id="features">
        <div className={styles.sectionHeading} data-reveal>
          <span>One connected sales workspace</span>
          <h2>
            Automation that supports the <em>whole customer journey</em>
          </h2>
          <p>
            From the first comment to the confirmed order, every feature is
            designed to keep the experience fast, personal and measurable.
          </p>
        </div>
        <div className={styles.featureGrid}>
          {features.map((feature, index) => (
            <Link
              className={`${styles.featureCard} ${styles.reveal}`}
              href={feature.href}
              key={feature.title}
              data-reveal
              style={{ "--delay": `${index * 70}ms` } as CSSProperties}
            >
              <i>
                <Icon name={feature.icon} />
              </i>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <span>
                Learn more <Icon name="arrow" size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className={styles.midCta} data-reveal>
        <div>
          <span>Ready when your customers are</span>
          <h2>Serve more conversations without losing the human touch.</h2>
        </div>
        <Link href="/contact">
          Explore Your Setup <Icon name="arrow" size={17} />
        </Link>
      </section>
      <section
        className={`${styles.section} ${styles.showcaseSection}`}
        id="product"
      >
        <div className={styles.sectionHeading} data-reveal>
          <span>See Nirbhor AI in action</span>
          <h2>
            A focused workspace for <em>every sales moment</em>
          </h2>
          <p>
            Choose a workflow to see how the dashboard adapts to the job your
            team needs to complete.
          </p>
        </div>
        <div className={styles.showcaseShell} data-reveal>
          <div
            className={styles.showcaseTabs}
            role="tablist"
            aria-label="Product showcase"
          >
            {showcases.map((item, index) => (
              <button
                key={item.label}
                role="tab"
                aria-selected={activeShowcase === index}
                className={activeShowcase === index ? styles.activeTab : ""}
                onClick={() => setActiveShowcase(index)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className={styles.showcaseBody}>
            <div className={styles.showcaseCopy}>
              <span>0{activeShowcase + 1}</span>
              <h3>{current.title}</h3>
              <p>{current.text}</p>
              <Link href="/features">
                Explore all features <Icon name="arrow" size={15} />
              </Link>
            </div>
            <div className={styles.showcaseVisual} key={current.image}>
              <Image
                src={current.image}
                fill
                sizes="(max-width: 800px) 92vw, 58vw"
                alt={current.alt}
              />
            </div>
          </div>
        </div>
      </section>
      <section className={styles.results}>
        <div className={styles.resultsIntro} data-reveal>
          <span>Built for faster customer journeys</span>
          <h2>
            Less busywork.
            <br />
            More room to grow.
          </h2>
          <p>
            Keep routine conversations moving while your team focuses on the
            moments that need judgment and care.
          </p>
        </div>
        <div className={styles.metricGrid}>
          <article data-reveal>
            <Icon name="users" />
            <b>
              <Counter value={90} suffix="%" />
            </b>
            <span>less repetitive moderator workload</span>
          </article>
          <article data-reveal>
            <Icon name="chart" />
            <b>
              <Counter value={3} suffix="×" />
            </b>
            <span>more sales opportunities</span>
          </article>
          <article data-reveal>
            <Icon name="clock" />
            <b>
              <Counter value={10} prefix="<" suffix=" sec" />
            </b>
            <span>typical automated response goal</span>
          </article>
          <article data-reveal>
            <Icon name="headset" />
            <b>
              <Counter value={24} suffix="/7" />
            </b>
            <span>automated customer availability</span>
          </article>
        </div>
      </section>
      <section className={`${styles.section} ${styles.storySection}`}>
        <div className={styles.storyCard} data-reveal>
          <div className={styles.storyMedia}>
            <Image
              src="/images/business-owner.png"
              fill
              sizes="(max-width: 700px) 92vw, 38vw"
              alt="Fashion business owner representing a Nirbhor AI customer story"
            />
            <span>
              <Icon name="play" size={17} />
            </span>
          </div>
          <div className={styles.storyCopy}>
            <span>Customer story</span>
            <h2>Faster replies create better buying experiences.</h2>
            <blockquote>
              “Since using Nirbhor AI, our customer response time has become
              almost instant, and our online sales have increased
              significantly.”
            </blockquote>
            <b>TrendStyle BD</b>
            <small>Fashion &amp; Lifestyle</small>
          </div>
        </div>
        <div className={styles.comparison} data-reveal>
          <div>
            <span>Manual process</span>
            {[
              "Repeated copy-and-paste replies",
              "Missed order details",
              "Limited reporting",
              "Support tied to office hours",
            ].map((item) => (
              <p key={item}>× {item}</p>
            ))}
          </div>
          <i>
            <Icon name="arrow" size={20} />
          </i>
          <div>
            <span>With Nirbhor AI</span>
            {[
              "Instant, consistent responses",
              "Structured order capture",
              "Clear performance visibility",
              "Always-on automated support",
            ].map((item) => (
              <p key={item}>
                <Icon name="check" size={13} /> {item}
              </p>
            ))}
          </div>
        </div>
      </section>
      <section
        className={`${styles.section} ${styles.pricingSection}`}
        id="pricing"
      >
        <div className={styles.sectionHeading} data-reveal>
          <span>Simple plans for growing teams</span>
          <h2>
            Choose the right starting point for <em>your business</em>
          </h2>
          <p>
            Talk with our team to confirm the plan, channels and onboarding
            approach that fit your operation.
          </p>
        </div>
        <div className={styles.planGrid}>
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              className={`${plan.popular ? styles.popularPlan : ""} ${styles.reveal}`}
              data-reveal
              style={{ "--delay": `${index * 90}ms` } as CSSProperties}
            >
              {plan.popular && <em>Most Popular</em>}
              <span>{plan.audience}</span>
              <h3>{plan.name}</h3>
              <div>
                {plan.price}
                <small>/month</small>
              </div>
              <ul>
                {plan.items.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={14} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact">
                {plan.name === "Enterprise"
                  ? "Contact Sales"
                  : "Start 7-Day Free Trial"}
                <Icon name="arrow" size={15} />
              </Link>
            </article>
          ))}
        </div>
        <Link className={styles.pricingLink} href="/pricing">
          View complete pricing details <Icon name="arrow" size={15} />
        </Link>
      </section>
      <section className={`${styles.section} ${styles.faqSection}`} id="faq">
        <div className={styles.faqIntro} data-reveal>
          <span>Frequently asked questions</span>
          <h2>Everything you need to take the next step.</h2>
          <p>
            Still deciding? Book a live demo and we will walk through the
            workflow with you.
          </p>
          <a href={WHATSAPP_URL}>
            Ask us on WhatsApp <Icon name="arrow" size={15} />
          </a>
        </div>
        <div className={styles.faqList} data-reveal>
          {faqs.map(([question, answer], index) => (
            <article
              key={question}
              className={openFaq === index ? styles.openFaq : ""}
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                aria-expanded={openFaq === index}
              >
                <span>{question}</span>
                <i>
                  <Icon name="plus" size={17} />
                </i>
              </button>
              <div>
                <p>{answer}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className={styles.contactSection} id="contact">
        <div className={styles.contactCard} data-reveal>
          <div className={styles.contactCopy}>
            <span>Let’s build your automation plan</span>
            <h2>Tell us where your sales conversations happen.</h2>
            <p>
              Share a few details and the Nirbhor AI team will help you choose
              the most practical starting point.
            </p>
            <ul>
              <li>
                <Icon name="clock" size={17} />
                <span>
                  <b>Office hours</b>9:00 AM–9:00 PM
                </span>
              </li>
              <li>
                <Icon name="phone" size={17} />
                <span>
                  <b>WhatsApp</b>01537570379
                </span>
              </li>
              <li>
                <Icon name="pin" size={17} />
                <span>
                  <b>Desh-IT BD</b>House D/36, Block E, Lalmatia, Dhaka-1207
                </span>
              </li>
            </ul>
          </div>
          <form className={styles.leadForm} onSubmit={submitLead}>
            <label>
              <span>Your name</span>
              <input
                name="name"
                autoComplete="name"
                required
                placeholder="Enter your name"
              />
            </label>
            <label>
              <span>Business email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@business.com"
              />
            </label>
            <label>
              <span>Phone number</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                placeholder="01XXXXXXXXX"
                pattern="[0-9+\-\s]{8,18}"
              />
            </label>
            <label>
              <span>Primary sales channel</span>
              <select name="channel" required defaultValue="">
                <option value="" disabled>
                  Select a channel
                </option>
                <option>Facebook</option>
                <option>Instagram</option>
                <option>WhatsApp</option>
                <option>Website Chat</option>
                <option>Multiple channels</option>
              </select>
            </label>
            <label className={styles.fullField}>
              <span>What would you like to automate?</span>
              <textarea
                name="message"
                required
                rows={3}
                placeholder="Comments, messages, orders, follow-ups…"
              />
            </label>
            <button type="submit" disabled={formState === "sending"}>
              {formState === "sending" ? "Sending…" : "Request a Consultation"}
              <Icon name="arrow" size={16} />
            </button>
            <p
              className={
                formState === "success" ? styles.formSuccess : styles.formNote
              }
              aria-live="polite"
            >
              {formState === "success"
                ? "Thank you. Your request is ready for the Nirbhor AI team."
                : "We will only use your details to respond to this request."}
            </p>
          </form>
        </div>
        <div className={styles.mapCard} data-reveal>
          <iframe
            title="Desh-IT BD office location on Google Maps"
            src="https://www.google.com/maps?q=Desh-IT%20BD%2C%20House%20D%2F36%2C%20Block%20E%2C%20Lalmatia%2C%20Dhaka-1207&output=embed"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href="https://maps.app.goo.gl/ktrgjJXDzM8NGBdS7"
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="pin" size={17} />
            <span>
              <b>Visit Desh-IT BD</b>Open location in Google Maps
            </span>
            <Icon name="arrow" size={15} />
          </a>
        </div>
      </section>
      <section className={styles.finalCta} data-reveal>
        <div>
          <span>Start with a guided 7-day trial</span>
          <h2>Automate the routine. Keep the relationships.</h2>
          <p>
            See how Nirbhor AI can help your team serve customers faster and
            turn more conversations into organized sales.
          </p>
        </div>
        <div>
          <Link href="/contact">
            Start Free Trial <Icon name="arrow" size={16} />
          </Link>
          <a href={WHATSAPP_URL}>Book a Live Demo</a>
        </div>
      </section>
      <SiteFooter />
      <a
        className={styles.whatsappFloat}
        href={WHATSAPP_URL}
        aria-label="Chat with Nirbhor AI on WhatsApp"
      >
        <span>◔</span>
        <b>WhatsApp</b>
      </a>
      <button
        className={`${styles.backTop} ${showBackTop ? styles.backTopVisible : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </main>
  );
}
