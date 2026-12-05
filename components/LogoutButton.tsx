"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    try {
      const res = await fetch("/api/logout", {
        method: "POST",
      });

      if (res.ok) {
        router.refresh();
        router.push("/login");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="border border-red-500 text-red-200 hover:bg-red-600 hover:text-white disabled:opacity-50 px-3 py-1 rounded text-sm font-medium cursor-pointer transition-colors shrink-0"
    >
      {loading ? "กำลังออก..." : "Logout"}
    </button>
  );
}