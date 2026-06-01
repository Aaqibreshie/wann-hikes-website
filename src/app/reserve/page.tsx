"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";
import { ALL_TREKS } from "@/lib/treks";
import { IMAGES } from "@/lib/images";

export default function Reserve() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedTrek, setSelectedTrek] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fname = formData.get("fname");
    const lname = formData.get("lname");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const date = formData.get("date");
    const groupSize = formData.get("groupSize");
    const notes = formData.get("notes");
    
    const trekName = ALL_TREKS.find((t) => t.id === selectedTrek)?.name || "Not Specified";

    const message = `*New Trek Reservation!* 🏔️\n\n*Name:* ${fname} ${lname}\n*Email:* ${email}\n*Phone:* ${phone}\n*Trek:* ${trekName}\n*Preferred Date:* ${date}\n*Group Size:* ${groupSize}\n*Special Requirements:* ${notes || "None"}\n\nPlease confirm availability and payment details.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/917780883029?text=${encodedMessage}`, '_blank');
    
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.splitLayout}>
        <div className={styles.leftSide}>
          <div className={styles.successMessage}>
            <div className={styles.successIcon}>✓</div>
            <h1 className={styles.successTitle}>Reservation Received!</h1>
            <p className={styles.successText}>
              Thank you for your interest in trekking with Wann Hike. We&apos;ll get back to you within 24 hours with confirmation details and preparation guides.
            </p>
            <a href="/" className={styles.successBtn}>Back to Home</a>
          </div>
        </div>
        <div className={styles.rightSide}>
          <Image src={IMAGES.hero} alt="Kashmir mountains" fill className={styles.image} sizes="50vw" />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.splitLayout}>
      <div className={styles.leftSide}>
        <h1 className={styles.title}>Reserve Your Spot</h1>
        <p className={styles.subtitle}>Fill in your details and we&apos;ll reach out to confirm your trek booking.</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <input name="fname" type="text" placeholder="First Name" className={styles.input} required />
            <input name="lname" type="text" placeholder="Last Name" className={styles.input} required />
          </div>

          <input name="email" type="email" placeholder="Email Address" className={styles.input} required />
          <input name="phone" type="tel" placeholder="Phone Number" className={styles.input} required />

          <select
            className={styles.input}
            required
            value={selectedTrek}
            onChange={(e) => setSelectedTrek(e.target.value)}
          >
            <option value="" disabled>Select Trek</option>
            {ALL_TREKS.map((trek) => (
              <option key={trek.id} value={trek.id}>
                {trek.name} — {trek.duration}
              </option>
            ))}
          </select>

          <div className={styles.row}>
            <input name="date" type="date" className={styles.input} required />
            <select name="groupSize" className={styles.input} required defaultValue="">
              <option value="" disabled>Group Size</option>
              <option value="1">1 Person</option>
              <option value="2">2 People</option>
              <option value="3-5">3–5 People</option>
              <option value="6-10">6–10 People</option>
              <option value="10+">10+ People</option>
            </select>
          </div>

          <textarea
            name="notes"
            placeholder="Any special requirements or questions?"
            className={styles.textarea}
            rows={4}
          />

          <button type="submit" className={styles.submitBtn}>
            Submit Reservation
          </button>

          <p className={styles.disclaimer}>
            By submitting, you agree to our <a href="/terms">Terms &amp; Conditions</a> and <a href="/cancellation">Cancellation Policy</a>.
          </p>
        </form>
      </div>
      <div className={styles.rightSide}>
        <Image src={IMAGES.hero} alt="Kashmir mountains" fill className={styles.image} sizes="50vw" />
      </div>
    </div>
  );
}
