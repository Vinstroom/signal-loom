/**
 * Parses a JSON pointer path (e.g., "/a/b/c") into an array of segments.
 * Supports escaping of "/" and "~" characters.
 */
export function parseSchemaGuardPath(path: string): string[] {
  if (typeof path !== 'string' || path.length === 0) {
    throw new TypeError('Path must be a non-empty string');
  }
  if (path[0] !== '/') {
    throw new Error('Path must start with "/"');
  }
  const segments: string[] = [];
  let current = '';
  let i = 1;
  while (i < path.length) {
    const char = path[i];
    if (char === '~') {
      const next = path[i + 1];
      if (next === '0') {
        current += '~';
        i += 2;
        continue;
      } else if (next === '1') {
        current += '/';
        i += 2;
        continue;
      }
      throw new Error(`Invalid escape sequence at position ${i}`);
    }
    if (char === '/') {
      segments.push(current);
      current = '';
      i++;
      continue;
    }
    current += char;
    i++;
  }
  segments.push(current);
  return segments;
}

/**
 * Validates that a path is a valid JSON pointer.
 */
export function isValidSchemaGuardPath(path: string): boolean {
  try {
    parseSchemaGuardPath(path);
    return true;
  } catch {
    return false;
  }
}
