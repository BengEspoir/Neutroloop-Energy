import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const loadedEnvFiles = new Set<string>();

export function loadEnvFile() {
  const candidates = [
    resolve(process.cwd(), 'apps/api/.env'),
    resolve(process.cwd(), '.env'),
    resolve(__dirname, '../.env'),
    resolve(__dirname, '../../.env'),
  ];

  for (const filePath of candidates) {
    if (loadedEnvFiles.has(filePath) || !existsSync(filePath)) {
      continue;
    }

    const contents = readFileSync(filePath, 'utf8');
    for (const rawLine of contents.split(/\r?\n/)) {
      const line = rawLine.trim();

      if (!line || line.startsWith('#')) {
        continue;
      }

      const separatorIndex = line.indexOf('=');
      if (separatorIndex === -1) {
        continue;
      }

      const key = line.slice(0, separatorIndex).trim();
      const value = normalizeEnvValue(line.slice(separatorIndex + 1).trim());

      if (key && process.env[key] === undefined) {
        process.env[key] = value;
      }
    }

    loadedEnvFiles.add(filePath);
  }
}

function normalizeEnvValue(value: string) {
  const matchingQuotes =
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"));

  if (matchingQuotes) {
    return value.slice(1, -1);
  }

  return value;
}
