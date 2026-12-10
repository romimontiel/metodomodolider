/* Protección Anti-Descarga y Modo Solo Lectura — Campus MODO LÍDER® (clave abundancia1818) */
(function () {
  if (window.__modoLiderProtectionLoaded) return;
  window.__modoLiderProtectionLoaded = true;

  // 1. Inyectar bloqueo de impresión y protección visual
  var style = document.createElement('style');
  style.textContent =
    '@media print { html, body { display: none !important; visibility: hidden !important; } }' +
    'video, audio { -webkit-user-drag: none; }' +
    '.ml-protected-badge { display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.72rem; font-weight: 800; color: #8A6405; background: rgba(212,175,55,0.14); border: 1px solid rgba(212,175,55,0.4); border-radius: 999px; padding: 0.2rem 0.65rem; }';
  document.head.appendChild(style);

  // 2. Bloquear clic derecho, guardar (Ctrl+S), imprimir (Ctrl+P) y ver código (Ctrl+U)
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
  });
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && (k === 's' || k === 'p' || k === 'u')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }, true);

  var BLOCKED_DOWNLOAD_EXT = /\.(docx?|pptx?|xlsx?|zip|rar|mp3|mp4|mpeg|m4a|wav|ogg|png|jpe?g|webp|csv|txt)(\?|#|$)/i;
  var PDF_EXT = /\.pdf(\?|#|$)/i;

  function toLocalPath(rawHref) {
    if (!rawHref) return '';
    try {
      var u = new URL(rawHref, window.location.origin);
      if (u.origin !== window.location.origin) return '';
      return u.pathname;
    } catch (e) {
      return rawHref.startsWith('/') ? rawHref.split('?')[0].split('#')[0] : '';
    }
  }

  function extractCardTitle(el) {
    var card = el.closest('.m-card, .download-card, .audio-sec, .card');
    if (card) {
      var h = card.querySelector('h5, h4, h3, strong');
      if (h && h.textContent) return h.textContent.trim();
    }
    return (el.textContent || 'Material Exclusivo').replace(/[⬇️👁️📄✨]/g, '').trim();
  }

  function protectMediaElements() {
    var medias = document.querySelectorAll('video, audio');
    medias.forEach(function (m) {
      m.setAttribute('controlsList', 'nodownload noplaybackrate');
      m.setAttribute('oncontextmenu', 'return false');
      if (m.tagName === 'VIDEO') {
        m.setAttribute('disablePictureInPicture', 'true');
        try { m.disablePictureInPicture = true; } catch (e) {}
      }
    });
  }

  function protectLinksAndCards() {
    var links = document.querySelectorAll('a');
    var seenPdfCards = new WeakSet();

    links.forEach(function (a) {
      if (a.dataset.mlProtected === '1') return;
      var rawHref = a.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('javascript:')) {
        return;
      }

      // Nunca tocar enlaces externos legítimos (WhatsApp, YouTube, Instagram, etc.)
      var isExternal = /^https?:\/\//i.test(rawHref) && rawHref.indexOf(window.location.origin) !== 0;
      if (isExternal) {
        a.removeAttribute('download');
        a.dataset.mlProtected = '1';
        return;
      }

      var hasDownloadAttr = a.hasAttribute('download');
      var txt = (a.textContent || '').toLowerCase();
      var looksLikeDownloadBtn = /descarg|bajar/.test(txt);
      var localPath = toLocalPath(rawHref);

      // A. Enlaces a PDF -> abrir SIEMPRE en nuestro Visor Solo Lectura (sin descarga)
      if (PDF_EXT.test(localPath)) {
        a.removeAttribute('download');
        var card = a.closest('.m-card, .download-card');

        // Si en la misma tarjeta ya existe otro botón que apunta al mismo PDF, ocultar el botón "Descargar" duplicado
        if (card) {
          var samePdfLinks = Array.from(card.querySelectorAll('a')).filter(function (other) {
            return toLocalPath(other.getAttribute('href') || '') === localPath;
          });
          if (samePdfLinks.length > 1 && (hasDownloadAttr || looksLikeDownloadBtn)) {
            a.style.display = 'none';
            a.removeAttribute('href');
            a.dataset.mlProtected = '1';
            return;
          }
        }

        var title = extractCardTitle(a);
        var viewerUrl =
          '/visor_solo_lectura.html?file=' +
          encodeURIComponent(localPath) +
          '&title=' +
          encodeURIComponent(title);

        a.setAttribute('href', viewerUrl);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');

        if (hasDownloadAttr || looksLikeDownloadBtn) {
          a.innerHTML = '<span>&#128065; Abrir PDF (Solo Lectura)</span>';
        } else if (txt.indexOf('ver') !== -1 || txt.indexOf('leer') !== -1) {
          a.innerHTML = '<span>&#128065; Leer PDF (Solo Lectura)</span>';
        }

        if (card) seenPdfCards.add(card);
        a.dataset.mlProtected = '1';
        return;
      }

      // B. Enlaces a archivos descargables NO-PDF (.docx, .pptx, .xlsx, .mp3, .mp4, imágenes descargables, etc.) -> BLOQUEAR / OCULTAR
      if (BLOCKED_DOWNLOAD_EXT.test(localPath) || hasDownloadAttr || looksLikeDownloadBtn) {
        a.removeAttribute('download');
        a.removeAttribute('href');
        a.style.display = 'none';
        a.dataset.mlProtected = '1';
        return;
      }
    });

    // Ocultar tarjetas de material que eran exclusivamente de descarga (ej. DOCX/PPTX sin PDF)
    var cards = document.querySelectorAll('.m-card, .download-card');
    cards.forEach(function (card) {
      var allLinks = Array.from(card.querySelectorAll('a, button'));
      var visibleActions = allLinks.filter(function (el) {
        return el.style.display !== 'none';
      });
      if (allLinks.length > 0 && visibleActions.length === 0) {
        card.style.display = 'none';
        return;
      }

      // Actualizar etiquetas de texto "Descargar" dentro de tarjetas activas
      var spans = card.querySelectorAll('span, p');
      spans.forEach(function (s) {
        if (s.children.length === 0 && /descarg/i.test(s.textContent)) {
          s.textContent = s.textContent
            .replace(/Interactivo\s*\+\s*Descargar\s*PDF/gi, 'Interactivo + Solo Lectura PDF')
            .replace(/PDF\s*Descargable/gi, 'PDF Solo Lectura')
            .replace(/Descargables?/gi, 'Solo Lectura Online')
            .replace(/Descargar/gi, 'Leer Online');
        }
      });
    });

    // Limpiar etiqueta global "PDF + DOCX Descargas" si aparece
    document.querySelectorAll('.stat-badge, .label, .num').forEach(function (el) {
      if (el.children.length === 0) {
        if (/PDF\s*\+\s*DOCX/i.test(el.textContent)) {
          el.textContent = 'PDF ONLINE';
        } else if (/^Descargas$/i.test(el.textContent.trim())) {
          el.textContent = 'Solo Lectura';
        }
      }
    });
  }

  function applyAllProtections() {
    protectMediaElements();
    protectLinksAndCards();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyAllProtections);
  } else {
    applyAllProtections();
  }

  // Reaplicar ante cambios dinámicos en el DOM (cambio de pestañas/paneles)
  var observer = new MutationObserver(function () {
    applyAllProtections();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
