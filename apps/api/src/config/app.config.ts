export type AppConfig = {
  corsOrigins: string[];
  nodeEnv: string;
  port: number;
};

const defaultCorsOrigins = ['http://localhost:3000', 'http://127.0.0.1:3000'];

export function getAppConfig(): AppConfig {
  return {
    corsOrigins: parseCorsOrigins(process.env.CORS_ORIGINS),
    nodeEnv: process.env.NODE_ENV ?? 'development',
    port: Number(process.env.PORT ?? 4000),
  };
}

function parseCorsOrigins(value?: string) {
  if (!value) {
    return defaultCorsOrigins;
  }

  const origins = value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return origins.length > 0 ? origins : defaultCorsOrigins;
}
