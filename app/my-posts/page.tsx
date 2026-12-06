"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface PostItem {
  id: string;
  title: string;
  source: "products" | "news";
  summary: string;
  createdAt: string;
}

export default function MyPostsPage() {
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSource, setEditSource] = useState<"products" | "news">("products");
  const [editSummary, setEditSummary] = useState("");

  async function loadPosts(keyword = "") {
    setLoading(true);
    setError("");
    try {
      const q = keyword.trim()
        ? `?search=${encodeURIComponent(keyword.trim())}`
        : "";
      const res = await fetch(`/api/posts${q}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "โหลดข้อมูลไม่สำเร็จ");
      } else {
        setPosts(data.posts ?? []);
      }
    } catch {
      setError("เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  function startEdit(post: PostItem) {
    setEditingId(post.id);
    setEditTitle(post.title);
    setEditSource(post.source);
    setEditSummary(post.summary);
    setError("");
  }

  async function saveEdit(id: string) {
    setError("");
    const res = await fetch(`/api/posts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editTitle,
        source: editSource,
        summary: editSummary,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "แก้ไขไม่สำเร็จ");
      return;
    }
    setPosts((prev) => prev.map((p) => (p.id === id ? data.post : p)));
    setEditingId(null);
  }

  async function handleDelete(id: string) {
    if (!confirm("ต้องการลบโพสต์นี้ใช่ไหม?")) return;
    setError("");
    const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "ลบไม่สำเร็จ");
      return;
    }
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <main className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-2xl font-bold text-blue-900">
          โพสต์ของฉัน ({posts.length})
        </h1>
        <Link
          href="/blog-spa/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm font-medium"
        >
          + โพสต์ใหม่
        </Link>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          loadPosts(search);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ค้นหาหัวข้อหรือเนื้อหา..."
          className="flex-1 border rounded px-3 py-2 bg-white"
        />
        <button
          type="submit"
          className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900 text-sm"
        >
          ค้นหา
        </button>
      </form>

      {error && (
        <p className="bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded text-sm">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-gray-500">กำลังโหลด...</p>
      ) : posts.length === 0 ? (
        <p className="text-gray-500">ยังไม่มีโพสต์ในระบบ</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white border rounded-lg p-5 shadow-sm space-y-3"
            >
              {editingId === post.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full border rounded px-3 py-2 font-semibold"
                    placeholder="หัวข้อ"
                  />
                  <select
                    value={editSource}
                    onChange={(e) =>
                      setEditSource(e.target.value as "products" | "news")
                    }
                    className="border rounded px-3 py-2 text-sm"
                  >
                    <option value="products">products</option>
                    <option value="news">news</option>
                  </select>
                  <textarea
                    value={editSummary}
                    onChange={(e) => setEditSummary(e.target.value)}
                    rows={3}
                    className="w-full border rounded px-3 py-2 text-sm"
                    placeholder="เนื้อหา"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => saveEdit(post.id)}
                      className="bg-green-600 text-white px-4 py-1.5 rounded hover:bg-green-700 text-sm"
                    >
                      บันทึก
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="bg-gray-200 text-gray-700 px-4 py-1.5 rounded hover:bg-gray-300 text-sm"
                    >
                      ยกเลิก
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-block text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded mb-1">
                        {post.source}
                      </span>
                      <h2 className="text-lg font-bold text-gray-900">
                        {post.title}
                      </h2>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEdit(post)}
                        className="bg-amber-500 text-white px-3 py-1 rounded hover:bg-amber-600 text-sm"
                      >
                        แก้ไข
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(post.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-sm"
                      >
                        ลบ
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm whitespace-pre-wrap">
                    {post.summary}
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
