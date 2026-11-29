import { Link } from "react-router";
import { useCarrinho } from "../context/CarrinhoContext";
import { brl, numeroPreco } from "../utils/passeios";
export default function Carrinho({ compacto = false }) {
  const { carrinho, adicionarProduto, removerProduto, reduzirProduto, limparCarrinho, total } =
    useCarrinho();

  async function finalizarCompra() {
    if (carrinho.length === 0) return;

    try {
        const resposta = await fetch(
            "http://localhost:3000/passeios",
            { cache: "no-store" }
        );

        if (!resposta.ok) {
            throw new Error("Servidor indisponível");
        }

    } catch (erro) {
        console.error(erro);

        window.alert(
            "Não foi possível realizar a compra. Verifique a conexão com o servidor."
        );

        return;
    }

    const confirmar = window.confirm(
        `Deseja finalizar a compra no valor de ${brl(total)}?`
    );

    if (confirmar) {
        limparCarrinho();
    }
}
  
  return (
    <section className="rounded-2xl border border-amber-500/20 bg-neutral-900 p-5 sm:p-6">
      <h2 className="text-2xl font-semibold mb-5">Seu carrinho</h2>
      {carrinho.length === 0 ? (
        <p className="text-neutral-400">
          Seu carrinho está vazio. Escolha um passeio para começar.
        </p>
      ) : (
        <div className="space-y-5">
          {carrinho.map((p) => (
            <div key={p.id} className="border-b border-white/10 pb-4">
              <div className="flex justify-between gap-3">
                <div className="min-w-0 break-words">
                  <h3 className="font-medium">{p.local || p.nome}</h3>
                  <p className="text-amber-400 text-sm">
                    {brl(p.preco)} por pessoa
                  </p>
                </div>
                <button
                  onClick={() => removerProduto(p.id)}
                  className="shrink-0 self-start text-xs text-neutral-400 hover:text-red-400 py-1"
                >
                  Remover
                </button>
              </div>
              <div className="flex justify-between items-center mt-3">
                <div className="flex items-center gap-3">
                  <button
                    aria-label="Diminuir quantidade"
                    onClick={() => reduzirProduto(p.id)}
                    className="w-10 h-10 sm:w-8 sm:h-8 rounded bg-neutral-700"
                  >
                    −
                  </button>
                  <span>{p.quantidade}</span>
                  <button
                    aria-label="Aumentar quantidade"
                    onClick={() => adicionarProduto(p)}
                    className="w-10 h-10 sm:w-8 sm:h-8 rounded bg-neutral-700"
                  >
                    +
                  </button>
                </div>
                <strong>{brl(numeroPreco(p.preco) * p.quantidade)}</strong>
              </div>
            </div>
          ))}
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span className="text-amber-400">{brl(total)}</span>
          </div>
        </div>
      )}
     {compacto ? (
    <Link
        to="/carrinho"
        className="block mt-5 text-center bg-amber-500
        text-black font-semibold rounded-lg py-3"
    >
        Ver carrinho
    </Link>
) : (
    <button
        onClick={finalizarCompra}
        disabled={carrinho.length === 0}
        className="w-full mt-5 bg-green-600
        hover:bg-green-700 text-white font-semibold
        py-3 rounded-lg disabled:opacity-50
        disabled:cursor-not-allowed"
    >
        Finalizar Compra
    </button>
)}
    </section>
  );
}
