# Reflection: limits of useEffect fetching

- Nested requests caused a waterfall: products had to wait for categories to finish.
- I had to manage loading, error, and success states myself.
- I used AbortController to cancel requests when the inputs changed or the page unmounted.
- The hook did not keep its own cache, so reloading triggered another request; the browser sometimes answered with a cached 304 response.