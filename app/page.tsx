// app/page.tsx
import { Suspense } from 'react';
import Link from 'next/link';
import { cacheLife } from 'next/cache';

interface Post {
  id: number;
  title: string;
  body: string;
}

async function getRecentPosts(): Promise<Post[]> {
  'use cache';
  cacheLife('minutes');

  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
  if (!res.ok) return [];
  return res.json();
}

async function RecentPostsSection() {
  const posts = await getRecentPosts();

  return (
    <section className="mt-10 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold text-blue-900 mb-4">บทความล่าสุด</h2>
      <div className="space-y-3">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.id}`}
            className="block p-4 bg-white rounded-lg border border-blue-200 hover:border-blue-400 transition"
          >
            <h3 className="font-bold text-blue-800">{post.title}</h3>
            <p className="text-gray-500 text-sm mt-1">
              {post.body.slice(0, 80)}...
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="p-8 text-center">
      <h1 className="text-4xl font-bold text-blue-900">สวัสดี!</h1>
      <p className="text-gray-600 mt-2">
        บล็อกของ ธนาพล สุขเดช • นิสิตวิทยาการคอมพิวเตอร์
      </p>
      <div className="mt-4">
        <Link
          href="/posts"
          className="inline-block px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          อ่านบทความ
        </Link>
      </div>

      <div className="text-left">
        <Suspense
          fallback={
            <p className="mt-10 max-w-2xl mx-auto text-gray-400">
              กำลังโหลดบทความล่าสุด...
            </p>
          }
        >
          <RecentPostsSection />
        </Suspense>
      </div>
    </main>
  );
}