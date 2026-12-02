// src/schemaGuardParser.ts

export enum SchemaGuardType {
  SHAPE = 'shape',
  CONTENT = 'content',
}

export type SchemaGuard = {
  type: SchemaGuardType;
  schema: object;
  path: string;
};

export function parseSchemaGuard(str: string): SchemaGuard | undefined {
  const matches = str.match(/^(\w+)@(\w+):(.+)$/);

  if (!matches) {
    return undefined;
  }

  const [, type, path, schemaStr] = matches;

  try {
    const schema = JSON.parse(schemaStr);
    return { type: type.toUpperCase() as SchemaGuardType, schema, path };
  } catch (err) {
    // Invalid JSON schema, return undefined
    return undefined;
  }
}
