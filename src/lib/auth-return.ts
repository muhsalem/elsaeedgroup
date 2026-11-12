const destinations = ["/account", "/meal-plan", "/shopping-list", "/boxes"] as const;
export function authReturnPath(value: unknown): typeof destinations[number] {
  return destinations.find(path => path === value) ?? "/account";
}