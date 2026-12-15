/**
 * Signature verification statistics.
 */
export interface SignatureStats {
  /**
   * Total number of signature verifications attempted.
   */
  verificationsAttempted: number;

  /**
   * Total number of signature verifications that passed.
   */
  verificationsPassed: number;

  /**
   * Total number of signature verifications that failed.
   */
  verificationsFailed: number;

  /**
   * Consecutive failed signature verifications.
   */
  failedInARow: number;
}

/**
 * Initializes signature verification statistics.
 */
export function initSignatureStats(): SignatureStats {
  return {
    verificationsAttempted: 0,
    verificationsPassed: 0,
    verificationsFailed: 0,
    failedInARow: 0,
  };
}

/**
 * Updates signature verification statistics.
 * @param stats Existing statistics.
 * @param result Result of signature verification.
 */
export function updateSignatureStats(stats: SignatureStats, result: boolean): SignatureStats {
  const updatedStats = { ...stats };
  updatedStats.verificationsAttempted++;

  if (result) {
    updatedStats.verificationsPassed++;
    updatedStats.failedInARow = 0;
  } else {
    updatedStats.verificationsFailed++;
    updatedStats.failedInARow++;
  }

  return updatedStats;
}

/**
 * Generates an infinite iterator yielding 'failedInARow' count for each failed verification.
 * @param stats Current signature statistics.
 * @yield 'failedInARow' count.
 */
export function* countFailedInARow(stats: SignatureStats): Generator<number> {
  while (true) {
    if (stats.failedInARow > 0) {
      yield stats.failedInARow;
    }
  }
}
