
import { Link } from 'react-router-dom'
import './sobreNos.css'

function Sobre() {
    return (
        <main className="pagina_sobre">

            <section className="sobre_banner">
                <div className="sobre_banner_conteudo">
                    <span className="sobre_subtitulo">CONHEÇA A BLOOM</span>

                    <h1>
                        Histórias que fazem
                        <span> florescer </span>
                    </h1>

                    <p>
                        Mais do que uma livraria, um espaço para descobrir
                        novos mundos, cultivar ideias e se apaixonar pela leitura.
                    </p>

                    <Link to="/catalogo" className="sobre_botao">
                        Explorar catálogo
                    </Link>
                </div>
            </section>

            <section className="sobre_apresentacao">
                <div className="sobre_texto">
                    <span className="sobre_subtitulo">NOSSA HISTÓRIA</span>

                    <h2>Um universo de possibilidades em cada página</h2>

                    <p>
                        A Livraria Bloom nasceu da ideia de que os livros
                        são capazes de transformar a maneira como enxergamos
                        o mundo.
                    </p>

                    <p>
                        Acreditamos que cada história oferece uma oportunidade
                        de aprender, imaginar e conhecer novas perspectivas.
                        Por isso, reunimos diferentes gêneros e estilos para
                        que cada leitor encontre uma obra especial.
                    </p>
                </div>

                <div className="sobre_destaque">
                    <span>✿</span>
                    <h3>Livros que florescem em você</h3>
                    <p>
                        Cada leitura é uma nova oportunidade de crescimento,
                        descoberta e inspiração.
                    </p>
                </div>
            </section>

            <section className="sobre_essencia">
                <div className="sobre_titulo_secao">
                    <span className="sobre_subtitulo">O QUE NOS MOVE</span>
                    <h2>Nossa essência</h2>
                    <p>
                        Os princípios que fazem parte da experiência Bloom.
                    </p>
                </div>

                <div className="sobre_cards">
                    <article className="sobre_card">
                        <span>✧</span>
                        <h3>Missão</h3>
                        <p>
                            Aproximar pessoas da leitura, oferecendo um
                            espaço onde diferentes histórias e conhecimentos
                            possam ser descobertos.
                        </p>
                    </article>

                    <article className="sobre_card">
                        <span>❀</span>
                        <h3>Visão</h3>
                        <p>
                            Ser uma referência em experiência literária,
                            incentivando o hábito da leitura e a descoberta
                            de novos autores e universos.
                        </p>
                    </article>

                    <article className="sobre_card">
                        <span>♡</span>
                        <h3>Valores</h3>
                        <p>
                            Valorizar o conhecimento, a criatividade,
                            a diversidade literária e o prazer de aprender.
                        </p>
                    </article>
                </div>
            </section>

            <section className="sobre_convite">
                <span className="sobre_subtitulo">SUA PRÓXIMA HISTÓRIA COMEÇA AQUI</span>

                <h2>Encontre um livro para chamar de seu.</h2>

                <p>
                    Explore nosso catálogo e descubra histórias que podem
                    acompanhar você em cada momento.
                </p>

                <Link to="/catalogo" className="sobre_botao">
                    Conhecer livros
                </Link>
            </section>

        </main>
    )
}

export default Sobre
