import { ENDPOINTS, request } from './api';

export const listasApi = {
  listar: (token) => request(ENDPOINTS.listas, { token }),
  buscar: (id, token) => request(`${ENDPOINTS.listas}/${id}`, { token }),
  criar: (dados, token) => request(ENDPOINTS.listas, { method: 'POST', body: dados, token }),
  atualizar: (id, dados, token) => request(`${ENDPOINTS.listas}/${id}`, { method: 'PUT', body: dados, token }),
  remover: (id, token) => request(`${ENDPOINTS.listas}/${id}`, { method: 'DELETE', token }),
};

export const authApi = {
  entrar: (credenciais) => request(ENDPOINTS.login, { method: 'POST', body: credenciais }),
  cadastrar: (dados) => request(ENDPOINTS.usuarios, { method: 'POST', body: dados }),
};

export const afiliadosApi = {
  cadastrar: (dados) => request(ENDPOINTS.afiliados, { method: 'POST', body: dados }),
};

export const contatoApi = {
  enviar: (dados) => request(ENDPOINTS.contato, { method: 'POST', body: dados }),
};
