/**
 * Formats payload transform data for human-readable output.
 *
 * @param transforms - The array of payload transform objects.
 * @returns The formatted string.
 */
export function formatPayloadTransforms(transforms: Array<{ from: string; to: string; applied: boolean }>): string {
  return transforms
    .map((transform) => {
      const { from, to, applied } = transform;
      const status = applied ? 'applied' : 'skipped';
      return `  - ${status}: ${from} -> ${to}`;
    })
    .join('\n');
}

/**
 * Tests the formatting of payload transforms.
 */
test('formatPayloadTransforms', () => {
  const transforms = [
    { from: 'input1', to: 'output1', applied: true },
    { from: 'input2', to: 'output2', applied: false },
  ];

  expect(formatPayloadTransforms(transforms)).toEqual(
    `  - applied: input1 -> output1
  - skipped: input2 -> output2`
  );
});
