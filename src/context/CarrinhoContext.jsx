import {createContext, useContext, useMemo, useState, useEffect} from 'react';
import {numeroPreco} from '../utils/passeios';

const Contexto = createContext(null);

export function CarrinhoProvider({children}) {
    const [carrinho,setCarrinho] = useState(() => {
        const dados = localStorage.getItem('carrinho');
        return dados?JSON.parse(dados):[];

            });
    function limparCarrinho() {
    setCarrinho([]);
}

    function atualizarProduto(produtoAtualizado) {
    setCarrinho(atual => atual.map(p => {
        if (String(p.id) === String(produtoAtualizado.id)) {
            return {
                ...p,
                ...produtoAtualizado,
                quantidade: p.quantidade
            }
        } else {
            return p
        }
    }))
}

    useEffect(()=> {
        localStorage.setItem("carrinho", JSON.stringify(carrinho));
    }, [carrinho])
    function adicionarProduto(produto) {
        setCarrinho(atual => {
        const existe = atual.find(p => String(p.id) === String(produto.id));
        return existe 
        ? atual.map(p => String(p.id) === String(produto.id) 
        ? {...p, ...produto, quantidade:p.quantidade+1} 
        : p) 
        : [...atual,{...produto,quantidade:1}];
        });
    }
    function removerProduto(id) {setCarrinho(atual=>atual.filter(p=>String(p.id)!==String(id)));}
    function reduzirProduto(id) {
        setCarrinho(atual=> atual.flatMap(p=>String(p.id)!==String(id)?[p]:p.quantidade<=1?[]:[{...p,quantidade:p.quantidade-1}]));}
        const total = carrinho.reduce((acumulador,p)=>acumulador+p.quantidade*numeroPreco(p.preco),0);
        const quantidade = carrinho.reduce((s,p)=>s+p.quantidade,0);
        const value=useMemo(()=>({carrinho,adicionarProduto,removerProduto,reduzirProduto, atualizarProduto,limparCarrinho, total,quantidade}),[carrinho,total,quantidade]);
        return <Contexto.Provider value={value}>{children}</Contexto.Provider>;
}
export function useCarrinho(){
    const valor=useContext(Contexto);
    if(!valor)throw new Error('CarrinhoProvider ausente');return valor;}
