import { RecaptchaBootstrap } from "@/components/ui/RecaptchaBootstrap";

// Both protected routes warm one shared client, retaining normal early risk signals.
export default function AuditLayout({ children }: { children: React.ReactNode }) {
  return <><RecaptchaBootstrap />{children}</>;
}
