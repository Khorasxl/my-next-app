import { prisma } from "./prisma";

export type MessageInput = {
  name: string;

  email: string;

  message: string;
};

export function addMessage({ name, email, message }: MessageInput) {
  return prisma.message.create({ data: { name, email, message } });
}

export function getMessages(search = "") {
  return prisma.message.findMany({
    where: search
      ? {
          OR: [
            { name: { contains: search } },

            { message: { contains: search } },
          ],
        }
      : undefined,

    orderBy: { createdAt: "desc" },
  });
}

export function getMessageById(id: string) {
  return prisma.message.findUnique({ where: { id } });
}

export function updateMessage(id: string, message: string) {
  return prisma.message.update({ where: { id }, data: { message } });
}

export function deleteMessage(id: string) {
  return prisma.message.delete({ where: { id } });
}
