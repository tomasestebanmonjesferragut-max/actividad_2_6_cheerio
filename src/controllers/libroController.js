const libroService = require('../services/libroService');

async function obtenerTodos(req, res) {
  try {
    const libros = await libroService.listarTodos();
    res.status(200).json({
      exito: true,
      total: libros.length,
      datos: libros
    });
  } catch (error) {
    res.status(500).json({ exito: false, mensaje: 'Error interno al procesar el catálogo.' });
  }
}

async function obtenerDisponibles(req, res) {
  try {
    const libros = await libroService.listarDisponibles();
    res.status(200).json({
      exito: true,
      total: libros.length,
      datos: libros
    });
  } catch (error) {
    res.status(500).json({ exito: false, mensaje: 'Error interno al procesar el catálogo.' });
  }
}

async function obtenerPorCategoria(req, res) {
  try {
    const { categoria } = req.params;
    
    // Validación básica: que venga el parámetro
    if (!categoria || categoria.trim() === '') {
      return res.status(400).json({ exito: false, mensaje: 'Debe proporcionar una categoría válida.' });
    }

    const libros = await libroService.listarPorCategoria(categoria);

    // Si la categoría no existe (arreglo vacío), retornamos 404
    if (libros.length === 0) {
      return res.status(404).json({
        exito: false,
        mensaje: `No se encontraron libros para la categoría: "${categoria}".`
      });
    }

    res.status(200).json({
      exito: true,
      categoria: categoria,
      total: libros.length,
      datos: libros
    });
  } catch (error) {
    res.status(500).json({ exito: false, mensaje: 'Error interno al procesar el catálogo.' });
  }
}

module.exports = {
  obtenerTodos,
  obtenerDisponibles,
  obtenerPorCategoria
};