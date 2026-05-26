// Usamos asincronía (async/await) para manejar la respuesta de internet
async function buscarPokemon() {
    const input = document.getElementById('pokemon-input').value.toLowerCase().trim();
    const resultadoDiv = document.getElementById('resultado');
    const errorP = document.getElementById('mensaje-error');

    if (input === '') return;

    // Cambiamos el texto del botón temporalmente
    const btn = document.querySelector('button');
    btn.textContent = 'Buscando...';

    try {
        // Hacemos la petición a la PokeAPI
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${input}`);

        // Si la API dice que no existe (ej. error 404)
        if (!respuesta.ok) {
            throw new Error('Pokémon no encontrado');
        }

        // Convertimos la respuesta de texto a un objeto JSON
        const data = await respuesta.json();

        // Extraemos los datos y los inyectamos en el HTML
        document.getElementById('poke-nombre').textContent = data.name;
        
        // Usamos el arte oficial de alta calidad si existe, si no, el sprite normal
        const imagenUrl = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;
        document.getElementById('poke-img').src = imagenUrl;

        // Limpiamos los tipos anteriores y añadimos los nuevos
        const contenedorTipos = document.getElementById('poke-tipos');
        contenedorTipos.innerHTML = ''; // Limpiar
        
        data.types.forEach(tipoInfo => {
            const span = document.createElement('span');
            span.textContent = tipoInfo.type.name;
            span.className = 'tipo';
            contenedorTipos.appendChild(span);
        });

        // Mostramos la tarjeta y ocultamos el error
        resultadoDiv.classList.remove('oculto');
        errorP.classList.add('oculto');

    } catch (error) {
        // Si hay error, ocultamos la tarjeta y mostramos el mensaje rojo
        resultadoDiv.classList.add('oculto');
        errorP.classList.remove('oculto');
    } finally {
        // Restauramos el texto del botón
        btn.textContent = 'Buscar';
    }
}

// Permitir presionar la tecla Enter para buscar
document.getElementById('pokemon-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        buscarPokemon();
    }
});