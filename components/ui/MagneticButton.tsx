import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function MagneticButton({ href, children, variant = "primary", size = "md", download }: { href: string; children: React.ReactNode; variant?: "primary" | "secondary" | "ghost"; size?: "sm" | "md"; download?: boolean }) {
  return <Link href={href} download={download} className={cn("site-button", `site-button--${variant}`, size === "sm" && "site-button--small")}><span>{children}</span><ArrowUpRight size={17} aria-hidden="true" /></Link>;
}
