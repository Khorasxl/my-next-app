import { Prisma } from "@prisma/client";

import { ValidationError } from "./errors";

import * as MessageModel from "./messages";

function requiredText(value: unknown, field: string) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new ValidationError(`กรุณากรอก ${field}`);
  }

  return value.trim();
}

export function createMessage(body: unknown) {
  const data = body as Partial<
    Record<"name" | "email" | "message", unknown>
  > | null;

  return MessageModel.addMessage({
    name: requiredText(data?.name, "ชื่อ"),

    email: requiredText(data?.email, "อีเมล"),

    message: requiredText(data?.message, "ข้อความ"),
  });
}

export function listMessages(search = "") {
  return MessageModel.getMessages(search);
}

export function getMessageById(id: string) {
  return MessageModel.getMessageById(id);
}

function isRecordNotFound(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2025"
  );
}

export async function editMessage(id: string, body: unknown) {
  const updates = body as { message?: unknown } | null;

  const message = requiredText(updates?.message, "ข้อความ");

  try {
    return await MessageModel.updateMessage(id, message);
  } catch (error) {
    if (isRecordNotFound(error)) return null;

    throw error;
  }
}

export async function removeMessage(id: string) {
  try {
    await MessageModel.deleteMessage(id);

    return true;
  } catch (error) {
    if (isRecordNotFound(error)) return false;

    throw error;
  }
}
