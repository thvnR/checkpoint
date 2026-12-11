import { supabase } from '../supabase.js'

// Autenticação anônima
const { data: usuario, error: erroAuth } =
    await supabase.auth.signInAnonymously()

if (erroAuth) {
    console.error("Erro na autenticação:", erroAuth.message)
} else {
    console.log("Leitor autenticado:", usuario.user.id)

    // Buscar avaliações no banco
    const { data, error } = await supabase
        .from('avaliacoes')
        .select('*')

    if (error) {
        console.error("Erro ao buscar avaliações:", error.message)
    } else {
        console.log("Avaliações encontradas:", data)
    }
}