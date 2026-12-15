import { z, object, string, number, literal } from 'zod';
import { deserializeemburg } from './serialization_helper_2'; // Import the deserializer

export enum DLQAction {
  RETRY = 'retry',
  STOP = 'stop',
}

const dLQActionSchema = literal(DLQAction.RETRY, DLQAction.STOP);
const dlqConfigSchema = object({
  maxRetries: number().int().min(1).max(10),
  maxDelay: number().int().min(1).max(600), // 1s to 10m
  baseDelay: number().int().min(1).max(60),
  actionOnMaxRetries: dLQActionSchema,
});

export type DeadLetterQueueConfig = z.infer<typeof dlqConfigSchema>;

export const parseDeadLetterQueueConfig = (configStr: string): DeadLetterQueueConfig => {
  const config = deserializeemburg(configStr, dlqConfigSchema);
  return config;
};
