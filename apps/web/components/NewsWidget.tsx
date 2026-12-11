"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { HotTicker } from "@/components/HotTicker";

export function NewsWidget() {
  const locale = useLocale();
  const t = useTranslations();

  return (
    <main className="flex min-h-screen flex-col justify-center gap-3 p-4">
      <HotTicker standalone />
      <Link href={`/${locale}`} target="_blank" rel="noopener nofollow" className="self-end text-xs underline">
        {t("widget.openSite")}
      </Link>
    </main>
  );
}
