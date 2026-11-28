import { useState } from 'react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../config/routes';
import { brl } from '../../lib/format';

import Card from '../ui/Card';
import Icon from '../ui/Icon';

export default function ProdutoTile({ produto }) {

  const [imagemComErro, setImagemComErro] =
    useState(false);

  const imagem =
    produto.imagemUrl ??
    produto.imagem_url ??
    null;

  const nome =
    produto.nomeProduto ??
    produto.nome_produto ??
    produto.nome ??
    'Produto sem nome';

  const preco = Number(produto.preco);

  const mercado = produto.mercado ?? '';

  const href =
    `${ROUTES.ofertas}?q=${encodeURIComponent(nome)}`;

  return (
    <Card
      as={Link}
      to={href}
      lift
      pad="none"
      className="flex h-full w-full flex-col overflow-hidden"
    >

      <div className="flex h-44 items-center justify-center bg-sunken p-6">

        {imagem && !imagemComErro ? (
          <img
            src={imagem}
            alt={nome}
            loading="lazy"
            className="h-full w-full object-contain"
            onError={() => setImagemComErro(true)}
          />
        ) : (
          <span className="text-faint">
            <Icon name="tag" size={40} />
          </span>
        )}

      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">

        <h3 className="text-lg font-extrabold leading-snug">
          {nome}
        </h3>

        {mercado && (
          <p className="text-sm text-muted">
            {mercado}
          </p>
        )}

        <p className="flex flex-wrap items-center gap-2 text-sm text-muted">

          {Number.isFinite(preco) && preco > 0 ? (
            <strong className="text-xl font-extrabold text-success">
              {brl(preco)}
            </strong>
          ) : (
            <span>Preço indisponível</span>
          )}

        </p>

      </div>

    </Card>
  );
}
