# Simple Ecommerce CMS

Este CMS minimalista proporciona una API HTTP para administrar productos y páginas de contenido para una tienda en línea. Está construido únicamente con módulos nativos de Node.js, sin dependencias externas.

## Uso

1. Ejecutar el servidor:

   ```bash
   node server.js
   ```

2. Interactuar con la API mediante `curl` u otra herramienta:

   - Listar productos: `GET /products`
   - Crear producto: `POST /products` con cuerpo JSON `{ "name": "Camisa", "price": 29.99 }`
   - Ver producto: `GET /products/{id}`
   - Actualizar producto: `PUT /products/{id}` con cuerpo JSON
   - Eliminar producto: `DELETE /products/{id}`

   Operaciones similares están disponibles para las páginas con la ruta `/pages`.

## Notas

Los datos se almacenan en memoria; al reiniciar el servidor se pierden. Este proyecto sirve como punto de partida para un CMS de comercio electrónico más completo.
