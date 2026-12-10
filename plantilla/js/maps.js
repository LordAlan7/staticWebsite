/**
 * Mapa de Google (sin clave de API: no expone credenciales ni requiere facturación).
 * main.js lo llama desde la sección de contacto.
 */
function renderMap(config) {
  const m = config.maps || {};
  if (!m.embedQuery) return '';
  const q = encodeURIComponent(m.embedQuery);
  const src = `https://maps.google.com/maps?q=${q}&z=${m.zoom || 15}&output=embed`;
  return `
    <div class="map-container">
      <iframe src="${src}" allowfullscreen loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Ubicación de ${config.business.name}"></iframe>
    </div>
    <p class="map-link"><a href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener noreferrer">Abrir en Google Maps →</a></p>`;
}
