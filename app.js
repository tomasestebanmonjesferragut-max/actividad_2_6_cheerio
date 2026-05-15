const express = require('express');
const libroRoutes = require('./src/routes/libroRoutes');

const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Exponer la carpeta public de forma estática
app.use(express.static('public'));

// Rutas de la API requeridas
app.use('/api', libroRoutes);

// Redirigir la ruta principal al catálogo HTML para evitar el error "Cannot GET /"
app.get('/', (req, res) => {
  res.redirect('/catalogo.html');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});