import { cookies } from "next/headers";
import { createPost, listPosts } from "@/lib/postService";
import { withErrorHandling } from "@/lib/withErrorHandling";

export const GET = withErrorHandling(async (request: Request) => {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") ?? "";
  const posts = await listPosts(search);
  return Response.json({ posts });
});

export const POST = withErrorHandling(async (request: Request) => {
  const cookieStore = await cookies();
  const session = cookieStore.get("session");

  if (!session?.value) {
    return Response.json(
      { error: "กรุณาเข้าสู่ระบบก่อนใช้งาน" },
      { status: 401 },
    );
  }

  const body = await request.json();
  const created = await createPost(body);
  return Response.json({ ok: true, post: created }, { status: 201 });
});