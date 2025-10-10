// Esperando o carregamento do HTML
// Garante que todos os elementos do DOM existam antes de tentar acessá-los
document.addEventListener("DOMContentLoaded", () => {
  // Recupera o formulário com id "dados"
  // Este formulário deve conter os inputs com os ids usados abaixo
  const form = document.querySelector("#dados");

  // Recupera o elemento tbody (ou outro contêiner) onde a linha de histórico será inserida
  // Espera-se algo como <tbody class="historico"></tbody> na página
  const historico = document.querySelector(".historico");

  // Adiciona um listener para o envio do formulário
  // Ao submeter, evitamos o comportamento padrão (recarregar a página)
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // cancelar o envio padrão do formulário

    // === leitura básica dos campos ===
    // Nome do aluno: removemos espaços extras das extremidades com trim()
    const nomeAluno = document.querySelector("#nomeAluno").value.trim();
    // Disciplina: normalmente um <select> cujo value="0" representa a opção "Selecione..."
    const disciplina = document.querySelector("#disciplina").value;

    // === validação simples ===
    // Se disciplina tiver o value "0" assumimos que o usuário não escolheu uma disciplina válida
    if (disciplina === "0") {
      alert("Selecione uma disciplina válida");
      // Volta o foco para o select de disciplina
      document.querySelector("#disciplina").focus();
      return; // interrompe a execução do handler
    }

    // === leitura dos checkpoints ===
    // Pegamos os 3 valores de checkpoint e forçamos a conversão para Number
    // Observação: se o campo estiver vazio ou inválido, Number(...) retorna NaN
    const ckp = [
      Number(document.querySelector("#ckp01").value),
      Number(document.querySelector("#ckp02").value),
      Number(document.querySelector("#ckp03").value),
    ];

    // === leitura das sprints e da avaliação final ===
    // Também convertendo para Number para poder calcular médias
    const sprint01 = Number(document.querySelector("#sprint01").value);
    const sprint02 = Number(document.querySelector("#sprint02").value);
    // Note: nome da variável original tem um pequeno typo (globalSulution)
    const globalSulution = Number(
      document.querySelector("#globalSolution").value
    );

    // === cálculo das médias ===
    // Queremos considerar as duas maiores notas de checkpoint. Para isso:
    // 1) clonamos o array com [...ckp] para não modificar o array original
    // 2) usamos sort((a,b)=>b-a) para ordenar do maior para o menor
    // 3) desestruturamos o resultado para pegar os dois primeiros valores (maior e segundo)
    const [maior, segundo] = [...ckp].sort((a, b) => b - a);

    // Calcula a média dos dois maiores checkpoints e aplica um peso de 0.4
    // Se maior ou segundo for NaN, mediaCheckpoint será NaN
    const mediaCheckpoint = ((maior + segundo) / 2) * 0.4;

    // Calcula a média das duas sprints e aplica um peso de 0.6
    const mediaSprint = ((sprint01 + sprint02) / 2) * 0.6;

    // Calcula a média semestral combinando (checkpoint + sprint) e a avaliação final
    // Fórmula atual: (mediaCheckpoint + mediaSprint) * 0.4 + globalSulution * 0.6
    // Observação: mediaCheckpoint e mediaSprint já incluem fatores 0.4 e 0.6 respectivamente
    // Então a expressão final aplica um reescalonamento; confirme que essa é a regra desejada
    const mediaSemestral =
      (mediaCheckpoint + mediaSprint) * 0.4 + globalSulution * 0.6;

    // === criação da nova linha na tabela ===
    const tr = document.createElement("tr");

    // Preenche a linha com as células. toFixed(1) garante 1 casa decimal nos números.
    // OBS: havia barras '/' após cada valor no template original. Mantive a estrutura
    // mas considere remover as barras se não forem desejadas visualmente.
    tr.innerHTML = `
            <td>${nomeAluno}/</td>
            <td>${disciplina}/</td>
            <td>${ckp[0].toFixed(1)}/</td>
            <td>${ckp[1].toFixed(1)}/</td>
            <td>${mediaCheckpoint.toFixed(1)}/</td>
            <td>${sprint01.toFixed(1)}/</td>
            <td>${sprint02.toFixed(1)}/</td>
            <td>${mediaSprint.toFixed(1)}/</td>
            <td>${globalSulution.toFixed(1)}/</td>
            <td>${mediaSemestral.toFixed(1)}/</td>
            `;

    // Insere a nova linha no início do histórico (prepend coloca no topo)
    historico.prepend(tr);

    // === limpeza e foco ===
    // Reseta o formulário para os valores iniciais
    form.reset();

    // Coloca o foco no campo de nome do aluno para facilitar entrada de novos registros
    // Observação: form.nomeAluno funciona se o input tem attribute name="nomeAluno".
    // Para garantir compatibilidade, poderia ser usado document.querySelector("#nomeAluno").focus()
    form.nomeAluno.focus();
  });
});
