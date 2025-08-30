// Traducir texto al idioma de Yoda usando Fun Translations API

const url = 'https://api.funtranslations.com/translate/yoda.json';
const texto = 'Debes aprender el camino de la fuerza';

fetch(url, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded'
  },
  body: `text=${encodeURIComponent(texto)}`
})
  .then(response => response.json())
  .then(data => {
    console.log('Traducción Yoda:', data.contents.translated);
  })
  .catch(error => {
    console.error('Error:', error);
  });

  