const https = require('https');
const readline = require('readline');

const apiKey = '750801f58d437ac296af8997c3d27f34';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function consultarCiudad() {
  rl.question('¿Qué ciudad quieres consultar? (o escribe "salir" para terminar): ', (ciudad) => {
    if (ciudad.toLowerCase() === 'salir') {
      rl.close();
      return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}`;

    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        const weather = JSON.parse(data);
        if (weather.main && weather.weather) {
          const tempK = weather.main.temp;
          const tempC = tempK - 273.15;
          const humedad = weather.main.humidity;
          const descripcion = weather.weather[0].description;

          console.log(`Temperatura: ${tempC.toFixed(2)}°C`);
          console.log(`Humedad: ${humedad}%`);
          console.log(`Descripción: ${descripcion}`);
        } else {
          console.log('No se encontró la ciudad o hubo un error en la respuesta.');
          if (weather.message) {
            console.log('Mensaje de la API:', weather.message);
          }
        }
        consultarCiudad();
      });
    }).on('error', (err) => {
      console.error('Error: ' + err.message);
      consultarCiudad();
});
  });
}

consultarCiudad();