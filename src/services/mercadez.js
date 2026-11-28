import { API_BASE, ENDPOINTS, request } from './api';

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

/**
 * Monta a query string descartando pares com valor null/undefined/"".
 */
function qs(params) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && v !== '') p.append(k, v);
  }
  const s = p.toString();
  return s ? `?${s}` : '';
}

export const produtosApi = {
  /**
   * Lista produtos com imagem (destaques da tela inicial).
   * GET /produtos?com_imagem=true&limit=…&offset=…
   */
  destaques: ({ limit = 100, offset = 0 } = {}) =>
    request(`${ENDPOINTS.produtos}${qs({ com_imagem: true, limit, offset })}`),

  /**
   * Busca por termo, com filtros e paginação.
   * GET /produtos/buscar?q=…&limit=…&offset=…&mercado=…&categoria=…&preco_min=…&preco_max=…&ordem=…
   */
  buscar: ({ q, limit = 100, offset = 0, mercado, categoria, preco_min, preco_max, ordem = 'menor' } = {}) =>
    request(`${ENDPOINTS.produtosBuscar}${qs({ q, limit, offset, mercado, categoria, preco_min, preco_max, ordem })}`),

  /**
   * Sugestoes de autocompletar.
   * GET /produtos/sugestoes?q=…
   */
  sugestoes: (q) =>
    fetch(`${API_BASE}${ENDPOINTS.produtosSugestoes}?q=${encodeURIComponent(q)}`)
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => []),
};

export const comparacaoApi = {
  /**
   * Busca todos os produtos correspondentes ao termo para comparacao.
   * Percorre paginas ate esgotar os resultados (maximo 5000 itens).
   * GET /produtos/buscar?q=…&limit=500&offset=…
   */
  async buscarTodos(q) {
    const limite = 500;
    let offsetAtual = 0;
    const todos = [];
    const idsVistos = new Set();

    while (offsetAtual < 5000) {
      const pagina = await request(
        `${ENDPOINTS.produtosBuscar}${qs({ q, limit: limite, offset: offsetAtual })}`,
      );
      if (!pagina || pagina.length === 0) break;
      let novosProdutos = 0;
      for (const p of pagina) {
        if (idsVistos.has(p.id)) continue;
        idsVistos.add(p.id);
        todos.push(p);
        novosProdutos++;
      }
      if (novosProdutos === 0) break;
      if (pagina.length < limite) break;
      offsetAtual += pagina.length;
    }

    return todos.filter((p) => Number(p.preco) > 0);
  },

  /**
   * Retorna todos os registros do mesmo produto em lojas diferentes.
   * GET /produtos/{id}/comparacao
   */
  compararPorId: (id) => request(`${ENDPOINTS.produtos}/${id}/comparacao`),
};

export const ofertasApi = {
  /**
   * Lista as melhores ofertas (produtos com maior diferenca de preco entre lojas).
   * GET /ofertas?limite=…
   */
  listar: ({ limite = 20 } = {}) =>
    request(`${ENDPOINTS.ofertas}${qs({ limite })}`),
};
