import './Admin.css'

function Admin() {

    return (
        <main className="pagina_admin">

            <aside className="admin_sidebar">

                <div className="admin_logo">
                    <h2>Bloom</h2>
                    <p>Painel administrativo</p>
                </div>

                <nav className="admin_menu">
                    <button>Visão geral</button>
                    <button>Livros</button>
                    <button>Pedidos</button>
                    <button>Clientes</button>
                </nav>

            </aside>

            <section className="admin_conteudo">

                <header className="admin_topo">
                    <div>
                        <h1>Visão geral</h1>
                        <p>Bem-vindo à administração da Livraria Bloom.</p>
                    </div>
                </header>

                <section className="admin_indicadores">

                    <article className="admin_card">
                        <h3>Visitantes hoje</h3>
                        <strong>—</strong>
                    </article>

                    <article className="admin_card">
                        <h3>Livros vendidos hoje</h3>
                        <strong>—</strong>
                    </article>

                    <article className="admin_card">
                        <h3>Faturamento acumulado</h3>
                        <strong>R$ —</strong>
                    </article>

                    <article className="admin_card">
                        <h3>Total de livros</h3>
                        <strong>—</strong>
                    </article>

                    <article className="admin_card">
                        <h3>Pedidos recebidos</h3>
                        <strong>—</strong>
                    </article>

                    <article className="admin_card">
                        <h3>Clientes cadastrados</h3>
                        <strong>—</strong>
                    </article>

                </section>

                <section className="admin_secao">
                    <h2>Atividade recente</h2>
                    <p>Os pedidos e as atividades recentes aparecerão aqui.</p>
                </section>

            </section>

        </main>
    )

}

export default Admin
