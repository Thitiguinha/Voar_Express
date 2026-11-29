import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useNavigate } from 'react-router'
import Header from './components/Header'
import { useAuth } from './context/CadaginContext'

const inputClasse = 'mt-2 block w-full rounded-lg bg-neutral-800 border border-white/10 p-3 text-base'

export default function CadastroUsuario() {
    const { usuario, registrar } = useAuth()
    const navigate = useNavigate()
    const [mensagem, setMensagem] = useState({ texto: '', ok: false })
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm()

    if (usuario) return <Navigate to="/" replace />

    async function enviar(dados) {
        setMensagem({ texto: '', ok: false })
        try {
            await registrar({ nome: dados.nome.trim(), email: dados.email.trim(), senha: dados.senha })
            setMensagem({ texto: 'Cadastro realizado! Redirecionando para o login...', ok: true })
            setTimeout(() => navigate('/login'), 1200)
        } catch (e) {
            const erroConhecido = e.message === 'E-mail já cadastrado'
            setMensagem({
                texto: erroConhecido ? e.message : 'Não foi possível conectar à API. Rode: npm run server',
                ok: false,
            })
        }
    }

    return (
        <div className="min-h-screen bg-[#0a0908] text-white">
            <Header />
            <main className="max-w-md mx-auto px-4 sm:px-6 py-8 sm:py-12">
                <h1 className="text-2xl sm:text-3xl font-bold mb-3">Crie sua conta</h1>
                <p className="text-neutral-400 mb-8">Comece a voar com a gente.</p>

                <form onSubmit={handleSubmit(enviar)} className="rounded-2xl border border-amber-500/20 bg-neutral-900 p-5 sm:p-7 space-y-5">
                    <label className="block text-sm">
                        Nome
                        <input type="text" placeholder="Seu nome" {...register('nome', { required: 'Campo obrigatório' })} className={inputClasse} />
                        {errors.nome && <span className="text-red-400 text-xs">{errors.nome.message}</span>}
                    </label>

                    <label className="block text-sm">
                        E-mail
                        <input type="email" placeholder="voce@email.com" {...register('email', { required: 'Campo obrigatório' })} className={inputClasse} />
                        {errors.email && <span className="text-red-400 text-xs">{errors.email.message}</span>}
                    </label>

                    <label className="block text-sm">
                        Senha
                        <input
                            type="password"
                            placeholder="Mínimo 4 caracteres"
                            {...register('senha', { required: 'Campo obrigatório', minLength: { value: 4, message: 'Mínimo de 4 caracteres' } })}
                            className={inputClasse}
                        />
                        {errors.senha && <span className="text-red-400 text-xs">{errors.senha.message}</span>}
                    </label>

                    {mensagem.texto && (
                        <p className={`text-sm ${mensagem.ok ? 'text-green-400' : 'text-red-400'}`}>{mensagem.texto}</p>
                    )}

                    <button disabled={isSubmitting} className="w-full bg-amber-500 text-black font-semibold rounded-lg px-5 py-3 disabled:opacity-60">
                        {isSubmitting ? 'Cadastrando...' : 'Criar conta'}
                    </button>

                    <p className="text-center text-sm text-neutral-400">
                        Já tem conta? <Link to="/login" className="text-amber-400 hover:underline">Entrar</Link>
                    </p>
                </form>
            </main>
        </div>
    )
}
