// Adiciona um ouvinte para o evento de submit do formulário com id "criarConta"
document.querySelector('#criarConta').addEventListener('submit',function(e){
    // Cancela o envio padrão do formulário (não recarrega a página)
    e.preventDefault();

    // Seleciona o corpo da tabela onde os dados serão inseridos
    const tbody=document.querySelector('#dadosConta');

    // Valida se o tipo de conta foi selecionado
    if(document.querySelector('#tipoConta').value==='0' ){
        alert('Selecione um tipo de conta!');
        document.querySelector('#tipoConta').focus();
        return; // Interrompe a execução se não selecionou
    }

    // Cria um array com os campos do formulário
    const campos=[
        document.querySelector('#usuario'),
        document.querySelector('#senha'),
        document.querySelector('#email'),
        document.querySelector('#dataCadastro'),
        document.querySelector('#tipoConta')
    ];

    // Cria uma nova linha para a tabela
    const tr =document.createElement('tr'); // Corrija: sem #

    // Para cada campo, cria uma célula na linha da tabela e coloca o valor digitado
    campos.forEach(campo =>{
        const td =document.createElement('td'); // Corrija: sem #

        // Se o campo for do tipo data, formata para o padrão brasileiro
        if(campo.type === 'date'){
            const dataFormatada = campo.value;
            const data = new Date(dataFormatada + "T12:00:00");
            td.textContent = data.toLocaleDateString('pt-BR');
        } else {
            // Para os outros campos, coloca o valor digitado
            td.textContent=campo.value;
        }

        // Adiciona a célula na linha
        tr.appendChild(td)
    })
    
    // Insere a linha criada no corpo da tabela
    tbody.appendChild(tr);

    // Limpa o formulário após adicionar os dados
    this.reset();   
})