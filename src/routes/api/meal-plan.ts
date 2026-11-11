import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/meal-plan")({
  server: { handlers: { POST: async ({ request }) => {
    const { handleMealPlan } = await import("@/lib/meal-plan.server");
    return handleMealPlan(request);
  } } },
});