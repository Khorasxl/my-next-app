// app/api/posts/route.ts
import { cookies } from "next/headers";
import { addCustomPost, getCustomPosts } from "@/lib/custom-posts";

export async function GET() {
  return Response.json({ posts: getCustomPosts() });
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get("session");

  if (!session?.value) {
    return Response.json(
      { error: "กรุณาเข้าสู่ระบบก่อนใช้งาน" },
      { status: 401 },
    );
  }

  const body = await request.json();
  const title = String(body.title ?? "").trim();
  const source = body.source === "news" ? "news" : "products";
  const summary = String(body.summary ?? "").trim();

  if (title.length < 3 || summary.length < 10) {
    return Response.json(
      {
        error:
          "หัวข้อต้องมีอย่างน้อย 3 ตัวอักษร และเนื้อหาอย่างน้อย 10 ตัวอักษร",
      },
      { status: 400 },
    );
  }

  const created = addCustomPost({ title, source, summary });
  return Response.json({ ok: true, post: created }, { status: 201 });
}
