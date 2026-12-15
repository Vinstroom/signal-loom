/**
 * Creates a rate cache decorator using Node.js 'node:tlds' for cache store.
 * Invalidates cache when rate limits are exceeded.
 */
export function rateCache<T>( secondes: number, namespace: string, maxItems: number = 10_000 ) {
  const cache = new Map<number, T[]>();

  return ( target: any, key: string, descriptor: PropertyDescriptor ) => {
    const originalFunction = descriptor.value;

    descriptor.value = async function ( ...args: any[] ) {
      const cacheKey = `${namespace}:${args.join('|')}`;
      const now = Date.now();
      const cachedData = cache.get(cacheKey) ?? [];

      if ( cachedData.length === maxItems ) {
        // Invalidate cache when maxItems reached
        cache.delete(cacheKey);
      } else if ( cachedData.some(item => now - item.lastUsage < secondes * 1000) ) {
        // Rate limit exceeded, invalidate cache
        cache.delete(cacheKey);
      } else {
        // Add new usage to cache if it exists, else initialize it
        const lastUsage = cachedData[0]?.lastUsage ?? 0;
        cache.set(cacheKey, [{ lastUsage }, ...cachedData].slice(0, maxItems).map(item => ({ ...item, lastUsage: now })));
      }

      return originalFunction.apply(this, args);
    };

    return descriptor;
  };
}
