// app/blog-spa/new/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewBlogPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [source, setSource] = useState<'products' | 'news'>('news');
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const isValid = title.trim().length >= 3 && summary.trim().length >= 10;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!isValid) {
      setError('กรุณากรอกหัวข้ออย่างน้อย 3 ตัวอักษร และสรุปอย่างน้อย 10 ตัวอักษร');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, source, summary }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('error');
        setError(data.error || 'บันทึกข้อมูลไม่สำเร็จ');
        return;
      }

      setStatus('success');
      setTitle('');
      setSummary('');
      router.refresh();
    } catch {
      setStatus('error');
      setError('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
    }
  }

  return (
    <main className="p-8 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">เพิ่มบทความ/รายการใหม่ (เฉพาะสมาชิก)</h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="หัวข้อรายการ"
          className="border p-2 w-full rounded"
        />

        <select
          value={source}
          onChange={(e) => setSource(e.target.value as 'products' | 'news')}
          className="border p-2 w-full rounded"
        >
          <option value="news">News</option>
          <option value="products">Products</option>
        </select>

        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="รายละเอียดหรือบทสรุป (อย่างน้อย 10 ตัวอักษร)"
          rows={4}
          className="border p-2 w-full rounded"
        />

        {error && <p className="text-red-600 text-sm">{error}</p>}
        {status === 'success' && (
          <p className="text-green-600 text-sm">บันทึกรายการเรียบร้อยแล้ว!</p>
        )}

        <button
          type="submit"
          disabled={!isValid || status === 'sending'}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-300 cursor-pointer"
        >
          {status === 'sending' ? 'กำลังบันทึก...' : 'บันทึกรายการ'}
        </button>
      </form>
    </main>
  );
}