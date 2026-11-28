import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/routes';
import { useAuth } from '../../context/AuthContext';
import { MERCADOS, resumoPrecos } from '../../data/produtos';
import { useShare } from '../../hooks/useShare';
import { brl } from '../../lib/format';
import { listasApi } from '../../services/mercadez';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Icon from '../ui/Icon';
import Notice from '../ui/Notice';
import Stars from '../ui/Stars';

function PriceHighlight({ melhor, economia }) {
  const [reais, centavos] = melhor.preco.toFixed(2).split('.');
  return (
    <div className="flex flex-col gap-1.5 rounded-card border-2 border-brand-400 bg-brand-50 p-5">
      <span className="text-sm font-bold text-muted">Melhor preço hoje</span>
      <div className="text-5xl font-extrabold leading-none text-strong max-sm:text-4xl">
        <span className="align-super text-xl font-bold">R$</span> {reais},{centavos}
      </div>
      <p className="text-sm text-body">
        em <strong className="text-strong">{MERCADOS[melhor.mercado].nome}</strong> · Atualizado hoje
      </p>
      <Badge tone="success" size="md" className="mt-1" >
        <Icon name="check" size={16} /> Economize até {brl(economia)} em relação ao mais caro
      </Badge>
    </div>
  );
}

export default function ProdutoHero({ produto }) {
  const { usuario, token } = useAuth();
  const navigate = useNavigate();
  const { compartilhar } = useShare(`${produto.nomeCurto} — Mercadez`);
  const { melhor, economia } = resumoPrecos(produto);
  const { nota, distribuicao } = produto.avaliacao;
  const total = distribuicao.reduce((a, b) => a + b, 0);
  const [salvando, setSalvando] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const salvarNaLista = async () => {
    if (!usuario) return navigate(ROUTES.login);
    setSalvando(true);
    setFeedback(null);
    try {
      // ⚠ Corpo do POST assumido a partir das colunas de /listas — confirmar no backend.
      await listasApi.criar({ nome: produto.nomeCurto, preco: melhor.preco, quantidade: 1, categoria: produto.categoria }, token);
      setFeedback({ tone: 'success', text: 'Produto salvo na sua lista!' });
    } catch (e) {
      setFeedback({ tone: 'error', text: e.message });
    } finally {
      setSalvando(false);
    }
  };

  return (
    <Card as="article" pad="none" aria-label="Informações do produto" className="mb-8 grid grid-cols-[20rem_1fr] overflow-hidden max-[960px]:grid-cols-1">
      <div className="relative flex items-center justify-center bg-sunken px-8 py-10">
        {produto.promocao && <Badge tone="danger" variant="solid" size="md" className="absolute left-4 top-4">Promoção</Badge>}
        <img src={produto.imagem} alt={`Embalagem ${produto.nomeCurto}`} loading="lazy" className="h-56 w-56 object-contain transition-transform duration-300 hover:scale-105" />
      </div>

      <div className="flex flex-col gap-4 p-8 max-sm:p-5">
        <p className="text-sm font-bold text-brand-700">{produto.categoria}</p>
        <h1 className="text-2xl font-extrabold sm:text-title">{produto.titulo[0]}<br />{produto.titulo[1]}</h1>
        <p className="text-sm text-muted">Fabricado por <strong className="text-body">{produto.fabricante}</strong></p>

        <div className="flex items-center gap-2.5">
          <Stars value={nota} />
          <span className="font-extrabold text-strong">{nota}</span>
          <span className="text-sm text-muted">({total} avaliações)</span>
        </div>

        <PriceHighlight melhor={melhor} economia={economia} />

        <div className="flex flex-wrap gap-3">
          <Button href="#comparacao" size="lg" rightIcon={<Icon name="arrowRight" size={18} />}>Ver todos os preços</Button>
          <Button variant="outline" size="lg" isLoading={salvando} leftIcon={<Icon name="heart" size={18} />} onClick={salvarNaLista}>Salvar na lista</Button>
          <Button variant="outline" size="lg" leftIcon={<Icon name="share" size={18} />} onClick={compartilhar}>Compartilhar</Button>
        </div>
        {feedback && <Notice tone={feedback.tone}>{feedback.text}</Notice>}
      </div>
    </Card>
  );
}
