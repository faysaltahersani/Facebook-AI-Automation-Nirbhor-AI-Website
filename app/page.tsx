"use client";

import Image from "next/image";
import { useState } from "react";
import "./hero-mockup.css";
import FeatureDropdown from "./components/FeatureDropdown";
import SiteFooter from "./components/SiteFooter";
import SolutionDropdown from "./components/SolutionDropdown";

type IconName = "chat"|"users"|"clock"|"filter"|"chart"|"coins"|"bolt"|"image"|"cart"|"layers"|"check"|"rocket"|"crown"|"calendar"|"arrow"|"headset";

function Icon({name,size=24}:{name:IconName;size?:number}){
 const paths:Record<IconName,React.ReactNode>={
  chat:<><path d="M21 14a4 4 0 0 1-4 4H8l-5 3 1.7-5.1A7 7 0 0 1 3 11c0-4.4 4-8 9-8s9 3.6 9 8v3Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/></>,
  users:<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
  clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  filter:<path d="M4 5h16l-6.3 7.1V19l-3.4 2v-8.9L4 5Z"/>,
  chart:<><path d="M4 20V10M10 20V4M16 20v-7M22 20V7"/><path d="m3 9 6-5 6 5 6-7"/></>,
  coins:<><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v5c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 11v5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5"/></>,
  bolt:<path d="m13 2-9 12h8l-1 8 9-12h-8l1-8Z"/>,
  image:<><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 20"/></>,
  cart:<><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.5L21 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
  layers:<><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></>,
  check:<path d="m5 12 4 4L19 6"/>,
  rocket:<><path d="M4.5 16.5c-1.4 1.1-1.8 4.7-1.8 4.7s3.6-.4 4.7-1.8c.6-.7.6-1.8-.1-2.5-.7-.7-1.9-.8-2.8-.4Z"/><path d="m9 15-3-3s2-5 5-7c3-2 8-2 8-2s0 5-2 8c-2 3-7 5-7 5Z"/><circle cx="14" cy="8" r="2"/></>,
  crown:<path d="m3 7 4 4 5-7 5 7 4-4-2 12H5L3 7Z"/>,
  calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
  arrow:<><path d="M5 12h14M14 7l5 5-5 5"/></>,
  headset:<><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M18 19c0 1.1-.9 2-2 2h-4M4 14h3v5H5a2 2 0 0 1-2-2v-1a2 2 0 0 1 1-2ZM20 14h-3v5h2a2 2 0 0 0 2-2v-1a2 2 0 0 0-1-2Z"/></>
 };
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Logo(){return <a className="logo" href="/" aria-label="Nirbhor AI home"><span className="logo-mark"><i/><i/></span><span><b>Nirbhor AI</b><small>AI Sales Agent for Social Commerce</small></span></a>}

function Header(){const[open,setOpen]=useState(false);return <header className="site-header"><div className="header-inner"><Logo/><nav className={open?"main-nav open":"main-nav"} aria-label="Primary navigation"><a href="#home">Home</a><FeatureDropdown/><SolutionDropdown/><a href="/use-cases">Use Cases</a><a href="/success-stories">Success Stories</a><a href="/about">About Us</a><a href="#pricing">Pricing</a><a href="/contact">Contact</a></nav><div className="header-actions"><a className="top-trial" href="/contact"><Icon name="calendar" size={14}/>Start Free Trial <Icon name="arrow" size={13}/></a><a className="top-demo" href="https://wa.me/8801537570379">Book a Live Demo <Icon name="arrow" size={13}/></a></div><button className="menu-button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle menu"><span/><span/><span/></button></div></header>}

function Check({children}:{children:React.ReactNode}){return <span className="check"><i><Icon name="check" size={10}/></i>{children}</span>}

function SalesConsole(){return <div className="sales-console"><aside><div className="console-brand"><b>N</b>Nirbhor AI</div>{["⌂  Dashboard","◉  Conversations  200+","🛒  Orders          124","▱  Leads            376","⚙  Automation","▦  Products","⌁  Analytics"].map((item,index)=><span key={item} className={index===0?"active":""}>{item}</span>)}</aside><div className="console-chat"><div className="chat-title"><i>↝</i><b>Your Facebook Page</b><small>Active now.</small></div><Image src="/images/burgundy-handbag.png" width={105} height={105} alt="Burgundy handbag" priority/><div className="user-bubble">What is the price?</div><div className="agent-bubble"><i>⌁</i><p><b>Nirbhor AI</b>The price of this handbag is <strong>৳1,990.</strong> Would you like to place an order now? 😊</p></div><div className="chat-actions"><button>Place Order</button><button>Know More Details</button><button>See Available Colors</button></div></div></div>}

function Hero(){return <section className="hero" id="home"><div className="hero-inner"><div className="hero-copy"><span className="hero-pill">For Facebook, Instagram &amp; WhatsApp Businesses</span><h1>Automate Comments,<br/>Messages &amp; Orders <span>with AI</span></h1><p>Instantly serve thousands of customers, take orders automatically, and increase your sales — 24/7 with Nirbhor AI, your AI Sales Agent.</p><div className="hero-benefits"><Check>Up to 90% Less Manual Work</Check><Check>24/7 Instant Customer Response</Check><Check>Higher Sales &amp; Conversions</Check></div><div className="hero-actions"><a href="/contact">Start 7-Day Free Trial <Icon name="arrow" size={16}/></a><a href="https://wa.me/8801537570379"><Icon name="calendar" size={16}/>Book a Live Demo</a></div><div className="hero-notes"><Check>No Coding Required</Check><Check>Quick Setup (Under 10 Minutes)</Check><Check>7-Day Free Trial</Check></div></div><div className="hero-visual"><Image className="hero-product-mockup" src="/images/mockups/fraud-shield-devices-transparent.png" width={1672} height={940} sizes="(max-width: 850px) 100vw, 48vw" alt="Fraud Shield dashboard shown on a laptop and mobile phone" priority/></div></div></section>}

const challenges:[IconName,string,string][]=[
 ["chat","Too many","comments & messages to handle"],["users","Need multiple","moderators, which increases costs"],["clock","Slow response","time and losing potential customers"],["filter","Hard to collect","orders and manage them properly"],["chart","No clear insights","into sales performance"],["coins","Difficult to scale","business operations efficiently"]
];
function Challenges(){return <section className="challenges" id="features"><div className="section-heading"><h2>Are These Challenges Slowing Down Your Business?</h2><p>Common issues faced by Facebook and Instagram businesses today.</p></div><div className="challenge-grid">{challenges.map(([icon,title,text])=><article key={title}><Icon name={icon}/><b>{title}</b><span>{text}</span></article>)}</div></section>}

const capabilities:[IconName,string,string][]=[
 ["bolt","AI Comment Automation","Automatically reply to comments with AI."],["image","Image & Screenshot Understanding","Understand product images and customer screenshots."],["cart","Smart Order Collection","Capture customer details and create orders instantly."],["users","Human Escalation","Hand over complex conversations to a human agent when needed."],["chart","Analytics & Reports","Track sales, orders, and performance with real-time reports."],["layers","Multi-Platform Support","Manage Facebook, Instagram, and WhatsApp in one place."]
];
function MiniConversation(){return <div className="mini-conversation"><div className="mini-row"><i className="fb">f</i><span><b>Comment</b>Is this product available?</span></div><div className="mini-row"><i className="msg">⌁</i><span><b>AI Reply (Auto)</b>Yes, it is in stock! Would you like to place an order now? I can assist you. 😊</span></div><button>Place Order</button><span className="customer-avatar">👩🏽</span></div>}
function Workflow(){return <section className="workflow" id="solution"><div className="workflow-copy"><h2>How Does <span>Nirbhor AI</span><br/>Transform Your Sales Workflow?</h2><p>Nirbhor AI is an intelligent sales agent for Facebook, Instagram, and WhatsApp that automates customer conversations, collects orders, and helps you grow your business.</p><div>{["Automates replies to comments & messages","Turns conversations into confirmed orders","Saves time and reduces operational costs","Works 24/7 without any downtime","Includes a smart Human Escalation option"].map(t=><Check key={t}>{t}</Check>)}</div></div><MiniConversation/><div className="capability-grid">{capabilities.map(([icon,title,text])=><article key={title}><Icon name={icon}/><p><b>{title}</b>{text}</p></article>)}</div></section>}

const metrics:[IconName,string,string][]=[["users","90%","Less Repetitive Moderator Work"],["chart","3X","More Sales Opportunities"],["clock","Under 10 Seconds","Average Response Time"],["headset","24/7","Automated Customer Support"]];
function ResultsBand(){return <section className="results-band" id="results"><div><h2>Real Results<br/>for Real Businesses</h2><p>Businesses using Nirbhor AI are achieving exceptional results.</p></div>{metrics.map(([icon,value,label])=><article key={value}><Icon name={icon}/><b>{value}</b><span>{label}</span></article>)}</section>}

function Impact(){return <section className="impact"><div className="story"><h2>Real Results, Real<br/>Business Impact</h2><p>See how businesses are growing with Nirbhor AI.</p><div className="story-card"><span className="story-logo">T</span><div><b>TrendStyle BD</b><small>Fashion &amp; Lifestyle</small></div><blockquote>“Since using Nirbhor AI, our customer response time has become almost instant, and our online sales have increased significantly.”</blockquote><div className="video-thumb"><Image src="/images/business-owner.png" fill sizes="160px" alt="Illustrative fashion business owner" priority/><i>▶</i></div></div></div><div className="comparison"><h2>Reduce Costs. Increase Productivity.</h2><p>See how Nirbhor AI helps you save costs and get more done.</p><div className="compare-grid"><article className="before"><h3>Before (Manual Process)</h3>{["Need 2–3 Moderators","High Response Time","Orders Often Missed","No Proper Reports","Limited Support (Not 24/7)"].map(t=><span key={t}>× {t}</span>)}</article><i className="compare-arrow">→</i><article className="after"><h3>After (With Nirbhor AI)</h3>{["Handle Thousands of Customers","Instant, AI-Powered Responses","Automated & Accurate Order Collection","Real-Time Reports & Insights","24/7 Automated Customer Support"].map(t=><span key={t}>✓ {t}</span>)}</article></div></div></section>}

const plans=[
 {icon:"rocket" as IconName,name:"Starter",tag:"Perfect for small businesses",price:"৳4,999",items:["1 Facebook Page","AI Comment & Message Replies","Basic Order Collection","Sales & Chat Reports"],button:"Start 7-Day Free Trial"},
 {icon:"chart" as IconName,name:"Growth",tag:"Ideal for growing businesses",price:"৳9,999",popular:true,items:["Up to 5 Facebook Pages","Advanced AI Sales Agent","Smart Order Collection & Management","Analytics & Performance Reports","Multi-Platform (Facebook, Instagram, WhatsApp)"],button:"Start 7-Day Free Trial"},
 {icon:"crown" as IconName,name:"Enterprise",tag:"Best for large & established businesses",price:"৳19,999",items:["Unlimited Pages (Facebook/Instagram)","Advanced Automation & Custom Workflows","Team Management & Role Access","Dedicated Account Manager","Custom Integrations & SLA"],button:"Contact Sales"}
];
function Pricing(){return <section className="pricing" id="pricing"><div className="pricing-heading"><div><h2>Choose the <span>Right Plan</span> for Your Business</h2><p>Get started in minutes and grow your sales with Nirbhor AI.</p></div><a href="/contact"><i><Icon name="check" size={12}/></i><span><b>Start Your 7-Day Free Trial</b>No credit card required</span></a></div><div className="pricing-mockup"><div><span>Simple, Transparent Billing</span><h3>Manage Your Subscription in One Place</h3><p>Review plan usage, renewal details and payment history from the same Nirbhor AI workspace.</p></div><Image src="/images/mockups/subscription-devices-transparent.png" width={1672} height={940} sizes="(max-width: 850px) 100vw, 62vw" alt="Nirbhor AI Subscription dashboard on laptop and mobile"/></div><div className="plan-grid">{plans.map(plan=><article className={plan.popular?"popular":""} key={plan.name}>{plan.popular&&<em>Most Popular</em>}<header><Icon name={plan.icon}/><div><h3>{plan.name}</h3><p>{plan.tag}</p></div></header><div className="price">{plan.price}<small>/month</small></div><ul>{plan.items.map(item=><li key={item}><Icon name="check" size={12}/>{item}</li>)}</ul><a href="/contact">{plan.button}</a></article>)}</div></section>}

function Footer(){return <><section className="bottom-cta" id="contact"><div><h2>Start Your 7-Day Free Trial Today</h2><p>Automate your sales, serve more customers, and grow your business with Nirbhor AI.</p></div><a href="/contact"><Icon name="calendar" size={16}/>Start Free Trial <Icon name="arrow" size={15}/></a><a className="whatsapp" href="https://wa.me/8801537570379"><i>◔</i><span>WhatsApp Us<b>01537570379</b></span></a></section><SiteFooter/></>}

export default function Home(){return <main><Hero/><Challenges/><Workflow/><ResultsBand/><Impact/><Pricing/><Footer/></main>}
