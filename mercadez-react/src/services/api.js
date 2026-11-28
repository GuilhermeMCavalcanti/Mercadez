export const API_BASE =
  import.meta.env.VITE_API_URL || 'https://mercadez-backend-0gah.onrender.com';

/**
 * Caminhos da API em um só lugar.
 * ⚠ Só `/listas` (GET e DELETE) aparece nos HTMLs enviados. Os demais caminhos
 *   vinham de js/*.js que não foram enviados — CONFIRA contra o backend.
 */
export const ENDPOINTS = {
  listas: '/listas',
  login: '/auth/login', // TODO confirmar (js/login.js)
  usuarios: '/usuarios', // TODO confirmar (js/cadastro_usuario.js)
  afiliados: '/afiliados', // TODO confirmar (js/cadastro_afiliado.js)
  contato: '/contato', // TODO confirmar (js/fale_conosco.js)
};

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

export async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Erro ao conectar com o servidor.', 0);
  }

  if (res.status === 204) return null;

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* corpo vazio ou não-JSON */
  }

  if (!res.ok) {
    throw new ApiError(data?.message || data?.erro || 'Não foi possível concluir a operação.', res.status, data);
  }
  return data;
}
