"use client";

import React, { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  function validate() {
    if (!name.trim()) return "กรุณากรอกชื่อ";
    if (!email.trim() || !email.includes("@"))
      return "กรุณากรอกอีเมลให้ถูกต้อง";
    if (!message.trim()) return "กรุณากรอกข้อความ";
    return "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }

    setError("");
    setStatus("sending");

    try {
      const res = await fetch ("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="ชื่อ"
        className="border p-2 w-full rounded"
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="อีเมล"
        className="border p-2 w-full rounded"
      />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="ข้อความ"
        rows={4}
        className="border p-2 w-full rounded"
      />

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400 cursor-pointer"
      >
        {status === "sending" ? "กำลังส่ง..." : "ส่งข้อความ"}
      </button>

      {status === "sending" && <p className="text-gray-400">กำลังส่ง...</p>}
      {status === "success" && (
        <p className="text-green-600">ส่งสำเร็จ ขอบคุณครับ/ค่ะ!</p>
      )}
      {status === "error" && (
        <p className="text-red-600">ส่งไม่สำเร็จ ลองใหม่อีกครั้ง</p>
      )}
    </form>
  );
}
