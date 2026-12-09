"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MotionControl } from "@/components/motion/MotionControl";
import { navItems } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const current = pathname.replace(/\/$/, "") || "/";

  useEffect(() => {
    if (!open) return;
    const node = dialog.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (node && !node.open) node.showModal();
    const onResize = () => { if (innerWidth >= 1360) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = previous;
      if (node?.open) node.close();
      trigger.current?.focus();
    };
  }, [open]);

  return (
    <header className="site-header" data-design-version="editorial-2026-12-08">
      <div className="site-header-inner">
        <Link href="/" className="site-wordmark" aria-label="Anas Tanveer home"><span className="site-monogram" aria-hidden="true">a<span>t</span><i>•</i></span><span><strong>Anas Tanveer</strong><small>Software &amp; web development</small></span></Link>
        <nav className="site-desktop-nav" aria-label="Primary navigation">{navItems.map(item => <Link key={item.href} href={item.href} aria-current={current === item.href ? "page" : undefined}>{item.label}</Link>)}</nav>
        <div className="site-header-actions"><MotionControl compact /><ThemeToggle /><Link className="site-button site-header-cta" href="/contact/">Let’s talk <ArrowUpRight size={16} /></Link><button ref={trigger} type="button" className="site-menu-toggle" onClick={() => setOpen(true)} aria-label="Open navigation" aria-expanded={open} aria-controls="site-mobile-menu"><Menu size={22} /></button></div>
      </div>
      {open && <dialog ref={dialog} id="site-mobile-menu" className="site-mobile-menu" onKeyDown={event => {
        if (event.key !== "Tab") return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]'));
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }} onCancel={() => setOpen(false)} onClose={() => setOpen(false)} aria-label="Navigation menu">
        <div className="menu-sheet-heading"><p className="site-kicker">Anas Tanveer / Navigation</p><button type="button" onClick={() => setOpen(false)} aria-label="Close navigation"><X size={24} /></button></div>
        <nav aria-label="Mobile navigation">{navItems.map((item,index) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={current === item.href ? "page" : undefined}><span className="menu-index">0{index + 1}</span>{item.label}<ArrowUpRight size={23} /></Link>)}</nav>
        <div className="menu-sheet-bottom"><p>Software that fits the workflow.</p><MotionControl /><a href="https://wa.me/971542435418" target="_blank" rel="noopener noreferrer">WhatsApp Anas <ArrowUpRight size={17} /></a></div>
      </dialog>}
    </header>
  );
}
