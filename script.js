// ==========================================
// 1. BANCO DE DADOS SIMULADO (ARRAY DE OBJETOS)
// ==========================================
// Criamos uma lista inicial de cargas para o aplicativo não iniciar vazio.
let cargas = [
    { id: 101, cliente: "Mercado Central", destino: "Rio de Janeiro - RJ", valor: 2500, status: "Em Trânsito" },
    { id: 102, cliente: "Tech Solutions", destino: "Belo Horizonte - MG", valor: 1200, status: "Pendente" },
    { id: 103, cliente: "Fábrica de Calçados", destino: "Curitiba - PR", valor: 3000, status: "Entregue" }
];

// Capturamos os elementos do HTML que vamos manipular
const form = document.getElementById('form-carga');
const tabela = document.getElementById('tabela-cargas');

// ==========================================
// 2. FUNÇÃO PRINCIPAL: ATUALIZAR O PAINEL
// ==========================================
// Essa função limpa a tela e redesenha tudo do zero com os dados mais atualizados.
function atualizarPainel() {
    tabela.innerHTML = ''; // Limpa as linhas antigas da tabela
    
    // Variáveis acumuladoras para os cards do topo
    let faturamento = 0;
    let transito = 0;
    let entregues = 0;

    // Loop que passa de carga em carga para somar os valores e criar o HTML
    cargas.forEach((carga) => {
        faturamento += carga.valor; // Soma o valor ao faturamento total
        
        // Contabiliza a quantidade de cada status
        if(carga.status === "Em Trânsito") transito++;
        if(carga.status === "Entregue") entregues++;

        // Normaliza o status para virar uma classe CSS (Ex: "Em Trânsito" vira "em-transito")
        const classeStatus = carga.status.toLowerCase().replace(' ', '-');

        // Cria uma nova linha (tr) na tabela
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${carga.id}</td>
            <td>${carga.cliente}</td>
            <td>${carga.destino}</td>
            <td>R$ ${carga.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
            <td><span class="badge ${classeStatus}">${carga.status}</span></td>
            <td>
                <button onclick="alterarStatus(${carga.id})" style="padding: 4px 8px; cursor:pointer; font-size:0.8rem;">
                    Próximo Status
                </button>
            </td>
        `;
        tabela.appendChild(tr); // Adiciona a linha de fato na tabela do HTML
    });

    // Atualiza os textos dos cards do topo com os novos valores calculados
    document.getElementById('total-fretes').innerText = cargas.length;
    document.getElementById('total-faturamento').innerText = `R$ ${faturamento.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    document.getElementById('total-transito').innerText = transito;
    document.getElementById('total-entregues').innerText = entregues;
}

// ==========================================
// 3. EVENTO: CADASTRO DE NOVA CARGA
// ==========================================
// Escuta quando o usuário clica no botão de enviar o formulário
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que a página recarregue ao enviar o formulário

    // Gera um novo ID baseado no último ID existente (se não houver nenhum, começa em 101)
    const novoId = cargas.length > 0 ? cargas[cargas.length - 1].id + 1 : 101;
    
    // Pega os valores digitados nos inputs do HTML
    const novoCliente = document.getElementById('cliente').value;
    const novoDestino = document.getElementById('destino').value;
    const novoValor = parseFloat(document.getElementById('valor').value);
    const novoStatus = document.getElementById('status').value;

    // Adiciona o novo objeto de carga dentro do nosso array principal
    cargas.push({
        id: novoId,
        cliente: novoCliente,
        destino: novoDestino,
        valor: novoValor,
        status: novoStatus
    });

    form.reset();         // Limpa os campos do formulário para o próximo cadastro
    atualizarPainel();    // Executa a atualização para mostrar o novo frete na tela
});

// ==========================================
// 4. FUNÇÃO: ALTERAR STATUS DA CARGA
// ==========================================
// Modifica o status da carga clicada seguindo um ciclo (Pendente -> Em Trânsito -> Entregue)
function alterarStatus(id) {
    // Procura dentro do array a carga que possui o ID clicado
    const carga = cargas.find(c => c.id === id);
    
    if (carga) {
        // Ciclo de estados
        if (carga.status === "Pendente") {
            carga.status = "Em Trânsito";
        } else if (carga.status === "Em Trânsito") {
            
            carga.status = "Entregue";
        } else if (carga.status === "Entregue") {
            carga.status = "Pendente";
        }
        
        atualizarPainel(); // Recarrega o painel com o novo status e novos cálculos
    }
}

// ==========================================
// 5. INICIALIZAÇÃO
// ==========================================
// Executa a função uma primeira vez assim que a página abre
atualizarPainel();