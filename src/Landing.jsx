import { useState } from 'react'
import { Link } from 'react-router'

import Header from './components/Header'


function Landing() {
    const [destinoAtual, setDestinoAtual] = useState(0)

    function proximoDestino() {
        setDestinoAtual((atual) =>
            (atual + 1) % destinos.length
        )
    }

    function destinoAnterior() {
        setDestinoAtual((atual) =>
            (atual - 1 + destinos.length) % destinos.length
        )
    }

    
    const destinos = [
    {
        regiao: 'Ásia • Japão',
        nome: 'Monte Fuji',
        descricao: 'Descubra as paisagens incríveis da terra do sol nascente.',
        imagem: '/img/montifugi.jpg'
    },
    {
        regiao: 'Europa • Grécia',
        nome: 'Santorini',
        descricao: 'Sobrevoe as belas ilhas e o mar azul da Grécia.',
        imagem: '/img/caveira.jpg'
    },
    {
        regiao: 'Europa • Suíça',
        nome: 'Alpes Suíços',
        descricao: 'Explore montanhas e lagos em cenários extraordinários.',
        imagem: '/img/cavernas.jpg'
    },
    {
        regiao: 'Ásia • Maldivas',
        nome: 'Maldivas',
        descricao: 'Contemple águas cristalinas e ilhas paradisíacas.',
        imagem: '/img/estatua.jpg'
    },
    {
        regiao: 'Europa • França',
        nome: 'Paris',
        descricao: 'Conheça a cidade luz e seus monumentos históricos.',
        imagem: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600&q=85'
    }
    ]
    const pilotos = [
    {
        nome: 'Piloto 1',
        descricao: 'Piloto profissional',
        imagem: '/img/piloto.jpg'
    },
    {
        nome: 'Piloto 2',
        descricao: 'Piloto profissional',
        imagem: '/img/kira2.jpg'
    },
    {
        nome: 'Piloto 3',
        descricao: 'Piloto profissional',
        imagem: '/img/anime.jpg'
    },
    {
        nome: 'Piloto 4',
        descricao: 'Piloto profissional',
        imagem: '/img/gato.jpg'
    }
    ]
    const avioes = [
    '7d49568634fc11019c44d1f14a159e3a.jpg',
    'amarelo.jpg',
    'azul.jpg',
    'acullllllllll.jpg',
    'aviao.jpg',
    'azulescuro.jpg'
    ]


 
    return (
    
        <div className="bg-black text-white min-h-screen">
        <Header />

            <main>

                <section
                    className="min-h-[420px] md:min-h-[500px] flex items-center justify-center text-center px-4 sm:px-6 py-12 bg-cover bg-center"
                    style={{
                        backgroundImage: "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600')"
                    }}
                >

                    <div className="text-white max-w-3xl flex flex-col items-center justify-center">

                        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold">

                            Voe sobre os lugares mais famosos

                            <span className="text-yellow-600">
                                {' '}ao som da sua música
                            </span>

                        </h1>

                        <p className="text-gray-200 mt-4 mb-6">

                            Passeios de avião fáceis de agendar. Escolha o local turístico,
                            o piloto e o avião. Sem complicação e sem preço absurdo.

                        </p>

                        <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 sm:gap-4 w-full sm:w-auto">

                            <Link to="/comprar"
                                className="bg-yellow-600 text-black px-4 py-3 sm:py-2 rounded-md hover:bg-yellow-700 text-center"
                            >
                                Comprar passeio
                            </Link>

                            <a
                                href="#destinos"
                                className="bg-white text-black px-4 py-3 sm:py-2 rounded-md hover:bg-gray-200 text-center"
                            >
                                Ver destinos
                            </a>

                        </div>

                    </div>

                </section>

                <section
                    id="pilotos"
                    className="md:min-h-[500px] flex items-center justify-center text-center px-4 sm:px-6 py-12 md:py-16"
                >

                    <div className="text-white max-w-6xl flex flex-col items-center justify-center">

                        <h2 className="text-xl md:text-2xl font-bold">

                            Conheça nossos
                            <span className="text-yellow-600"> Pilotos</span>

                        </h2>

                        <p className="text-gray-200 mt-4 mb-6">

                            Profissionais experientes que levam você com segurança.

                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 w-full">

                            {pilotos.map((piloto, index) => (

                                <div
                                    key={index}
                                    className="p-4 bg-gray-900 rounded-lg hover:bg-yellow-800 hover:scale-105 transition-transform duration-300"
                                >

                                    <img
                                        className="w-full h-48 object-cover rounded-2xl"
                                        src={piloto.imagem}
                                        alt={piloto.nome}
                                    />

                                    <h3 className="mt-3 font-bold">
                                        {piloto.nome}
                                    </h3>

                                    <p>
                                        {piloto.descricao}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </div>

                </section>

                <section
                    id="destinos"
                    className="gap-8 py-10 md:py-12 px-4 sm:px-6"
                >

                    <div>

                        <h2 className="text-xl md:text-2xl font-bold text-center">

                            Conheça nossos
                            <span className="text-yellow-600"> Destinos</span>

                        </h2>

                        <p className="text-gray-200 mt-4 mb-6 text-center">

                            Descubra lugares incríveis e veja o mundo de uma nova perspectiva.

                        </p>

                    </div>

                  

                    <div className="relative w-full max-w-6xl mx-auto">

               

                        <div className="relative h-72 sm:h-80 md:h-[450px] overflow-hidden rounded-xl border border-yellow-600">

                            <img
                                key={destinoAtual}
                                src={destinos[destinoAtual].imagem}
                                alt={destinos[destinoAtual].nome}
                                className="absolute block w-full h-full object-cover top-0 left-0"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent">
                            </div>

                            <div className="absolute bottom-12 md:bottom-10 left-14 right-14 md:left-14 md:right-auto">

                                <span className="text-yellow-500 font-semibold uppercase tracking-widest text-xs sm:text-sm">

                                    {destinos[destinoAtual].regiao}

                                </span>

                                <h3 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mt-2">

                                    {destinos[destinoAtual].nome}

                                </h3>

                                <p className="text-gray-200 mt-2 text-sm sm:text-base line-clamp-3 sm:line-clamp-none">

                                    {destinos[destinoAtual].descricao}

                                </p>

                            </div>

                        </div>

                        <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 gap-3">

                            {destinos.map((destino, index) => (

                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => setDestinoAtual(index)}
                                    aria-label={`Ir para ${destino.nome}`}
                                    className={`w-3 h-3 rounded-full transition-all ${destinoAtual === index
                                            ? 'bg-yellow-500'
                                            : 'bg-white/50 hover:bg-white'
                                        }`}
                                />

                            ))}

                        </div>

                        <button
                            type="button"
                            onClick={destinoAnterior}
                            aria-label="Destino anterior"
                            className="absolute top-0 left-0 z-30 flex items-center justify-center h-full px-2 sm:px-4 cursor-pointer group"
                        >

                            <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 border border-yellow-500 text-yellow-500 group-hover:bg-yellow-500 group-hover:text-black transition">

                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >

                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="m15 19-7-7 7-7"
                                    />

                                </svg>

                            </span>

                        </button>

                        <button
                            type="button"
                            onClick={proximoDestino}
                            aria-label="Próximo destino"
                            className="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-2 sm:px-4 cursor-pointer group"
                        >

                            <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 border border-yellow-500 text-yellow-500 group-hover:bg-yellow-500 group-hover:text-black transition">

                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >

                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="m9 5 7 7-7 7"
                                    />

                                </svg>

                            </span>

                        </button>

                    </div>

                </section>

                <section id="frota" className="py-10 md:py-12 px-4 sm:px-6">

                    <div>

                        <h2 className="text-xl md:text-2xl font-bold text-center">

                            Conheça nossos
                            <span className="text-yellow-600"> Aviões</span>

                        </h2>

                        <p className="text-center text-white mt-4">

                            Descubra a excelência em voos com nossos aviões de última geração.

                        </p>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6 max-w-6xl mx-auto">

                        {avioes.map((aviao, index) => (

                            <img
                                key={index}
                                className="w-full h-48 sm:h-64 object-cover hover:scale-105 transition-transform border rounded-lg border-yellow-500 hover:border-yellow-700"
                                src={`/img/${aviao}`}
                                alt={`Avião ${index + 1}`}
                            />

                        ))}

                    </div>

                </section>


                <section className="px-4 sm:px-6 md:px-12 py-12 md:py-16">

                    <div className="text-center mb-12">

                        <h2 className="text-2xl sm:text-3xl font-bold">

                            Como funciona sua
                            <span className="text-yellow-500"> experiência?</span>

                        </h2>

                        <p className="text-gray-400 text-sm mt-3">

                            Três passos para começar sua aventura.

                        </p>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        <div className="text-center p-6">

                            <div className="text-yellow-500 text-4xl font-bold mb-4">
                                01
                            </div>

                            <h3 className="font-bold text-lg">
                                Escolha seu destino
                            </h3>

                            <p className="text-gray-400 text-sm mt-3">
                                Escolha entre os diversos locais disponíveis.
                            </p>

                        </div>

                        <div className="text-center p-6">

                            <div className="text-yellow-500 text-4xl font-bold mb-4">
                                02
                            </div>

                            <h3 className="font-bold text-lg">
                                Escolha seu avião
                            </h3>

                            <p className="text-gray-400 text-sm mt-3">
                                Conheça as aeronaves disponíveis.
                            </p>

                        </div>

                        <div className="text-center p-6">

                            <div className="text-yellow-500 text-4xl font-bold mb-4">
                                03
                            </div>

                            <h3 className="font-bold text-lg">
                                Agende seu passeio
                            </h3>

                            <p className="text-gray-400 text-sm mt-3">
                                Selecione a data e organize seu agendamento.
                            </p>

                        </div>

                    </div>

                </section>

            </main>

            <footer
                id="contato"
                className="bg-neutral-950 border-t border-yellow-600/30 px-4 sm:px-6 md:px-12 py-10"
            >

                <div className="flex flex-col md:flex-row justify-between gap-8">

                    <div>

                        <img
                            src="/img/Logo minimalista Aviões e Músicas.png"
                            alt="Aviões e Músicas"
                            className="w-40 mb-4"
                        />

                        <p className="text-gray-500 text-sm max-w-sm">

                            Transformando passeios aéreos em experiências inesquecíveis.

                        </p>

                    </div>

                    <div>

                        <h3 className="font-semibold mb-4 text-yellow-500">
                            Navegação
                        </h3>

                        <div className="flex flex-col gap-3 text-gray-400 text-sm">

                            <a href="#destinos" className="hover:text-yellow-500">
                                Destinos
                            </a>

                            <a href="#frota" className="hover:text-yellow-500">
                                Nossa frota
                            </a>

                            <a href="#pilotos" className="hover:text-yellow-500">
                                Pilotos
                            </a>

                            <a href="/comprar" className="hover:text-yellow-500">
                                Comprar Passeio
                            </a>

                        </div>

                    </div>

                </div>

                <div className="border-t border-neutral-800 mt-8 pt-6 text-center">

                    <p className="text-gray-600 text-xs">

                        © 2026 Aviões e Músicas. Todos os direitos reservados.

                    </p>

                </div>

            </footer>

        </div>
    )
}

export default Landing
