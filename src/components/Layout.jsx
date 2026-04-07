import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import styles from "./Layout.module.css";

function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/frameworks", label: "Frameworks" },
    { to: "/parenting-tools", label: "Parenting Tools" },
    { to: "/schedule-services", label: "Work with Deitra" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <div className={styles.shell}>
      <header className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}>
        <Link
          to="/"
          className={styles.navBrand}
          aria-label="Civic Seeds USA home"
        >
          <img
            src="/cslogo_revised.png"
            alt="Civic Seeds USA"
            className={styles.navLogo}
          />
          <span className={styles.navWordmark}>
            <span className={styles.navWordmarkRed}>Civic</span> Seeds USA
          </span>
        </Link>

        <nav
          className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ""}`}
          aria-label="Primary navigation"
        >
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`${styles.navLink} ${location.pathname === to ? styles.navLinkActive : ""}`}
            >
              {label}
            </Link>
          ))}
          <Link to="/schedule-services" className={styles.navCta}>
            Book a session
          </Link>
        </nav>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span
            className={`${styles.hBar} ${menuOpen ? styles.hBar1Open : ""}`}
          />
          <span
            className={`${styles.hBar} ${menuOpen ? styles.hBar2Open : ""}`}
          />
          <span
            className={`${styles.hBar} ${menuOpen ? styles.hBar3Open : ""}`}
          />
        </button>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <img
              src="/cslogo_revised.png"
              alt="Civic Seeds USA"
              className={styles.footerLogo}
            />
            <span className={styles.footerName}>Civic Seeds USA</span>
            <p className={styles.footerTagline}>
              Raising powerful citizens starts at home.
            </p>
            <p className={styles.footerEmail}>support@pa4real.com</p>
          </div>
          <div className={styles.footerCol}>
            <p className={styles.footerColLabel}>Quick Links</p>
            <ul className={styles.footerList}>
              <li>
                <Link to="/" className={styles.footerLink}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/frameworks" className={styles.footerLink}>
                  Frameworks
                </Link>
              </li>
              <li>
                <Link to="/parenting-tools" className={styles.footerLink}>
                  Parenting Tools
                </Link>
              </li>
              <li>
                <Link
                  to="/power-parenting-strategies"
                  className={styles.footerLink}
                >
                  Power Parenting
                </Link>
              </li>
            </ul>
          </div>
          <div className={styles.footerCol}>
            <p className={styles.footerColLabel}>Work Together</p>
            <ul className={styles.footerList}>
              <li>
                <Link to="/schedule-services" className={styles.footerLink}>
                  Book a Workshop
                </Link>
              </li>
              <li>
                <Link to="/contact" className={styles.footerLink}>
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/shops" className={styles.footerLink}>
                  Shop
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p className={styles.footerCopy}>
            © 2025 Civic Seeds USA. All rights reserved.
          </p>
          <div className={styles.footerSocials}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerSocial}
              aria-label="Instagram"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerSocial}
              aria-label="Facebook"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
