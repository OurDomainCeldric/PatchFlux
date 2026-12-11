import { setRequestLocale } from "next-intl/server";
import { NewsWidget } from "@/components/NewsWidget";

export const metadata = { robots: { index: false, follow: true } };

export default async function WidgetPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <NewsWidget />;
}
