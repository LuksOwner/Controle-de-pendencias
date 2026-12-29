// Controle de Pendências
// Este arquivo guarda a lógica: adicionar, listar, filtrar e excluir atividades.
// Os dados ficam salvos no navegador com localStorage, então não somem ao fechar a página.

// 1. Carrega as atividades salvas. Se não houver nada, começa com exemplos.
let atividades = JSON.parse(localStorage.getItem("atividades")) || [
  { atividade: "Relatório mensal", responsavel: "Ana", prazo: "2026-12-30", status: "Concluído" },
  { atividade: "Planilha de custos", responsavel: "Marcos", prazo: "2027-01-05", status: "Em andamento" },
  { atividade: "Revisão de documentos", responsavel: "Julia", prazo: "2027-01-08", status: "Pendente" }
];

// 2. Pega os elementos da página que vamos usar
const formulario = document.getElementById("formulario");
const lista = document.getElementById("lista");
const busca = document.getElementById("busca");
const filtroStatus = document.getElementById("filtro-status");

// 3. Salva a lista no navegador
function salvar() {
  localStorage.setItem("atividades", JSON.stringify(atividades));
}

// 4. Descobre o status real: se o prazo passou e não concluiu, está atrasado
function statusReal(item) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const prazo = new Date(item.prazo + "T00:00:00");
  if (item.status !== "Concluído" && prazo < hoje) return "Atrasado";
  return item.status;
}

// 5. Transforma o status no nome da classe de cor do CSS
function classeStatus(status) {
  if (status === "Concluído") return "status-concluido";
  if (status === "Em andamento") return "status-andamento";
  if (status === "Atrasado") return "status-atrasado";
  return "status-pendente";
}

// 6. Formata a data de 2027-01-05 para 05/01/2027
function formatarData(data) {
  const [ano, mes, dia] = data.split("-");
  return dia + "/" + mes + "/" + ano;
}

// 7. Desenha a tabela e atualiza os cartões de totais
function mostrar() {
  lista.innerHTML = "";
  const textoBusca = busca.value.toLowerCase();
  const statusEscolhido = filtroStatus.value;
  const totais = { "Concluído": 0, "Em andamento": 0, "Pendente": 0, "Atrasado": 0 };

  atividades.forEach(function (item, indice) {
    const status = statusReal(item);
    totais[status]++;

    const combinaBusca =
      item.atividade.toLowerCase().includes(textoBusca) ||
      item.responsavel.toLowerCase().includes(textoBusca);
    const combinaStatus = statusEscolhido === "Todos" || status === statusEscolhido;
    if (!combinaBusca || !combinaStatus) return;

    const linha = document.createElement("tr");
    linha.innerHTML =
      "<td>" + item.atividade + "</td>" +
      "<td>" + item.responsavel + "</td>" +
      "<td>" + formatarData(item.prazo) + "</td>" +
      '<td><span class="status ' + classeStatus(status) + '">' + status + "</span></td>" +
      '<td><button class="excluir" data-indice="' + indice + '">Excluir</button></td>';
    lista.appendChild(linha);
  });

  document.getElementById("total-concluido").textContent = totais["Concluído"];
  document.getElementById("total-andamento").textContent = totais["Em andamento"];
  document.getElementById("total-pendente").textContent = totais["Pendente"];
  document.getElementById("total-atrasado").textContent = totais["Atrasado"];
  document.getElementById("atualizado").textContent =
    new Date().toLocaleDateString("pt-BR");

  // Liga o clique de cada botão Excluir
  document.querySelectorAll(".excluir").forEach(function (botao) {
    botao.addEventListener("click", function () {
      atividades.splice(Number(botao.dataset.indice), 1);
      salvar();
      mostrar();
    });
  });
}

// 8. Quando o formulário é enviado, adiciona a atividade nova
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar
  atividades.push({
    atividade: document.getElementById("atividade").value,
    responsavel: document.getElementById("responsavel").value,
    prazo: document.getElementById("prazo").value,
    status: document.getElementById("status").value
  });
  salvar();
  mostrar();
  formulario.reset();
});

// 9. Busca e filtro redesenham a tabela a cada mudança
busca.addEventListener("input", mostrar);
filtroStatus.addEventListener("change", mostrar);

// 10. Primeira exibição ao abrir a página
mostrar();
