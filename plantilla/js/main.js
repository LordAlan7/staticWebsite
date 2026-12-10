/**
 * ============================================================
 *  MAIN.JS — Motor de la plantilla
 *
 *  Construye el sitio completo a partir de window.CONFIG.
 *  Cada página HTML solo tiene tres contenedores vacíos:
 *    <header id="main-nav">, <main id="page"> y <footer id="main-footer">.
 *  Qué secciones lleva cada página se define en CONFIG.pages.
 *
 *  Formato de texto en la configuración:
 *    [texto]  → texto resaltado con el degradado del tema
 *    *texto*  → texto en cursiva y negrita
 *    \n       → salto de línea
 * ============================================================
 */
(function () {
  'use strict';

  let CONFIG;

  /* ── Utilidades ── */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const fmt = (s) => esc(s)
    .replace(/\[(.+?)\]/g, '<span class="text-gradient">$1</span>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>');

  // localStorage puede fallar (modo privado, archivo local): no debe romper el sitio
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } },
  };

  const has = (list) => Array.isArray(list) && list.length > 0;
  const delay = (i) => `reveal-delay-${(i % 4) + 1}`;

  const waLink = (msg) =>
    `https://wa.me/${CONFIG.whatsapp.number}?text=${encodeURIComponent(msg || CONFIG.whatsapp.message)}`;

  /**
   * Botón desde la configuración:
   *   { text: "Ver más", href: "servicios.html" }
   *   { text: "Escríbenos", whatsapp: "Mensaje" }   ← abre WhatsApp ("" = mensaje por defecto)
   *   style opcional: primary | outline | whatsapp | dark
   */
  function button(b, defaultStyle = 'primary') {
    if (!b || !b.text) return '';
    const isWa = 'whatsapp' in b;
    const href = isWa ? waLink(typeof b.whatsapp === 'string' ? b.whatsapp : '') : b.href;
    const style = b.style || (isWa ? 'whatsapp' : defaultStyle);
    const ext = isWa ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${esc(href)}" class="btn btn-${style}"${ext}>${esc(b.text)}</a>`;
  }

  function sectionHeader(d) {
    if (!d.subtitle && !d.title && !d.text) return '';
    return `<div class="section-header">
      ${d.subtitle ? `<span class="subtitle reveal">${esc(d.subtitle)}</span>` : ''}
      ${d.title ? `<h2 class="reveal">${fmt(d.title)}</h2>` : ''}
      ${d.text ? `<p class="reveal">${fmt(d.text)}</p>` : ''}
    </div>`;
  }

  const SOCIAL_ICONS = { facebook: 'f', instagram: '📷', tiktok: '♪', twitter: '𝕏', linkedin: 'in', youtube: '▶' };
  function socialLinks() {
    return Object.entries(CONFIG.social || {})
      .filter(([, url]) => url)
      .map(([p, url]) =>
        `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p)}">${SOCIAL_ICONS[p] || esc(p[0])}</a>`)
      .join('');
  }

  /* ════════════════════════════════════════════
     SECCIONES
     Cada función recibe los datos ya combinados:
     CONFIG[tipo] + lo que se escriba en CONFIG.pages.
     Si no hay contenido, devuelve '' y la sección no aparece.
     ════════════════════════════════════════════ */
  const SECTIONS = {

    hero(d) {
      const m = d.media;
      const media = m && m.src
        ? `<div class="hero-image">${m.type === 'video'
            ? `<video autoplay muted loop playsinline class="hero-video"${m.poster ? ` poster="${esc(m.poster)}"` : ''}><source src="${esc(m.src)}" type="video/mp4"></video>`
            : `<img src="${esc(m.src)}" alt="${esc(m.alt)}">`}</div>`
        : '';
      return `<section class="hero${media ? '' : ' hero--solo'}" id="${esc(d.id || 'inicio')}">
        <div class="container">
          <div class="hero-content">
            ${d.subtitle ? `<p class="hero-subtitle subtitle">${esc(d.subtitle)}</p>` : ''}
            <h1>${fmt(d.title || CONFIG.business.name)}</h1>
            ${d.text ? `<p class="hero-text">${fmt(d.text)}</p>` : ''}
            ${has(d.features) ? `<div class="hero-features">${d.features.map((f) => `<div class="hero-feature-item">${esc(f)}</div>`).join('')}</div>` : ''}
            ${has(d.buttons) ? `<div class="hero-cta">${d.buttons.map((b, i) => button(b, i ? 'outline' : 'primary')).join('')}</div>` : ''}
          </div>
          ${media}
        </div>
      </section>`;
    },

    stats(d) {
      const items = d.items || [];
      if (!d.tagline && !items.length) return '';
      return `<div class="stats-bar">
        <div class="container${items.length ? '' : ' stats-bar--solo'}">
          ${d.tagline ? `<div class="stats-tagline">
            ${d.circleText ? `<div class="stats-circle"><span>${esc(d.circleText)}</span><div class="stats-circle-arrow">↗</div></div>` : ''}
            <p>${fmt(d.tagline)}</p>
          </div>` : ''}
          ${items.length ? `<div class="stats-card">${items.map((s, i) => `
            ${i ? '<div class="stats-divider"></div>' : ''}
            <div class="stat-item"><div class="stat-value">${esc(s.value)}</div><div class="stat-label">${esc(s.label)}</div></div>`).join('')}
          </div>` : ''}
        </div>
      </div>`;
    },

    services(d) {
      if (!has(d.items)) return '';
      return `<section class="section services-preview" id="${esc(d.id || 'servicios')}">
        <div class="container">
          ${sectionHeader(d)}
          <div class="services-grid">${d.items.map((s, i) => `
            <div class="card service-card reveal ${delay(i)}">
              <div class="icon">${esc(s.icon)}</div>
              <h3>${esc(s.title)}</h3>
              <p>${esc(s.description)}</p>
              ${s.price ? `<span class="price">${esc(s.price)}</span>` : ''}
            </div>`).join('')}
          </div>
          ${d.button ? `<div class="section-actions reveal">${button(d.button)}</div>` : ''}
        </div>
      </section>`;
    },

    // Lista completa con detalle desplegable. Usa los servicios de CONFIG.services.items.
    servicesDetail(d) {
      const items = d.items || (CONFIG.services && CONFIG.services.items) || [];
      if (!items.length) return '';
      return `<section class="section" id="${esc(d.id || 'servicios')}">
        <div class="container">
          ${sectionHeader(d)}
          <div class="services-page-grid">${items.map((s, i) => `
            <div class="card service-detail-card reveal ${delay(i)}">
              <div class="card-header"><div class="icon">${esc(s.icon)}</div>
                <div><h3>${esc(s.title)}</h3>${s.price ? `<span class="price">${esc(s.price)}</span>` : ''}</div>
              </div>
              <p>${esc(s.description)}</p>
              ${s.details ? `<div class="details"><p>${esc(s.details)}</p></div>` : ''}
            </div>`).join('')}
          </div>
        </div>
      </section>`;
    },

    whyUs(d) {
      if (!has(d.items)) return '';
      return `<section class="section why-us" id="${esc(d.id || 'por-que')}">
        <div class="container">
          ${sectionHeader(d)}
          <div class="why-grid">${d.items.map((w, i) => `
            <div class="card why-card reveal ${delay(i)}">
              <div class="icon">${esc(w.icon)}</div><h3>${esc(w.title)}</h3><p>${esc(w.description)}</p>
            </div>`).join('')}
          </div>
        </div>
      </section>`;
    },

    testimonials(d) {
      if (!has(d.items)) return '';
      return `<section class="section testimonials" id="${esc(d.id || 'testimonios')}">
        <div class="container">
          ${sectionHeader(d)}
          <div class="testimonials-grid">${d.items.map((t, i) => {
            const r = Math.max(0, Math.min(5, t.rating ?? 5));
            return `<div class="testimonial-card reveal ${delay(i)}">
              <div class="testimonial-stars" aria-label="${r} de 5 estrellas">${'★'.repeat(r)}${'☆'.repeat(5 - r)}</div>
              <p class="testimonial-text">"${esc(t.text)}"</p>
              <div class="testimonial-author">
                <div class="testimonial-avatar">${esc((t.name || '?')[0])}</div>
                <div><div class="testimonial-name">${esc(t.name)}</div><div class="testimonial-role">${esc(t.role)}</div></div>
              </div>
            </div>`;
          }).join('')}
          </div>
        </div>
      </section>`;
    },

    gallery(d) {
      if (!has(d.items)) return '';
      return `<section class="section gallery" id="${esc(d.id || 'galeria')}">
        <div class="container">
          ${sectionHeader(d)}
          <div class="gallery-grid">${d.items.map((g) => `
            <div class="gallery-item reveal">
              <img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy">
            </div>`).join('')}
          </div>
        </div>
      </section>`;
    },

    about(d) {
      if (!d.history && !d.mission && !d.vision) return '';
      const img = d.image && d.image.src;
      return `<section class="section" id="${esc(d.id || 'nosotros')}">
        <div class="container">
          <div class="about-content${img ? '' : ' about-content--solo'}">
            <div class="about-text">
              <h2 class="reveal">${fmt(d.title || 'Nuestra [Historia]')}</h2>
              ${d.history ? `<p class="reveal">${fmt(d.history)}</p>` : ''}
              ${d.mission ? `<p class="reveal"><strong>Misión:</strong> ${fmt(d.mission)}</p>` : ''}
              ${d.vision ? `<p class="reveal"><strong>Visión:</strong> ${fmt(d.vision)}</p>` : ''}
              ${has(d.values) ? `<div class="values-list reveal">${d.values.map((v) => `<span>${esc(v)}</span>`).join('')}</div>` : ''}
            </div>
            ${img ? `<div class="about-image reveal"><img src="${esc(d.image.src)}" alt="${esc(d.image.alt)}" loading="lazy"></div>` : ''}
          </div>
        </div>
      </section>`;
    },

    team(d) {
      if (!has(d.items)) return '';
      return `<section class="section section--alt" id="${esc(d.id || 'equipo')}">
        <div class="container">
          ${sectionHeader(d)}
          <div class="team-grid">${d.items.map((m, i) => `
            <div class="team-card reveal ${delay(i)}">
              ${m.photo
                ? `<div class="photo"><img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy"></div>`
                : `<div class="photo team-photo-placeholder"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none" aria-hidden="true"><circle cx="40" cy="30" r="18" fill="rgba(255,255,255,0.85)"/><ellipse cx="40" cy="72" rx="28" ry="18" fill="rgba(255,255,255,0.85)"/></svg></div>`}
              <h3>${esc(m.name)}</h3><p>${esc(m.role)}</p>
            </div>`).join('')}
          </div>
        </div>
      </section>`;
    },

    contact(d) {
      const c = CONFIG.contact || {};
      const tel = c.phone ? `<a href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${esc(c.phone)}</a>` : '';
      const mail = c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : '';
      const info = [
        ['📍', 'Dirección', esc(c.address)],
        ['📞', 'Teléfono', tel],
        ['✉️', 'Email', mail],
        ['🕐', 'Horario', esc(c.hours)],
      ].filter(([, , v]) => v);
      const social = socialLinks();
      const showMap = d.map !== false && CONFIG.maps && CONFIG.maps.embedQuery && typeof renderMap === 'function';

      return `<section class="section" id="${esc(d.id || 'contacto')}">
        <div class="container">
          ${sectionHeader(d)}
          <div class="contact-grid${d.form === false ? ' contact-grid--solo' : ''}">
            ${d.form === false ? '' : `<div class="contact-intro reveal">
              <h2>${fmt(d.formTitle || 'Envíanos un Mensaje')}</h2>
              <p>${fmt(d.formText || 'Completa el formulario y te responderemos lo antes posible.')}</p>
              ${contactFormHTML()}
            </div>`}
            <div class="reveal">
              <div class="contact-info-card">
                <h3>${esc(d.infoTitle || 'Información de Contacto')}</h3>
                ${info.map(([icon, label, value]) => `
                  <div class="contact-info-item">
                    <div class="contact-info-icon">${icon}</div>
                    <div><h4>${label}</h4><p>${value}</p></div>
                  </div>`).join('')}
                ${social ? `<div class="contact-social"><h4>Síguenos</h4><div class="footer-social">${social}</div></div>` : ''}
              </div>
            </div>
          </div>
          ${showMap ? `<div class="reveal">${renderMap(CONFIG)}</div>` : ''}
        </div>
      </section>`;
    },

    cta(d) {
      if (!d.title) return '';
      return `<section class="cta-section" id="${esc(d.id || 'cta')}">
        <div class="container">
          <h2 class="reveal">${fmt(d.title)}</h2>
          ${d.text ? `<p class="reveal">${fmt(d.text)}</p>` : ''}
          ${d.button ? `<div class="reveal">${button(d.button, 'outline')}</div>` : ''}
        </div>
      </section>`;
    },

    // Encabezado de páginas internas (Servicios, Nosotros, Contacto…)
    pageHero(d) {
      return `<section class="page-hero">
        <div class="container">
          ${d.subtitle ? `<span class="subtitle reveal">${esc(d.subtitle)}</span>` : ''}
          <h1 class="reveal">${fmt(d.title)}</h1>
          ${d.text ? `<p class="reveal">${fmt(d.text)}</p>` : ''}
        </div>
      </section>`;
    },
  };

  /* ── Formulario de contacto ──
     Con CONFIG.contact.formspreeId: se envía por correo (Formspree).
     Sin él: arma el mensaje y abre WhatsApp. */
  function contactFormHTML() {
    const viaEmail = !!(CONFIG.contact && CONFIG.contact.formspreeId);
    return `<form id="contact-form" novalidate>
      <div class="form-group"><label for="cf-name">Nombre completo *</label>
        <input type="text" id="cf-name" name="name" placeholder="Tu nombre" required></div>
      ${viaEmail ? `<div class="form-group"><label for="cf-email">Correo electrónico *</label>
        <input type="email" id="cf-email" name="email" placeholder="tu@correo.com" required></div>` : ''}
      <div class="form-group"><label for="cf-phone">Teléfono${viaEmail ? ' (opcional)' : ''}</label>
        <input type="tel" id="cf-phone" name="phone" placeholder="618 000 0000"></div>
      <div class="form-group"><label for="cf-message">Mensaje *</label>
        <textarea id="cf-message" name="message" rows="5" placeholder="¿En qué te podemos ayudar?" required></textarea></div>
      <button type="submit" class="btn ${viaEmail ? 'btn-primary' : 'btn-whatsapp'}">${viaEmail ? 'Enviar Mensaje →' : 'Enviar por WhatsApp →'}</button>
      <div class="form-message" role="status"></div>
    </form>`;
  }

  function bindContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    const msgEl = form.querySelector('.form-message');
    const show = (type, text) => { msgEl.className = `form-message ${type}`; msgEl.textContent = text; };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (!data.name.trim() || !data.message.trim()) return show('error', 'Por favor escribe tu nombre y tu mensaje.');

      // Sin Formspree: abrir WhatsApp con el mensaje armado
      if (!CONFIG.contact.formspreeId) {
        const text = `Hola, soy ${data.name.trim()}.${data.phone ? ` Mi teléfono: ${data.phone}.` : ''}\n${data.message.trim()}`;
        window.open(waLink(text), '_blank', 'noopener');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || '')) return show('error', 'Por favor ingresa un correo electrónico válido.');
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Enviando...';
      btn.disabled = true;
      try {
        const res = await fetch(`https://formspree.io/f/${CONFIG.contact.formspreeId}`, {
          method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Error en el servidor');
        show('success', '¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.');
        form.reset();
      } catch {
        show('error', 'Hubo un error al enviar el mensaje. Por favor intenta de nuevo o escríbenos por WhatsApp.');
      }
      btn.textContent = original;
      btn.disabled = false;
    });
  }

  /* ════════════════════════════════════════════
     ESTRUCTURA GLOBAL
     ════════════════════════════════════════════ */
  function applyTheme() {
    const t = CONFIG.theme;
    if (!t) return;
    const set = (name, value) => value && document.documentElement.style.setProperty(name, value);
    set('--primary', t.primaryColor);
    set('--primary-light', t.primaryLight);
    set('--primary-dark', t.primaryDark);
    set('--accent', t.accentColor);
    set('--surface', t.surfaceColor);
    set('--text-primary', t.textPrimary);
    set('--text-secondary', t.textSecondary);
    set('--white', t.white);
    if (t.gradientStart && t.gradientEnd) {
      set('--gradient', `linear-gradient(135deg, ${t.gradientStart}, ${t.gradientEnd})`);
      set('--gradient-hero', `linear-gradient(160deg, ${t.gradientStart} 0%, ${t.gradientEnd} 50%, ${t.primaryDark || t.gradientEnd} 100%)`);
    }
  }

  const fileOf = (href) => (href || '').split('#')[0].split('/').pop();

  function logoHTML(cls) {
    const b = CONFIG.business;
    return b.logo
      ? `<img src="${esc(b.logo)}" alt="${esc(b.name)} logo" class="${cls}">`
      : `<span>${esc(b.name)}</span>`;
  }

  function buildNavigation(pageKey) {
    const nav = document.getElementById('main-nav');
    if (!nav) return;
    const links = (CONFIG.navigation || []).map((item) => {
      const active = fileOf(item.href) && fileOf(item.href).replace(/\.html?$/, '') === pageKey;
      return `<a href="${esc(item.href)}"${active ? ' class="active" aria-current="page"' : ''}>${esc(item.label)}</a>`;
    }).join('');
    const cta = CONFIG.navCta;
    const ctaHTML = cta
      ? `<a href="${esc('whatsapp' in cta ? waLink(cta.whatsapp) : cta.href)}" class="nav-cta"${'whatsapp' in cta ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(cta.text)}</a>`
      : '';

    nav.innerHTML = `
      <div class="container">
        <a href="${esc(CONFIG.business.homeHref || 'index.html')}" class="nav-logo" aria-label="${esc(CONFIG.business.name)}">${logoHTML('nav-logo-img')}</a>
        <nav class="nav-links" id="nav-links" aria-label="Navegación principal">${links}${ctaHTML}</nav>
        <button class="nav-toggle" id="nav-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-links">
          <span></span><span></span><span></span>
        </button>
      </div>`;

    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-links');
    const close = () => { toggle.classList.remove('active'); menu.classList.remove('active'); toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('active');
      toggle.setAttribute('aria-expanded', String(menu.classList.contains('active')));
    });
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50), { passive: true });
  }

  function buildFooter() {
    const footer = document.getElementById('main-footer');
    if (!footer) return;
    const c = CONFIG.contact || {};
    const services = (CONFIG.services && CONFIG.services.items) || [];
    const servicesHref = (CONFIG.services && CONFIG.services.href) || '#servicios';
    const contactItems = [['📍', c.address], ['📞', c.phone], ['✉️', c.email], ['🕐', c.hours]].filter(([, v]) => v);
    const social = socialLinks();

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">${logoHTML('footer-logo-img')}</div>
            <p class="footer-desc">${esc(CONFIG.business.description)}</p>
            ${social ? `<div class="footer-social">${social}</div>` : ''}
          </div>
          <div>
            <h4>Enlaces</h4>
            <ul class="footer-links">${(CONFIG.navigation || []).map((n) => `<li><a href="${esc(n.href)}">${esc(n.label)}</a></li>`).join('')}</ul>
          </div>
          ${services.length ? `<div>
            <h4>Servicios</h4>
            <ul class="footer-links">${services.slice(0, 4).map((s) => `<li><a href="${esc(servicesHref)}">${esc(s.title)}</a></li>`).join('')}</ul>
          </div>` : '<div></div>'}
          <div>
            <h4>Contacto</h4>
            <ul class="footer-contact">${contactItems.map(([icon, v]) => `<li><span class="icon-contact">${icon}</span><span>${esc(v)}</span></li>`).join('')}</ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} ${esc(CONFIG.business.name)}. Todos los derechos reservados.</p>
          ${CONFIG.footerCredit ? `<p>${fmt(CONFIG.footerCredit)}</p>` : ''}
        </div>
      </div>`;
  }

  /* ── Elementos flotantes: WhatsApp, volver arriba, visor de galería y cookies ── */
  function buildFloating(hasGallery) {
    const extra = [];
    if (typeof renderWhatsAppFloat === 'function') extra.push(renderWhatsAppFloat(CONFIG));
    extra.push('<button class="back-to-top" aria-label="Volver arriba">↑</button>');
    if (hasGallery) {
      extra.push(`<div class="lightbox" role="dialog" aria-label="Vista ampliada de imagen">
        <button class="lightbox-close" aria-label="Cerrar">✕</button><img src="" alt=""></div>`);
    }
    const k = CONFIG.cookies;
    if (k && k.message && store.get('cookiesAccepted') === null) {
      extra.push(`<div class="cookie-banner" role="region" aria-label="Aviso de cookies"><div class="cookie-inner">
        <p>🍪 ${esc(k.message)}</p>
        <div class="cookie-btns"><button class="cookie-accept">${esc(k.acceptText || 'Aceptar')}</button><button class="cookie-reject">${esc(k.rejectText || 'Rechazar')}</button></div>
      </div></div>`);
    }
    document.body.insertAdjacentHTML('beforeend', extra.join(''));

    const backTop = document.querySelector('.back-to-top');
    window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 600), { passive: true });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const lightbox = document.querySelector('.lightbox');
    if (lightbox) {
      document.addEventListener('click', (e) => {
        const img = e.target.closest('.gallery-item')?.querySelector('img');
        if (img) {
          lightbox.querySelector('img').src = img.src;
          lightbox.querySelector('img').alt = img.alt;
          lightbox.classList.add('active');
        } else if (e.target === lightbox || e.target.closest('.lightbox-close')) {
          lightbox.classList.remove('active');
        }
      });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('active'); });
    }

    const banner = document.querySelector('.cookie-banner');
    if (banner) {
      setTimeout(() => banner.classList.add('visible'), 2000);
      const answer = (v) => { store.set('cookiesAccepted', v); banner.classList.remove('visible'); };
      banner.querySelector('.cookie-accept').addEventListener('click', () => answer('true'));
      banner.querySelector('.cookie-reject').addEventListener('click', () => answer('false'));
    }
  }

  /* ── SEO: datos estructurados (JSON-LD) y avisos de demo ── */
  function applySEO() {
    const b = CONFIG.business, c = CONFIG.contact || {}, seo = CONFIG.seo || {};

    // Si el HTML trae el título de la plantilla, usar el de la configuración
    if (document.documentElement.dataset.template !== undefined) {
      document.title = b.tagline ? `${b.name} — ${b.tagline}` : b.name;
      document.querySelector('meta[name="description"]')?.setAttribute('content', b.description || '');
    }

    if (seo.jsonLd !== false) {
      const data = {
        '@context': 'https://schema.org',
        '@type': seo.schemaType || 'LocalBusiness',
        name: b.name,
        description: b.description,
        telephone: c.phone,
        email: c.email,
        url: seo.siteUrl,
        image: seo.ogImage && seo.siteUrl ? new URL(seo.ogImage, seo.siteUrl).href : undefined,
        address: c.city ? { '@type': 'PostalAddress', streetAddress: c.street, addressLocality: c.city, addressRegion: c.region, addressCountry: c.country || 'MX' } : undefined,
        sameAs: Object.values(CONFIG.social || {}).filter(Boolean),
      };
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.textContent = JSON.stringify(data);
      document.head.appendChild(s);
    }

    if (CONFIG.demo) {
      const m = document.createElement('meta');
      m.name = 'robots';
      m.content = 'noindex';
      document.head.appendChild(m);
      document.body.insertAdjacentHTML('afterbegin',
        `<div class="demo-ribbon">${fmt(typeof CONFIG.demo === 'string' ? CONFIG.demo : 'Sitio de demostración')}</div>`);
    }
  }

  function observeReveals() {
    const els = document.querySelectorAll('.reveal:not(.revealed)');
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('revealed')); return; }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    els.forEach((el) => observer.observe(el));
  }

  // Secciones cuyo contenido vive en otra clave de CONFIG
  // (CONFIG.contact guarda teléfono, correo, etc.; los textos de la sección van en contactSection)
  const CONTENT_KEY = { contact: 'contactSection' };

  /* ── Página actual: <body data-page="..."> o el nombre del archivo ── */
  function currentPageKey() {
    if (document.body.dataset.page) return document.body.dataset.page;
    const file = decodeURIComponent(location.pathname.split('/').pop() || '');
    return file.replace(/\.html?$/, '') || 'index';
  }

  /* ════════════════════════════════════════════
     ARRANQUE
     ════════════════════════════════════════════ */
  function init() {
    CONFIG = window.CONFIG;
    if (!CONFIG) { console.error('No se encontró la configuración (config.js).'); return; }

    const pageKey = currentPageKey();
    applyTheme();
    buildNavigation(pageKey);

    const main = document.getElementById('page');
    const entries = (CONFIG.pages && (CONFIG.pages[pageKey] || CONFIG.pages.index)) || [];
    if (main) {
      main.innerHTML = entries.map((entry) => {
        const e = typeof entry === 'string' ? { type: entry } : entry;
        const render = SECTIONS[e.type];
        if (!render) { console.warn(`Sección desconocida: "${e.type}"`); return ''; }
        // Contenido = CONFIG[tipo] + lo escrito en la página (lo de la página gana)
        return render(Object.assign({}, CONFIG[CONTENT_KEY[e.type] || e.type], e));
      }).join('');
    }

    buildFooter();
    buildFloating(!!document.querySelector('.gallery-item'));
    applySEO();
    bindContactForm();

    // Detalle desplegable de servicios
    document.addEventListener('click', (e) => {
      e.target.closest('.service-detail-card')?.querySelector('.details')?.classList.toggle('open');
    });

    observeReveals();
  }

  // Si index.html está cargando un preset de demostración, esperar a que termine
  function boot() {
    if (window.CONFIG_PENDING) document.addEventListener('config:ready', init, { once: true });
    else init();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
