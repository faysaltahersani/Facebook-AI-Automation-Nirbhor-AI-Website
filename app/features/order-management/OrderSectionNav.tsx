import Link from "next/link";
import styles from "./OrderSectionNav.module.css";

export type OrderSectionKey = "management" | "tracking" | "status" | "history" | "payments" | "fulfillment" | "returns";

const sections: { key: OrderSectionKey; label: string; href: string; icon: string }[] = [
  { key: "management", label: "Order Management", href: "/features/order-management", icon: "cart" },
  { key: "tracking", label: "Order Tracking", href: "/features/order-management/tracking", icon: "truck" },
  { key: "status", label: "Order Status Update", href: "/features/order-management/status-update", icon: "refresh" },
  { key: "history", label: "Customer Order History", href: "/features/order-management/customer-history", icon: "user" },
  { key: "payments", label: "COD & Online Payment", href: "/features/order-management/payments", icon: "card" },
  { key: "fulfillment", label: "Delivery & Fulfillment", href: "/features/order-management/fulfillment", icon: "box" },
  { key: "returns", label: "Returns & Cancellations", href: "/features/order-management/returns-cancellations", icon: "undo" },
];

function NavIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    cart: <><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.5L21 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
    truck: <><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
    refresh: <><path d="M20 7h-6V1"/><path d="M20 7a9 9 0 1 0 1 8"/></>,
    user: <><circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></>,
    box: <><path d="m21 8-9 5-9-5 9-5 9 5Z"/><path d="m3 8 9 5v9l-9-5V8ZM21 8l-9 5v9l9-5V8Z"/></>,
    undo: <><path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 6 6"/></>,
  };
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function OrderSectionNav({ active }: { active: OrderSectionKey }) {
  return <nav className={styles.nav} aria-label="Order management sections">
    {sections.map(section => <Link className={active === section.key ? styles.active : ""} href={section.href} aria-current={active === section.key ? "page" : undefined} key={section.key}><NavIcon name={section.icon}/><span>{section.label}</span><b aria-hidden="true">›</b></Link>)}
  </nav>;
}
