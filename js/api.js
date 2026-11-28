export const API_BASE = (
  import.meta.env.VITE_API_URL ||
  'https://mercadez-backend-production.up.railway.app'
).trim().replace(/\/+$/, '');

export const ENDPOINTS = {
  listas: '/listas',
  login: '/auth/login',
  usuarios: '/usuarios',
  afiliados: '/afiliados',
  contato: '/contato',
  produtos: '/produtos',
  produtosBuscar: '/produtos/buscar',
  produtosSugestoes: '/produtos/sugestoes',
  ofertas: '/ofertas',
  comparacao: '/comparacao',
};

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export async function request(
  path,
  { method = 'GET', body, token } = {}
) {
  const headers = {
    Accept: 'application/json',
  };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const url = `${API_BASE}${path}`;

  console.log(`[Mercadez API] ${method} ${url}`);

  let res;

  try {
    res = await fetch(url, {
      method,
      headers,
      body: body !== undefined
        ? JSON.stringify(body)
        : undefined,
    });
  } catch (error) {
    console.error('[Mercadez API] Erro de conexão:', error);

    throw new ApiError(
      'Erro ao conectar com o servidor.',
      0,
      null
    );
  }

  if (res.status === 204) return null;

  let data = null;

  try {
    data = await res.json();
  } catch {
    console.warn('[Mercadez API] Resposta sem JSON');
  }

  if (!res.ok) {
    console.error('[Mercadez API]', res.status, data);

    const mensagem =
      typeof data?.detail === 'string'
        ? data.detail
        : data?.message ||
          data?.erro ||
          `Erro HTTP ${res.status}`;

    throw new ApiError(mensagem, res.status, data);
  }

  return data;
}
