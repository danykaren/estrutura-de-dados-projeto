let alunos = [];
const maximo_alunos = 25;

document.getElementById("cadastroForm").addEventListener("submit", function(e) {
  e.preventDefault();
  if (alunos.length >= maximo_alunos) {
    mostrarMensagem(`Limite máximo de ${maximo_alunos} alunos atingido.`, "error");
    return;
  }
  let nome = document.getElementById("nome").value.trim();
  let ra = document.getElementById("ra").value.trim();
  let idade = parseInt(document.getElementById("idade").value);
  let sexo = document.getElementById("sexo").value;
  let media = parseFloat(document.getElementById("media").value);
  let resultado = "Reprovado";
  if (media >= 6) resultado = "Aprovado";
  alunos.push({ nome, ra, idade, sexo, media, resultado });
  mostrarMensagem(`Aluno ${nome} cadastrado com sucesso!`, "success");
  document.getElementById("cadastroForm").reset();
});

function ordenarPorNomeCrescente(lista) {
  let n = lista.length;
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      if (lista[j].nome.toLowerCase() < lista[min].nome.toLowerCase()) {
        min = j;
      }
    }
    if (min !== i) [lista[i], lista[min]] = [lista[min], lista[i]];
  }
  return lista;
}

function ordenarPorRADecrescente(lista) {
  let n = lista.length;
  for (let i = 0; i < n - 1; i++) {
    let max = i;
    for (let j = i + 1; j < n; j++) {
      if (lista[j].ra > lista[max].ra) {
        max = j;
      }
    }
    if (max !== i) [lista[i], lista[max]] = [lista[max], lista[i]];
  }
  return lista;
}

function relatorioNomeCrescente() {
  imprimirRelatorio(ordenarPorNomeCrescente([...alunos]), "Relatório em ordem crescente por Nome");
}

function relatorioRADecrescente() {
  imprimirRelatorio(ordenarPorRADecrescente([...alunos]), "Relatório em ordem decrescente por RA");
}

function relatorioAprovadosNomeCrescente() {
  let aprovados = alunos.filter(a => a.resultado === "Aprovado");
  imprimirRelatorio(ordenarPorNomeCrescente(aprovados), "Relatório de Aprovados em ordem crescente por Nome");
}

function imprimirRelatorio(lista, titulo) {
  let container = document.getElementById("relatorio");
  if (lista.length === 0) {
    container.innerHTML = "<p>Nenhum aluno encontrado.</p>";
    container.style.display = "block";
    return;
  }
  let html = `<h3>${titulo}</h3><table>
    <tr>
      <th>Nome</th>
      <th>RA</th>
      <th>Idade</th>
      <th>Sexo</th>
      <th>Média</th>
      <th>Resultado</th>
    </tr>`;
  lista.forEach(aluno => {
    html += `<tr>
      <td>${aluno.nome}</td>
      <td>${aluno.ra}</td>
      <td>${aluno.idade}</td>
      <td>${aluno.sexo}</td>
      <td>${aluno.media}</td>
      <td class="${aluno.resultado === "Aprovado" ? "aprovado" : "reprovado"}">${aluno.resultado}</td>
    </tr>`;
  });
  html += "</table>";
  container.innerHTML = html;
  container.style.display = "block";
}

function mostrarMensagem(msg, tipo) {
  let messageBox = document.getElementById("messageCadastro");
  messageBox.innerHTML = msg;
  messageBox.className = "message " + tipo;
  setTimeout(() => {
    messageBox.innerHTML = "";
    messageBox.className = "";
  }, 3000);
}
