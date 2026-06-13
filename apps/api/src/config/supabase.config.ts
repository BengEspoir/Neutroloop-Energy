export type SupabaseConfig = {
  anonKey: string;
  serviceRoleKey: string;
  url: string;
};

export function getSupabaseConfig(): SupabaseConfig {
  return {
    anonKey: readSupabaseApiKey('SUPABASE_ANON_KEY', 'anon or publishable'),
    serviceRoleKey: readSupabaseApiKey('SUPABASE_SERVICE_ROLE_KEY', 'service role or secret'),
    url: readRequiredEnv('SUPABASE_URL'),
  };
}

function readRequiredEnv(key: string) {
  const value = process.env[key]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}

function readSupabaseApiKey(key: string, expectedType: string) {
  const value = readRequiredEnv(key);
  const isJwtShaped = value.startsWith('eyJ') && value.split('.').length === 3;
  const isNewSupabaseKey = value.startsWith('sb_publishable_') || value.startsWith('sb_secret_');

  if (!isJwtShaped && !isNewSupabaseKey) {
    throw new Error(
      `${key} is not a complete Supabase ${expectedType} key. Copy the full key from Supabase project API settings.`,
    );
  }

  return value;
}
