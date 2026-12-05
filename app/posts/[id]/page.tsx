// app/posts/[id]/page.tsx
import { Suspense } from 'react';
import Link from 'next/link';
import type { Metadata, ResolvingMetadata } from 'next';
import { cacheLife } from 'next/cache';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

type Props = {
  params: Promise<{ id: string }>;
};

async function getPost(id: string): Promise<Post | null> {
  'use cache';
  cacheLife('hours');

  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) {
    return null;
  }

  return res.json();
}

export async function generateMetadata(
  { params }: Props,
  _parent: ResolvingMetadata
): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return {
      title: `ไม่พบบทความ #${id}`,
    };
  }

  return {
    title: post.title,
    description: post.body.slice(0, 160),
  };
}

async function PostDetailView({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return (
      <main className="p-12 max-w-2xl mx-auto">
        <h1 className="text-red-500 text-2xl font-bold">
          ไม่พบบทความ #{id}
        </h1>
        <Link
          href="/posts"
          className="text-blue-600 underline mt-4 inline-block text-sm"
        >
          ← กลับไปหน้าบทความทั้งหมด
        </Link>
      </main>
    );
  }

  return (
    <main className="p-12 max-w-2xl mx-auto">
      <p className="text-gray-400 text-sm mb-2">บทความ #{post.id}</p>
      <h1 className="text-3xl font-bold text-blue-900 mb-4">{post.title}</h1>
      <p className="text-gray-700 leading-relaxed whitespace-pre-line">
        {post.body}
      </p>

      <Link
        href="/posts"
        className="text-blue-600 hover:underline mt-8 inline-block text-sm"
      >
        ← กลับไปหน้าบทความทั้งหมด
      </Link>
    </main>
  );
}

export default function PostDetail({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="p-12 max-w-2xl mx-auto text-gray-400">
          กำลังโหลดบทความ...
        </main>
      }
    >
      <PostDetailView params={params} />
    </Suspense>
  );
}