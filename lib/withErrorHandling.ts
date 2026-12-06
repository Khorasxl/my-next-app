type Handler = (req: Request, ctx?: any) => Promise<Response>;

export function withErrorHandling(handler: Handler): Handler {
  return async (req, ctx) => {
    try {
      return await handler(req, ctx);
    } catch (err) {
      console.error("API Error:", err);
      const status = (err as any).status ?? 500;
      const message =
        status === 500 ? "เกิดข้อผิดพลาดที่ไม่คาดคิด" : (err as Error).message;
      return Response.json({ error: message }, { status });
    }
  };
}