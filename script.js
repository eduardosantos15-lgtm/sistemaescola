// Captura o formulário
const formulario = document.getElementById("formulario");

// Verifica se já existe uma lista de avaliações
let avaliacoes = JSON.parse(localStorage.getItem("avaliacoes")) || [];

// Ao enviar o formulário
formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const professor = document.getElementById("professor").value;
    const componente = document.getElementById("componente").value;
    const turma = document.getElementById("turma").value;
    const data = document.getElementById("data").value;
    const tipo = document.getElementById("tipo").value;
    const observacao = document.getElementById("observacao").value;

    // Verifica se já existe avaliação para a mesma turma na mesma data
    const repetida = avaliacoes.find(item =>
        item.turma === turma &&
        item.data === data
    );

    if(repetida){

        const continuar = confirm(
            "⚠️ Atenção!\n\nJá existe uma avaliação cadastrada para esta turma nesta data.\n\nDeseja salvar mesmo assim?"
        );

        if(!continuar){
            return;
        }
    }

    // Cria objeto
    const avaliacao = {

        professor,
        componente,
        turma,
        data,
        tipo,
        observacao

    };

    // Salva
    avaliacoes.push(avaliacao);

    localStorage.setItem(
        "avaliacoes",
        JSON.stringify(avaliacoes)
    );

    alert("✅ Avaliação cadastrada com sucesso!");

    formulario.reset();

});