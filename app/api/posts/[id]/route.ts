import { editPost, getPostById, removePost } from "@/lib/postService";
import { withErrorHandling } from "@/lib/withErrorHandling";

export const GET = withErrorHandling(
  async (
    request: Request,
    { params }: { params: Promise<{ id: string }> },
  ) => {
    const { id } = await params;
    const post = await getPostById(id);
    return Response.json({ post });
  },
);

export const PATCH = withErrorHandling(
  async (
    request: Request,
    { params }: { params: Promise<{ id: string }> },
  ) => {
    const { id } = await params;
    const updates = await request.json();
    const updated = await editPost(id, updates);
    return Response.json({ ok: true, post: updated });
  },
);

export const DELETE = withErrorHandling(
  async (
    request: Request,
    { params }: { params: Promise<{ id: string }> },
  ) => {
    const { id } = await params;
    await removePost(id);
    return Response.json({ ok: true }, { status: 200 });
  },
);