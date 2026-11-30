import './home.css'

function Home({livros = [] }){
    return(
        <main className="home">
            <section className="banner_home">
            <div className="banner_conteudo">
                <h1>Encontre sua proxima História favorita</h1>

                <p>
                    Descubra novos mundos, explore histórias incríveis
                     e encontre livros que florecem em você.
                </p>

                <button>Explorar catálogo</button>
            </div>

            </section>

            <section className="destaques_home">
            <div className="titulo_destaques">
                <h2>livro em destaque</h2>

                <p>
                    Hitórias selecionadas especialmente para você
                </p>

            </div>

            <div className="lista_destaques">
                {livros.slice(0,30).map((livro) =>(
                    <div className='livroCard' key={livro.id}>
                        <div className='capaLivro'>

                            {livro.capa ? (
                                <img src={livro.capa} alt={livro.titulo}/>
                            ) : (
                                <p>Capa indisponivel</p>
                            )}
                        </div>

                       <h3>{livro.titulo}</h3>

                        <p className='autor'>{livro.autor}</p>

                        <p className='genero'>{livro.genero}</p>

                        <p className='preco'>
                            
                           R$ {livro.preco.toFixed(2).replace('.',',')}

                        </p>

                        </div>
                ))}

            </div>

            </section>

            <section className="sobre_home">
                <div className="sobre_conteudo">
                    <h2>Mais do que livros, novas experiências</h2>

                    <p>
                        a livraria bloom nasceu da paixão pela leitura e a vontade
                        de conectar pessoas a histórias capazes de transformar,
                        inspirar e emocionar.
                    </p>
                </div>


            </section>
        </main>
    )
}

export default Home