export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatCategory(category: string) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}
