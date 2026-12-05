// lib/custom-posts.ts
export interface CustomPost {
  id: string;
  title: string;
  source: "products" | "news";
  summary: string;
  createdAt: string;
}

const customPosts: CustomPost[] = [];

export function addCustomPost(data: Omit<CustomPost, "id" | "createdAt">) {
  const post: CustomPost = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...data,
  };
  customPosts.unshift(post);
  return post;
}

export function getCustomPosts() {
  return customPosts;
}
