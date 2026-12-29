import { auth, isAuthConfigured } from "@/lib/auth/server";

const handlers = auth.handler();
type AuthRouteContext = Parameters<typeof handlers.GET>[1];

function unavailable() {
  return Response.json(
    { error: "Authentication is not configured on this deployment." },
    { status: 503 },
  );
}

function handle(method: keyof typeof handlers) {
  return (request: Request, context: AuthRouteContext) => {
    if (!isAuthConfigured) return unavailable();
    return handlers[method](request, context);
  };
}

export const GET = handle("GET");
export const POST = handle("POST");
export const PUT = handle("PUT");
export const PATCH = handle("PATCH");
export const DELETE = handle("DELETE");
