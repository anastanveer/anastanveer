"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navItems } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = pathname.replace(/\/$/, "") || "/";

  return (
    <header className="site-header" data-design-version="editorial-2026-12-08" onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
      <div className="site-header-inner">
        <Link href="/" className="site-wordmark" aria-label="Anas Tanveer home">
          <span className="site-monogram" aria-hidden="true">at<span>.</span></span>
          <span><strong>Anas Tanveer</strong><small>Software & web development</small></span>
        </Link>
        <nav className="site-desktop-nav" aria-label="Primary navigation">
          {navItems.map(item => <Link key={item.href} href={item.href} aria-current={current === item.href ? "page" : undefined}>{item.label}</Link>)}
        </nav>
        <div className="site-header-actions">
          <ThemeToggle />
          <Link className="site-button site-header-cta" href="/contact/">Let’s talk <ArrowUpRight size={16} /></Link>
          <button type="button" className="site-menu-toggle" onClick={() => setOpen(value => !value)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-mobile-menu">{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
      {open && <nav id="site-mobile-menu" className="site-mobile-menu" aria-label="Mobile navigation">
        {navItems.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={current === item.href ? "page" : undefined}>{item.label}<ArrowUpRight size={16} /></Link>)}
        <a href="https://wa.me/971542435418" target="_blank" rel="noopener noreferrer">WhatsApp Anas <ArrowUpRight size={16} /></a>
      </nav>}
    </header>
  );
}
