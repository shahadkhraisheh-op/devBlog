export function updateQuery(
  currentSearch: string,
  name: string,
  value: string,
): string {
  const params = new URLSearchParams(currentSearch);

  if (value) {
    params.set(name, value);
  } else {
    params.delete(name);
  }

  if (name !== "page") {
    params.set("page", "1");
  }

  const query = params.toString();

  return query ? `/posts?${query}` : "/posts";
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}
