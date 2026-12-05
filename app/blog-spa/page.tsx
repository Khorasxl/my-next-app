"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { ExternalItem } from "@/lib/external";

function BlogSpaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialSource: "products" | "news" =
    searchParams.get("source") === "news" ? "news" : "products";
  const initialQuery = searchParams.get("q") ?? "";

  const [source, setSource] = useState<"products" | "news">(initialSource);
  const [query, setQuery] = useState<string>(initialQuery);
  const [items, setItems] = useState<ExternalItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    setIsLoading(true);
    fetch(`/api/aggregate?source=${source}`)
      .then((r) => r.json())
      .then((data: { external?: ExternalItem[] }) => {
        setItems(data.external ?? []);
        setIsLoading(false);
      })
      .catch(() => {
        setItems([]);
        setIsLoading(false);
      });
  }, [source]);

  function updateUrl(nextSource: "products" | "news", nextQuery: string) {
    const params = new URLSearchParams();
    params.set("source", nextSource);
    if (nextQuery.trim()) {
      params.set("q", nextQuery.trim());
    }
    router.replace(`/blog-spa?${params.toString()}`);
  }

  function selectSource(nextSource: "products" | "news") {
    setSource(nextSource);
    updateUrl(nextSource, query);
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    updateUrl(source, value);
  }

  const filteredItems = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return items;

    return items.filter((item) => {
      const titleMatch = item.title?.toLowerCase().includes(keyword);
      const subtitleMatch = item.subtitle?.toLowerCase().includes(keyword);
      return Boolean(titleMatch || subtitleMatch);
    });
  }, [items, query]);

  return (
    <main className="p-8 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-blue-900 mb-6">
        🧩 Blog Aggregator (SPA)
      </h1>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => selectSource("products")}
            className={`px-4 py-2 rounded-lg text-sm font-medium border cursor-pointer transition ${
              source === "products"
                ? "bg-blue-900 text-white border-blue-900 shadow-sm"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
            }`}
          >
            Products
          </button>

          <button
            type="button"
            onClick={() => selectSource("news")}
            className={`px-4 py-2 rounded-lg text-sm font-medium border cursor-pointer transition ${
              source === "news"
                ? "bg-blue-900 text-white border-blue-900 shadow-sm"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
            }`}
          >
            News
          </button>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-80">
          <input
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="ค้นหาหัวข้อหรือคำอธิบาย..."
            className="w-full px-3.5 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              className="px-3 py-2 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg cursor-pointer"
            >
              ล้าง
            </button>
          )}
        </div>
      </div>

      {isLoading ? (
        <p className="text-gray-400">กำลังโหลด...</p>
      ) : filteredItems.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-lg border border-dashed border-gray-300 text-gray-500">
          ไม่พบรายการที่ตรงกับคำว่า &ldquo;{query}&rdquo;
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition"
            >
              <h2 className="font-bold text-blue-800">{item.title}</h2>
              {item.subtitle && (
                <p className="text-gray-500 text-sm mt-1">{item.subtitle}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default function BlogSpaPage() {
  return (
    <Suspense fallback={<p className="p-8 text-gray-400">กำลังโหลด...</p>}>
      <BlogSpaContent />
    </Suspense>
  );
}
