import { useState, useEffect } from 'react'
import './Admin.css'

    function Admin({ catalogo = [] }) {
    const [pedidos, setPedidos] = useState([])
    const [secaoAtiva, setSecaoAtiva] = useState('Visão geral')

    useEffect(() => {
        const pedidosSalvos = JSON.parse(
            localStorage.getItem('bloom_pedidos') || '[]'
        )

        setPedidos(pedidosSalvos)
    }, [])

    const pedidosAprovados = pedidos.filter(
        pedido => pedido.status === 'Aprovado'
    )

    const totalLivros = catalogo.length

    const totalPedidos = pedidos.length

    const livrosVendidos = pedidosAprovados.reduce(
        (total, pedido) =>
            total + pedido.itens.reduce(
                (soma, item) => soma + item.quantidade,
                0
            ),
        0
    )

    const faturamento = pedidosAprovados.reduce(
        (total, pedido) => total + pedido.total,
        0
    )

    return (
        <main className="pagina_admin">

            <aside className="admin_sidebar">

                <div className="admin_logo">
                    <h2>Bloom</h2>
                    <p>Painel administrativo</p>
                </div>
            <nav className="admin_menu">
                <button onClick={() => setSecaoAtiva('Visão geral')}>
                     Visão geral
                </button>

                 <button onClick={() => setSecaoAtiva('Livros')}>
                      Livros
                 </button>

                 <button onClick={() => setSecaoAtiva('Clientes')}>
                     Clientes
                 </button>
            </nav>

            </aside>

            {secaoAtiva === 'Livros' && (
    <section className="admin_secao">
        <h2>Livros cadastrados</h2>

        {catalogo.length === 0 ? (
            <p>Nenhum livro encontrado.</p>
        ) : (
            <div className="admin_lista_livros">
                {catalogo.map(livro => (
                    <article className="admin_livro" key={livro.id}>
                        <img
                            src={livro.capa}
                            alt={livro.titulo}
                        />

                        <div>
                            <strong>{livro.titulo}</strong>
                            <p>{livro.autor}</p>
                            <small>
                                {Number(livro.preco).toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'BRL'
                                })}
                            </small>
                        </div>
                    </article>
                ))}
            </div>
        )}
    </section>
)}

            <section className="admin_conteudo">

            {secaoAtiva === 'Clientes' && (
            <section className="admin_secao">
            <h2>Clientes cadastrados</h2>

            <p>
                A lista de clientes será exibida aqui
                quando os dados do cadastro estiverem conectados.
            </p>
            </section>
                )}

            {secaoAtiva === 'Visão geral' && (
                <header className="admin_topo">
                    <div>
                        <h1>{secaoAtiva}</h1>
                        <p>
                    {secaoAtiva === 'Visão geral'
                    ? 'Bem-vindo à administração da Livraria Bloom.'
                     : `Gerenciamento de ${secaoAtiva.toLowerCase()} da livraria.`}
                        </p>
                    </div>
                </header>
                )}

                {secaoAtiva === 'Visão geral' &&(
               <section className="admin_indicadores">

                <article className="admin_card">
                <h3>Total de livros</h3>
                <strong>{totalLivros}</strong>

                </article>

                <article className="admin_card">
                <h3>Pedidos recebidos</h3>
                 <strong>{totalPedidos}</strong>

                </article>

                <article className="admin_card">
                <h3>Livros vendidos</h3>
                 <strong>{livrosVendidos}</strong>

                </article>

                 <article className="admin_card">
                 <h3>Faturamento acumulado</h3>
                 <strong>

                 {faturamento.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'

                     })}

                </strong>

             </article>

             <article className='admin_card'>
                        <h3>Usuários online</h3>
                        <strong>-</strong>
                    </article>

                    <article className='admin_card'>
                        <h3>Visitantes hoje</h3>
                        <strong>-</strong>
                    </article>

                     <article className='admin_card'>
                        <h3>Visitantes nesta semana</h3>
                        <strong>-</strong>
                    </article>

                     <article className='admin_card'>
                        <h3>Visitantes neste mês</h3>
                        <strong>-</strong>
                    </article>

                </section>
                )}

                {secaoAtiva === 'Visão geral' && (
                <section className="admin_secao">
                <h2>Atividade recente</h2>

                 {pedidos.length === 0 ? (
                <p>Nenhum pedido realizado até o momento.</p>
                ) : (
                     <div className="admin_atividades">
                     {[...pedidos].reverse().slice(0, 5).map(pedido => (
                    <article className="admin_atividade" key={pedido.id}>
                    <div>
                        <strong>Pedido #{pedido.id}</strong>
                        <p>{pedido.cliente}</p>
                        <small>{pedido.data}</small>
                    </div>

                    <strong>
                        {pedido.total.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                        })}
                    </strong>
                </article>
            ))}
        </div>
    )}
</section>
                )}

            </section>

        </main>
    )

}

export default Admin
