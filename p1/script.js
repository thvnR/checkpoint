let pesquisa = document.getElementById("pesquisa");
let mensagem = document.getElementById("mensagem");
let jogos = document.querySelectorAll(".card-jogo");
let limpar = document.getElementById("limpar");

pesquisa.addEventListener("input", function() {
    let encontrados = 0;
    let texto = pesquisa.value.toLowerCase();

    jogos.forEach(function(cartao) {

        let nomeJogo = cartao.querySelector("h3").textContent.toLowerCase();

        if (nomeJogo.includes(texto)) {

            cartao.style.display = "";
            encontrados++;
        } else {

            cartao.style.display = "none";

        }
limpar.addEventListener("click", function() {

    pesquisa.value = "";

    jogos.forEach(function(cartao) {
        cartao.style.display = "";
    });

    mensagem.style.display = "none";

});
    });
if (encontrados === 0) {
    mensagem.style.display = "block";
} else {
    mensagem.style.display = "none";
}
});

