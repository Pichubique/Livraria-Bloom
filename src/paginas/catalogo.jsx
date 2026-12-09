import {useState} from 'react'
import './catalogo.css'



function obterGenerosUnicos(livro) {
    const generos = livro.generos?.length
        ? livro.generos
        : [livro.genero];

    const equivalencias = {
        'fc': 'Ficção Científica',
        'ficcao cientifica': 'Ficção Científica'
    };

    const resultado = generos
        .filter(Boolean)
        .map(genero => {
            const chave = genero
                .trim()
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '');

            return equivalencias[chave] || genero.trim();
        });

    return [...new Set(resultado)];
}


function Catalogo({livros = [], adicionarAoCarrinho}){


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
         : livros.filter(livro =>
        obterGenerosUnicos(livro).includes(generoSelecionado)
        )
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

                 {generos.map(genero =>(
                    <label key={genero} className='filtro_checkbox'>
                        <input type="checkbox"
                        checked={generoSelecionado === genero}
                        onChange={() => setGeneroSelecionado(
                            generoSelecionado === genero ? 'Todos': genero
                        )} 

                        />

                        <span>{genero}</span>
                    </label>
                 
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

                           <div className="lista_generos">
                            {obterGenerosUnicos(livro).map(genero => (
                             <span className="genero" key={`${livro.id}-${genero}`}>
                                {genero}
                             </span>
                                ))}
                            </div>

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