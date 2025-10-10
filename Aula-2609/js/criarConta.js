// pegar o formulário, passar um listener para o submit
//cancelar o submit - passar o submit como parâmetro para dentro da função
document.querySelector('#criarConta').addEventListener('submit', function(e){
    // cancelar o evento submit
    e.preventDefault();

    // pegando o tbody ele será o elemento que receberá os dados da form
    const tbody = document.querySelector('#dadosConta');


    if(document.querySelector('#tipoConta').value === '0'){
        alert('Selecione uma conta válidas');
        document.querySelector('#tipoConta').focus();
        return;
    }
    
    const campos = [
        document.querySelector('#usuario'),
        document.querySelector('#senha'),
        document.querySelector('#email'),
        document.querySelector('#dataCadastro'),
        document.querySelector('#tipoConta')
    ];
   
    // Criar uma tr
    const tr = document.createElement('tr');

    // Percorrer o Array para criar uma td para campo
    campos.forEach(campo => {
        // criar um td
        const td = document.createElement('td');

        // id para ver se o campo é data
        if(campo.type === 'date'){
            const dataFormatada = campo.value;
            const data = new Date(dataFormatada + "T12:00:00");
            td.textContent = data.toLocaleDateString('pt-BR');
        }


        //colocar na td o valor digitado
        td.textContent = campo.value;

        //colocar a td na tr
        tr.appendChild(td);
    });

    // inserir a tr no tbody
    tbody.appendChild(tr);

    //Limpar o formulário
    this.reset();   

})