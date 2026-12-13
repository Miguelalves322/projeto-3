// Mensagem automática assim que a página carrega
console.log("Página carregada com sucesso! A consola está pronta.");

// Função 1: Escreve dentro de um elemento HTML usando o seu ID
function mostrarNaPagina() {
    let mensagem = "Olá! Este texto foi inserido via JavaScript usando innerHTML.";
    document.getElementById("zona-resultado").innerHTML = mensagem;
}

// Função 2: Abre um pop-up de aviso no navegador
function mostrarAlerta() {
    window.alert("Isto é uma saída de dados através de um alerta!");
}

// Função 3: Abre uma caixa de confirmação (OK / Cancelar) e mostra a escolha
function pedirConfirmacao() {
    let resposta = window.confirm("Desejas confirmar esta ação?");
    let caixaTexto = document.getElementById("resultado-confirm");

    if (resposta == true) {
        caixaTexto.innerHTML = "Clicaste em OK! (Retornou: true)";
        console.log("Confirm: O utilizador clicou em OK (true)");
    } else {
        caixaTexto.innerHTML = "Clicaste em Cancelar! (Retornou: false)";
        console.log("Confirm: O utilizador clicou em Cancelar (false)");
    }
}

// Função 4: Demonstra os vários tipos de saída na consola
function testarConsola() {
    let aluno = "Grupo 1";
    let nota = 20;

    console.log("Mensagem normal (log): Olá, " + aluno + "!");
    console.info("Informação (info): A nota prevista é " + nota + ".");
    console.warn("Aviso (warn): Atenção, isto é apenas um teste de aviso.");
    console.error("Erro (error): Exemplo de como aparece um erro na consola.");
    
    // Também é possível mostrar dados em formato de tabela
    console.table([
        { Método: "innerHTML", OndeAparece: "Na página web" },
        { Método: "alert()", OndeAparece: "Numa janela pop-up" },
        { Método: "confirm()", OndeAparece: "Janela OK / Cancelar" },
        { Método: "console.log()", OndeAparece: "Na consola (F12)" }
    ]);
}
