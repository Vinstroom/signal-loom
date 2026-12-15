// src/payloadTransformCache.ts

/**
 * A cache for payload transforms to avoid repeated transformations.
 * @category Cache
 */
export class PayloadTransformCache {
  private cache = new Map<string, unknown>();

  /**
   * Get a cached value for the given key, or compute and cache it if not present.
   * @param key The unique key for the payload transform.
   * @param transformer The transformer function to compute the value if not cached.
   * @returns The cached or computed value.
   */
  public async getOrCompute<T>(key: string, transformer: () => Promise<T>): Promise<T> {
    if (!this.cache.has(key)) {
      const value = await transformer();
      this.cache.set(key, value);
    }
    return this.cache.get(key) as T;
  }

  /**
   * Clear the cache.
   */
  public clear(): void {
    this.cache.clear();
  }
}

export const payloadTransformCache = new PayloadTransformCache();
