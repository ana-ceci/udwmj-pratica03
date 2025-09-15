document.getElementById('btnCalcular').addEventListener('click', function() {
    const capitalInput = document.getElementById('capital');
    const taxaInput = document.getElementById('taxa');
    const tempoInput = document.getElementById('tempo');
    const resultado = document.getElementById('resultado');
    
    const capital = parseFloat(capitalInput.value);
    const taxa = parseFloat(taxaInput.value);
    const tempo = parseFloat(tempoInput.value);
    
    if (isNaN(capital) || capital < 0) {
        resultado.textContent = 'Por favor, insira um valor válido e positivo para o capital inicial.';
        return;
    }
    
    if (isNaN(taxa) || taxa < 0) {
        resultado.textContent = 'Por favor, insira um valor válido e positivo para a taxa de juros.';
        return;
    }
    
    if (isNaN(tempo) || tempo < 0) {
        resultado.textContent = 'Por favor, insira um valor válido e positivo para o prazo.';
        return;
    }
    
    // Calcular montante conforme fórmula M = C * (1 + i)^t
    const montante = capital * Math.pow(1 + taxa, tempo);
    
    resultado.textContent = `O montante após ${tempo} períodos é R$ ${montante.toFixed(2)}.`;
});
