import { brl } from "../utils/passeios";
export default function CardPasseios({ passeio, onReservar, modoEdit, onEditar, onAbrirAvaliacoes }) {
  const podeAbrir = !modoEdit && Boolean(onAbrirAvaliacoes);

  function abrirPeloTeclado(evento) {
    if (evento.target !== evento.currentTarget) return;
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      onAbrirAvaliacoes(passeio);
    }
  }

  const duracao = String(
    passeio.tempo ?? passeio.duracao_min ?? "—"
  ).replace(/\s*min$/i, "");

  return (
    <article
      {...(podeAbrir && {
        role: "button",
        tabIndex: 0,
        onClick: () => onAbrirAvaliacoes(passeio),
        onKeyDown: abrirPeloTeclado,
        "aria-label": `Ver detalhes e avaliações de ${passeio.local || passeio.nome}`,
      })}
      className={`group overflow-hidden rounded-2xl border border-amber-500/20 bg-neutral-900 flex flex-col shadow-lg ${
        podeAbrir ? "cursor-pointer transition hover:-translate-y-1 hover:border-amber-500/60" : ""
      }`}
    >
      <div className="h-44 bg-gradient-to-br from-amber-950 to-neutral-800 overflow-hidden">
        <img
          src={passeio.imagem || "/img/aviao.jpg"}
          onError={(e) => {
            if (e.currentTarget.getAttribute("src") !== "/img/aviao.jpg") {
              e.currentTarget.src = "/img/aviao.jpg";
            }
          }}
          alt={passeio.local || passeio.nome}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-5 sm:p-6 flex flex-col flex-1 gap-3">
        <p className="text-xs uppercase tracking-widest text-amber-400">
          Experiência aérea
        </p>
        <h3 className="text-lg sm:text-xl font-semibold">
          {passeio.local || passeio.nome}
        </h3>
        <p className="text-neutral-400 text-sm flex-1">{passeio.descricao}</p>
        <p className="text-sm text-neutral-300">
          {duracao} min ·{" "} 
          {passeio.tipoAviao || "Passeio panorâmico"}
        </p>
        <div className="flex items-center justify-between gap-4 mt-3">
          <strong className="text-xl text-amber-400">
            {brl(passeio.preco)}
          </strong>
          <button
            type="button"
            onClick={(evento) => {
              evento.stopPropagation();
              if (!modoEdit) onReservar(passeio);
              else onEditar(passeio);
            }}
            className="shrink-0 bg-amber-500 hover:bg-amber-400 text-black font-semibold px-4 py-2.5 sm:py-2 rounded-lg"
          >
            {!modoEdit? "Adicionar" : "Editar"}
          </button>
        </div>
        {podeAbrir && (
          <p className="border-t border-white/10 pt-3 text-center text-xs font-medium text-amber-400">
            Clique para ver detalhes e avaliações
          </p>
        )}
      </div>
    </article>
  );
}
