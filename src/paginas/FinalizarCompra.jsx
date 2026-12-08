
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { calculoTotal } from '../componentes/funcCarrinho'
import './FinalizarCompra.css'

function FinalizarCompra({ carrinho, setCarrinho }) {

    const navigate = useNavigate()

    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [pagamento, setPagamento] = useState('Pix')
    const [numeroCartao, setNumeroCartao] = useState('')
    const [validade, setValidade] = useState('')
    const [cvv, setCvv] = useState('')
    const [pedidoFinalizado, setPedidoFinalizado] = useState(null)

    const total = calculoTotal(carrinho)

    function finalizarPedido(e) {
        e.preventDefault()

        const numeroPedido = Date.now()

        const novoPedido = {
            id: numeroPedido,
            cliente: nome,
            email: email,
            itens: carrinho,
            total: total,
            pagamento: pagamento,
            status: 'Aprovado',
            data: new Date().toLocaleString('pt-BR')
        }

        const pedidosSalvos = JSON.parse(
            localStorage.getItem('bloom_pedidos') || '[]'
        )

        localStorage.setItem(
            'bloom_pedidos',
            JSON.stringify([...pedidosSalvos, novoPedido])
        )

        setCarrinho([])
        setPedidoFinalizado(novoPedido)
    }

    if (pedidoFinalizado) {
        return (
            <main className="paginaPagamento">
                <section className="pagamentoSucesso">
                    <span>✿</span>
                    <h1>Pedido confirmado!</h1>

                    <p>
                        Sua compra foi aprovada!.
                    </p>

                    <p>
                        Pedido nº {pedidoFinalizado.id}
                    </p>

                    <button onClick={() => navigate('/')}>
                        Voltar para a loja
                    </button>
                </section>
            </main>
        )
    }

    if (carrinho.length === 0) {
        return (
            <main className="paginaPagamento">
                <section className="pagamentoSucesso">
                    <h2>Não há itens para finalizar.</h2>
                    <button onClick={() => navigate('/catalogo')}>
                        Explorar catálogo
                    </button>
                </section>
            </main>
        )
    }

    return (
        <main className="paginaPagamento">

            <h1>Finalizar compra</h1>
            <p className="subtituloPagamento">
                Falta pouco para sua próxima leitura!
            </p>

            <form onSubmit={finalizarPedido}>

                <section className="blocoPagamento">
                    <h2>1. Seus dados</h2>

                    <label>Nome completo</label>
                    <input
                        type="text"
                        value={nome}
                        onChange={e => setNome(e.target.value)}
                        placeholder="Digite seu nome"
                        required
                    />

                    <label>E-mail</label>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="seuemail@exemplo.com"
                        required
                    />
                </section>

                <section className="blocoPagamento">
                    <h2>2. Forma de pagamento</h2>

                    <div className="opcoesPagamento">

                        {['Pix', 'Cartão de crédito', 'Cartão de débito', 'Boleto'].map(opcao => (
                            <label
                                className={`opcaoPagamento ${pagamento === opcao ? 'selecionado' : ''}`}
                                key={opcao}
                            >
                                <input
                                    type="radio"
                                    name="pagamento"
                                    value={opcao}
                                    checked={pagamento === opcao}
                                    onChange={e => setPagamento(e.target.value)}
                                />
                                {opcao}
                            </label>
                        ))}

                    </div>

                    {(pagamento === 'Cartão de crédito' ||
                      pagamento === 'Cartão de débito') && (

                        <div className="dadosCartao">
                            <p>
                                Dados fictícios para simulação. Não utilize
                                informações de cartões reais.
                            </p>

                            <label>Número do cartão</label>
                            <input
                                type="text"
                                value={numeroCartao}
                                onChange={e => setNumeroCartao(e.target.value)}
                                placeholder="0000 0000 0000 0000"
                                maxLength="19"
                                required
                            />

                            <label>Validade</label>
                            <input
                                type="text"
                                value={validade}
                                onChange={e => setValidade(e.target.value)}
                                placeholder="MM/AA"
                                maxLength="5"
                                required
                            />

                            <label>CVV</label>
                            <input
                                type="text"
                                value={cvv}
                                onChange={e => setCvv(e.target.value)}
                                placeholder="000"
                                maxLength="4"
                                required
                            />
                        </div>
                    )}

                    {pagamento === 'Boleto' && (
                        <p className="avisoPagamento">
                            Um boleto demonstrativo será gerado após
                            a confirmação do pedido.
                        </p>
                    )}

                </section>

                <section className="blocoPagamento resumoFinal">
                    <h2>3. Resumo da compra</h2>

                    {carrinho.map(item => (
                        <div className="itemResumo" key={item.id}>
                            <span>
                                {item.nome} × {item.quantidade}
                            </span>

                            <strong>
                                R$ {(item.preco * item.quantidade).toFixed(2)}
                            </strong>
                        </div>
                    ))}

                    <div className="totalFinal">
                        <span>Total</span>
                        <strong>R$ {total.toFixed(2)}</strong>
                    </div>

                    <button type="submit" className="confirmarPagamento">
                        Confirmar pedido simulado
                    </button>

                    <small>
                        Ambiente demonstrativo. Nenhuma cobrança será realizada.
                    </small>
                </section>

            </form>
        </main>
    )
}

export default FinalizarCompra
