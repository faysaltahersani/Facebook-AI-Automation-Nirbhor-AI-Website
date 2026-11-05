"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import styles from "./detail.module.css";
import FeatureDropdown from "../../components/FeatureDropdown";
import SiteFooter from "../../components/SiteFooter";
import FeatureWebMockup from "../../components/FeatureWebMockup";
import SolutionDropdown from "../../components/SolutionDropdown";

type IconName = "home" | "calendar" | "arrow" | "image" | "cart" | "layers" | "tag" | "bolt" | "check" | "chart" | "users" | "clock" | "coins" | "monitor" | "phone" | "mail";

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 20"/></>,
    cart: <><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.5L21 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></>,
    tag: <><path d="M20.6 13.6 11 3H4v7l9.6 9.6a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8Z"/><circle cx="7.5" cy="6.5" r="1"/></>,
    bolt: <path d="m13 2-9 12h8l-1 8 9-12h-8l1-8Z"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20V7"/><path d="m3 8 7-6 6 7 6-6"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    coins: <><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v5c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 10v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/></>,
    monitor: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></>,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Logo() {
  return <Link className={styles.logo} href="/" aria-label="Nirbhor AI home"><span className={styles.logoMark}><i/><i/></span><span><b>Nirbhor AI</b><small>AI Sales Agent for Social Commerce</small></span></Link>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className={styles.header}><div className={styles.headerInner}>
    <Logo/>
    <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="Primary navigation">
      <Link href="/">Home</Link><FeatureDropdown active/><SolutionDropdown/><Link href="/use-cases">Use Cases</Link><Link href="/success-stories">Success Stories</Link><Link href="/about">About Us</Link><Link href="/contact">Pricing</Link><Link href="/contact">Contact</Link>
    </nav>
    <div className={styles.headerActions}><Link className={styles.trialButton} href="/contact"><Icon name="calendar" size={15}/>Start Free Trial</Link><a className={styles.demoButton} href="https://wa.me/8801537570379">Book a Demo<Icon name="arrow" size={15}/></a></div>
    <button className={styles.menuButton} onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}><span/><span/><span/></button>
  </div></header>;
}

function PhonePreview() {
  return <div className={styles.generatedMockup}><Image src="/images/mockups/inventory-management-devices-transparent.png" width={1672} height={940} sizes="(max-width: 820px) 100vw, 50vw" alt="Nirbhor AI Inventory Management dashboard on laptop and mobile" priority/></div>;
}

function Hero() {
  return <section className={styles.hero}><div className={styles.heroInner}>
    <div className={styles.heroCopy}>
      <div className={styles.breadcrumb}><Icon name="home" size={12}/><Link href="/features">Features</Link><span>›</span><b>Image &amp; Screenshot Understanding</b></div>
      <span className={styles.pill}>Feature</span>
      <h1>Image &amp; Screenshot<br/><em>Understanding</em></h1>
      <p>Customers can send product photos or screenshots, and Nirbhor AI will instantly identify the item, check availability, share price, and help them place an order.</p>
      <div className={styles.heroChecks}>{["Identify Products", "Check Stock", "Share Price", "Place Order"].map(item => <span key={item}><i><Icon name="check" size={11}/></i>{item}</span>)}</div>
      <div className={styles.heroButtons}><Link href="/contact">Start 7-Day Free Trial<Icon name="arrow" size={16}/></Link><a href="https://wa.me/8801537570379"><Icon name="monitor" size={16}/>Book a Demo</a></div>
    </div>
    <PhonePreview/>
  </div></section>;
}

const capabilities: [IconName, string][] = [["image", "Image & Screenshot Understanding"], ["cart", "Product Identification"], ["layers", "Stock Verification"], ["tag", "Price & Variant Matching"], ["cart", "Order Creation"], ["bolt", "Faster Conversion"]];
const steps: [IconName, string, string][] = [["image", "Customer Sends an Image", "The customer shares a product photo or screenshot in chat."], ["bolt", "AI Understands the Product", "Nirbhor AI analyzes the image and identifies the item instantly."], ["layers", "Checks Your Data", "It matches the product with your catalog, price, and live stock."], ["cart", "Responds & Takes Order", "Sends product details, options, and helps the customer place an order."]];
const benefits: [IconName, string, string][] = [["chart", "Higher Conversion", "Turn product images into confirmed orders."], ["users", "Less Manual Work", "Reduce repetitive customer inquiries."], ["clock", "Faster Response", "Give instant and accurate product details 24/7."], ["coins", "Lower Support Cost", "Handle more customers with a smaller team."]];

function CapabilitySection() {
  return <section className={styles.capabilitySection}><div className={styles.container}>
    <header className={styles.sectionTitle}><h2>What <em>You Can Do</em></h2><p>Turn customer images and screenshots into instant sales conversations.</p></header>
    <div className={styles.capabilities}>{capabilities.map(([icon, label], index) => <article className={index === 0 ? styles.capabilityActive : ""} key={label}><Icon name={icon} size={30}/><b>{label}</b></article>)}</div>
    <header className={styles.sectionTitle}><h2>How It <em>Works</em></h2><p>A simple 4-step process that turns product images into confirmed orders.</p></header>
    <div className={styles.steps}>{steps.map(([icon, title, copy], index) => <div className={styles.stepWrap} key={title}><article><span className={styles.stepNumber}>{index + 1}</span><Icon name={icon} size={31}/><h3>{title}</h3><p>{copy}</p></article>{index < steps.length - 1 && <Icon name="arrow" size={25}/>}</div>)}</div>
  </div></section>;
}

function ExampleChat() {
  return <div className={styles.exampleChat}>
    <div className={styles.exampleHeader}><i>⌁</i><span><b>Your Store</b><small>Active now</small></span><em>•••</em></div>
    <Image src="/images/brown-handbag.png" width={210} height={125} alt="Brown leather handbag"/>
    <div className={styles.exampleMessage}><span>N</span><p>This is our Premium Leather Bag.<b>Price: $79.99</b><b>Colors: Brown, Black, Beige</b><b>In Stock: Yes ✅</b><br/>Would you like to order now?</p></div>
    <div className={styles.exampleButtons}><button>Place Order</button><button>View More Colors</button><button>Size Details</button></div>
  </div>;
}

function ExampleAndBenefits() {
  const checks = ["Recognizes the product from the image", "Fetches accurate price, size, color, and stock info", "Shares the details with the customer instantly", "Helps the customer place an order in the same chat"];
  return <section className={styles.lowerContent}><div className={styles.container}>
    <div className={styles.example}><ExampleChat/><div className={styles.exampleCopy}><h2>Real Example: <em>From Image to Order</em></h2><p>See how Nirbhor AI instantly understands a product image and turns it into a sales opportunity.</p><ul>{checks.map(item => <li key={item}><i><Icon name="check" size={12}/></i>{item}</li>)}</ul></div></div>
    <header className={styles.sectionTitle}><h2>Business <em>Benefits</em></h2><p>Why businesses love the image understanding feature.</p></header>
    <div className={styles.benefitGrid}>{benefits.map(([icon, title, copy]) => <article key={title}><Icon name={icon} size={30}/><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
  </div></section>;
}

function Bottom() {
  return <>
    <div className={styles.container}>
      <section className={styles.cta}><div className={styles.ctaImage}><FeatureWebMockup src="/images/mockups/inventory-management-web-laptop.png" alt="Inventory Management dashboard shown on a laptop"/></div><div><h2>See It in Action</h2><p>Try the image/screenshot understanding feature with a 7-day free trial and see how it boosts your sales.</p></div><div className={styles.ctaActions}><Link href="/contact"><Icon name="calendar" size={15}/>Start 7-Day Free Trial<Icon name="arrow" size={15}/></Link><a href="https://wa.me/8801537570379"><Icon name="monitor" size={16}/>Book a Demo</a></div></section>
    </div>
    <SiteFooter/>
  </>;
}

export default function ImageScreenshotUnderstandingPage() {
  return <main className={styles.page}><Hero/><CapabilitySection/><ExampleAndBenefits/><Bottom/></main>;
}
