function gerarTemplateFerramentaAbertura(dados) {
    const { 
        'silca-ferramenta': silca = 'Não informado',
        'montadora': montadoras = 'Não informado'
    } = dados;

    return `
<html xmlns:o='urn:schemas-microsoft-com:office:office' 
      xmlns:w='urn:schemas-microsoft-com:office:word' 
      xmlns='http://www.w3.org/TR/REC-html40'>
<head>
    <meta charset="utf-8">
    <title>Ficha Técnica - Ferramenta de Abertura</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
        h1 { color: #2c3e50; text-align: center; margin-bottom: 5px; }
        h2 { color: #34495e; border-bottom: 2px solid #bdc3c7; padding-bottom: 8px; margin-top: 25px; }
        .subtitulo { text-align: center; color: #7f8c8d; margin-bottom: 20px; }
        .numero-secao { background: #3498db; color: white; padding: 5px 10px; border-radius: 3px; margin-right: 10px; }
        ul { margin: 10px 0; padding-left: 25px; }
        li { margin-bottom: 8px; }
        hr { border: none; border-top: 2px dashed #bdc3c7; margin: 25px 0; }
        .destaque { background: #ecf0f1; padding: 15px; border-radius: 5px; margin: 15px 0; }
    </style>
</head>
<body>
    <h1>Ferramenta de Abertura ${silca}</h1>
    <p class="subtitulo">Ferramenta profissional para abertura de fechaduras</p>
    
    <hr>
    
    <h2><span class="numero-secao">1</span> Descrição Geral</h2>
    <p>Ferramenta automotiva projetada para abertura rápida de fechaduras com perfil ${silca}, utilizadas em veículos da ${montadoras}. Modelo tipo inner groove pick, prática e de fácil utilização.</p>
    
    <hr>
    
    <h2><span class="numero-secao">2</span> Funções Principais</h2>
    <ul>
        <li>Abertura de portas com perfil ${silca} por meio de técnica de raking.</li>
        <li>Compatível com fechaduras de primeira geração.</li>
        <li>Agilidade no processo de desbloqueio sem necessidade de desmontagem.</li>
    </ul>
    
    <hr>
    
    <h2><span class="numero-secao">3</span> Observações Técnicas</h2>
    <ul>
        <li>Fabricada em aço de alta resistência.</li>
        <li>Indicada para uso profissional.</li>
        <li>Recomenda-se prática prévia em cilindros de teste para maior eficiência.</li>
    </ul>
    
    <hr>
    
    <h2><span class="numero-secao">4</span> Acompanha</h2>
    <div class="destaque">
        <ul>
            <li>01 Ferramenta ${silca}</li>
            <li>Case/estojo para transporte e proteção</li>
        </ul>
    </div>
    
    <hr>
    
    <h2><span class="numero-secao">5</span> Aplicações</h2>
    <p>Compatível com fechaduras que utilizam o perfil de chave ${silca} em veículos da ${montadoras}.</p>
    
    <hr>
    <p style="text-align: center; color: #7f8c8d; margin-top: 30px;">
        Ficha técnica gerada em ${new Date().toLocaleDateString()}
    </p>
</body>
</html>`;
}
