// src/payloadTransformParser.ts

import { parse as parsePayloadTransform } from './payloadTransformFormatter';
import { PayloadTransformConfig } from './payloadTransformStateMachine';

/**
 * Parses a string representation of a payload transform config
 * into a `PayloadTransformConfig` object.
 *
 * @param {string} transformStr - The string representation of the payload transform config.
 * @return {Promise<PayloadTransformConfig>} The parsed `PayloadTransformConfig` object.
 */
export async function parsePayloadTransform(transformStr: string): Promise<PayloadTransformConfig> {
  const [transformJsonStr, transformsStr] = transformStr.split(',');
  const transformJson = JSON.parse(transformJsonStr);
  const transforms = transformsStr ? parsePayloadTransform(transformsStr) : [];
  return { ...transformJson, transforms };
}
