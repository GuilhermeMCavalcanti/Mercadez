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
  { method = 'GET', body, token, signal } = {}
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

  const url = `${API_BASE}/${path.replace(/^\/+/, '')}`;

  console.log(`[Mercadez API] ${method} ${url}`);

  let res;

  try {
    res = await fetch(url, {
      method,
      headers,
      signal,
      body: body !== undefined
        ? JSON.stringify(body)
        : undefined,
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }

    console.error('[Mercadez API] Falha na conexão:', error);

    throw new ApiError(
      'Não foi possível conectar ao servidor do Mercadez.',
      0,
      null
    );
  }

  if (res.status === 204) {
    return null;
  }

  const contentType = res.headers.get('content-type') || '';

  let data = null;

  try {
    if (contentType.includes('json')) {
      data = await res.json();
    } else {
      data = await res.text();
    }
  } catch (error) {
    console.error('[Mercadez API] Resposta inválida:', error);
  }

  if (!res.ok) {
    console.error('[Mercadez API]', res.status, data);

    let mensagem = `Erro HTTP ${res.status}`;

    if (typeof data?.detail === 'string') {
      mensagem = data.detail;
    } else if (Array.isArray(data?.detail)) {
      mensagem = data.detail
        .map((item) => item.msg)
        .join('; ');
    } else if (data?.message) {
      mensagem = data.message;
    } else if (data?.erro) {
      mensagem = data.erro;
    }

    throw new ApiError(mensagem, res.status, data);
  }

  if (!contentType.includes('json') && data) {
    throw new ApiError(
      'O servidor não retornou uma resposta JSON.',
      res.status,
      data
    );
  }

  return data;
}
