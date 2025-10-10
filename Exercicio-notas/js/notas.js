// seleciona o negocio que é de submit no formulario com id dados
document.querySelector("#dados").addEventListener("submit",function(e){
    e.preventDefault();
    
    if(document.querySelector('#disciplina').value === '0'){
        alert('Selecione uma materia válida');
        document.querySelector('#disciplina').focus();
        return;
    }


   //pegando os valores digitados dos cps (transforma em numero para poder calcular)
    const cp1= Number(document.querySelector("#ckp01").value);
    const cp2= Number(document.querySelector("#ckp02").value);
    const cp3= Number(document.querySelector("#ckp03").value);

    const notasCP=[cp1,cp2,cp3]; // cria um array com as tres notas
    notasCP.sort((a,b) => b-a); //ordena do maior para o menor
    const maioresNotas= notasCP.slice(0,2); //pega as duas primeiras notas (que sao as maiores)

    const MediaCP=((maioresNotas[0]+maioresNotas[1])/2)*0.4;

    //pegando os valores digitados dos sprints e da gs (transforma em numero para poder calcular)
    const sprint1=Number(document.querySelector("#sprint01").value);
    const sprint2=Number(document.querySelector("#sprint02").value);
    const GS=Number(document.querySelector("#globalSolution").value);

    const MediaSprint=((sprint1+sprint2)/2)*0.6;

    const MediaSemestral=((MediaCP+MediaSprint)*0.4)+(GS*0.6)

    //criando a linha da tabela
    const tr = document.createElement('tr');

    // os campos que estao no html
    const camposHTML = [
    document.querySelector("#nomeAluno"),
    document.querySelector("#disciplina"),
    document.querySelector("#ckp01"),
    document.querySelector("#ckp02"),
    document.querySelector("#sprint01"),
    document.querySelector("#sprint02"),
    document.querySelector("#globalSolution"),
];
    //para cada campo adiciona uma celula(td) com o valor digitano la linha da coluna (tr)
    camposHTML.forEach(campo => {
        const td=document.createElement("td");
        td.textContent=campo.value;
        tr.appendChild(td);
    });
        

    //criando um array com as medias e adicionando na tabela
    const valoresCalculados=[MediaCP.toFixed(1), MediaSprint.toFixed(1), MediaSemestral.toFixed(1)];
    valoresCalculados.forEach(valor =>{
        const td=document.createElement("td");
        td.textContent=valor;
        tr.appendChild(td);
    });

    //adiciona a linha na tabela tbody
    document.querySelector("tbody").appendChild(tr);
     //Limpar o formulário
    this.reset();   

})