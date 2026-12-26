import { EventStream } from './eventEmitter.js';
import { SignatureStats } from './signatureStats_2.js';
import { SchemaGuardValidator } from './schemaGuardValidator.js';
import { RateCalculator } from './rateCalculator.js';
import { FilterRuleValidator } from './filterRuleValidator.js';
import { RetryPolicy } from './retryPolicy_2.js';

export type Score = {
  signatureScore: number;
  schemaScore: number;
  rateScore: number;
  filterScore: number;
  retryScore: number;
};

export class ScoreCalculator {
  private signatureStats: SignatureStats;
  private schemaGuardValidator: SchemaGuardValidator;
  private rateCalculator: RateCalculator;
  private filterRuleValidator: FilterRuleValidator;
  private retryPolicy: RetryPolicy;

  constructor(
    signatureStats: SignatureStats,
    schemaGuardValidator: SchemaGuardValidator,
    rateCalculator: RateCalculator,
    filterRuleValidator: FilterRuleValidator,
    retryPolicy: RetryPolicy
  ) {
    this.signatureStats = signatureStats;
    this.schemaGuardValidator = schemaGuardValidator;
    this.rateCalculator = rateCalculator;
    this.filterRuleValidator = filterRuleValidator;
    this.retryPolicy = retryPolicy;
  }

  public calculateScore(eventStream: EventStream): Score {
    const signatureScore = this.signatureStats.calculateSignatureScore(eventStream);
    const schemaScore = this.schemaGuardValidator.calculateSchemaScore(eventStream);
    const rateScore = this.rateCalculator.calculateRateScore(eventStream);
    const filterScore = this.filterRuleValidator.calculateFilterScore(eventStream);
    const retryScore = this.retryPolicy.calculateRetryScore(eventStream);

    return {
      signatureScore,
      schemaScore,
      rateScore,
      filterScore,
      retryScore,
    };
  }
}
