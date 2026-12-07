import {useState} from 'react'
import './catalogo.css'

<<<<<<< HEAD

function Catalogo({livros = []}){
=======
function Catalogo({livros = [], adicionarAoCarrinho}){
>>>>>>> 5fe79ba (Pagina carrinho(incompleta) pagina admin(superIncompleta) botão de adicionar remover e esvaziar carrinho)

    const [generoSelecionado, setGeneroSelecionado] = useState('Todos')

    const generos = [
        'Todos',
        'Suspense',
        'Romance',
        'Fantasia',
        'Ficção Científica',
        'Terror',
        'Mistério',
        'Aventura',
        'Biografia'
    ]

    const livrosFiltrados = generoSelecionado === 'Todos'
    ? livros
    : livros.filter(livro => livro.generos?.includes(generoSelecionado) ||
    livro.genero === generoSelecionado)

    return(
        <main className='pagina_catalogo'>

            <section className='cabecalho_catalogo'>
                <h1>Nosso Catálogo</h1>

                <p>Explore nossa coleção e explore
                   sua proxima História favorita
                </p>
            </section>

           

                <section className='conteudo_catalogo'>

                <aside className='filtros_catalogo'>

                <h2>Gêneros</h2>

                <div className='lista_filtros'>

                 {generos.map(genero => (
                 <button
                    key={genero}
                    className={generoSelecionado === genero ? 'filtro_ativo' : ''}
                    onClick={() => setGeneroSelecionado(genero)}
                >
                    {genero}
                </button>
            ))}

        </div>

         </aside>


                <div className='livros_catalogo'>

                    {livrosFiltrados.map((livro) =>(
                        <div className='livroCard' key={livro.id}>

                            <div className='capaLivro'>
                                {livro.capa ?(
                                    <img 
                                    src={livro.capa}
                                    alt={livro.titulo} 
                                    />
                                ) : (
                                    <p>Capa indisponível</p>
                                )}
                            
                            </div>
                            <h3>{livro.titulo}</h3>

                            <p className='autor'>{livro.autor}</p>

                            <p className='genero'>
                                {livro.generos?.join('•') || livro.genero}
                            </p>

                            <p className='preco'>R$ {livro.preco.toFixed(2).replace('.',',')}</p>
                            <button
                                className="adicionarCarrinho"   
                                onClick={() => adicionarAoCarrinho(livro)}
                            >
                                    Adicionar ao carrinho
                            </button>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    )
}

export default Catalogo