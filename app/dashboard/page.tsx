import { Suspense } from "react";
import { connection } from "next/server";
import { getMessages } from "@/lib/messages";

async function MessageList() {
  await connection();
  const messages = await getMessages();

  return (
    <>
      <p className="mb-4">จำนวนข้อความที่ได้รับ: {messages.length}</p>
      <ul className="space-y-3">
        {messages.map((m) => (
          <li key={m.id} className="border p-4 rounded bg-white shadow-sm">
            <p className="font-semibold">
              {m.name} ({m.email})
            </p>
            <p className="text-gray-700 mt-1">{m.message}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function DashboardPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard (ต้อง Login ก่อน)</h1>
      <Suspense fallback={<p>กำลังโหลดข้อมูล...</p>}>
        <MessageList />
      </Suspense>
    </main>
  );
}
