"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import styles from "./order-management.module.css";
import FeatureDropdown from "../../components/FeatureDropdown";
import SolutionDropdown from "../../components/SolutionDropdown";
import SiteFooter from "../../components/SiteFooter";
import FeatureWebMockup from "../../components/FeatureWebMockup";
import OrderSectionNav from "./OrderSectionNav";

type IconName = "home" | "calendar" | "arrow" | "cart" | "truck" | "refresh" | "user" | "card" | "box" | "undo" | "list" | "bell" | "users" | "clock" | "coins" | "chart" | "monitor" | "phone" | "mail" | "check" | "search" | "eye";

function Icon({name,size=24}:{name:IconName;size?:number}) {
  const paths:Record<IconName,ReactNode> = {
    home:<><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
    calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    arrow:<><path d="M5 12h14M14 7l5 5-5 5"/></>,
    cart:<><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.5L21 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
    truck:<><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
    refresh:<><path d="M20 7h-6V1"/><path d="M20 7a9 9 0 1 0 1 8"/></>,
    user:<><circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    card:<><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></>,
    box:<><path d="m21 8-9 5-9-5 9-5 9 5Z"/><path d="m3 8 9 5v9l-9-5V8ZM21 8l-9 5v9l9-5V8Z"/></>,
    undo:<><path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 6 6"/></>,
    list:<><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></>,
    bell:<><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    users:<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
    clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    coins:<><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v5c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 10v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/></>,
    chart:<><path d="M4 20V10M10 20V4M16 20v-7M22 20V7"/><path d="m3 8 7-6 6 7 6-6"/></>,
    monitor:<><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></>,
    phone:<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>,
    mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    check:<path d="m5 12 4 4L19 6"/>,
    search:<><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    eye:<><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Logo(){return <Link className={styles.logo} href="/" aria-label="Nirbhor AI home"><span className={styles.logoMark}><i/><i/></span><span><b>Nirbhor AI</b><small>AI Sales Agent for Social Commerce</small></span></Link>}

function Header(){const[open,setOpen]=useState(false);return <header className={styles.header}><div className={styles.headerInner}><Logo/><nav className={`${styles.nav} ${open?styles.navOpen:""}`} aria-label="Primary navigation"><Link href="/">Home</Link><FeatureDropdown active/><SolutionDropdown/><Link href="/use-cases">Use Cases</Link><Link href="/success-stories">Success Stories</Link><Link href="/about">About Us</Link><Link href="/contact">Pricing</Link><Link href="/contact">Contact</Link></nav><div className={styles.headerActions}><Link className={styles.trialButton} href="/contact"><Icon name="calendar" size={15}/>Start Free Trial</Link><a className={styles.demoButton} href="https://wa.me/8801537570379">Book a Demo<Icon name="arrow" size={15}/></a></div><button className={styles.menuButton} onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation"><span/><span/><span/></button></div></header>}

const orders=[
  {id:"#ORD-10458",name:"Sarah Islam",amount:"৳4,999",status:"Completed",date:"Jan 26, 2026",tone:"green"},
  {id:"#ORD-10457",name:"Md. Rahman",amount:"৳2,450",status:"In Delivery",date:"Jan 25, 2026",tone:"blue"},
  {id:"#ORD-10456",name:"Farhana Akter",amount:"৳7,980",status:"Processing",date:"Jan 25, 2026",tone:"yellow"},
];

function OrderDashboard(){return <div className={styles.generatedMockup}><Image src="/images/mockups/order-fulfillment-devices-transparent.png" width={1672} height={940} sizes="(max-width: 820px) 100vw, 52vw" alt="Nirbhor AI Order Fulfillment dashboard on laptop and mobile" priority/></div>}

function Hero(){return <section className={styles.hero}><div className={styles.heroInner}><div className={styles.heroCopy}><div className={styles.breadcrumb}><Icon name="home" size={12}/><Link href="/features">Features</Link><span>›</span><b>Order Management</b></div><span className={styles.pill}>Feature</span><h1>Order Management</h1><p>Turn customer conversations into organized orders, track every step, and deliver a smooth sales experience.</p><ul>{["Capture orders from chat automatically","Track, update, and manage order status","Keep your sales and delivery in one place"].map(item=><li key={item}><i><Icon name="check" size={13}/></i>{item}</li>)}</ul><div className={styles.heroButtons}><Link href="/contact">Start 7-Day Free Trial<Icon name="arrow" size={16}/></Link><a href="https://wa.me/8801537570379"><Icon name="calendar" size={16}/>Book a Demo</a></div></div><OrderDashboard/></div></section>}

const featureCards:[IconName,string,string][]=[["cart","Auto Order Capture","Create orders directly from customer chats."],["list","Order Status Management","Track orders from new to delivered."],["bell","Real-time Notifications","Get instant updates on new orders and status changes."],["box","Delivery Tracking","Monitor delivery progress and keep customers informed."],["card","Multiple Payment Options","Support COD and online payment methods."],["users","Order History & Reports","View past orders and sales reports anytime."]];
const benefitCards:[IconName,string,string][]=[["chart","Stay Organized","Manage all orders in one place."],["clock","Save Time","Automate order creation and updates."],["coins","Reduce Manual Work","No more copy-pasting from chats."],["chart","Grow Sales","Handle more orders efficiently with a smaller team."]];

function ManagementPanel(){return <section className={styles.management}><div className={styles.container}><header className={styles.sectionTitle}><h2>Complete Order Management for Social Commerce</h2><p>Manage orders from Facebook, Messenger, and Instagram in one smart and simple system.</p></header><div className={styles.managementGrid}><OrderSectionNav active="management"/><div className={styles.featurePanel}><header><h2>Everything You Need to <em>Manage Orders</em></h2><p>Automate, organize, and track orders from a single, powerful dashboard.</p></header><div className={styles.featureGrid}>{featureCards.map(([icon,title,copy])=><article key={title}><Icon name={icon} size={31}/><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></div><header className={styles.benefitTitle}><h2>Business Benefits</h2></header><div className={styles.benefits}>{benefitCards.map(([icon,title,copy])=><article key={title}><i><Icon name={icon} size={30}/></i><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></section>}

function Bottom(){return <><div className={styles.container}><section className={styles.cta}><div className={styles.ctaImage}><FeatureWebMockup src="/images/mockups/order-fulfillment-web-laptop.png" alt="Order Fulfillment dashboard shown on a laptop"/></div><div><h2>Ready to Manage Your Orders Smarter?</h2><p>Start your 7-day free trial and experience a faster, smoother, and more organized order management process.</p></div><div className={styles.ctaActions}><Link href="/contact"><Icon name="calendar" size={15}/>Start 7-Day Free Trial<Icon name="arrow" size={15}/></Link><a href="https://wa.me/8801537570379"><Icon name="monitor" size={16}/>Book a Demo</a></div></section></div><SiteFooter/></>}

export default function OrderManagementPage(){return <main className={styles.page}><Hero/><ManagementPanel/><Bottom/></main>}
