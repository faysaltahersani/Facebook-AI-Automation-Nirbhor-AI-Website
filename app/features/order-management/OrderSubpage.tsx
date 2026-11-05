"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import FeatureDropdown from "../../components/FeatureDropdown";
import SolutionDropdown from "../../components/SolutionDropdown";
import SiteFooter from "../../components/SiteFooter";
import FeatureWebMockup from "../../components/FeatureWebMockup";
import OrderSectionNav, { type OrderSectionKey } from "./OrderSectionNav";
import base from "./order-management.module.css";
import styles from "./order-subpage.module.css";

type SubSection = Exclude<OrderSectionKey, "management">;
type Config = {
  title: string;
  description: string;
  checks: string[];
  panelTitle: string;
  panelCopy: string;
  metrics: [string, string][];
  headers: [string, string, string, string];
  rows: [string, string, string, string][];
  flow: string[];
  heroMockup?: string;
};

const configs: Record<SubSection, Config> = {
  tracking: {
    title: "Order Tracking",
    description:
      "Track every order from confirmation to final delivery and keep customers updated automatically.",
    checks: [
      "Live courier and delivery visibility",
      "Automatic customer tracking updates",
      "Delay and exception alerts",
    ],
    panelTitle: "Live Delivery Tracking",
    panelCopy:
      "See where every order is and what needs attention in one clear view.",
    metrics: [
      ["Active Deliveries", "42"],
      ["Out for Delivery", "18"],
      ["Delivered Today", "64"],
      ["Delayed", "3"],
    ],
    headers: ["Order", "Customer", "Location", "Status"],
    rows: [
      ["#ORD-10458", "Sarah Islam", "Dhaka", "In Delivery"],
      ["#ORD-10457", "Md. Rahman", "Chattogram", "Out for Delivery"],
      ["#ORD-10456", "Farhana Akter", "Sylhet", "Delivered"],
      ["#ORD-10455", "Nadia Khan", "Rajshahi", "Delayed"],
    ],
    flow: [
      "Order Confirmed",
      "Packed & Ready",
      "Courier Handover",
      "Delivered",
    ],
  },
  status: {
    title: "Order Status Update",
    description:
      "Update order progress once and instantly keep your team and customers on the same page.",
    checks: [
      "One-click status updates",
      "Automatic customer notifications",
      "Complete status history",
    ],
    panelTitle: "Smart Status Management",
    panelCopy:
      "Move orders through your workflow quickly with accurate, synchronized updates.",
    metrics: [
      ["New Orders", "27"],
      ["Processing", "34"],
      ["In Delivery", "12"],
      ["Completed", "198"],
    ],
    headers: ["Order", "Customer", "Last Update", "Current Status"],
    rows: [
      ["#ORD-10462", "Maliha Ahmed", "10:42 AM", "New"],
      ["#ORD-10461", "Tanvir Hossain", "10:18 AM", "Processing"],
      ["#ORD-10460", "Raisa Chowdhury", "09:55 AM", "In Delivery"],
      ["#ORD-10459", "Sabbir Hasan", "09:30 AM", "Completed"],
    ],
    flow: ["New Order", "Processing", "In Delivery", "Completed"],
  },
  history: {
    title: "Customer Order History",
    description:
      "Understand every customer through a complete record of purchases, preferences, and order activity.",
    checks: [
      "Complete purchase timeline",
      "Customer value and repeat-order insights",
      "Fast support with full context",
    ],
    panelTitle: "Customer Purchase History",
    panelCopy:
      "Review past orders and customer behavior before every conversation.",
    metrics: [
      ["Total Customers", "892"],
      ["Returning", "318"],
      ["Repeat Orders", "476"],
      ["Avg. Order Value", "৳3,860"],
    ],
    headers: ["Customer", "Orders", "Total Spent", "Last Purchase"],
    rows: [
      ["Sarah Islam", "12 orders", "৳54,920", "Jan 26, 2026"],
      ["Md. Rahman", "8 orders", "৳31,450", "Jan 25, 2026"],
      ["Farhana Akter", "6 orders", "৳27,980", "Jan 25, 2026"],
      ["Nadia Khan", "5 orders", "৳22,600", "Jan 22, 2026"],
    ],
    flow: [
      "Find Customer",
      "View Timeline",
      "Understand Preferences",
      "Serve Better",
    ],
  },
  payments: {
    title: "COD & Online Payment",
    description:
      "Accept cash on delivery and online payments while keeping every transaction connected to its order.",
    checks: [
      "COD and online payment support",
      "Instant payment verification",
      "Clear settlement reporting",
    ],
    panelTitle: "Payment Management",
    panelCopy:
      "Track payment methods, verification, collection, and settlement from one place.",
    metrics: [
      ["Collected Today", "৳84,500"],
      ["COD Pending", "৳32,400"],
      ["Online Paid", "৳52,100"],
      ["Failed Payments", "4"],
    ],
    headers: ["Transaction", "Customer", "Method", "Status"],
    rows: [
      ["PAY-80514", "Sarah Islam", "bKash", "Paid"],
      ["PAY-80513", "Md. Rahman", "Cash on Delivery", "Pending"],
      ["PAY-80512", "Farhana Akter", "Card", "Paid"],
      ["PAY-80511", "Nadia Khan", "Nagad", "Failed"],
    ],
    flow: [
      "Choose Method",
      "Confirm Payment",
      "Verify Transaction",
      "Settle Order",
    ],
  },
  fulfillment: {
    title: "Delivery & Fulfillment",
    description:
      "Coordinate packing, courier handoff, shipping, and delivery from a streamlined fulfillment workspace.",
    checks: [
      "Organized packing workflow",
      "Courier-ready order handoff",
      "Fulfillment performance visibility",
    ],
    panelTitle: "Fulfillment Operations",
    panelCopy:
      "Prepare and dispatch orders faster while reducing shipping mistakes.",
    metrics: [
      ["Ready to Pack", "28"],
      ["Packed", "41"],
      ["Courier Pickup", "17"],
      ["Delivered", "198"],
    ],
    headers: ["Order", "Fulfillment", "Courier", "Status"],
    rows: [
      ["#ORD-10458", "Zone A / Shelf 4", "Pathao", "Ready to Pack"],
      ["#ORD-10457", "Zone B / Shelf 2", "Steadfast", "Packed"],
      ["#ORD-10456", "Zone A / Shelf 1", "RedX", "Picked Up"],
      ["#ORD-10455", "Zone C / Shelf 6", "Pathao", "Delivered"],
    ],
    flow: [
      "Confirm Inventory",
      "Pick & Pack",
      "Courier Pickup",
      "Delivery Complete",
    ],
    heroMockup: "/images/mockups/delivery-fulfillment-laptop-v2.png",
  },
  returns: {
    title: "Returns & Cancellations",
    description:
      "Handle cancellations, returns, refunds, and restocking with a clear and customer-friendly process.",
    checks: [
      "Structured return requests",
      "Refund and restock tracking",
      "Clear reason and resolution history",
    ],
    panelTitle: "Returns & Cancellation Center",
    panelCopy:
      "Resolve return requests quickly while keeping inventory and payment records accurate.",
    metrics: [
      ["Open Requests", "14"],
      ["Approved", "9"],
      ["Refunded", "6"],
      ["Cancelled Today", "4"],
    ],
    headers: ["Request", "Customer", "Reason", "Status"],
    rows: [
      ["RET-2048", "Sarah Islam", "Size mismatch", "Approved"],
      ["RET-2047", "Md. Rahman", "Changed mind", "Under Review"],
      ["RET-2046", "Farhana Akter", "Damaged item", "Refunded"],
      ["CAN-1045", "Nadia Khan", "Duplicate order", "Cancelled"],
    ],
    flow: [
      "Request Submitted",
      "Review & Approve",
      "Refund or Replace",
      "Restock & Close",
    ],
    heroMockup: "/images/mockups/returns-cancellations-laptop-v2.png",
  },
};

function Icon({
  name,
  size = 20,
}: {
  name:
    | "calendar"
    | "arrow"
    | "monitor"
    | "mail"
    | "phone"
    | "check"
    | "search"
    | "box";
  size?: number;
}) {
  const p: Record<string, ReactNode> = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M14 7l5 5-5 5" />
      </>
    ),
    monitor: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8M12 17v4" />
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
    check: <path d="m5 12 4 4L19 6" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    box: (
      <>
        <path d="m21 8-9 5-9-5 9-5 9 5Z" />
        <path d="m3 8 9 5v9l-9-5V8ZM21 8l-9 5v9l9-5V8Z" />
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
      {p[name]}
    </svg>
  );
}
function Logo() {
  return (
    <Link className={base.logo} href="/">
      <span className={base.logoMark}>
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
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={base.header}>
      <div className={base.headerInner}>
        <Logo />
        <nav className={`${base.nav} ${open ? base.navOpen : ""}`}>
          <Link href="/">Home</Link>
          <FeatureDropdown active />
          <SolutionDropdown />
          <Link href="/use-cases">Use Cases</Link>
          <Link href="/success-stories">Success Stories</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Pricing</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className={base.headerActions}>
          <Link className={base.trialButton} href="/contact">
            <Icon name="calendar" size={15} />
            Start Free Trial
          </Link>
          <a className={base.demoButton} href="https://wa.me/8801537570379">
            Book a Demo
            <Icon name="arrow" size={15} />
          </a>
        </div>
        <button
          className={base.menuButton}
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

function Hero({ config }: { config: Config }) {
  return (
    <section className={styles.hero}>
      <div className={base.container}>
        <div>
          <div className={styles.breadcrumb}>
            <Link href="/features">Features</Link>
            <span>›</span>
            <Link href="/features/order-management">Order Management</Link>
            <span>›</span>
            <b>{config.title}</b>
          </div>
          <span className={styles.pill}>Order Feature</span>
          <h1>{config.title}</h1>
          <p>{config.description}</p>
          <ul>
            {config.checks.map((item) => (
              <li key={item}>
                <i>
                  <Icon name="check" size={12} />
                </i>
                {item}
              </li>
            ))}
          </ul>
          <div className={styles.heroButtons}>
            <Link href="/contact">
              Start 7-Day Free Trial
              <Icon name="arrow" size={15} />
            </Link>
            <a href="https://wa.me/8801537570379">
              <Icon name="monitor" size={15} />
              Book a Demo
            </a>
          </div>
        </div>
        {config.heroMockup ? (
          <div className={styles.heroMockup}>
            <Image
              src={config.heroMockup}
              alt={`${config.title} dashboard shown on a laptop`}
              fill
              priority
              sizes="(max-width: 900px) 92vw, 58vw"
            />
          </div>
        ) : (
          <div className={styles.heroPreview}>
            <header>
              <span>
                <Icon name="box" />
                Nirbhor AI
              </span>
              <b>{config.title}</b>
            </header>
            <div className={styles.previewMetrics}>
              {config.metrics.map(([label, value]) => (
                <article key={label}>
                  <b>{value}</b>
                  <small>{label}</small>
                </article>
              ))}
            </div>
            <div className={styles.previewRows}>
              {config.rows.slice(0, 3).map((row) => (
                <div key={row[0]}>
                  <b>{row[0]}</b>
                  <span>{row[1]}</span>
                  <em>{row[3]}</em>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function DataPanel({ config }: { config: Config }) {
  return (
    <div className={styles.panel}>
      <header>
        <div>
          <h2>{config.panelTitle}</h2>
          <p>{config.panelCopy}</p>
        </div>
        <button>+ Create New</button>
      </header>
      <div className={styles.metrics}>
        {config.metrics.map(([label, value], index) => (
          <article key={label}>
            <i>{index + 1}</i>
            <span>
              <b>{value}</b>
              <small>{label}</small>
            </span>
          </article>
        ))}
      </div>
      <div className={styles.toolbar}>
        <span>
          <Icon name="search" size={15} />
          Search orders, customers, or references...
        </span>
        <button>Filter⌄</button>
      </div>
      <div className={styles.table}>
        <header>
          {config.headers.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </header>
        {config.rows.map((row) => (
          <div key={row[0]}>
            {row.map((cell, index) =>
              index === 3 ? (
                <em
                  data-status={cell.toLowerCase().replaceAll(" ", "-")}
                  key={cell}
                >
                  {cell}
                </em>
              ) : (
                <span key={`${cell}-${index}`}>{cell}</span>
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Flow({ config }: { config: Config }) {
  return (
    <section className={styles.flow}>
      <header>
        <h2>How It Works</h2>
        <p>
          A clear four-step workflow designed for faster, more accurate order
          operations.
        </p>
      </header>
      <div>
        {config.flow.map((item, index) => (
          <article key={item}>
            <i>{index + 1}</i>
            <Icon name="box" size={29} />
            <h3>{item}</h3>
            <p>
              {index === config.flow.length - 1
                ? "Completed with a clear record for your team and customer."
                : "The next action is triggered and recorded automatically."}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className={styles.benefits}>
      <h2>Business Benefits</h2>
      <div>
        {[
          ["Clear Visibility", "Know exactly what needs attention."],
          ["Faster Processing", "Complete routine work in less time."],
          ["Fewer Errors", "Keep order information accurate."],
          ["Better Experience", "Give customers clear, timely service."],
        ].map(([title, copy], i) => (
          <article key={title}>
            <i>{i + 1}</i>
            <span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
function Bottom() {
  return (
    <>
      <div className={base.container}>
        <section className={base.cta}>
          <div className={base.ctaImage}>
            <FeatureWebMockup
              src="/images/mockups/order-fulfillment-web-laptop.png"
              alt="Order Fulfillment dashboard shown on a laptop"
            />
          </div>
          <div>
            <h2>Manage Every Order with Confidence</h2>
            <p>
              Start your 7-day free trial and bring every order workflow into
              one organized platform.
            </p>
          </div>
          <div className={base.ctaActions}>
            <Link href="/contact">
              <Icon name="calendar" size={15} />
              Start 7-Day Free Trial
              <Icon name="arrow" size={15} />
            </Link>
            <a href="https://wa.me/8801537570379">
              <Icon name="monitor" size={16} />
              Book a Demo
            </a>
          </div>
        </section>
      </div>
      <SiteFooter />
    </>
  );
}

export default function OrderSubpage({ section }: { section: SubSection }) {
  const config = configs[section];
  return (
    <main className={base.page}>
      <Hero config={config} />
      <section className={styles.content}>
        <div className={base.container}>
          <header className={styles.pageTitle}>
            <h2>{config.title} for Social Commerce</h2>
            <p>{config.panelCopy}</p>
          </header>
          <div className={styles.contentGrid}>
            <OrderSectionNav active={section} />
            <DataPanel config={config} />
          </div>
          <Flow config={config} />
          <Benefits />
        </div>
      </section>
      <Bottom />
    </main>
  );
}
