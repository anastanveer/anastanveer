import { SeoServicePageView } from "@/components/seo/SeoServicePageView";
import { getSeoServicePage } from "@/data/seo-pages";
import { pageMetadata } from "@/lib/seo";

const automationPage = getSeoServicePage("ai-automation-dubai")!;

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
