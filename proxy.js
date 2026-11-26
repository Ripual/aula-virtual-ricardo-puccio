'use strict';

// Adaptador CommonJS para el cargador de Vercel; ejecuta la lógica original sin modificarla.
async function proxy(request) {
  const { default: handler } = await import('./proxy.mjs');
  return handler(request);
}
module.exports = proxy;
module.exports.default = proxy;
