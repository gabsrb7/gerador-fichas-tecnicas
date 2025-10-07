// Quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    // Elementos principais
    const selectCategoria = document.getElementById('categoria');
    const form = document.getElementById('form');
    
    // Lista de todos os containers que podem aparecer
    const todosContainers = [
        // Lâmina
        'montadora-lamina-container', 'tipo-lamina-container', 'silca-container',
        
        // Ferramenta de abertura
        'silca-ferramenta-container', 'lista-montadoras-container',
        
        // Chave Telecomando VVDI
        'chave-telecomando-vvdi-container',
        
        // Chave Telecomando KD
        'chave-telecomando-kd-container',
        
        // Chave Telecomando Completa
        'montadora-chave-telecomando-completa-container', 'numero-botoes-chave-telecomando-completa-container',
        'botoes-chave-telecomando-completa-container', 'itens-incluidos-chave-telecomando-completa-container',
        'observacoes-chave-telecomando-completa-container', 'lista-compatibilidade-chave-telecomando-completa-container',
        'frequencia-chave-telecomando-completa-container', 'leitura-chip-chave-telecomando-completa-container',
        'tipo-bateria-chave-telecomando-completa-container',
        
        // VVDI XS
        'chave-vvdi-xs-container',
        
        // Chave Oca Reposição
        'chave-oca-reposicao-container', 'numero-botoes-chave-oca-reposicao-container',
        'botoes-chave-oca-reposicao-container', 'itens-incluidos-chave-oca-reposicao-container',
        'observacoes-chave-oca-reposicao-container', 'lista-compatibilidade-chave-oca-reposicao-container',
        
        // Chave Oca Presença
        'chave-oca-presenca-container', 'numero-botoes-chave-oca-presenca-container',
        'status-row-logomarca-chave-oca-presenca', 'botoes-chave-oca-presenca-container',
        'itens-incluidos-chave-oca-presenca-container', 'tipo-bateria-chave-oca-presenca-container',
        'observacoes-chave-oca-presenca-container', 'lista-compatibilidade-chave-oca-presenca-container',
        
        // Chave Gaveta
        'chave-gaveta-container', 'tipo-lamina-chave-gaveta-container',
        'silca-lamina-chave-gaveta-container', 'itens-incluidos-chave-gaveta-container',
        
        // Chave KD ZB
        'modelo-chave-kd-zb-container',
        
        // Chave Completa Presença
        'chave-completa-presenca-container', 'status-row-logomarca-chave-completa-presenca',
        'numero-botoes-chave-completa-presenca-container', 'botoes-chave-completa-presenca-container',
        'itens-incluidos-chave-completa-presenca-container', 'observacoes-lamina-chave-completa-presenca-container',
        'tipo-bateria-chave-completa-presenca-container', 'lista-compatibilidade-chave-completa-presenca-container',
        'frequencia-chave-completa-presenca-container', 'leitura-chip-chave-completa-presenca-container',
        
        // VVDI XN, XK, XE
        'modelo-chave-vvdi-xn-container', 'modelo-chave-vvdi-xk-container', 'modelo-chave-vvdi-xe-container',
        
        // KD B, KD NB
        'modelo-chave-kd-b-container', 'modelo-chave-kd-nb-container',
        
        // Chave Canivete Completa
        'chave-canivete-completa-container', 'status-row-logomarca-chave-canivete-completa',
        'numero-botoes-chave-canivete-completa-container', 'botoes-chave-canivete-completa-container',
        'itens-incluidos-chave-canivete-completa-container', 'observacoes-lamina-chave-canivete-completa-container',
        'lista-compatibilidade-chave-canivete-completa-container', 'frequencia-chave-canivete-completa-container',
        'leitura-chip-chave-canivete-completa-container',
        
        // Lishi
        'tipo-lamina-lishi-container', 'silca-lishi-container', 'lista-compatibilidade-lishi-container',
        
        // 7 Alarmes
        'chave-7-alarmes-container', 'status-row-logomarca-chave-completa-7-alarmes',
        'numero-botoes-chave-7-alarmes-container', 'lista-botoes-chave-7-alarmes-container',
        'itens-incluidos-chave-7-alarmes-container', 'tipo-bateria-chave-7-alarmes-container',
        'observacoes-chave-7-alarmes-container', 'frequencia-chave-7-alarmes-container',
        
        // Chave Canivete Adaptação
        'montadora-chave-canivete-adaptacao-container', 'status-row-logomarca-chave-canivete-adaptacao',
        'numero-botoes-chave-canivete-adaptacao-container', 'itens-incluidos-chave-canivete-adaptacao-container',
        'tipo-bateria-chave-canivete-adaptacao-container', 'lista-botoes-chave-canivete-adaptacao-container',
        'observacoes-chave-canivete-adaptacao-container', 'lista-compatibilidade-chave-canivete-adaptacao-container',
        
        // Bateria
        'marca-bateria-container', 'numero-bateria-container',
        
        // Olimpus LED Azul
        'numero-botoes-chave-canivete-olimpus-led-azul-container', 'lista-botoes-chave-canivete-olimpus-led-azul-container',
        'itens-incluidos-chave-canivete-olimpus-led-azul-container', 'tipo-bateria-chave-canivete-olimpus-led-azul-container',
        'numero-bateria-chave-canivete-olimpus-led-azul-container',
        
        // Olimpus LED Vermelho
        'numero-botoes-chave-canivete-olimpus-led-vermelho-container', 'lista-botoes-chave-canivete-olimpus-led-vermelho-container',
        'itens-incluidos-chave-canivete-olimpus-led-vermelho-container', 'tipo-bateria-chave-canivete-olimpus-led-vermelho-container',
        'numero-bateria-chave-canivete-olimpus-led-vermelho-container',
        
        // Capa Controle
        'montadora-capa-controle-container', 'numero-botoes-capa-controle-container',
        'lista-botoes-capa-controle-container', 'itens-incluidos-capa-controle-container',
        'observacoes-capa-controle-container', 'lista-compatibilidade-capa-controle-container',
        
        // Capa Controle Positron
        'modelo-capa-positron-container', 'numero-botoes-capa-positron-flex-container',
        'lista-botoes-capa-controle-positron-container', 'itens-incluidos-capa-controle-positron-container',
        'tipo-bateria-capa-controle-positron-container',
        
        // Chave Smart Autel
        'modelo-chave-autel-container',
        
        // Chifrinho
        'montadora-chifrinho-container', 'itens-incluidos-chifrinho-container',
        'tipo-bateria-chifrinho-container', 'lista-compatibilidade-chifrinho-container',
        
        // Chip
        'nome-popular-chip-container', 'leitura-chip-container', 'nome-alternativo-chip-container',
        'status-row-processo-chip',
        
        // Cilindro
        'montadora-cilindro-container', 'lista-compatibilidade-cilindro-container',
        'itens-incluidos-cilindro-container',
        
        // Controle 7 Alarmes
        'montadora-controle-7-alarmes-container', 'numero-botoes-controle-7-alarmes-container',
        'lista-botoes-controle-7-alarmes-container', 'cor-controle-7-alarmes-container',
        
        // Controle Completo
        'montadora-controle-completo-container', 'numero-botoes-controle-completo-container',
        'lista-botoes-controle-completo-container', 'itens-incluidos-controle-completo-container',
        'tipo-bateria-controle-completo-container', 'observacoes-controle-completo-container',
        'frequencia-controle-completo-container',
        
        // Controle Positron Flex
        'modelo-controle-positron-flex-container', 'lista-botoes-controle-positron-flex-container',
        'numero-botoes-controle-positron-flex-container', 'itens-incluidos-controle-positron-flex-container',
        'tipo-bateria-controle-positron-flex-container', 'cor-controle-positron-flex-container',
        
        // Kit Remo
        'montadora-kit-remo-container',
        
        // Logomarca
        'montadora-logomarca-container', 'material-logomarca-container', 'dimensões-logomarca-container'
    ];

    // Mapeamento de quais containers mostrar para cada categoria
    const mapeamentoCategorias = {
        'lamina': [
            'montadora-lamina-container', 'tipo-lamina-container', 'silca-container'
        ],
        'ferramenta-abertura': [
            'silca-ferramenta-container', 'lista-montadoras-container'
        ],
        'chave-telecomando-vvdi': [
            'chave-telecomando-vvdi-container'
        ],
        'chave-telecomando-kd': [
            'chave-telecomando-kd-container'
        ],
        'chave-telecomando-completa': [
            'montadora-chave-telecomando-completa-container', 'numero-botoes-chave-telecomando-completa-container',
            'botoes-chave-telecomando-completa-container', 'itens-incluidos-chave-telecomando-completa-container',
            'observacoes-chave-telecomando-completa-container', 'lista-compatibilidade-chave-telecomando-completa-container',
            'frequencia-chave-telecomando-completa-container', 'leitura-chip-chave-telecomando-completa-container',
            'tipo-bateria-chave-telecomando-completa-container'
        ],
        'chave-vvdi-xs': [
            'chave-vvdi-xs-container'
        ],
        'chave-oca-reposicao': [
            'chave-oca-reposicao-container', 'numero-botoes-chave-oca-reposicao-container',
            'botoes-chave-oca-reposicao-container', 'itens-incluidos-chave-oca-reposicao-container',
            'observacoes-chave-oca-reposicao-container', 'lista-compatibilidade-chave-oca-reposicao-container'
        ],
        'chave-oca-presenca': [
            'chave-oca-presenca-container', 'numero-botoes-chave-oca-presenca-container',
            'status-row-logomarca-chave-oca-presenca', 'botoes-chave-oca-presenca-container',
            'itens-incluidos-chave-oca-presenca-container', 'tipo-bateria-chave-oca-presenca-container',
            'observacoes-chave-oca-presenca-container', 'lista-compatibilidade-chave-oca-presenca-container'
        ],
        'chave-gaveta': [
            'chave-gaveta-container', 'tipo-lamina-chave-gaveta-container',
            'silca-lamina-chave-gaveta-container', 'itens-incluidos-chave-gaveta-container'
        ],
        'chave-kd-zb': [
            'modelo-chave-kd-zb-container'
        ],
        'chave-completa-presenca': [
            'chave-completa-presenca-container', 'status-row-logomarca-chave-completa-presenca',
            'numero-botoes-chave-completa-presenca-container', 'botoes-chave-completa-presenca-container',
            'itens-incluidos-chave-completa-presenca-container', 'observacoes-lamina-chave-completa-presenca-container',
            'tipo-bateria-chave-completa-presenca-container', 'lista-compatibilidade-chave-completa-presenca-container',
            'frequencia-chave-completa-presenca-container', 'leitura-chip-chave-completa-presenca-container'
        ],
        'chave-vvdi-xn': [
            'modelo-chave-vvdi-xn-container'
        ],
        'chave-vvdi-xe': [
            'modelo-chave-vvdi-xe-container'
        ],
        'chave-vvdi-xk': [
            'modelo-chave-vvdi-xk-container'
        ],
        'chave-kd-b': [
            'modelo-chave-kd-b-container'
        ],
        'chave-kd-nb': [
            'modelo-chave-kd-nb-container'
        ],
        'chave-canivete-completa': [
            'chave-canivete-completa-container', 'status-row-logomarca-chave-canivete-completa',
            'numero-botoes-chave-canivete-completa-container', 'botoes-chave-canivete-completa-container',
            'itens-incluidos-chave-canivete-completa-container', 'observacoes-lamina-chave-canivete-completa-container',
            'lista-compatibilidade-chave-canivete-completa-container', 'frequencia-chave-canivete-completa-container',
            'leitura-chip-chave-canivete-completa-container'
        ],
        'lishi': [
            'tipo-lamina-lishi-container', 'silca-lishi-container', 'lista-compatibilidade-lishi-container'
        ],
        'chave-7-alarmes': [
            'chave-7-alarmes-container', 'status-row-logomarca-chave-completa-7-alarmes',
            'numero-botoes-chave-7-alarmes-container', 'lista-botoes-chave-7-alarmes-container',
            'itens-incluidos-chave-7-alarmes-container', 'tipo-bateria-chave-7-alarmes-container',
            'observacoes-chave-7-alarmes-container', 'frequencia-chave-7-alarmes-container'
        ],
        'chave-canivete-adaptacao': [
            'montadora-chave-canivete-adaptacao-container', 'status-row-logomarca-chave-canivete-adaptacao',
            'numero-botoes-chave-canivete-adaptacao-container', 'itens-incluidos-chave-canivete-adaptacao-container',
            'tipo-bateria-chave-canivete-adaptacao-container', 'lista-botoes-chave-canivete-adaptacao-container',
            'observacoes-chave-canivete-adaptacao-container', 'lista-compatibilidade-chave-canivete-adaptacao-container'
        ],
        'chave-canivete-olimpus-led-azul': [
            'numero-botoes-chave-canivete-olimpus-led-azul-container', 'lista-botoes-chave-canivete-olimpus-led-azul-container',
            'itens-incluidos-chave-canivete-olimpus-led-azul-container', 'tipo-bateria-chave-canivete-olimpus-led-azul-container',
            'numero-bateria-chave-canivete-olimpus-led-azul-container'
        ],
        'chave-canivete-olimpus-led-vermelho': [
            'numero-botoes-chave-canivete-olimpus-led-vermelho-container', 'lista-botoes-chave-canivete-olimpus-led-vermelho-container',
            'itens-incluidos-chave-canivete-olimpus-led-vermelho-container', 'tipo-bateria-chave-canivete-olimpus-led-vermelho-container',
            'numero-bateria-chave-canivete-olimpus-led-vermelho-container'
        ],
        'capa-controle': [
            'montadora-capa-controle-container', 'numero-botoes-capa-controle-container',
            'lista-botoes-capa-controle-container', 'itens-incluidos-capa-controle-container',
            'observacoes-capa-controle-container', 'lista-compatibilidade-capa-controle-container'
        ],
        'capa-controle-positron': [
            'modelo-capa-positron-container', 'numero-botoes-capa-positron-flex-container',
            'lista-botoes-capa-controle-positron-container', 'itens-incluidos-capa-controle-positron-container',
            'tipo-bateria-capa-controle-positron-container'
        ],
        'chave-autel': [
            'modelo-chave-autel-container'
        ],
        'chifrinho': [
            'montadora-chifrinho-container', 'itens-incluidos-chifrinho-container',
            'tipo-bateria-chifrinho-container', 'lista-compatibilidade-chifrinho-container'
        ],
        'chip': [
            'nome-popular-chip-container', 'leitura-chip-container', 'nome-alternativo-chip-container',
            'status-row-processo-chip'
        ],
        'cilindro': [
            'montadora-cilindro-container', 'lista-compatibilidade-cilindro-container',
            'itens-incluidos-cilindro-container'
        ],
        'kit-remo': [
            'montadora-kit-remo-container'
        ],
        'logomarca': [
            'montadora-logomarca-container', 'material-logomarca-container', 'dimensões-logomarca-container'
        ]
    };

    // Função para esconder todos os containers
    function esconderTodosContainers() {
        todosContainers.forEach(containerId => {
            const container = document.getElementById(containerId);
            if (container) {
                container.style.display = 'none';
            } else {
                // Se não encontrar por ID, procura por classe
                const containers = document.querySelectorAll(`.${containerId}`);
                containers.forEach(container => {
                    container.style.display = 'none';
                });
            }
        });
    }

    // Função para mostrar containers específicos
    function mostrarContainers(containersParaMostrar) {
        containersParaMostrar.forEach(containerId => {
            const container = document.getElementById(containerId);
            if (container) {
                container.style.display = 'block';
            } else {
                // Se não encontrar por ID, procura por classe
                const containers = document.querySelectorAll(`.${containerId}`);
                containers.forEach(container => {
                    container.style.display = 'block';
                });
            }
        });
    }

    // Quando mudar a categoria selecionada
    selectCategoria.addEventListener('change', function() {
        const categoriaSelecionada = this.value;
        
        // Esconder todos os containers primeiro
        esconderTodosContainers();
        
        // Se tiver uma categoria selecionada e ela existir no mapeamento
        if (categoriaSelecionada && categoriaSelecionada !== 'escolha' && mapeamentoCategorias[categoriaSelecionada]) {
            // Mostrar apenas os containers da categoria selecionada
            mostrarContainers(mapeamentoCategorias[categoriaSelecionada]);
        }
    });

    // Quando enviar o formulário (clicar em Gerar ficha técnica)
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const categoriaSelecionada = selectCategoria.value;
        
        if (!categoriaSelecionada || categoriaSelecionada === 'escolha') {
            alert('Por favor, selecione uma categoria primeiro!');
            return;
        }

        // Coletar dados do formulário
        const dados = coletarDadosFormulario(categoriaSelecionada);
        
        // Gerar documento Word
        gerarWordSimples(categoriaSelecionada, dados);
    });

    // Função para coletar dados do formulário
    function coletarDadosFormulario(categoria) {
        const dados = {};
        const containers = mapeamentoCategorias[categoria] || [];
        
        containers.forEach(containerId => {
            const container = document.getElementById(containerId);
            if (container) {
                // Coletar inputs dentro deste container
                const inputs = container.querySelectorAll('input, select, textarea');
                inputs.forEach(input => {
                    if (input.type === 'checkbox') {
                        // Para checkboxes, criar array se não existir
                        if (!dados[input.name]) {
                            dados[input.name] = [];
                        }
                        if (input.checked) {
                            dados[input.name].push(input.value);
                        }
                    } else if (input.type === 'radio') {
                        if (input.checked) {
                            dados[input.name] = input.value;
                        }
                    } else {
                        dados[input.name] = input.value;
                    }
                });
            }
        });
        
        return dados;
    }

    // Sistema de gerenciamento de templates (AGORA NO LUGAR CERTO)
    const templates = {
        'lamina': gerarTemplateLamina,
        'ferramenta-abertura': gerarTemplateFerramentaAbertura
        // Adicione outras categorias aqui conforme for criando os templates
    };

    // FUNÇÃO PARA GERAR WORD COM SISTEMA DE TEMPLATES
    function gerarWordSimples(categoria, dados) {
        console.log('Gerando Word para:', categoria);
        console.log('Dados:', dados);
        
        let conteudoHTML = '';
        
        // Verificar se existe template específico
        if (templates[categoria]) {
            conteudoHTML = templates[categoria](dados);
        } else {
            // Template genérico para categorias sem template específico
            conteudoHTML = gerarTemplateGenerico(categoria, dados);
        }
        
        // Criar e fazer download do arquivo Word
        const blob = new Blob([conteudoHTML], { 
            type: 'application/msword' 
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Ficha_Tecnica_${categoria}.doc`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert('✅ Ficha técnica em Word gerada com sucesso! Verifique sua pasta de downloads.');
    }

    // Template genérico para categorias sem template específico
    function gerarTemplateGenerico(categoria, dados) {
        return `
<html>
<head>
    <meta charset="utf-8">
    <title>Ficha Técnica - ${categoria}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        h1 { color: #2c3e50; text-align: center; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
    </style>
</head>
<body>
    <h1>FICHA TÉCNICA - ${categoria.toUpperCase()}</h1>
    <p>Data: ${new Date().toLocaleDateString()}</p>
    
    <h2>DADOS</h2>
    <table>
        ${Object.entries(dados).map(([chave, valor]) => `
        <tr>
            <td><strong>${chave}</strong></td>
            <td>${Array.isArray(valor) ? valor.join(', ') : valor}</td>
        </tr>
        `).join('')}
    </table>
</body>
</html>`;
    }

    // Inicializar: esconder todos os containers no carregamento
    esconderTodosContainers();
});