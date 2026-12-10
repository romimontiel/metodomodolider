/* Protección Anti-Descarga y Auditoría — Campus MODO LÍDER®
 * Clave registrada: micursomodolider / abundancia1818 -> Melany de Lunática
 * Reglas:
 *  - SOLO los PDFs de Workbooks se pueden descargar (y se audita cada descarga).
 *  - Todo lo demás (otros PDFs, fotos/imágenes, videos, audios, docx, pptx) solo se puede VER online, sin descarga ni captura.
 */
(function () {
  if (window.__modoLiderProtectionLoaded) return;
  window.__modoLiderProtectionLoaded = true;

  var REGISTRO_CLAVE = {
    claveId: 'abundancia1818',
    alumno: 'Melany de Lunática'
  };

  function getAlumnaActiva() {
    var authed = localStorage.getItem('alumna_activa_modo_lider_v2') === 'true';
    if (!authed) return null;
    if (!localStorage.getItem('alumna_nombre_registrado')) {
      localStorage.setItem('alumna_nombre_registrado', REGISTRO_CLAVE.alumno);
      localStorage.setItem('alumna_clave_id', REGISTRO_CLAVE.claveId);
    }
    return {
      alumno: localStorage.getItem('alumna_nombre_registrado') || REGISTRO_CLAVE.alumno,
      claveId: localStorage.getItem('alumna_clave_id') || REGISTRO_CLAVE.claveId
    };
  }

  function sendAudit(evento, recurso, detalle) {
    try {
      var info = getAlumnaActiva() || REGISTRO_CLAVE;
      var payload = JSON.stringify({
        alumno: info.alumno,
        claveId: info.claveId,
        evento: evento,
        recurso: recurso || window.location.pathname,
        detalle: detalle || ''
      });
      if (navigator.sendBeacon) {
        var blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon('/api/campus-log', blob);
      } else {
        fetch('/api/campus-log', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true
        }).catch(function () {});
      }
    } catch (e) {}
  }

  // Registrar ingreso de sesión una vez por pestaña
  if (getAlumnaActiva() && !sessionStorage.getItem('ml_logged_page_' + window.location.pathname)) {
    sessionStorage.setItem('ml_logged_page_' + window.location.pathname, '1');
    sendAudit('ACCESO_CAMPUS', window.location.pathname, 'Sesión activa verificada');
  }

  // 1. Inyectar bloqueo de impresión, protección de imágenes/fotos y blur anti-captura
  var style = document.createElement('style');
  style.textContent =
    '@media print { html, body { display: none !important; visibility: hidden !important; } }' +
    'img, video, audio { -webkit-user-drag: none; user-drag: none; -webkit-touch-callout: none; }' +
    'img { user-select: none; -webkit-user-select: none; }' +
    'body.ml-privacy-blur main, body.ml-privacy-blur .wrap, body.ml-privacy-blur .container { filter: blur(14px) !important; transition: filter 0.12s ease; }';
  document.head.appendChild(style);

  // 2. Bloquear clic derecho, guardar (Ctrl+S), imprimir (Ctrl+P), ver código (Ctrl+U) y PrintScreen
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    var targetTag = e.target && e.target.tagName ? e.target.tagName : '';
    if (targetTag === 'IMG' || targetTag === 'VIDEO' || targetTag === 'AUDIO') {
      sendAudit('ALERTA_CLIC_DERECHO_MEDIA', window.location.pathname, 'Elemento: ' + targetTag);
    }
  });

  document.addEventListener('dragstart', function (e) {
    if (e.target && (e.target.tagName === 'IMG' || e.target.tagName === 'VIDEO')) {
      e.preventDefault();
    }
  });

  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if (e.key === 'PrintScreen') {
      e.preventDefault();
      document.body.classList.add('ml-privacy-blur');
      sendAudit('ALERTA_INTENTO_CAPTURA', window.location.pathname, 'Tecla PrintScreen detectada');
      setTimeout(function () { document.body.classList.remove('ml-privacy-blur'); }, 2200);
      return false;
    }
    if ((e.ctrlKey || e.metaKey) && (k === 's' || k === 'p' || k === 'u')) {
      e.preventDefault();
      e.stopPropagation();
      sendAudit('ALERTA_ATAJO_BLOQUEADO', window.location.pathname, 'Atajo Ctrl+' + k.toUpperCase());
      return false;
    }
    if (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && e.shiftKey && (k === 'i' || k === 'j' || k === 'c'))) {
      e.preventDefault();
      e.stopPropagation();
      sendAudit('ALERTA_DEVTOOLS', window.location.pathname, 'Intento de abrir DevTools');
      return false;
    }
  }, true);

  var BLOCKED_DOWNLOAD_EXT = /\.(docx?|pptx?|xlsx?|zip|rar|mp3|mp4|mpeg|m4a|wav|ogg|png|jpe?g|webp|gif|csv|txt)(\?|#|$)/i;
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

  function isWorkbookPdf(localPath, title, linkText) {
    var combined = (localPath + ' ' + title + ' ' + linkText).toLowerCase();
    return PDF_EXT.test(localPath) && /workbook|cuaderno\s+de\s+trabajo/i.test(combined);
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

    var imgs = document.querySelectorAll('img');
    imgs.forEach(function (img) {
      img.setAttribute('draggable', 'false');
      img.setAttribute('oncontextmenu', 'return false');
    });
  }

  function updateStudentBadge() {
    var info = getAlumnaActiva();
    if (!info) return;
    var badgeTxt = document.getElementById('authBadgeTxt');
    if (badgeTxt && badgeTxt.textContent.indexOf('Melany') === -1 && badgeTxt.textContent.indexOf('Alumna') !== -1) {
      badgeTxt.textContent = 'Alumna: ' + info.alumno;
    }
  }

  function protectLinksAndCards() {
    var links = document.querySelectorAll('a');

    links.forEach(function (a) {
      if (a.dataset.mlProtected === '1') return;
      var rawHref = a.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('javascript:')) {
        return;
      }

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
      var title = extractCardTitle(a);

      // A. PDFs de WORKBOOKS -> SÍ se pueden descargar (y registramos la descarga en auditoría)
      if (isWorkbookPdf(localPath, title, txt)) {
        a.addEventListener('click', function () {
          sendAudit('DESCARGA_WORKBOOK', localPath, 'Workbook PDF: ' + title);
        });
        a.dataset.mlProtected = '1';
        return;
      }

      // B. Resto de PDFs (NO workbooks) -> SOLO LECTURA en visor_solo_lectura.html sin descarga
      if (PDF_EXT.test(localPath)) {
        a.removeAttribute('download');
        var card = a.closest('.m-card, .download-card');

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

        var viewerUrl =
          '/visor_solo_lectura.html?file=' +
          encodeURIComponent(localPath) +
          '&title=' +
          encodeURIComponent(title);

        a.setAttribute('href', viewerUrl);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');

        if (hasDownloadAttr || looksLikeDownloadBtn) {
          a.innerHTML = '<span>&#128065; Ver PDF (Solo Lectura)</span>';
        } else if (txt.indexOf('ver') !== -1 || txt.indexOf('leer') !== -1) {
          a.innerHTML = '<span>&#128065; Ver PDF (Solo Lectura)</span>';
        }

        a.dataset.mlProtected = '1';
        return;
      }

      // C. Cualquier otro archivo descargable (.docx, .pptx, .xlsx, .mp3, .mp4, fotos/imágenes, etc.) -> BLOQUEAR / OCULTAR
      if (BLOCKED_DOWNLOAD_EXT.test(localPath) || hasDownloadAttr || looksLikeDownloadBtn) {
        a.removeAttribute('download');
        a.removeAttribute('href');
        a.style.display = 'none';
        a.dataset.mlProtected = '1';
        return;
      }
    });

    // Ocultar tarjetas que quedaron sin acciones visibles (ej. solo DOCX/PPTX/Imagen descargable)
    var cards = document.querySelectorAll('.m-card, .download-card');
    cards.forEach(function (card) {
      var allActions = Array.from(card.querySelectorAll('a, button'));
      var visibleActions = allActions.filter(function (el) {
        return el.style.display !== 'none';
      });
      if (allActions.length > 0 && visibleActions.length === 0) {
        card.style.display = 'none';
      }
    });

    updateStudentBadge();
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

  var observer = new MutationObserver(function () {
    applyAllProtections();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
