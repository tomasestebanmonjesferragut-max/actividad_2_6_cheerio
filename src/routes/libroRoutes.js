const express = require('express');
const router = express.Router();
const libroController = require('../controllers/libroController');

// GET /api/libros -> Retorna todos los libros
router.get('/libros', libroController.obtenerTodos);

// GET /api/libros/disponibles -> Retorna solo los disponibles
router.get('/libros/disponibles', libroController.obtenerDisponibles);

// GET /api/libros/categoria/:categoria -> Filtra por categoría
router.get('/libros/categoria/:categoria', libroController.obtenerPorCategoria);

module.exports = router;