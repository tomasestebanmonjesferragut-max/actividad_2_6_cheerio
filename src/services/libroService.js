const fs = require('fs').promises;
const path = require('path');
const cheerio = require('cheerio');

// Función privada para extraer y parsear los datos del HTML
async function obtenerDatosCatalogo() {
  // RUTA ACTUALIZADA: apuntando a la subcarpeta html
  const filePath = path.join(__dirname, '../../public/catalogo.html');
  
  // Leer el archivo
  const html = await fs.readFile(filePath, 'utf-8');
  
  // Cargar el HTML en cheerio
  const $ = cheerio.load(html);
  const libros = [];

  // Iterar sobre cada elemento con la clase "libro" dentro de #catalogo
  $('#catalogo .libro').each((index, element) => {
    const id = parseInt($(element).attr('data-id'));
    const categoria = $(element).attr('data-categoria');
    const titulo = $(element).find('.titulo').text().trim();
    const autor = $(element).find('.autor').text().trim();
    // Limpiamos los textos extra para dejar solo los datos
    const isbn = $(element).find('.isbn').text().replace('ISBN:', '').trim();
    const anio = parseInt($(element).find('.anio').text().replace('Año:', '').trim());
    const editorial = $(element).find('.editorial').text().replace('Editorial:', '').trim();
    const ubicacion = $(element).find('.ubicacion').text().trim();
    
    // Verificamos si tiene la clase "disponible" para determinar el estado
    const estado = $(element).find('.estado').hasClass('disponible') ? 'disponible' : 'prestado';

    libros.push({
      id, categoria, titulo, autor, isbn, anio, editorial, estado, ubicacion
    });
  });

  return libros;
}

// Retorna todos los libros
async function listarTodos() {
  return await obtenerDatosCatalogo();
}

// Retorna solo los libros disponibles
async function listarDisponibles() {
  const libros = await obtenerDatosCatalogo();
  return libros.filter(libro => libro.estado === 'disponible');
}

// Retorna libros filtrados por categoría
async function listarPorCategoria(categoriaBuscada) {
  const libros = await obtenerDatosCatalogo();
  return libros.filter(libro => libro.categoria.toLowerCase() === categoriaBuscada.toLowerCase());
}

module.exports = {
  listarTodos,
  listarDisponibles,
  listarPorCategoria
};