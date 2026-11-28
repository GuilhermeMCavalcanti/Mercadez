import { Route, Routes } from 'react-router-dom';
import { ROUTES } from './config/routes';
import Layout from './components/layout/Layout';
import CadastroAfiliadoPage from './pages/CadastroAfiliadoPage';
import CadastroProdutoPage from './pages/CadastroProdutoPage';
import ComparacaoPage from './pages/ComparacaoPage';
import EmBrevePage from './pages/EmBrevePage';
import FaleConoscoPage from './pages/FaleConoscoPage';
import HomePage from './pages/HomePage';
import ListasPage from './pages/ListasPage';
import LoginCadastroPage from './pages/LoginCadastroPage';
import NotFoundPage from './pages/NotFoundPage';
import OfertasPage from './pages/OfertasPage';
import PerfilPage from './pages/PerfilPage';
import ProdutoPage from './pages/ProdutoPage';
import SobrePage from './pages/SobrePage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.ofertas} element={<OfertasPage />} />
        <Route path={ROUTES.comparacao} element={<ComparacaoPage />} />
        <Route path="/produto/:slug" element={<ProdutoPage />} />
        <Route path={ROUTES.listas} element={<ListasPage />} />
        <Route path={ROUTES.produtoNovo} element={<CadastroProdutoPage />} />
        <Route path={ROUTES.login} element={<LoginCadastroPage />} />
        <Route path={ROUTES.perfil} element={<PerfilPage />} />
        <Route path={ROUTES.sobre} element={<SobrePage />} />
        <Route path={ROUTES.faleConosco} element={<FaleConoscoPage />} />
        <Route path={ROUTES.afiliado} element={<CadastroAfiliadoPage />} />
        <Route path={ROUTES.categorias} element={<EmBrevePage titulo="Categorias" />} />
        <Route path={ROUTES.notificacoes} element={<EmBrevePage titulo="Notificações" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
