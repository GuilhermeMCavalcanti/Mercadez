import { ENDPOINTS, request } from './api';

/* ==================================================
   NORMALIZAÇÃO DOS DADOS
================================================== */

function normalizarProduto(p) {
  const mercado =
    p.mercado ??
    p.nome_loja ??
    p.nomeLoja ??
    p.loja ??
    p.loja_externa ??
    p.afiliado ??
    '';

  return {
    ...p,

    id: p.id,

    nomeProduto:
      p.nome_produto ??
      p.nomeProduto ??
      p.nome ??
      p.produto ??
      'Produto sem nome',

    imagemUrl:
      p.imagem_url ||
      p.imagemUrl ||
      p.imagens_urls?.[0] ||
      null,

    mercado:
      typeof mercado === 'object'
        ? mercado.nome ?? mercado.nome_loja ?? ''
        : mercado,

    preco: Number(p.preco ?? p.valor ?? 0),

    categoria: p.categoria ?? '',

    tags: Array.isArray(p.tags)
      ? p.tags.join(', ')
      : p.tags ?? '',
  };
}

function extrairLista(resposta) {
  if (Array.isArray(resposta)) {
    return resposta;
  }

  const candidatos = [
    resposta?.items,
    resposta?.produtos,
    resposta?.results,
    resposta?.resultados,
    resposta?.data,
    resposta?.ofertas,
    resposta?.comparacao,
    resposta?.sugestoes,
    resposta?.data?.items,
    resposta?.data?.produtos,
  ];

  const lista = candidatos.find(Array.isArray);

  if (!lista) {
    console.error(
      '[Mercadez] Formato inesperado da API:',
      resposta
    );

    throw new Error(
      'O servidor retornou um formato de dados inesperado.'
    );
  }

  return lista;
}

function normalizarLista(resposta) {
  return extrairLista(resposta).map(normalizarProduto);
}

/* ==================================================
   QUERY STRING
================================================== */

function qs(params) {
  const p = new URLSearchParams();

  for (const [k, v] of Object.entries(params)) {
    if (v !== null && v !== undefined && v !== '') {
      p.append(k, v);
    }
  }

  const s = p.toString();

  return s ? `?${s}` : '';
}

/* ==================================================
   LISTAS DE COMPRAS
================================================== */

export const listasApi = {
  listar: (token) =>
    request(ENDPOINTS.listas, { token }),

  buscar: (id, token) =>
    request(`${ENDPOINTS.listas}/${id}`, {
      token,
    }),

  criar: (dados, token) =>
    request(ENDPOINTS.listas, {
      method: 'POST',
      body: dados,
      token,
    }),

  atualizar: (id, dados, token) =>
    request(`${ENDPOINTS.listas}/${id}`, {
      method: 'PUT',
      body: dados,
      token,
    }),

  remover: (id, token) =>
    request(`${ENDPOINTS.listas}/${id}`, {
      method: 'DELETE',
      token,
    }),
};

/* ==================================================
   AUTENTICAÇÃO
================================================== */

export const authApi = {
  entrar: (credenciais) =>
    request(ENDPOINTS.login, {
      method: 'POST',
      body: credenciais,
    }),

  cadastrar: (dados) =>
    request(ENDPOINTS.usuarios, {
      method: 'POST',
      body: dados,
    }),
};

/* ==================================================
   AFILIADOS
================================================== */

export const afiliadosApi = {
  cadastrar: (dados) =>
    request(ENDPOINTS.afiliados, {
      method: 'POST',
      body: dados,
    }),
};

/* ==================================================
   CONTATO
================================================== */

export const contatoApi = {
  enviar: (dados) =>
    request(ENDPOINTS.contato, {
      method: 'POST',
      body: dados,
    }),
};

/* ==================================================
   PRODUTOS
================================================== */

export const produtosApi = {
  async destaques({
    limit = 30,
    offset = 0,
    signal,
  } = {}) {
    const resposta = await request(
      `${ENDPOINTS.produtos}${qs({
        com_imagem: true,
        limit,
        offset,
      })}`,
      { signal }
    );

    return normalizarLista(resposta);
  },

  async listar({
    limit = 30,
    offset = 0,
    signal,
  } = {}) {
    const resposta = await request(
      `${ENDPOINTS.produtos}${qs({
        limit,
        offset,
      })}`,
      { signal }
    );

    return normalizarLista(resposta);
  },

  async buscar({
    q,
    limit = 30,
    offset = 0,
    mercado,
    categoria,
    preco_min,
    preco_max,
    ordem = 'menor',
    signal,
  } = {}) {
    const resposta = await request(
      `${ENDPOINTS.produtosBuscar}${qs({
        q,
        limit,
        offset,
        mercado,
        categoria,
        preco_min,
        preco_max,
        ordem,
      })}`,
      { signal }
    );

    return normalizarLista(resposta);
  },

  async buscarPorId(id) {
    const resposta = await request(
      `${ENDPOINTS.produtos}/${id}`
    );

    return normalizarProduto(resposta);
  },

  async sugestoes(q) {
    if (!q || q.trim().length < 2) {
      return [];
    }

    try {
      const resposta = await request(
        `${ENDPOINTS.produtosSugestoes}${qs({
          q,
        })}`
      );

      return extrairLista(resposta)
        .map((item) =>
          typeof item === 'string'
            ? item
            : item.nome_produto ??
              item.nomeProduto ??
              item.nome
        )
        .filter(Boolean);
    } catch (error) {
      console.error(
        '[Mercadez] Erro nas sugestões:',
        error
      );

      return [];
    }
  },
};

/* ==================================================
   COMPARAÇÃO DE PREÇOS
================================================== */

export const comparacaoApi = {
  async buscarTodos(q) {
    const limite = 100;
    const maximo = 5000;

    let offsetAtual = 0;

    const todos = [];
    const idsVistos = new Set();

    while (offsetAtual < maximo) {
      const pagina = await produtosApi.buscar({
        q,
        limit: limite,
        offset: offsetAtual,
      });

      if (pagina.length === 0) {
        break;
      }

      let novosProdutos = 0;

      for (const p of pagina) {
        if (idsVistos.has(p.id)) {
          continue;
        }

        idsVistos.add(p.id);
        todos.push(p);
        novosProdutos++;
      }

      if (novosProdutos === 0) {
        break;
      }

      offsetAtual += pagina.length;

      if (pagina.length < limite) {
        break;
      }
    }

    return todos.filter(
      (p) => Number.isFinite(p.preco) && p.preco > 0
    );
  },

  async compararPorId(id) {
    const resposta = await request(
      `${ENDPOINTS.produtos}/${id}/comparacao`
    );

    return normalizarLista(resposta).filter(
      (p) => Number.isFinite(p.preco) && p.preco > 0
    );
  },
};

/* ==================================================
   OFERTAS
================================================== */

export const ofertasApi = {
  async listar({ limite = 20 } = {}) {
    const resposta = await request(
      `${ENDPOINTS.ofertas}${qs({ limite })}`
    );

    return extrairLista(resposta).map((item) => {
      const produto = normalizarProduto(item);

      return {
        ...produto,

        produto:
          item.produto ??
          produto.nomeProduto,

        preco: Number(
          item.preco ??
          item.menor_preco ??
          item.menorPreco ??
          NaN
        ),

        economia: Number(
          item.economia ??
          item.diferenca_preco ??
          item.diferencaPreco ??
          NaN
        ),
      };
    });
  },
};
