"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { fetchNews, type NewsItem } from "@/lib/api";
import { useAutoRefresh } from "@/lib/useAutoRefresh";

export function NewsWidget() {
  const t = useTranslations();
  const locale = useLocale();
  const [items, setItems] = useState<NewsItem[] | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const response = await fetchNews({
        limit: 10,
        community: false,
        excludeTopics: ["cve"],
      });
      setItems(response.items);
      setLastUpdated(new Date());
      setError(false);
    } catch (err) {
      setError(true);
      throw err;
    }
  }, []);
  useAutoRefresh(refresh, true, true);

  const timeFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <main className="mx-auto max-w-xl p-4 text-sm">
      <header className="mb-3 border-b border-slate-200 pb-2 dark:border-slate-700">
        <h1 className="text-base font-bold">PatchFlux · {t("widget.title")}</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">{t("widget.disclaimer")}</p>
      </header>
      {error && <p role="alert" className="mb-2 text-red-700 dark:text-red-400">{t("news.refreshError")}</p>}
      {!items && !error && <p>{t("widget.loading")}</p>}
      {items && items.length === 0 && <p>{t("widget.empty")}</p>}
      {items && items.length > 0 && (
        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
          {items.map((item) => (
            <li key={item.id} className="py-2">
              <a href={item.url} target="_blank" rel="noopener nofollow" className="font-medium hover:underline focus-visible:underline">
                {item.title}
              </a>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {item.sourceName} · <time dateTime={item.publishedAt}>{timeFormatter.format(new Date(item.publishedAt))}</time>
              </p>
            </li>
          ))}
        </ul>
      )}
      <footer className="mt-3 space-y-1 border-t border-slate-200 pt-2 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
        {lastUpdated && <p>{t("news.lastUpdated", { time: timeFormatter.format(lastUpdated) })}</p>}
        <Link href={`/${locale}`} target="_blank" rel="noopener nofollow" className="underline">{t("widget.openSite")}</Link>
      </footer>
    </main>
  );
}
