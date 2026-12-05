// app/dashboard/page.tsx
import { getMessages } from '@/lib/messages';

export default function DashboardPage() {
  const messages = getMessages();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard (ต้อง Login ก่อน)</h1>
      <p>จำนวนข้อความที่ได้รับ: {messages.length}</p>
    </main>
  );
}