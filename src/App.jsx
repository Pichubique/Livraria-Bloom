import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Home from './paginas/home'
import Catalogo from './paginas/catalogo'
import Admin from './paginas/admin'
import Carrinho from './paginas/Carrinho'
import Cadastro from './paginas/cadastro'
import Sobre from './paginas/sobreNos'
import FinalizarCompra from './paginas/FinalizarCompra'
import {
  carregarCarrinho,
  salvarCarrinho,
  adicionarProduto,
  removerProduto,
  aumentarQuantidade,
  calculoTotal,
  esvaziarCarrinho
} from './componentes/funcCarrinho'


// Códigos de idiomas da Open Library para o MyMemory
const codigosTraducao = {
  jpn: 'ja',
  chi: 'zh-CN',
  kor: 'ko',
  por: 'pt',
  spa: 'es',
  fre: 'fr',
  ger: 'de',
  ita: 'it',
  rus: 'ru',
  ara: 'ar',
  dut: 'nl',
  swe: 'sv',
  pol: 'pl',
  tur: 'tr',
  hin: 'hi',
  vie: 'vi',
  tha: 'th'
}

// Traduz o título para inglês

async function traduzirTitulo(titulo, idiomas = []) {

  // Identifica o idioma original
  let idiomaOriginal = idiomas.find(
    idioma => codigosTraducao[idioma]
  )

  if (/[\u3040-\u30ff\u3400-\u9fff]/.test(titulo)) {
  idiomaOriginal = 'jpn'
}

  console.log('Título:', titulo)
  console.log('Idiomas encontrados:', idiomas)
  console.log('Idioma identificado:', idiomaOriginal)

  // Se não reconhecer o idioma, mantém o original
  if (!idiomaOriginal) {
    return titulo
  }

  try {
    const parametros = new URLSearchParams({
      q: titulo,
      langpair: `${codigosTraducao[idiomaOriginal]}|en`
    })

    const resposta = await fetch(
      `https://api.mymemory.translated.net/get?${parametros}`
    )

    if (!resposta.ok) {
      return titulo
    }

    const dados = await resposta.json()


    if (dados.responseStatus !== 200) {
      return titulo
    }

    return dados.responseData?.translatedText || titulo

  } catch (error) {
    console.error('Erro ao traduzir título:', error)
    return titulo
  }
}

function App() {
 
  

  const [livros,setLivros] = useState([])
  const [carregando,setCarregando] = useState(true)
  const [erro,setErro] = useState(false)
  const [quantidadeVisivel, setQuantidadeVisivel] = useState(20)
  const [catalogo, setCatalogo] = useState([])
  const [carrinho, setCarrinho] = useState(carregarCarrinho)
  const [mostrarCarrinho, setMostrarCarrinho] = useState(false)
  const [termoBusca, setTermoBusca] = useState('')
  const [paginaAtual, setPaginaAtual] = useState(1)
   const [nomeUsuario, setNomeUsuario] = useState(
    () => localStorage.getItem('bloom_usuario') || ''
  )

  function concluirCadastro(nome){
    localStorage.setItem('bloom_usuario', nome)
    setNomeUsuario(nome)
  }

 function sairDaConta(){
    localStorage.removeItem('bloom_usuario')
    setNomeUsuario('')
    navegar('/')
  }
  useEffect(() => {

  const catalogoSalvo = localStorage.getItem('bloom_catalogoV2')

  if (catalogoSalvo) {

  async function atualizarCatalogoSalvo() {

    const livrosSalvos = JSON.parse(catalogoSalvo)

    const livrosAtualizados = await Promise.all(
      livrosSalvos.map(async livro => {

        const tituloOriginal = livro.tituloOriginal || livro.titulo

        const tituloJapones = /[\u3040-\u30ff\u3400-\u9fff]/.test(tituloOriginal)

        if (!tituloJapones) {
          return livro
        }

        const tituloTraduzido = await traduzirTitulo(
          tituloOriginal,
          livro.idiomas || []
        )

        return {
          ...livro,
          titulo: tituloTraduzido
        }
      })
    )

    setCatalogo(livrosAtualizados)
    setLivros(livrosAtualizados.slice(0, 30))

    localStorage.setItem(
      'bloom_catalogoV2',
      JSON.stringify(livrosAtualizados)
    )

    setCarregando(false)
  }

  atualizarCatalogoSalvo()

  return
}

  async function buscarCatalogo() {

    try {

      const generos = [
        { nome: 'Suspense', assunto: 'thriller' },
        { nome: 'Romance', assunto: 'romance' },
        { nome: 'Fantasia', assunto: 'fantasy'},
        { nome: 'Ficção Cientifica', assunto: 'science_fiction'},
        { nome: 'Terror', assunto: 'horror'},
        { nome: 'Mistério', assunto: 'mystery'},
        { nome: 'Aventura', assunto: 'adventure'},
        { nome: 'Biografia', assunto: 'biografy'}
      ]

      const resultados = await Promise.all(

        generos.map(async genero => {

          const parametros = new URLSearchParams({
            q: `subject:${genero.assunto}`,
            sort: 'random',
            limit: '50',
            fields: 'key,title,author_name,cover_i,publisher,language,subject'
          })

          const resposta = await fetch(
            `https://openlibrary.org/search.json?${parametros}`
          )

          if (!resposta.ok) {
            throw new Error('Erro ao buscar livros')
          }

          const dados = await resposta.json()

          console.log('Gênero pesquisado:', genero.nome)
console.log('Assuntos recebidos:', dados.docs?.[0]?.subject)

          return Promise.all(
  (dados.docs || [])
    .filter(livro => livro.cover_i)
    .map(async livro => ({
      id: livro.key,

      titulo: await traduzirTitulo(
        livro.title,
        livro.language || []
      ),

      tituloOriginal: livro.title,
      idiomas: livro.language || [],

      autor: livro.author_name?.join(', ') || 'Autor desconhecido',

      capa: `https://covers.openlibrary.org/b/id/${livro.cover_i}-M.jpg`,

      editora: livro.publisher?.[0] || 'Não informada',

      genero: genero.nome,

      temas: livro.subject || [],

      preco: 67.69
    }))
)

        })

      )
      const todosLivros = resultados.flat()
      console.log('Exemplo de livro recebido:', todosLivros[0])


      console.log('Quantidade por gênero:')

      generos.forEach(genero => {
      console.log(
      genero.nome,
      todosLivros.filter(livro => livro.genero === genero.nome).length
  )
})
      // Evita livros repetido

   
// Evita livros repetidos e combina seus gêneros e assuntos
    const mapaLivros = new Map()

    todosLivros.forEach(livro => {

    const existente = mapaLivros.get(livro.id)

    if (!existente) {

    mapaLivros.set(livro.id, {
      ...livro,
      generos: [livro.genero],
      temas: livro.temas || []
    })

    } else {

    existente.generos = [
      ...new Set([...existente.generos, livro.genero])
    ]

    existente.temas = [
      ...new Set([
        ...existente.temas,
        ...(livro.temas || [])
      ])
    ]

  }

})

    const livrosUnicos = Array.from(mapaLivros.values())

    console.log(
    'Livros com múltiplos gêneros:',
    livrosUnicos.filter(livro => livro.generos.length > 1)
)


// Identifica gêneros adicionais pelos assuntos da Open Library
  const regrasGeneros = {
  'Suspense': ['thriller', 'suspense'],
  'Romance': ['romance', 'love stories'],
  'Fantasia': ['fantasy'],
  'Ficção Científica': ['science fiction', 'sci-fi'],
  'Terror': ['horror'],
  'Mistério': ['mystery', 'detective fiction'],
  'Aventura': ['adventure'],
  'Biografia': ['biography', 'biographies', 'autobiography', 'memoir']
}

// Analisa os assuntos de cada livro
  livrosUnicos.forEach(livro => {

  const assuntos = (livro.temas || [])
    .join(' ')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

  Object.entries(regrasGeneros).forEach(([genero, palavras]) => {

    const encontrou = palavras.some(palavra =>
      assuntos.includes(palavra)
    )

    if (encontrou && !livro.generos.includes(genero)) {
      livro.generos.push(genero)
    }

  })

})


    // Mistura os livros de diferentes gêneros
    const livrosMisturados = [...livrosUnicos]

    for (let i = livrosMisturados.length - 1; i > 0; i--) {
  const indiceAleatorio = Math.floor(Math.random() * (i + 1))

  const temporario = livrosMisturados[i]

  livrosMisturados[i] = livrosMisturados[indiceAleatorio]
  livrosMisturados[indiceAleatorio] = temporario

}

 const catalogoFinal = livrosMisturados.slice(0, 120)

 setCatalogo(catalogoFinal)
 setLivros(catalogoFinal.slice(0, 30))

 localStorage.setItem('bloom_catalogoV2', JSON.stringify(catalogoFinal))

      setErro(livrosUnicos.length === 0)

    } catch (error) {

      console.error('Erro ao carregar catálogo:', error)
      setErro(true)

    } finally {

      setCarregando(false)

    }

  }

  buscarCatalogo()

}, [])

  useEffect(() => {
  salvarCarrinho(carrinho)
}, [carrinho])

function carregarMais() {

 setQuantidadeVisivel(atual => atual + 10)

}

const catalogoFiltrado = catalogo.filter(livro => {
    const termo = termoBusca.toLowerCase().trim()

    return (
        livro.titulo?.toLowerCase().includes(termo) ||
        livro.autor?.toLowerCase().includes(termo) ||
        livro.editora?.toLowerCase().includes(termo)
    )
})

const livrosPorPagina = 30

const totalPaginas = Math.ceil(catalogoFiltrado.length / livrosPorPagina)

console.log('Total de livros:', catalogo.length)
console.log('Total de páginas:', totalPaginas)

const indiceInicial = (paginaAtual - 1) * livrosPorPagina

const livrosDaPagina = catalogoFiltrado.slice(
   indiceInicial,
   indiceInicial + livrosPorPagina
)

function mudarPagina(numero){
  setPaginaAtual(numero)
}
 

// FUNÇÕES DO CARRINHO

function adicionarAoCarrinho(livro) {
  setCarrinho(atual => adicionarProduto(atual, livro))
}

function aumentarItem(id) {
  setCarrinho(atual => aumentarQuantidade(atual, id))
}

function diminuirItem(id) {
  setCarrinho(atual => removerProduto(atual, id))
}

function limparCarrinho() {
  setCarrinho(esvaziarCarrinho())
}


// CÁLCULOS DO CARRINHO

const totalCarrinho = calculoTotal(carrinho)

const quantidadeCarrinho = carrinho.reduce(
  (total, item) => total + item.quantidade,
  0
)

  return(
    <>
    <header className='cabecalho'>

      <div className='cabecalho_conteudo'>

      <div className='logo'>
        <img src= "Emblema de Íris sobre Livro Aberto - Copia.png" alt='logo Bloom'/>
        


        <div className='logo_texto'>
          <h1>Bloom</h1> 
          <p>livros que florecem em você</p>
        </div>
      </div>

      {/* navegação */}

     <nav className='menu'>
  <Link to="/">Início</Link>
  <Link to="/catalogo">Catálogo</Link>
  <Link to="/sobre">Sobre nós</Link>
  </nav>

     {/* pesquisa */}

     <div className='pesquisa'>
      <span>⌕</span>

      <input type="text"
       placeholder='Buscar por titulo/autor(a) ou editora...'
       value={termoBusca}
       onChange={(e) => setTermoBusca(e.target.value)}
       />
     </div>

     {/* ações do usuario */}

     <div className='acoes_usuario'>
       {nomeUsuario ? (
      <div className='usuario_logado_container'>
        <span className='usuario_logado'>♙ Olá, {nomeUsuario}</span>
        <button className='botao_sair' type='button' onClick={sairDaConta}>Sair</button>
      </div>
    ) : (
      <div className='acoes_desconectado'>
        <Link to="/cadastro"> Criar conta</Link>
        <Link to="/login"> | Login</Link>
      </div>
    )}

    <span className='separador'></span>

   <Link to="/carrinho" className="botaoCarrinho">
    🛒
    <span>{carrinho.reduce((total, item) => total + item.quantidade, 0)}</span>
    </Link>
    

  </div>

  </div>

  </header>
  {mostrarCarrinho && (
  <div className="painelCarrinho">

    <h2>Meu carrinho</h2>

    <button onClick={() => setMostrarCarrinho(false)}>
      Fechar
    </button>

    {carrinho.length === 0 ? (
      <p>Seu carrinho está vazio.</p>
    ) : (

      <>
        <ul id="listaCarrinho">

          {carrinho.map(item => (
            <li key={item.id}>

              <span>
                {item.nome} x{item.quantidade}
              </span>

              <span>
                R$ {(item.preco * item.quantidade)
                  .toFixed(2)
                  .replace('.', ',')}
              </span>

              <button onClick={() => aumentarItem(item.id)}>
                +
              </button>

              <button onClick={() => diminuirItem(item.id)}>
                -
              </button>

            </li>
          ))}

        </ul>

        <h3>
          Total: R$ {totalCarrinho.toFixed(2).replace('.', ',')}
        </h3>

        <button onClick={limparCarrinho}>
          Esvaziar carrinho
        </button>
      </>

    )}

  </div>
)}
    <main>
        
  <Routes>

    <Route
      path="/"
      element={
        <Home
          livros={livrosDaPagina}
          paginaAtual={paginaAtual}
          totalPaginas={totalPaginas}
          mudarPagina={mudarPagina}
          adicionarAoCarrinho={adicionarAoCarrinho}
        />
      }
    />

    <Route
      path="/catalogo"
      element={
        <Catalogo
          livros={catalogoFiltrado}
          adicionarAoCarrinho={adicionarAoCarrinho}
        />
      }
    />

  <Route
    path="/admin"
    element={
        <Admin
        catalogo={catalogo}
        />
    }
    />

    <Route
    path='/carrinho'
    element={<Carrinho
    carrinho={carrinho}
    setCarrinho={setCarrinho}/>}
    />

    <Route
    path='/cadastro'
    element={<Cadastro  onCadastroConcluido={concluirCadastro}/> }/>

    <Route
    path='/login'
    element={<Cadastro onCadastroConcluido={concluirCadastro} modo='login'/>}/>

    <Route path='sobre'
    element={<Sobre/>}/>

    <Route
    path="/finalizar-compra"
    element={
        <FinalizarCompra
            carrinho={carrinho}
            setCarrinho={setCarrinho}
        />
      }
        />
    

  </Routes>

  </main>

      <footer>
        <p>© 2026 Bloom - Livraria Virtual</p>
      </footer>

  </>
  )
}
export default App
