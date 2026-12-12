
exports.handler = async (event) => {
  const params = event.queryStringParameters || {};

  if (params.error) {
    return {
      statusCode: 400,
      body: "Error de autorización: " + params.error
    };
  }

  if (!params.code) {
    return {
      statusCode: 400,
      body: "Callback activo. Esperando código de autorización de Mercado Libre."
    };
  }

  return {
    statusCode: 200,
    headers: { "Content-Type": "text/html" },
    body: "<h2>Autorización recibida correctamente</h2><p>Ya recibimos el código de Mercado Libre. Falta completar el intercambio por tokens.</p>"
  };
};
