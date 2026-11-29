import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/CadaginContext";
import { brl } from "../utils/passeios";
import { lerLocais, salvarLocais, mesclar } from "../utils/comentarios";

const API = "http://localhost:3000/passeios";
const IMAGEM_PADRAO = "/img/aviao.jpg";

const novoId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

function Estrelas({ nota }) {
  const n = Math.round(nota);
  return <>{"★".repeat(n)}{"☆".repeat(5 - n)}</>;
}

export default function AvaliacoesModal({ passeio, onFechar, onAtualizar, onReservar }) {
  const { usuario } = useAuth();
  const [comentarios, setComentarios] = useState(() => mesclar(passeio.comentarios, lerLocais(passeio.id)));
  const [texto, setTexto] = useState("");
  const [nota, setNota] = useState(5);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  const titulo = passeio.local || passeio.nome;
  const duracao = String(passeio.tempo ?? passeio.duracao_min ?? "—").replace(/\s*min$/i, "");
  const media = comentarios.length
    ? comentarios.reduce((soma, c) => soma + Number(c.nota || 5), 0) / comentarios.length
    : 0;

 
  useEffect(() => {
    salvarLocais(passeio.id, comentarios);
  }, [comentarios, passeio.id]);


  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API}/${encodeURIComponent(passeio.id)}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((dados) => {
        if (dados) setComentarios((atual) => mesclar(dados.comentarios, atual));
      })
      .catch(() => {});
    return () => controller.abort();
  }, [passeio.id]);

 
  useEffect(() => {
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = anterior;
    };
  }, []);

  async function enviarComentario(evento) {
    evento.preventDefault();
    if (!usuario || !texto.trim()) return;

    const novoComentario = {
      id: novoId(),
      nome: usuario.nome || usuario.email,
      texto: texto.trim(),
      nota,
      data: new Date().toISOString(),
    };

    setErro("");
    setEnviando(true);
    const lista = mesclar(comentarios, [novoComentario]);
    setComentarios(lista);
    setTexto("");
    setNota(5);
    try {
      const url = `${API}/${encodeURIComponent(passeio.id)}`;

   
      const atual = await fetch(url);
      if (!atual.ok) throw new Error("Não foi possível carregar o passeio.");
      const { comentarios: existentes = [] } = await atual.json();

      const resposta = await fetch(url, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comentarios: mesclar(existentes, lista) }),
      });
      if (!resposta.ok) throw new Error("Não foi possível salvar a avaliação.");

      const atualizado = await resposta.json();
      setComentarios(mesclar(atualizado.comentarios, lista));
      onAtualizar(atualizado);
    } catch {
      setErro("Comentário salvo só neste navegador (a API não respondeu). Ele será enviado quando a API estiver ligada.");
      onAtualizar({ ...passeio, comentarios: lista });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-0 md:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onFechar()}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-avaliacoes"
        className="relative grid h-[100dvh] md:h-[92vh] w-full max-w-5xl md:rounded-2xl border-0 md:border border-amber-500/30 bg-neutral-950 text-white shadow-2xl grid-cols-1 grid-rows-[190px_minmax(0,1fr)] md:grid-cols-2 md:grid-rows-1 overflow-hidden"
      >
      
        <div className="relative min-h-0 bg-neutral-900">
          <img
            src={passeio.imagem || IMAGEM_PADRAO}
            alt={titulo}
            onError={(e) => {
              if (!e.currentTarget.src.endsWith(IMAGEM_PADRAO)) e.currentTarget.src = IMAGEM_PADRAO;
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-7">
            <span className="text-xs font-semibold uppercase tracking-[.2em] text-amber-400">
              Experiência aérea
            </span>
            <h2 className="mt-1 md:mt-2 text-xl md:text-3xl font-bold">{titulo}</h2>
            <p className="mt-2 hidden md:block line-clamp-3 text-sm text-neutral-200">{passeio.descricao}</p>
            <div className="mt-2 md:mt-4 flex flex-wrap gap-x-3 text-sm text-neutral-200">
              <span>{duracao} min</span>
              <span>•</span>
              <span>{passeio.tipoAviao || "Passeio panorâmico"}</span>
              <span>•</span>
              <strong className="text-amber-400">{brl(passeio.preco)}</strong>
            </div>
            {onReservar && (
              <button
                type="button"
                onClick={() => onReservar(passeio)}
                className="mt-2 md:mt-4 rounded-lg bg-amber-500 px-4 md:px-5 py-2 text-sm font-semibold text-black hover:bg-amber-400"
              >
                Adicionar ao carrinho
              </button>
            )}
          </div>
        </div>

        <div className="flex min-h-0 flex-col">
          <header className="flex items-center justify-between border-b border-white/10 px-4 md:px-5 py-3 md:py-4">
            <div>
              <h3 id="titulo-avaliacoes" className="font-semibold">Avaliações e comentários</h3>
              <p className="text-xs text-neutral-400">Opiniões de quem conheceu esse passeio</p>
            </div>
            <button
              type="button"
              onClick={onFechar}
              aria-label="Fechar modal"
              className="rounded-full px-3 py-1 text-2xl text-neutral-300 hover:bg-white/10 hover:text-amber-400"
            >
              ×
            </button>
          </header>

          <div className="flex items-center gap-3 border-b border-white/10 px-4 md:px-5 py-3 md:py-4">
            <strong className="text-3xl text-amber-400">
              {comentarios.length ? media.toFixed(1).replace(".", ",") : "—"}
            </strong>
            <div>
              <div className="text-lg tracking-widest text-amber-400">
                <Estrelas nota={media} />
              </div>
              <p className="text-xs text-neutral-400">
                {comentarios.length} {comentarios.length === 1 ? "avaliação" : "avaliações"}
              </p>
            </div>
          </div>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 md:px-5 py-4">
            {comentarios.length === 0 ? (
              <p className="py-8 text-center text-sm text-neutral-400">
                Este passeio ainda não tem avaliações. Seja o primeiro a comentar!
              </p>
            ) : (
              [...comentarios].reverse().map((c) => (
                <article key={c.id} className="border-b border-white/10 pb-4 last:border-0">
                  <div className="flex items-center justify-between gap-3">
                    <strong className="text-sm">{c.nome}</strong>
                    <span className="text-xs text-neutral-500">
                      {new Date(c.data).toLocaleDateString("pt-BR")}
                    </span>
                  </div>
                  <div className="mt-1 text-sm tracking-widest text-amber-400">
                    <Estrelas nota={c.nota} />
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-neutral-300">
                    {c.texto}
                  </p>
                </article>
              ))
            )}
          </div>

          <form onSubmit={enviarComentario} className="border-t border-white/10 bg-neutral-900/80 p-4 md:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <label className="text-sm font-medium">Sua avaliação</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((valor) => (
                  <button
                    key={valor}
                    type="button"
                    onClick={() => setNota(valor)}
                    aria-label={`${valor} estrelas`}
                    className={`text-2xl md:text-xl px-0.5 hover:scale-110 ${valor <= nota ? "text-amber-400" : "text-neutral-600"}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            <p className="mb-2 text-xs text-neutral-400">
              {usuario ? (
                `Comentando como ${usuario.nome || usuario.email}`
              ) : (
                <>
                  <Link to="/login" className="text-amber-400 hover:underline">Entre na sua conta</Link>{" "}
                  para comentar.
                </>
              )}
            </p>
            <div className="flex gap-2">
              <input
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Adicione um comentário..."
                maxLength={500}
                disabled={!usuario}
                className="min-w-0 flex-1 rounded-lg border border-white/10 bg-neutral-800 px-3 py-3 text-base outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                disabled={!usuario || enviando || !texto.trim()}
                className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-black hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {enviando ? "Enviando..." : "Enviar"}
              </button>
            </div>
            {erro && <p role="alert" className="mt-2 text-xs text-red-400">{erro}</p>}
          </form>
        </div>
      </section>
    </div>
  );
}
