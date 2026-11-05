import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import styles from "./pricing.module.css";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small businesses",
    price: "৳4,999",
    popular: false,
    features: [
      "1 Facebook Page",
      "AI Comment & Message Replies",
      "Basic Order Collection",
      "Sales & Chat Reports",
    ],
    action: "Start 7-Day Free Trial",
  },
  {
    name: "Growth",
    description: "Ideal for growing businesses",
    price: "৳9,999",
    popular: true,
    features: [
      "Up to 5 Facebook Pages",
      "Advanced AI Sales Agent",
      "Smart Order Collection & Management",
      "Analytics & Performance Reports",
      "Facebook, Instagram & WhatsApp",
    ],
    action: "Start 7-Day Free Trial",
  },
  {
    name: "Enterprise",
    description: "For large and established businesses",
    price: "৳19,999",
    popular: false,
    features: [
      "Unlimited Facebook & Instagram Pages",
      "Advanced Automation & Custom Workflows",
      "Team Management & Role Access",
      "Dedicated Account Manager",
      "Custom Integrations & SLA",
    ],
    action: "Contact Sales",
  },
] as const;

const included = [
  "7-day free trial",
  "No coding required",
  "Fast guided setup",
  "Secure cloud platform",
];

function CheckIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>;
}

export default function PricingPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span>Simple, transparent pricing</span>
            <h1>Choose the Right Plan for Your Business</h1>
            <p>Start in minutes, automate customer conversations, and grow your social commerce sales with Nirbhor AI.</p>
            <div className={styles.included}>
              {included.map((item) => <b key={item}><i><CheckIcon /></i>{item}</b>)}
            </div>
          </div>
          <div className={styles.heroVisual}>
            <Image
              src="/images/mockups/subscription-devices-transparent.png"
              width={1672}
              height={940}
              sizes="(max-width: 850px) 100vw, 48vw"
              alt="Nirbhor AI subscription dashboard on desktop and mobile"
              priority
            />
          </div>
        </div>
      </section>

      <section className={styles.pricingSection}>
        <header className={styles.sectionHeading}>
          <span>Flexible plans</span>
          <h2>Pricing That Grows With You</h2>
          <p>All plans include onboarding support and access to the core Nirbhor AI platform.</p>
        </header>
        <div className={styles.planGrid}>
          {plans.map((plan) => (
            <article className={plan.popular ? styles.popular : ""} key={plan.name}>
              {plan.popular && <em>Most Popular</em>}
              <div className={styles.planTitle}>
                <span>{plan.name.slice(0, 1)}</span>
                <div><h3>{plan.name}</h3><p>{plan.description}</p></div>
              </div>
              <div className={styles.price}>{plan.price}<small>/month</small></div>
              <ul>
                {plan.features.map((feature) => <li key={feature}><i><CheckIcon /></i>{feature}</li>)}
              </ul>
              <Link href="/contact">{plan.action}<span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div><span>Ready to get started?</span><h2>Start Automating Your Sales Today</h2><p>Talk with our team and choose the plan that fits your business.</p></div>
        <div><Link href="/contact">Contact Us</Link><a href="https://wa.me/8801537570379">Book a Live Demo</a></div>
      </section>
      <SiteFooter />
    </main>
  );
}
