
import {
    removerProduto,
    aumentarQuantidade,
    calculoTotal
} from '../componentes/funcCarrinho'

import './Carrinho.css'

function Carrinho({ carrinho, setCarrinho }) {

    function diminuir(id) {
        setCarrinho(atual => removerProduto(atual, id))
    }

    function aumentar(id) {
        setCarrinho(atual => aumentarQuantidade(atual, id))
    }

    function limparCarrinho() {
        setCarrinho([])
    }

    return (
        <main className='paginaCarrinho'>
            <h1>Meu Carrinho</h1>

            <p className='subtituloCarrinho'>
                Confira os livros que você escolheu
            </p>

            {carrinho.length === 0 ? (
                <div className='carrinhoVazio'>
                    <h2>Seu carrinho está vazio</h2>
                    <p>Que tal encontrar a sua próxima leitura?</p>
                </div>
            ) : (
                <div className='conteudoCarrinho'>

                    <section className='itensCarrinho'>

                        {carrinho.map(item => (
                            <article className='itemCarrinho' key={item.id}>

                                <img
                                    src={item.capa}
                                    alt={item.nome}
                                    className="capaCarrinho"
                                />

                                <div className='informacoesLivro'>
                                    <h3>{item.nome}</h3>
                                    <p>
                                        R$ {Number(item.preco).toFixed(2)}
                                    </p>
                                </div>

                                <div className='controleQuantidade'>
                                    <button onClick={() => diminuir(item.id)}>
                                        -
                                    </button>

                                    <span>{item.quantidade}</span>

                                    <button onClick={() => aumentar(item.id)}>
                                        +
                                    </button>
                                </div>

                                <strong>
                                    R$ {(item.preco * item.quantidade).toFixed(2)}
                                </strong>

                            </article>
                        ))}

                        <button
                            className='limparCarrinho'
                            onClick={limparCarrinho}
                        >
                            Esvaziar Carrinho
                        </button>

                    </section>

                    <aside className='resumoCarrinho'>
                        <h2>Resumo do Pedido</h2>

                        <div className='linhaResumo'>
                            <span>Quantidade de Livros</span>
                            <span>
                                {carrinho.reduce(
                                    (total, item) => total + item.quantidade, 0
                                )}
                            </span>
                        </div>

                        <div className='totalCarrinho'>
                            <span>Total</span>
                            <strong>
                                R$ {calculoTotal(carrinho).toFixed(2)}
                            </strong>
                        </div>

                        <button
                     className='finalizarCompra'
                     onClick={() => window.location.href = '/finalizar-compra'}
                        >

                            Finalizar Compra

                        </button>
                    </aside>

                </div>
            )}
        </main>
    )
}

export default Carrinho
