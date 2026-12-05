// app/warmup/page.tsx
"use client";

import { useState } from "react";

export default function WarmupPage() {
  const [text, setText] = useState("");

  return (
    <div className="p-8 space-y-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="ลองพิมพ์อะไรก็ได้..."
        className="border p-2 rounded"
      />
      <p>พิมพ์ว่า: {text}</p>
    </div>
  );
}
