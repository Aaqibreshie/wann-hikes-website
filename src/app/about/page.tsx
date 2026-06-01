"use client";

import Image from "next/image";
import Link from "next/link";
import { Compass, Shield, Mountain } from "lucide-react";
import styles from "./page.module.css";
import { IMAGES } from "@/lib/images";

export default function About() {
  return (
    <div className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <Image 
          src={IMAGES.gallery1} 
          alt="Majestic Kashmir Mountains" 
          fill 
          priority
          className={styles.heroBg} 
        />
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Our Story</h1>
          <p className={styles.heroSubtitle}>Born in the mountains, dedicated to the trails.</p>
        </div>
      </section>

      {/* Founder's Story Section */}
      <section className={styles.storySection}>
        <div className={`container ${styles.storyContainer}`}>
          <div className={styles.storyText}>
            <h2 className={styles.sectionTitle}>The Calling of the Valleys</h2>
            <p>
              Wann Hike was born out of a lifelong reverence for the Kashmir Himalayas. Founded by a passionate group of local mountaineers and explorers, our journey began not as a business, but as a deeply personal pursuit to document the untouched alpine lakes and high-altitude passes hidden from the rest of the world.
            </p>
            <p>
              Over the years, we realized that the true magic of these mountains is amplified when shared. We started guiding small groups, prioritizing safety, deep local knowledge, and an unwavering commitment to sustainable trekking practices.
            </p>
            <p>
              Today, Wann Hike stands as a premium expedition leader. We don&apos;t just take you on a hike; we immerse you in the culture, history, and raw beauty of Kashmir. Every itinerary is meticulously crafted, every guide is rigorously trained, and every piece of gear is top-tier, ensuring your adventure is as safe as it is unforgettable.
            </p>
          </div>
          <div className={styles.storyImageWrapper}>
            <Image 
              src={IMAGES.community2} 
              alt="Founders trekking" 
              fill 
              className={styles.storyImage} 
              sizes="(max-width: 900px) 100vw, 50vw" 
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className={styles.valuesSection}>
        <div className="container">
          <h2 className={styles.sectionTitle} style={{ textAlign: "center", marginBottom: "4rem" }}>Why Trek With Us</h2>
          <div className={styles.valuesGrid}>
            
            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <Compass size={32} className={styles.valueIcon} />
              </div>
              <h3>Local Expertise</h3>
              <p>Our guides are natives of these valleys. They know every hidden trail, weather pattern, and local legend, enriching your journey far beyond a typical guided tour.</p>
            </div>

            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <Shield size={32} className={styles.valueIcon} />
              </div>
              <h3>Uncompromising Safety</h3>
              <p>Safety is our absolute priority. From medical-grade first aid kits to oxygen cylinders and rapid-evacuation protocols, we are prepared for every scenario.</p>
            </div>

            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <Mountain size={32} className={styles.valueIcon} />
              </div>
              <h3>Sustainable Exploration</h3>
              <p>We operate on a strict Leave No Trace policy. We employ local staff, source food ethically, and actively participate in cleaning the trails we hike.</p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaOverlay}>
          <h2>Ready to write your own story?</h2>
          <p>Join us on our next expedition to the Great Lakes.</p>
          <Link href="/treks" className="btn-primary">Explore Treks</Link>
        </div>
      </section>
    </div>
  );
}
