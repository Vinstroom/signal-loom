// src/payloadTransformStats.ts

import type { Payload } from './payloadTransformer';

export type PayloadTransformStats = {
  totalTransformed: number;
  unmatchedSchemas: number;
  successfullyProcessed: number;
  failedprocesses: number;
};

export class PayloadTransformStatsUpdater {
  private stats: PayloadTransformStats = {
    totalTransformed: 0,
    unmatchedSchemas: 0,
    successfullyProcessed: 0,
    failedprocesses: 0,
  };

  public updateStats(payload: Payload, isSuccess: boolean, hasSchemaError: boolean) {
    this.stats.totalTransformed++;
    if (hasSchemaError) {
      this.stats.unmatchedSchemas++;
    }
    if (isSuccess) {
      this.stats.successfullyProcessed++;
    } else {
      this.stats.failedprocesses++;
    }
  }

  public getCurrentStats(): PayloadTransformStats {
    return this.stats;
  }

  public resetStats() {
    this.stats = {
      totalTransformed: 0,
      unmatchedSchemas: 0,
      successfullyProcessed: 0,
      failedprocesses: 0,
    };
  }
}
