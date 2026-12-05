"use client";
import { useState } from "react";

export default function PriceCalculator() {
  const [quantity, setQuantity] = useState(1);
  const pricePerItem = 150;
  const total = quantity * pricePerItem; // ← คำนวณสด ไม่ใช่ state

  return (
    <div className="p-8 space-y-3">
      <h1 className="text-2xl font-bold">Price Calculator</h1>
      <input
        type="number"
        value={quantity}
        min={1}
        onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
        className="border p-2 rounded"
      />
      <p>ราคาต่อชิ้น: {pricePerItem.toLocaleString()} บาท</p>
      <p className="font-bold">ราคารวม: {total.toLocaleString()} บาท</p>
    </div>
  );
}
