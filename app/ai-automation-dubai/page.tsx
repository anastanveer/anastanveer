import { SeoServicePageView } from "@/components/seo/SeoServicePageView";
import { automationPage } from "@/data/automation";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: automationPage.metaTitle,
  description: automationPage.metaDescription,
  path: `/${automationPage.slug}`,
  extraKeywords: automationPage.keywords,
  image: automationPage.image
});

export default function AutomationPage() {
  return <SeoServicePageView page={automationPage} />;
}
