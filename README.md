# Catálogo Digital de Biblioteca Universitaria - Actividad 2.6

## Objetivo
El objetivo de este proyecto es modernizar el acceso a la información de la Biblioteca IP Santo Tomás. Se implementó un servicio backend en Node.js y Express que procesa un archivo HTML estático (`catalogo.html`) heredado de un sistema legacy. Utilizando la librería **Cheerio**, el sistema extrae la información del DOM y la expone de forma estructurada a través de una API RESTful con respuestas en formato JSON.

## Instalación

1. Clonar este repositorio en tu máquina local.
2. Abrir la terminal en el directorio raíz del proyecto.
3. Ejecutar el siguiente comando para instalar las dependencias necesarias (Express y Cheerio):
   ```bash
   npm install