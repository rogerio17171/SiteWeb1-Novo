document.addEventListener("DOMContentLoaded", function() {

    const botaoTema = document.getElementById("toggleTema");
    const contador = document.getElementById("contadorCarrinho");
    const botaoCarrinho = document.getElementById("botaoCarrinho");

    let totalItens = 0;

    // MODO ESCURO
    if(localStorage.getItem("modo-invertido") === "true"){
        document.body.classList.add("modo-invertido");
        botaoTema.textContent = "☀️";
    }

    botaoTema.addEventListener("click", function() {
        document.body.classList.toggle("modo-invertido");

        const ativo = document.body.classList.contains("modo-invertido");
        botaoTema.textContent = ativo ? "☀️" : "🌙";

        localStorage.setItem("modo-invertido", ativo);
    });

    // CARRINHO
    document.querySelectorAll(".btn-add").forEach(botao => {
        botao.addEventListener("click", () => {
            totalItens++;
            contador.innerText = totalItens;
        });
    });

    document.querySelectorAll(".btn-remove").forEach(botao => {
        botao.addEventListener("click", () => {
            if (totalItens > 0) {
                totalItens--;
                contador.innerText = totalItens;
            }
        });
    });

    botaoCarrinho.addEventListener("click", () => {
        alert(`Você tem ${totalItens} item(s) no carrinho!`);
    });

});

// ACESSIBILIDADE

let tamanhoFonte = 16;

function aumentarFonte() {
    tamanhoFonte += 2;
    document.body.style.fontSize = tamanhoFonte + "px";
}

function diminuirFonte() {
    tamanhoFonte -= 2;
    document.body.style.fontSize = tamanhoFonte + "px";
}

function toggleContraste() {
    document.body.classList.toggle("alto-contraste");
}

function lerPagina() {
    let texto = document.body.innerText;
    let fala = new SpeechSynthesisUtterance(texto);
    fala.lang = "pt-BR";
    speechSynthesis.speak(fala);
}

// MODAIS
function abrirModal(id) {
    document.getElementById(id).style.display = "flex";
}

function fecharModal(id) {
    document.getElementById(id).style.display = "none";
}