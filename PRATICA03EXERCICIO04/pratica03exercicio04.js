document.getElementById('btnCalcular').addEventListener('click', function() {
    const inputRaio = document.getElementById('raio');
    const resultado = document.getElementById('resultado');
    
    const raio = parseFloat(inputRaio.value);
    
    if (isNaN(raio) || raio < 0) {
        resultado.textContent = 'Por favor, insira um valor válido para o raio (número positivo).';
        return;
    }
    
    const area = Math.PI * raio * raio;
    
    resultado.textContent = `A área do círculo com raio ${raio} é ${area.toFixed(4)}.`;
});


