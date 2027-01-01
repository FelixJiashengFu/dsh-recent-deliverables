// Shared by the browser bundle and the host's preferences store.
export const MAX_SAVED_SEARCHES = 12
export const MAX_SEARCH_LENGTH = 256

export function normalizeSavedSearches(value) {
  const queries = new Set()
  if (Array.isArray(value)) {
    for (const raw of value) {
      if (typeof raw !== 'string') continue
      const query = raw.trim()
      // Never truncate a query. Dropping a trailing exclusion changes its meaning.
      if (!query || query.length > MAX_SEARCH_LENGTH || /[\u0000-\u001f\u007f]/.test(query)) continue
      queries.add(query)
      if (queries.size === MAX_SAVED_SEARCHES) break
    }
  }
  return [...queries]
}
