/**
 * Describes a payload transformer function.
 * @typedef PayloadTransformer
 * @type {Function}
 * @param {string} input - The input string to transform
 * @returns {Promise<string>} - The transformed output string
 */

/**
 * Represents a payload transformer with its configuration.
 * @interface PayloadTransformerConfig
 * @property {string} type - The type of the transformer (e.g., 'lowercase', 'snake_case')
 * @property {PayloadTransformer} transformer - The transformer function itself
 * @property {boolean} [enabled=true] - Whether the transformer is enabled by default
 */
/**
 * The global payload transformer configuration.
 * @type {Array<PayloadTransformerConfig>}
 * @default []
 */
/**
 * The global payload transformer configuration, by default empty.
 * @type {Array<PayloadTransformerConfig>}
 */
export const PAYLOAD_TRANSFORMERS: Array<PayloadTransformerConfig> = [];

/**
 * Registers a new payload transformer.
 * @param {PayloadTransformerConfig} transformerConfig - The transformer configuration to add
 */
export function registerPayloadTransformer(transformerConfig: PayloadTransformerConfig): void {
  PAYLOAD_TRANSFORMERS.push(transformerConfig);
}
