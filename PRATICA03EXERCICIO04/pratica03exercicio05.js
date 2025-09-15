document.getElementById('btnCalcular').addEventListener('click', function() {
    const inputRaio = document.getElementById('raio');
    const resultado = document.getElementById('resultado');

    const raio = parseFloat(inputRaio.value);

    if (isNaN(raio) || raio < 0) {
        resultado.textContent = 'Por favor, insira um valor válido para o raio (número positivo).';
        return;
    }

    const volume = (4 / 3) * Math.PI * Math.pow(raio, 3);

    resultado.textContent = `O volume da esfera com raio ${raio} é ${volume.toFixed(4)}.`;
});
