export class BackendApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'BackendApiError';
    this.status = status;
  }
}

export type QueryParams = Record<string, string | number | boolean | undefined>;

function getBackendConfig(): { baseUrl: string; apiKey: string } {
  const baseUrl = import.meta.env.BACKEND_API_URL?.trim();
  const apiKey = import.meta.env.BACKEND_API_KEY?.trim();

  if (!baseUrl) {
    throw new Error('BACKEND_API_URL no está definida en las variables de entorno');
  }

  if (!apiKey) {
    throw new Error('BACKEND_API_KEY no está definida en las variables de entorno');
  }

  return {
    baseUrl: baseUrl.replace(/\/+$/, ''),
    apiKey,
  };
}

export async function backendFetch<T>(
  endpoint: string,
  params?: QueryParams
): Promise<T> {
  const { baseUrl, apiKey } = getBackendConfig();
  const cleanEndpoint = endpoint.replace(/^\/+/, '');
  const url = new URL(`${baseUrl}/${cleanEndpoint}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      'x-api-key': apiKey,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '');
    throw new BackendApiError(
      `Error en petición al backend (${response.status}): ${errorBody || response.statusText}`,
      response.status
    );
  }

  return (await response.json()) as T;
}
