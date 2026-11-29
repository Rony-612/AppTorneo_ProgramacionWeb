// Produccion: Flask entrega este build en el mismo dominio que la API,
// por eso la URL es relativa y no hace falta configurar CORS.
export const environment = {
  production: true,
  apiUrl: '/api',
};
