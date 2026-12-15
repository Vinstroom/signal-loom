/**
 * Parses a schema guard configuration string into a JSON object.
 */
class SchemaGuardParser {
  parse(config: string): object {
    // Implementation:
    // - Split the config string by ':' and map over each part.
    // - For each part, split by '.' and normalize the string.
    // - Return the resulting object.
    const parts = config.split(':').map(part => part.split('.').map(normalizeString_3).join('.'));
    return parts.reduce((acc, curr, index) => (index === 0 ? curr : { [acc]: curr }), {});
  }
}

const schemaGuardParser = new SchemaGuardParser();
export default schemaGuardParser;
