import Link from 'next/link';
import { Camera, Video, MessageCircle } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.brandCol}>
          <h2 className={styles.brandName}>WANN HIKE</h2>
          <p className={styles.brandDesc}>
            Exploring the hidden trails<br />of the valley.
          </p>
        </div>
        
        <div className={styles.linksCol}>
          <h3 className={styles.colTitle}>QUICK LINKS</h3>
          <ul className={styles.linkList}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/treks">All Treks</Link></li>
            <li><Link href="/gallery">Past Adventures</Link></li>
            <li><Link href="/about">About Us</Link></li>
          </ul>
        </div>
        
        <div className={styles.linksCol}>
          <h3 className={styles.colTitle}>SUPPORT</h3>
          <ul className={styles.linkList}>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/gear">Gear Rental Info</Link></li>
            <li><Link href="/terms">Terms & Conditions</Link></li>
            <li><Link href="/cancellation">Cancellation Policy</Link></li>
            <li><Link href="/admin" style={{ color: "var(--accent-gold)" }}>Admin Portal</Link></li>
          </ul>
        </div>
        
        <div className={styles.contactCol}>
          <h3 className={styles.colTitle}>CONTACT & SOCIALS</h3>
          <p>hello@wannhike.com</p>
          <p>+91 7780883029</p>
          <p className={styles.baseAddress}>Base: Srinagar, Kashmir</p>
          <div className={styles.socialIcons}>
            <a href="#" className={styles.socialIcon}><Camera size={24} /></a>
            <a href="#" className={styles.socialIcon}><Video size={24} /></a>
            <a href="#" className={styles.socialIcon}><MessageCircle size={24} /></a>
          </div>
        </div>
      </div>
      
      <div className={`container ${styles.copyright}`}>
        <p>© 2026 Wann Hike. All rights reserved.</p>
      </div>
    </footer>
  );
}
