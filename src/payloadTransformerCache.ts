import { promClient } from 'prom-client'; // Required for metrics
import { LRUCache } from 'lru-cache';

type TransformerFn = (payload: any) => any;

const payloadTransformerCache = new LRUCache<string, TransformerFn>({ max: 1000 });

export const withPayloadTransformerCache = (transformer: TransformerFn): TransformerFn => {
  const cacheKey = `${transformer.name}_${transformer.length}`;

  if (!payloadTransformerCache.has(cacheKey)) {
    payloadTransformerCache.set(cacheKey, transformer);
    promClient.incCounter('payload_transformer_cache_misses_total');
  } else {
    promClient.incCounter('payload_transformer_cache_hits_total');
  }

  return (payload: any) => payloadTransformerCache.get(cacheKey)(payload);
};
