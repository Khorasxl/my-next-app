import { prisma } from "./prisma";

export type PostInput = {
  title: string;
  source: "products" | "news";
  summary: string;
};

export function addCustomPost({ title, source, summary }: PostInput) {
  return prisma.post.create({ data: { title, source, summary } });
}

export function getCustomPosts(search = "") {
  return prisma.post.findMany({
    where: search
      ? {
          OR: [
            { title: { contains: search } },
            { summary: { contains: search } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

export function getCustomPostById(id: string) {
  return prisma.post.findUnique({ where: { id } });
}

export function updateCustomPost(
  id: string,
  data: Partial<{ title: string; source: "products" | "news"; summary: string }>,
) {
  return prisma.post.update({ where: { id }, data });
}

export function deleteCustomPost(id: string) {
  return prisma.post.delete({ where: { id } });
}