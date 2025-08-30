// obtener el nombre del pokemon desde los argumentos de la linea de comandos
const nombrePokemon = process.argv[2];
fetch('https://pokeapi.co/api/v2/pokemon/' + nombrePokemon)
  .then(response => {
    if (!response.ok) {
      throw new Error(`No se encontró el Pokémon '${nombrePokemon}'`);
    }
    return response.json();
  })
  .then(data => {
    console.log('Nombre:', data.name);
    console.log('id:', data.id);
    console.log('Peso:', data.weight, 'Altura:', data.height);
    console.log('Tipo:', data.types.map(type => type.type.name).join(', '));
  })
  .catch(error => {
    console.error('Error:', error.message);
    console.log(`Error: No se encontró el Pokémon '${nombrePokemon}'`);
});