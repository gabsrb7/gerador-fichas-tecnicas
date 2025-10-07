function gerarTemplateLamina(dados) {
    const { 
        'montadora-lamina': montadora = 'Não informada', 
        'tipo-lamina': tipoLamina = 'Não informado', 
        'silca-lamina': silca = 'Não informado' 
    } = dados;

    return `
<html xmlns:o='urn:schemas-microsoft-com:office:office' 
      xmlns:w='urn:schemas-microsoft-com:office:word' 
      xmlns='http://www.w3.org/TR/REC-html40'>
<head>
    <meta charset="utf-8">
    <title>Ficha Técnica - Lâmina</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
        h1 { color: #2c3e50; text-align: center; margin-bottom: 5px; }
        h2 { color: #34495e; border-bottom: 2px solid #bdc3c7; padding-bottom: 8px; margin-top: 25px; }
        .subtitulo { text-align: center; color: #7f8c8d; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin: 15px 0; }
        th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
        th { background-color: #f2f2f2; }
        hr { border: none; border-top: 2px dashed #bdc3c7; margin: 25px 0; }
        ol { margin: 10px 0; padding-left: 25px; }
        li { margin-bottom: 8px; }
    </style>
</head>
<body>
    <h1>LÂMINA ${tipoLamina.toUpperCase()} ${montadora.toUpperCase()}</h1>
    <p class="subtitulo">(Lâmina de reposição)</p>
    
    <hr>
    
    <h2>DESCRIÇÃO</h2>
    <p>A lâmina é a parte principal de uma chave, onde estão os cortes que permitem que ela gire no cilindro da fechadura. É a parte que é inserida na fechadura e que, quando combinada corretamente com o miolo, abre ou fecha a tranca.</p>
    <p>Lâmina ${tipoLamina} ${montadora}, pronta para ser cortada.</p>
    
    <hr>
    
    <h2>INSTALAÇÃO</h2>
    <ol>
        <li>Verificar número das paletas</li>
        <li>Colocar na máquina a lâmina e configurações do corte</li>
        <li>Realizar corte da lâmina</li>
    </ol>
    <p><em>(Procedimento profissional necessário)</em></p>
    
    <hr>
    
    <h2>ESPECIFICAÇÕES</h2>
    <table>
        <tr>
            <th width="50%">MODELO DA LÂMINA</th>
            <th width="50%">CÓDIGO DE CORTE</th>
        </tr>
        <tr>
            <td>• ${tipoLamina}</td>
            <td>• ${silca}</td>
        </tr>
    </table>
    
    <hr>
    
    <h2>COMPATIBILIDADE</h2>
    <ul>
        <li>Veículos da ${montadora} que utilizam a lâmina ${silca}</li>
    </ul>
    
    <hr>
    <p style="text-align: center; color: #7f8c8d; margin-top: 30px;">
        Ficha técnica gerada em ${new Date().toLocaleDateString()}
    </p>
</body>
</html>`;
}