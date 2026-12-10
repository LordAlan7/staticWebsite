/**
 * Google Maps Embed
 */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('google-map');
  if (!container || !CONFIG.maps.embedQuery) return;

  // Mapa sin clave de API: no expone credenciales ni requiere facturación en Google Cloud
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(CONFIG.maps.embedQuery)}&z=${CONFIG.maps.zoom}&output=embed`;

  container.innerHTML = `
    <div class="map-container">
      <iframe src="${src}" allowfullscreen loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Ubicación de ${CONFIG.business.name}">
      </iframe>
    </div>`;
});
