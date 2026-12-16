# Operating a cache

- Set a memory limit on the cache. When memory is full, evict the least recently used keys. For a cache that is the right choice. Keep some memory free for buffers.
- Watch the eviction count and the hit rate. Many evictions mean the cache is too small or the expiries too long. A low hit rate means the cache is not worth its cost.
- In development run the cache with no saving to disk. Data is gone when you stop it, which is what you want.
- Whether production data survives a restart is a decision for the ADR. A cache should not need it.
