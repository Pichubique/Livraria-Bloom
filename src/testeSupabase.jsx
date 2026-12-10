
import { useEffect } from 'react'
import { supabase } from './supabase'

function TesteSupabase() {
  useEffect(() => {
    async function testarConexao() {
      const { data, error } = await supabase
        .from('livro')
        .select('*')
        .limit(1)

      if (error) {
        console.error('Erro no Supabase:', error.message)
      } else {
        console.log('Conexão com Supabase funcionando!', data)
      }
    }

    testarConexao()
  }, [])

  return null
}

export default TesteSupabase
