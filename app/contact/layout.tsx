import { RecaptchaBootstrap } from "@/components/ui/RecaptchaBootstrap";

// Both protected routes warm one shared client, retaining normal early risk signals.
export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <><RecaptchaBootstrap />{children}</>;
}
