function normalizarProduto(p) {
  return {
    ...p,
    id: p.id,
    nomeProduto: p.nome_produto ?? p.nomeProduto ?? p.nome,
    imagemUrl: p.imagem_url ?? p.imagemUrl ?? null,
    mercado: p.mercado ?? p.nome_loja ?? p.loja ?? '',
    preco: Number(p.preco ?? 0),
    categoria: p.categoria ?? '',
    tags: p.tags ?? '',
  };
}

function normalizarLista(resposta) {
  const lista = Array.isArray(resposta)
    ? resposta
    : resposta?.items ??
      resposta?.produtos ??
      resposta?.results ??
      resposta?.data;

  if (!Array.isArray(lista)) {
    console.error('Resposta inesperada da API:', resposta);
    throw new Error('Formato de produtos inválido.');
  }

  return lista.map(normalizarProduto);
}
