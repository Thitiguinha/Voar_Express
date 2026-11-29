import { useState } from "react";
import { useForm } from "react-hook-form";

export default function ModalEdicao({
  passeio,
  fecharModal,
  atualizarPasseio,
  removerPasseio,
}) {
  const [erroEdicao, setErroEdicao] = useState("");
  const [excluindo, setExcluindo] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: passeio,
  });
  const processando = isSubmitting || excluindo;
  const campos = [
    ["local", "Local do passeio"],
    ["descricao", "Descrição"],
    ["tipoAviao", "Tipo de avião"],
    ["tempo", "Duração (minutos)"],
    ["preco", "Preço (R$)"],
    ["imagem", "URL da imagem"],
  ];

  async function salvarEdicao(data) {
    if(excluindo) return
    setErroEdicao("");
    const dadosAtualizados = {
      ...data,
      preco: Number(data.preco),
      tempo: Number(data.tempo),
    };
    try {
      const resposta = await fetch(
        `http://localhost:3000/passeios/${passeio.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dadosAtualizados),
        },
      );

      if (!resposta.ok) {
        throw new Error("Não foi possível atualizar o passeio");
      }
      const passeioAtualizado = await resposta.json();
      atualizarPasseio(passeioAtualizado);
      console.log("Passeio Atualizado com Sucesso!!");

      fecharModal();
    } catch (erro) {
      console.error("Erro ao atualizar", erro);
      setErroEdicao("Erro ao atualizar o passeio, tente novamente");
    }
  }

  async function excluirPasseio() {
    if(processando) return
    const confirma = window.confirm(
      "Deseja confirmar a exclusão deste passeio?",
    );

    if (!confirma) {
      return;
    }
    setErroEdicao("");
    setExcluindo(true)
    try {
      const resposta = await fetch(
        `http://localhost:3000/passeios/${passeio.id}`,
        {
          method: "DELETE",
        },
      );

      if (!resposta.ok) {
        throw new Error("Erro ao excluir o passeio, tente novamente");
      }
      removerPasseio(passeio.id);
      fecharModal();
    } catch (erro) {
      console.error("Erro ao excluir o passeio", erro);
      setErroEdicao("Erro ao excluir o passeio, tente novamente");
    } finally {
      setExcluindo(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-start sm:items-center justify-center z-50 p-3 sm:p-6 overflow-y-auto">
      <form
        onSubmit={handleSubmit(salvarEdicao)}
        className="w-full max-w-lg my-auto rounded-2xl border border-amber-500/20 bg-neutral-900 p-5 sm:p-7 space-y-5"
      >
        {campos.map(([nome, label]) => (
          <div key={nome} className="block text-sm">
            {nome === "tipoAviao" ? (
              <fieldset>
                <legend>{label}</legend>

                <div className="flex flex-wrap gap-x-6 gap-y-3 mt-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="A Combustão"
                      {...register(nome, {
                        required: "Campo obrigatório",
                      })}
                      className="accent-amber-500"
                    />
                    A Combustão
                  </label>

                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="A Jato"
                      {...register(nome, {
                        required: "Campo obrigatório",
                      })}
                      className="accent-amber-500"
                    />
                    A Jato
                  </label>
                </div>
              </fieldset>
            ) : (
              <>
                <label htmlFor={nome}>{label}</label>

                {nome === "descricao" ? (
                  <textarea
                    id={nome}
                    {...register(nome, {
                      required: "Campo obrigatório",
                    })}
                    rows="3"
                    className="mt-2 block w-full rounded-lg bg-neutral-800 border border-white/10 p-3 text-base"
                  />
                ) : (
                  <input
                    id={nome}
                    type={
                      nome === "preco" || nome === "tempo"
                        ? "number"
                        : nome === "imagem"
                          ? "url"
                          : "text"
                    }
                    step={nome === "preco" ? "0.01" : undefined}
                    min={nome === "preco" || nome === "tempo" ? "0" : undefined}
                    {...register(nome, {
                      required: "Campo obrigatório",
                    })}
                    className="mt-2 block w-full rounded-lg bg-neutral-800 border border-white/10 p-3 text-base"
                  />
                )}
              </>
            )}

            {errors[nome] && (
              <span className="text-red-400 text-xs">
                {errors[nome].message}
              </span>
            )}
          </div>
        ))}

        {erroEdicao && (
          <p
            role="alert"
            className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg p-3"
          >
            {" "}
            {erroEdicao}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            disabled={processando}
            className="bg-amber-500 text-black font-semibold rounded-lg px-5 py-3 w-full sm:w-auto"
          >
            {isSubmitting ? "Salvando..." : "Editar passeio"}
          </button>

          <button
            type="button"
            disabled={processando}
            onClick={() => reset()}
            className="border border-white/20 rounded-lg px-5 py-3 w-full sm:w-auto"
          >
            Restaurar
          </button>
        </div>
        <button
          type="button"
          disabled={processando}
          onClick={fecharModal}
          className="w-full sm:w-auto sm:mr-3 border border-neutral-600 text-white px-4 py-3 sm:py-2 rounded-lg hover:bg-neutral-800 transition-colors"
        >
          Cancelar
        </button>
        <button
          type="button"
          disabled={processando}
          onClick={excluirPasseio}
          className="w-full sm:w-auto bg-red-700 hover:bg-red-800 text-white font-semibold rounded-lg px-5 py-3 transition-colors disabled:opacity-50"
        >
          {excluindo? "Excluindo..." : "Excluir passeio"}
        </button>
      </form>
    </div>
  );
}
