export const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api/v1'
).replace(/\/$/, '');

type ApiRequestOptions = {
  body?: unknown;
  method?: 'DELETE' | 'GET' | 'PATCH' | 'POST';
  token?: string;
};

export async function apiRequest<TResponse>(
  path: string,
  { body, method = 'GET', token }: ApiRequestOptions = {},
) {
  const response = await fetch(`${apiBaseUrl}${path.startsWith('/') ? path : `/${path}`}`, {
    body: body === undefined ? undefined : JSON.stringify(body),
    headers: {
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    method,
  });

  const responseBody = await parseJson(response);

  if (!response.ok) {
    throw new Error(readErrorMessage(responseBody) ?? `Request failed with status ${response.status}.`);
  }

  return responseBody as TResponse;
}

async function parseJson(response: Response) {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

function readErrorMessage(value: unknown) {
  if (value && typeof value === 'object' && 'message' in value) {
    const message = (value as { message?: unknown }).message;

    if (typeof message === 'string') {
      return message;
    }

    if (Array.isArray(message)) {
      return message.filter((item): item is string => typeof item === 'string').join(' ');
    }
  }

  return undefined;
}
