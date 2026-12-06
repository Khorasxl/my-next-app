import * as PostModel from "./custom-posts";
import { NotFoundError, ValidationError } from "./errors";

export function listPosts(search = "") {
  return PostModel.getCustomPosts(search);
}

export async function getPostById(id: string) {
  const post = await PostModel.getCustomPostById(id);
  if (!post) {
    throw new NotFoundError("ไม่พบบทความนี้");
  }
  return post;
}

export function createPost(data: {
  title?: unknown;
  source?: unknown;
  summary?: unknown;
}) {
  const title = String(data.title ?? "").trim();
  const source = data.source === "news" ? "news" : "products";
  const summary = String(data.summary ?? "").trim();

  if (title.length < 3 || summary.length < 10) {
    throw new ValidationError(
      "หัวข้อต้องมีอย่างน้อย 3 ตัวอักษร และเนื้อหาอย่างน้อย 10 ตัวอักษร",
    );
  }

  return PostModel.addCustomPost({ title, source, summary });
}

export async function editPost(
  id: string,
  updates: Partial<{ title: string; source: string; summary: string }>,
) {
  const data: Partial<{
    title: string;
    source: "products" | "news";
    summary: string;
  }> = {};

  if (updates.title !== undefined) {
    const title = String(updates.title).trim();
    if (title.length < 3) {
      throw new ValidationError("หัวข้อต้องมีอย่างน้อย 3 ตัวอักษร");
    }
    data.title = title;
  }

  if (updates.summary !== undefined) {
    const summary = String(updates.summary).trim();
    if (summary.length < 10) {
      throw new ValidationError("เนื้อหาต้องมีอย่างน้อย 10 ตัวอักษร");
    }
    data.summary = summary;
  }

  if (updates.source !== undefined) {
    data.source = updates.source === "news" ? "news" : "products";
  }

  const existing = await PostModel.getCustomPostById(id);
  if (!existing) {
    throw new NotFoundError("ไม่พบบทความนี้");
  }

  return PostModel.updateCustomPost(id, data);
}

export async function removePost(id: string) {
  const existing = await PostModel.getCustomPostById(id);
  if (!existing) {
    throw new NotFoundError("ไม่พบบทความนี้");
  }
  return PostModel.deleteCustomPost(id);
}