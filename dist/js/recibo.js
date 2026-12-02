// Base de dados dos recebimentos já pagos (espelhando a tela de Recebimentos do FinFreela)
const recebimentos = {
  "0007": {
    numero: "0007",
    cliente: "Bárbara Costa",
    valorFormatado: "R$ 4.250,00",
    valorExtenso: "quatro mil duzentos e cinquenta reais",
    servico: "Landing page",
    categoria: "Desenvolvimento",
    data: "06/10/2026"
  },
  "0006": {
    numero: "0006",
    cliente: "Eduardo Ramos",
    valorFormatado: "R$ 2.200,00",
    valorExtenso: "dois mil e duzentos reais",
    servico: "Logo e papelaria",
    categoria: "Design",
    data: "03/10/2026"
  },
  "0005": {
    numero: "0005",
    cliente: "Helena",
    valorFormatado: "R$ 2.000,00",
    valorExtenso: "dois mil reais",
    servico: "Identidade visual",
    categoria: "Design",
    data: "02/10/2026"
  }
};

// Elementos do formulário (esquerda)
const selectRecebimento = document.querySelector("#selecionar-recebimento");
const inputValor = document.querySelector("#valor-recibo");
const inputCliente = document.querySelector("#cliente-recibo");
const inputDescricao = document.querySelector("#descricao-servico");
const inputData = document.querySelector("#data-pagamento");
const inputNumero = document.querySelector("#numero-recibo");

// Elementos da pré-visualização do recibo (direita)
const previewNumero = document.querySelector("#preview-numero");
const previewValor = document.querySelector("#preview-valor");
const previewTextoCliente = document.querySelector("#preview-texto-cliente");
const previewTextoValor = document.querySelector("#preview-texto-valor");
const previewTextoServico = document.querySelector("#preview-texto-servico");
const previewMetaCliente = document.querySelector("#preview-meta-cliente");
const previewMetaServico = document.querySelector("#preview-meta-servico");
const previewMetaCategoria = document.querySelector("#preview-meta-categoria");
const previewMetaData = document.querySelector("#preview-meta-data");

// Botões de ação
const btnGerarPdf = document.querySelector("#btn-gerar-pdf");
const btnEnviarEmail = document.querySelector("#btn-enviar-email");
const btnEnviarWhatsapp = document.querySelector("#btn-enviar-whatsapp");

// Atualiza todos os campos e o recibo ao trocar o recebimento selecionado
function carregarRecebimento(id) {
  const dados = recebimentos[id];
  if (!dados) return;

  // Atualiza formulário
  inputValor.value = dados.valorFormatado;
  inputCliente.value = dados.cliente;
  inputDescricao.value = dados.servico;
  inputData.value = dados.data;
  inputNumero.value = dados.numero;

  // Atualiza pré-visualização
  previewNumero.textContent = dados.numero;
  previewValor.textContent = dados.valorFormatado;
  previewTextoCliente.textContent = dados.cliente;
  previewTextoValor.textContent = `${dados.valorFormatado} (${dados.valorExtenso})`;
  previewTextoServico.textContent = dados.servico;
  previewMetaCliente.textContent = dados.cliente;
  previewMetaServico.textContent = dados.servico;
  previewMetaCategoria.textContent = dados.categoria;
  previewMetaData.textContent = dados.data;
}

// Evento de troca no <select>
selectRecebimento.addEventListener("change", (event) => {
  carregarRecebimento(event.target.value);
});

// Atualização em tempo real ao editar a descrição do serviço
inputDescricao.addEventListener("input", (event) => {
  const texto = event.target.value.trim() || "Serviço prestado";
  previewTextoServico.textContent = texto;
  previewMetaServico.textContent = texto;
});

// Atualização em tempo real ao editar a data do pagamento
inputData.addEventListener("input", (event) => {
  const dataTexto = event.target.value.trim() || "--/--/----";
  previewMetaData.textContent = dataTexto;
});

// Botão Gerar PDF (abre a caixa de impressão/Salvar como PDF do navegador)
btnGerarPdf.addEventListener("click", () => {
  window.print();
});

// Botão Enviar por E-mail (abre o cliente de e-mail já preenchido com os dados do recibo)
btnEnviarEmail.addEventListener("click", () => {
  const cliente = inputCliente.value;
  const numero = inputNumero.value;
  const valor = inputValor.value;
  const servico = inputDescricao.value;
  const data = inputData.value;

  const assunto = encodeURIComponent(`Recibo nº ${numero} — FinFreela (${servico})`);
  const corpo = encodeURIComponent(
    `Olá, ${cliente}!\n\nSegue o comprovante de pagamento referente ao serviço "${servico}", no valor de ${valor}, pago em ${data}.\n\nRecibo nº ${numero}\nAtenciosamente,\nThiago Balsemão — FinFreela`
  );

  window.location.href = `mailto:?subject=${assunto}&body=${corpo}`;
});

// Botão Enviar por WhatsApp (abre o WhatsApp Web / App com mensagem pronta)
btnEnviarWhatsapp.addEventListener("click", () => {
  const cliente = inputCliente.value;
  const numero = inputNumero.value;
  const valor = inputValor.value;
  const servico = inputDescricao.value;
  const data = inputData.value;

  const mensagem = encodeURIComponent(
    `Olá, ${cliente}! Tudo bem? Segue o *Recibo nº ${numero}* referente ao serviço *${servico}* no valor de *${valor}* (pago em ${data}). Emitido via FinFreela.`
  );

  window.open(`https://wa.me/?text=${mensagem}`, "_blank");
});