import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {createBrowserRouter,RouterProvider} from 'react-router';
import App from './App';
import Comprar from './Comprar';
import Cadastro from './Cadastro';
import Login from './Login';
import CadastroUsuario from './CadastroUsuario';
import {AuthProvider} from './context/CadaginContext';
import Carrinho from './components/Carrinho';
import Header from './components/Header';
import {CarrinhoProvider} from './context/CarrinhoContext';
import './index.css';

function PaginaCarrinho(){
    return <div className="min-h-screen bg-[#0a0908] text-white">
        <Header/>
        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            <Carrinho/>
        </main>
    </div>
}
const router=createBrowserRouter([
    {path:'/',element:<App/>},
    {path:'/comprar',element:<Comprar/>},
    {path:'/cadastro',element:<Cadastro/>},
    {path:'/carrinho',element:<PaginaCarrinho/>},
    {path:'/login',element:<Login/>},
    {path:'/cadastro-usuario',element:<CadastroUsuario/>}]);

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthProvider>
        <CarrinhoProvider>
            <RouterProvider router={router}/>
        </CarrinhoProvider>
        </AuthProvider>
    </StrictMode>);
