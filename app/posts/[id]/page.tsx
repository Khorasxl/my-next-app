// app/posts/[id]/page.tsx
import Link from 'next/link';
import type { Metadata, ResolvingMetadata } from 'next';

interface Post {
  id: number;
  title: string;
  body: string;
}

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata(
  { params }: Props,
  _parent: ResolvingMetadata
): Promise<Metadata> {
  const { id } = await params;
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    { cache: 'no-store' }
  );

  if (!res.ok) {
    return {
      title: `ไม่พบบทความ #${id}`,
    };
  }

  const post: Post = await res.json();
  return {
    title: post.title,
    description: post.body.slice(0, 160),
  };
}
export default async function PostDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    { cache: 'no-store' }
  );

  if (!res.ok) {
    return (
      <main className="p-12">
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

  const post: Post = await res.json();

  return (
    <main className="p-12 max-w-2xl mx-auto">
      <p className="text-gray-400 text-sm mb-2">บทความ #{post.id}</p>
      <h1 className="text-3xl font-bold text-blue-900 mb-4">{post.title}</h1>
      <p className="text-gray-700 leading-relaxed">{post.body}</p>

      <Link
        href="/posts"
        className="text-blue-600 hover:underline mt-8 inline-block text-sm"
      >
        ← กลับไปหน้าบทความทั้งหมด
      </Link>
    </main>
  );
}