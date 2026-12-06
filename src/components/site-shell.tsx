"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { assetPath, data } from "@/lib/data";
import { Icon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${data.hospital.name} home`}
      className={`brand ${light ? "brand-light" : ""}`}
    >
      <img
        className="brand-logo"
        src={assetPath(data.hospital.logo)}
        alt=""
        width={56}
        height={56}
      />
      <span>
        {data.hospital.brandName}
        <span className="brand-subtitle">{data.hospital.brandSubtitle}</span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>
            <span className="status-dot" />A little care. A healthier tomorrow.
          </span>
          <Link href="/appointment/">
            Book an appointment <Icon name="diagonal" size={14} />
          </Link>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav aria-label="Main navigation" className="desktop-nav">
            {data.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
                    ? "page"
                    : undefined
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link className="button button-blue header-appointment" href="/appointment/">
              Book an appointment <Icon name="diagonal" size={17} />
            </Link>
            <ThemeToggle />
            <button
              type="button"
              className="menu-toggle"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? "close" : "menu"} size={25} />
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav">
            {data.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
                <Icon name="arrow" size={18} />
              </Link>
            ))}
            <Link
              className="button button-blue"
              href="/appointment/"
              onClick={() => setOpen(false)}
            >
              Book an appointment
              <Icon name="calendar" size={18} />
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand light />
            <p>
              {data.content.footer.title}
              <br />
              {data.content.footer.titleLine}
            </p>
            <span>{data.content.footer.description}</span>
          </div>
          <div>
            <h3>Explore</h3>
            {data.navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Our departments</h3>
            {data.departments.map((dept) => (
              <Link key={dept.slug} href={`/departments/${dept.slug}/`}>
                {dept.name}
                <Icon name="diagonal" size={14} />
              </Link>
            ))}
            <Link href="/about/#documents">NOCs & licences</Link>
            <Link href="/appointment/">Book an appointment</Link>
          </div>
          <div className="footer-contact">
            <h3>Let’s connect</h3>
            <p>
              <Icon name="location" size={18} />
              {data.hospital.address}
            </p>
            <p>
              <Icon name="clock" size={18} />
              {data.hospital.hours}
            </p>
            {data.hospital.phone && (
              <a href={`tel:${data.hospital.phone}`}>
                <Icon name="phone" size={18} />
                {data.hospital.phone}
              </a>
            )}
            {data.hospital.email && (
              <a href={`mailto:${data.hospital.email}`}>{data.hospital.email}</a>
            )}
            <Link className="footer-contact-link" href="/appointment/">
              Plan your visit <Icon name="diagonal" size={18} />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {data.hospital.name}. All rights reserved.
          </span>
          <span>
            Made with care. For your care.
            <Icon name="heart" size={13} />
          </span>
        </div>
        <p className="sample-footer">{data.hospital.sampleNotice}</p>
      </div>
    </footer>
  );
}
