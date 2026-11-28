import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const STORAGE_KEY = 'usuarioLogado'; // mesma chave do auth.js original

const AuthContext = createContext(null);

function lerSessao() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(lerSessao);

  const entrar = useCallback((dados) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
    setUsuario(dados);
  }, []);

  const sair = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUsuario(null);
  }, []);

  const value = useMemo(() => ({ usuario, token: usuario?.token ?? null, entrar, sair }), [usuario, entrar, sair]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>');
  return ctx;
}
