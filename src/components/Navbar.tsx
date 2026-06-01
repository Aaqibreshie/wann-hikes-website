"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LayoutDashboard } from "lucide-react";
import { UserButton, useAuth } from "@clerk/nextjs";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const { isSignedIn, isLoaded } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  let navClass = styles.navbar;
  if (pathname === "/") {
    if (scrolled) {
      navClass = `${styles.navbar} ${styles.navDark}`;
    }
  } else if (["/reserve", "/about", "/gallery", "/contact", "/faq", "/gear", "/terms", "/cancellation"].includes(pathname)) {
    navClass = `${styles.navbar} ${styles.navLight}`;
  } else {
    navClass = `${styles.navbar} ${styles.navDark}`;
  }

  const closeMobile = () => setMobileOpen(false);

  return (
    <nav className={navClass}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          Wann Hike
        </Link>

        {/* Mobile hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Nav links */}
        <ul className={`${styles.navLinks} ${mobileOpen ? styles.navLinksOpen : ""}`}>
          <li><Link href="/treks" onClick={closeMobile}>Treks</Link></li>
          <li><Link href="/gear" onClick={closeMobile}>Gear Shop</Link></li>
          <li><Link href="/gallery" onClick={closeMobile}>Gallery</Link></li>
          <li><Link href="/about" onClick={closeMobile}>About Us</Link></li>
          <li><Link href="/contact" onClick={closeMobile}>Contact</Link></li>
          
          {isSignedIn && (
            <li>
              <Link href="/dashboard" onClick={closeMobile} style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--accent-gold)" }}>
                <LayoutDashboard size={18} />
                Dashboard
              </Link>
            </li>
          )}
        </ul>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {isLoaded && !isSignedIn && (
            <>
              <Link href="/sign-in" className={`btn-primary ${styles.joinBtn}`} style={{ backgroundColor: "transparent", border: "1px solid var(--accent-gold)", color: "var(--accent-gold)" }}>
                Log In
              </Link>
              <Link href="/reserve" className={`btn-primary ${styles.joinBtn}`}>
                Join a Trek
              </Link>
            </>
          )}
          
          {isLoaded && isSignedIn && (
            <>
              <Link href="/reserve" className={`btn-primary ${styles.joinBtn}`} style={{ marginRight: "1rem" }}>
                Join a Trek
              </Link>
              <UserButton afterSignOutUrl="/" appearance={{ elements: { userButtonAvatarBox: { width: 36, height: 36 }}}} />
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
