import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/shopping-list")({
  server: { handlers: { POST: async ({ request }) => {
    const { handleShoppingList } = await import("@/lib/shopping-list.server");
    return handleShoppingList(request);
  } } },
});