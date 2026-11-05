import Image from "next/image";
import styles from "./FeatureWebMockup.module.css";

export default function FeatureWebMockup({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className={styles.mockup}>
      <Image src={src} alt={alt} fill sizes="290px" />
    </figure>
  );
}
