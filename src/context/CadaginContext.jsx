import {createContext, useContext, useMemo, useState} from 'react';
const API = 'http://localhost:3000/users';
const Contexto = createContext(null);

async function buscarPorEmail(email) {
  const resposta = await fetch(API + '?email='+ encodeURIComponent(email));
  if (!resposta.ok) throw new Error("Falha ao consultar usuários");
  return resposta.json();
}

export function AuthProvider({children}) {
  const [usuario, setUsuario] = useState(() => JSON.parse(localStorage.getItem('usuario')) || null);

  async function registrar({nome, email, senha}) {
    const existentes = await buscarPorEmail(email);
    if (existentes.length > 0) throw new Error('E-mail já cadastrado');

    const resposta = await fetch(API, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({nome, email, senha})
    });
    if (!resposta.ok) throw new Error("Falha ao cadastrar usuário");
  }

  async function entrar({email, senha}) {
    const usuarios = await buscarPorEmail(email);
    const encontrado = usuarios.find(u => String(u.senha) === senha);
    if (!encontrado) throw new Error('E-mail ou senha inválidos');

    const { senha: senhaIgnorada, ...sessao } = encontrado;
    localStorage.setItem('usuario', JSON.stringify(sessao));
    setUsuario(sessao);
  }

  function sair() {
    localStorage.removeItem('usuario');
    setUsuario(null);
  }

  const value = useMemo(() => ({usuario, registrar, entrar, sair}), [usuario]);

  return <Contexto.Provider value={value}>{children}</Contexto.Provider>;
}

export function useAuth() {
  const valor = useContext(Contexto);
  if (!valor) throw new Error('AuthProvider ausente');
  return valor;
}