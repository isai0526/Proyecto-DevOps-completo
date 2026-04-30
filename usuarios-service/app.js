const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Servicio de usuarios funcionando');
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.listen(3000, () => {
  console.log('Servidor en puerto 3000');
});