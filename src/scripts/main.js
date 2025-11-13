document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('form-sorteador');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const numeroMaximo = parseInt(document.getElementById('numero-maximo').value);

        const numeroAleatorio = Math.floor(Math.random() * numeroMaximo) + 1;
        document.getElementById('resultado-valor').innerText = numeroAleatorio;
        document.querySelector('.resultado').style.display = 'block';
    });
});
