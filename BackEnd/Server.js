
const express = require('express');
const cors = require('cors');
const pool = require('./DataBase');

const app = express();

app.use(cors());
app.use(express.json());

// Rota principal
app.get('/', (req, res) => {
    res.send('Backend da Livraria Bloom funcionando!');
});

// Teste de conexão com PostgreSQL
app.get('/teste-banco', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT NOW()');

        res.json({
            mensagem: 'Conexão com PostgreSQL funcionando!',
            horario: resultado.rows[0]
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            erro: 'Falha ao conectar com o banco de dados.'
        });
    }
});

// CONSULTAR LIVROS CADASTRADOS

app.get('/livros', async (req, res) =>{
    try{
        const resultado = await pool.query(
            `SELECT livro.*,
            categoria.nome AS categoria
            from livro
            join categoria
            ON livro.ID_CATEGORIA = categoria.ID_CATEGORIA
            ORDER BY livro.ID_LIVRO`
        )
        res.json(resultado.rows)
    } catch(erro){
        console.error(erro)

        res.status(500).json({
            erro: 'Erro ao consultar os livros'
        })
    }
})

const PORTA = 3001;

app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`);
});
