import { t } from "elysia";

export const paginationQuery = t.Object({
  "page[number]": t.Optional(
    t.Integer({ minimum: 1, maximum: Number.MAX_SAFE_INTEGER }),
  ),
  "page[size]": t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
});

/**
 * Returns a page of items and its navigation links.
 * `page[number]` is one-based and defaults to 1. `page[size]` defaults to 25 items
 * per page and accepts values from 1 to 100. Either parameter may be omitted independently.
 */
export function paginate<T>(
  items: readonly T[],
  query: typeof paginationQuery.static,
  requestUrl: string,
) {
  const page = query["page[number]"] ?? 1;
  const size = query["page[size]"] ?? 25;
  const lastPage = Math.max(1, Math.ceil(items.length / size));
  const start = (page - 1) * size;

  function pageLink(number: number) {
    const url = new URL(requestUrl);
    url.searchParams.set("page[number]", String(number));
    url.searchParams.set("page[size]", String(size));
    return url.href;
  }

  return {
    data: items.slice(start, start + size),
    links: {
      self: requestUrl,
      first: pageLink(1),
      last: pageLink(lastPage),
      prev: page > 1 ? pageLink(Math.min(page - 1, lastPage)) : null,
      next: page < lastPage ? pageLink(page + 1) : null,
    },
  };
}
