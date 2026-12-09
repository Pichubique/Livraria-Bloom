import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Cadastro.css'

function Cadastro({ onCadastroConcluido, modo = 'cadastro' }) {
  const navegar = useNavigate()
  const modoLogin = modo === 'login'
  const [dados, setDados] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: ''
  })
  
  const [novaSenha, setNovaSenha] = useState('')
  const [mostrarRecuperacao, setMostrarRecuperacao] = useState(false)
  const [mensagem, setMensagem] = useState('')

  function atualizarCampo(evento) {
    const { name, value } = evento.target
    setDados(atual => ({ ...atual, [name]: value }))
    setMensagem('')
  }

  function enviarFormulario(evento) {
    evento.preventDefault()

    let contas = []

    try {
      contas = JSON.parse(localStorage.getItem('bloom_contas') || '[]')
      if (!Array.isArray(contas)) {
        contas = []
      }
    } catch {
      contas = []
    }

    if (modoLogin) {
      const emailDigitado = dados.email.trim().toLowerCase()
      const conta = contas.find(
        item => String(item.email).trim().toLowerCase() === emailDigitado
      )

      if (!conta) {
        setMensagem('Nenhuma conta foi encontrada com este e-mail. Crie uma conta ou confira o e-mail digitado.')
        return
      }

      if (conta.senha !== dados.senha) {
        setMensagem('A senha está incorreta. Verifique se você digitou a mesma senha usada no cadastro.')
        return
      }

      onCadastroConcluido(conta.nome)
      navegar('/')
      return
    }

    if (dados.senha !== dados.confirmarSenha) {
      setMensagem('As senhas não conferem. Verifique os campos e tente novamente.')
      return
    }

    const emailDigitado = dados.email.trim().toLowerCase()
    const emailJaCadastrado = contas.some(
      conta => String(conta.email).trim().toLowerCase() === emailDigitado
    )

    if (emailJaCadastrado) {
      setMensagem('Já existe uma conta com este e-mail. Faça login para continuar.')
      return
    }

    contas.push({
      nome: dados.nome.trim(),
      email: dados.email.trim(),
      senha: dados.senha
    })

    localStorage.setItem('bloom_contas', JSON.stringify(contas))
    onCadastroConcluido(dados.nome.trim())
    navegar('/')
  }

  function redefinirSenha(evento) {
    evento?.preventDefault()

    if (novaSenha.length < 8) {
      setMensagem('A nova senha deve ter pelo menos 8 caracteres.')
      return
    }

    let contas = []

    try {
      contas = JSON.parse(localStorage.getItem('bloom_contas') || '[]')
      if (!Array.isArray(contas)) {
        contas = []
      }
    } catch {
      contas = []
    }

    const emailDigitado = dados.email.trim().toLowerCase()
    const indiceConta = contas.findIndex(
      conta => String(conta.email).trim().toLowerCase() === emailDigitado
    )

    if (indiceConta === -1) {
      setMensagem('Nenhuma conta foi encontrada com este e-mail.')
      return
    }

    contas[indiceConta].senha = novaSenha
    localStorage.setItem('bloom_contas', JSON.stringify(contas))
    setNovaSenha('')
    setMostrarRecuperacao(false)
    setMensagem('Senha redefinida com sucesso. Agora você já pode entrar.')
  }

  return (
    <section className="pagina_cadastro">
      <div className="cadastro_apresentacao">
        <span className="cadastro_selo">
          {modoLogin ? 'Que bom ver você novamente' : 'Um novo capítulo começa aqui'}
        </span>
        <h1>{modoLogin ? 'Entre na sua conta' : 'Faça parte da Bloom'}</h1>
        <p>
          {modoLogin
            ? 'Acesse sua conta e continue descobrindo novas histórias.'
            : 'Crie sua conta e deixe a próxima história encontrar você.'}
        </p>
        <div className="cadastro_detalhe" aria-hidden="true">
          <span></span>
          <span>Histórias para florescer</span>
        </div>
      </div>

      <form className="cadastro_formulario" onSubmit={enviarFormulario}>
        <div className="cadastro_formulario_titulo">
          <p className="cadastro_etiqueta">
            {modoLogin ? 'ACESSO À BLOOM' : 'BOAS-VINDAS À BLOOM'}
          </p>
          <h2>{modoLogin ? 'Entrar' : 'Crie sua conta'}</h2>
          <p>{modoLogin ? 'Use seu e-mail e senha cadastrados.' : 'Preencha seus dados para começar.'}</p>
        </div>

        {!modoLogin && (
          <>
            <label htmlFor="cadastro-nome">Nome completo</label>
            <input
              id="cadastro-nome"
              name="nome"
              type="text"
              autoComplete="name"
              placeholder="Como podemos chamar você?"
              value={dados.nome}
              onChange={atualizarCampo}
              required
            />
          </>
        )}

        <label htmlFor="cadastro-email">E-mail</label>
        <input
          id="cadastro-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          value={dados.email}
          onChange={atualizarCampo}
          required
        />

        <div className="cadastro_campos_senha">
          <div>
            <label htmlFor="cadastro-senha">Senha</label>
            <input
              id="cadastro-senha"
              name="senha"
              type="password"
              autoComplete={modoLogin ? 'current-password' : 'new-password'}
              placeholder={modoLogin ? 'Digite sua senha' : 'Mínimo de 8 caracteres'}
              minLength={8}
              value={dados.senha}
              onChange={atualizarCampo}
              required
            />
          </div>

          {!modoLogin && (
            <div>
              <label htmlFor="cadastro-confirmar-senha">Confirme sua senha</label>
              <input
                id="cadastro-confirmar-senha"
                name="confirmarSenha"
                type="password"
                autoComplete="new-password"
                placeholder="Digite a senha novamente"
                minLength={8}
                value={dados.confirmarSenha}
                onChange={atualizarCampo}
                required
              />
            </div>
          )}
        </div>

        {mensagem && (
          <p className="cadastro_mensagem" role="status">
            {mensagem}
          </p>
        )}

        <button className="cadastro_botao" type="submit">
          {modoLogin ? 'Entrar na minha conta' : 'Criar minha conta'}
        </button>

        {modoLogin && (
          <button
            type="button"
            className="cadastro_recuperar"
            onClick={() => {
              setMostrarRecuperacao(atual => !atual)
              setMensagem('')
            }}
          >
            Esqueci minha senha
          </button>
        )}

        {modoLogin && mostrarRecuperacao && (
          <div className="cadastro_recuperacao">
            <label htmlFor="cadastro-nova-senha">Nova senha</label>
            <input
              id="cadastro-nova-senha"
              type="password"
              minLength={8}
              placeholder="Digite a nova senha"
              value={novaSenha}
              onChange={evento => setNovaSenha(evento.target.value)}
              required
            />
            <button
              type="button"
              className="cadastro_recuperar_botao"
              onClick={redefinirSenha}
            >
              Redefinir senha
            </button>
          </div>
        )}

        <p className="cadastro_login">
          {modoLogin ? 'Ainda não tem uma conta?' : 'Já tem uma conta?'}{' '}
          <Link to={modoLogin ? '/cadastro' : '/login'}>
            {modoLogin ? 'Criar conta' : 'Entrar'}
          </Link>
        </p>
        <Link className="cadastro_voltar" to="/">
          Voltar para a página inicial
        </Link>
      </form>
    </section>
  )
}

export default Cadastro
