import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Header from "./components/Header";

export default function Cadastro() {
  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors },
  } = useForm();

  useEffect(() => setFocus("local"), [setFocus]);

  async function cadastrar(dados) {
    try {
      const resposta = await fetch("http://localhost:3000/passeios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...dados,
          preco: Number(dados.preco),
          comentarios: [],
        }),
      });

      if (!resposta.ok) throw Error("Falha ao cadastrar");

      const novo = await resposta.json();

      alert(`Passeio cadastrado! ID: ${novo.id}`);
      reset();
    } catch (e) {
      alert("Não foi possível cadastrar. Verifique o JSON Server.");
    }
  }

  const campos = [
    ["local", "Local do passeio"],
    ["descricao", "Descrição"],
    ["tipoAviao", "Tipo de avião"],
    ["tempo", "Duração (minutos)"],
    ["preco", "Preço (R$)"],
    ["imagem", "URL da imagem"],
  ];

  return (
    <div className="min-h-screen bg-[#0a0908] text-white">
      <Header />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <h1 className="text-2xl sm:text-3xl font-bold mb-3">
          Cadastrar passeio
        </h1>

        <p className="text-neutral-400 mb-8">
          Adicione uma nova experiência ao catálogo.
        </p>

        <form
          onSubmit={handleSubmit(cadastrar)}
          className="rounded-2xl border border-amber-500/20 bg-neutral-900 p-5 sm:p-7 space-y-5"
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
                      min={
                        nome === "preco" || nome === "tempo"
                          ? "0"
                          : undefined
                      }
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

          <div className="flex flex-col sm:flex-row gap-3">
            <button className="bg-amber-500 text-black font-semibold rounded-lg px-5 py-3 w-full sm:w-auto">
              Registrar passeio
            </button>

            <button
              type="button"
              onClick={() => reset()}
              className="border border-white/20 rounded-lg px-5 py-3 w-full sm:w-auto"
            >
              Limpar
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}