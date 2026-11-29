import { useEffect, useState, useRef, useCallback } from "react";
import { useCarrinho } from "./context/CarrinhoContext";
import Header from "./components/Header";
import CardPasseios from "./components/CardPasseios";
import Carrinho from "./components/Carrinho";
import ModalEdicao from "./components/ModalEdicao";
import AvaliacoesModal from "./components/AvaliacoesModal";

export default function Comprar() {
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [passeios, setPasseios] = useState([]);
  const [busca, setBusca] = useState("");
  const [tipo, setTipo] = useState("Todos");
  const [modoEdit, setModoEdit] = useState(false)
  const { adicionarProduto, removerProduto, atualizarProduto } = useCarrinho();
  const [passeioSelecionado, setPasseioSelecionado] = useState(null)
  const [passeioDetalhe, setPasseioDetalhe] = useState(null)
  const controllerRef = useRef(null)

  function alternarModoEdit(){
    setModoEdit(atual => !atual)
  }

  function editarPasseio(passeio){
    setPasseioSelecionado(passeio)
    console.log("Passeio selecionado", passeio)
  }

  const buscarPasseios = useCallback(async(signal) => {
    console.count("Executando buscarPasseios");
    setErro("")
    setCarregando(true)
    try {
      const resposta = await fetch ("http://localhost:3000/passeios", {signal});
      if (!resposta.ok) {
        throw new Error ("Erro ao buscar os passeios, verifique o servidor");
      }
      const dados = await resposta.json();
      console.table(dados);
      if(!signal.aborted)
        setPasseios(dados);
    } catch (erro) {
      if(erro.name !== "AbortError" && !signal.aborted){
        console.error(erro)
        setErro("Não foi possível concluir a busca, verifique a situação do servidor");       
      }
    } finally {
      if(!signal.aborted){
        setCarregando(false);
      }
    }
    
    
    
  }, [])
  
  const tentarNovamente = useCallback(() => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller; 
    buscarPasseios(controller.signal);
  }, [buscarPasseios]);
  
  useEffect(() => {
    tentarNovamente();
    return () => {
      controllerRef.current?.abort();
      };
    }, [tentarNovamente]);

   
  const tipos = [
    "Todos",
    ...new Set(passeios.map((p) => p.tipoAviao).filter(Boolean)),
  ];

  const passeiosFiltrados = passeios.filter(
    (p) =>{
      const correspondeTipo = tipo === "Todos" || p.tipoAviao === tipo
      const correspondeBusca = `${p.local || p.nome || ""} ${p.descricao || "" }`.toLowerCase()
      .includes(busca.toLowerCase());
      return correspondeTipo && correspondeBusca;
    }
  );
      
  function atualizarPasseio(passeioAtualizado){
    setPasseios(atual => atual.map(p => {
      if(String(p.id) === String(passeioAtualizado.id)){
        return passeioAtualizado
      } else {
        return p
      }
    })) 
    atualizarProduto(passeioAtualizado)
  } 

  function removerPasseio(id){
    setPasseios(atual => atual.filter(p => String(p.id) !== String(id)))
    removerProduto(id)
  }
  

  return (
    <div className="min-h-screen bg-[#0a0908] text-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-8 md:space-y-12">
        <section className="rounded-2xl border border-amber-500/20 bg-gradient-to-r from-[#1c160c] via-[#3a2810] to-[#1c160c] p-6 sm:p-8 md:p-12">
          <p className="text-amber-400 uppercase tracking-[.2em] text-sm mb-3">
            Aviões e Músicas
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold">
            Seu voo, <span className="text-amber-400">sua trilha sonora.</span>
          </h1>
          <p className="text-neutral-300 mt-4 max-w-xl">
            Escolha um destino, adicione seus passeios ao carrinho e prepare-se
            para uma experiência inesquecível.
          </p>
        </section>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_330px] gap-8 items-start">
          <section>
            <div className="flex flex-col sm:flex-row gap-3 mb-7">
              <input
                aria-label="Buscar passeios"
                placeholder="Buscar destinos ou experiências..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="flex-1 min-w-0 bg-neutral-900 border border-white/15 rounded-lg p-3 text-base outline-amber-400"
              />
              <select
                aria-label="Filtrar por avião"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
                className="w-full sm:w-auto bg-neutral-900 border border-white/15 rounded-lg p-3 text-base"
              >
                {tipos.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-3 mb-6 sm:grid sm:grid-rows-1 sm:grid-cols-2">
            <h2 className="text-xl sm:text-2xl font-semibold sm:mb-6 flex sm:mt-6">
              Passeios disponíveis
            </h2>
            {carregando && (<p className="text-gray-600 font-medium">Carregando Nossos Passeios!!</p>)}
            <button
        onClick={alternarModoEdit}
        className="border border-amber-500 text-amber-400 px-4 py-2 rounded-lg hover:bg-amber-500/10 transition-colors">{ !modoEdit ? "Alternar para o modo Edição": "Alternar para o modo Compras"}
    </button>
        </div>
    
  {!carregando && erro && (<div>
    <p className = "text-red-600 font-bold"> {erro}</p>
    <button onClick ={tentarNovamente} className="bg-amber-600 text-white px-4 py-2 rounded">Tentar Novamente</button>
  </div>)}

  {!erro && !carregando && passeiosFiltrados.length === 0 && (<p className = "text-gray-400 font-medium"> {passeios.length === 0 
  ? "Nenhum passeio cadastrado" 
  : "Nenhum passeio encontrado para sua pesquisa"}
  </p>)}

  {!erro && !carregando && passeiosFiltrados.length > 0 && (<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">{passeiosFiltrados.map(p => (<CardPasseios key = {p.id} passeio = {p} onReservar={adicionarProduto} modoEdit={modoEdit} onEditar={editarPasseio} onAbrirAvaliacoes={setPasseioDetalhe}/>))}</div>)}
          </section>
          <aside className="lg:sticky lg:top-28 min-w-0">
            <Carrinho compacto />
          </aside>
          {passeioSelecionado && (
    <ModalEdicao
        passeio={passeioSelecionado}
        fecharModal={() => setPasseioSelecionado(null)}
        atualizarPasseio={atualizarPasseio}
        removerPasseio={removerPasseio}
    />
)}
        </div>
      </main>
      {passeioDetalhe && (
        <AvaliacoesModal
          passeio={passeioDetalhe}
          onFechar={() => setPasseioDetalhe(null)}
          onAtualizar={(atualizado) => {
            atualizarPasseio(atualizado);
            setPasseioDetalhe(atualizado);
          }}
          onReservar={adicionarProduto}
        />
      )}
    </div>
  );
}
  


