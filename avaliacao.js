import { supabase } from './supabase.js'

// Elementos da página
const estrelas = document.querySelectorAll("#estrelas button");
const mensagem = document.getElementById("mensagem-avaliacao");
const mediaNotas = document.getElementById("media-notas");
const totalAvaliacoes = document.getElementById("total-avaliacoes");

// Identificador deste jogo
const jogo = "elden-ring";

// Guardar a nota escolhida
let notaEscolhida = 0;

// Identificar ou criar um leitor anônimo
async function garantirLeitor() {

    const { data: sessao, error: erroSessao } =
        await supabase.auth.getSession();

    if (erroSessao) {
        throw erroSessao;
    }

    if (sessao.session?.user) {
        return sessao.session.user;
    }

    const { data, error } =
        await supabase.auth.signInAnonymously();

    if (error) {
        throw error;
    }

    return data.user;
}

// Carregar avaliações
async function carregarAvaliacoes() {

    const { data, error } = await supabase
        .from('avaliacoes')
        .select('nota')
        .eq('jogo', jogo);

    if (error) {
        console.error("Erro ao carregar avaliações:", error.message);
        return;
    }

    if (data.length === 0) {
        mediaNotas.textContent = "--";
        totalAvaliacoes.textContent = "0 avaliações";
        return;
    }

    const soma = data.reduce((total, avaliacao) => {
        return total + avaliacao.nota;
    }, 0);

    const media = soma / data.length;

    mediaNotas.textContent = (media / 2).toFixed(1);
    totalAvaliacoes.textContent =
        data.length + (data.length === 1 ? " avaliação" : " avaliações");
}

// Selecionar estrelas
estrelas.forEach(function(estrela) {

    estrela.addEventListener("click", async function() {

        notaEscolhida = Number(estrela.dataset.nota);

        estrelas.forEach(function(item) {
            const nota = Number(item.dataset.nota);

            item.classList.toggle("selecionada", nota <= notaEscolhida);
        });

        mensagem.textContent =
            "Enviando sua avaliação: " + notaEscolhida + " estrelas...";

        // Converter estrelas para nota de 0 a 10
        const notaBanco = notaEscolhida * 2;

        // Identificar visitante
let leitor;

try {
    leitor = await garantirLeitor();
} catch (erro) {
    console.error("Erro ao identificar leitor:", erro);
    mensagem.textContent = "Não foi possível identificar o leitor.";
    return;
}

        // Salvar avaliação
        const { error } = await supabase
            .from('avaliacoes')
            .insert({
                jogo: jogo,
                nota: notaBanco,
                leitor_id: leitor.id
            });

        if (error) {
            if (error.code === "23505") {
                mensagem.textContent =
                    "Você já avaliou este jogo!";
            } else {
                console.error(error);
                mensagem.textContent =
                    "Erro ao salvar sua avaliação.";
            }
            return;
        }

        mensagem.textContent = "Sua avaliação foi registrada!";

        await carregarAvaliacoes();
    });

});
// Buscar a avaliação que este leitor já fez
async function buscarMinhaAvaliacao() {

   let leitor;

try {
    leitor = await garantirLeitor();
} catch (erro) {
    console.error("Erro ao identificar leitor:", erro);
    return;
}

    const { data, error } = await supabase
        .from('avaliacoes')
        .select('nota')
        .eq('jogo', jogo)
        .eq('leitor_id', leitor.id)
        .maybeSingle();

    if (error) {
        console.error("Erro ao buscar sua avaliação:", error.message);
        return;
    }

    if (data) {

        notaEscolhida = data.nota / 2;

        estrelas.forEach(function(estrela) {

            const nota = Number(estrela.dataset.nota);

            estrela.classList.toggle(
                "selecionada",
                nota <= notaEscolhida
            );

        });

        mensagem.textContent =
            "Sua avaliação: " + notaEscolhida + " estrelas.";

    }
}

// Carregar média ao abrir a página
carregarAvaliacoes();
buscarMinhaAvaliacao();