/* Protección Anti-Descarga, Estampado Legal de Workbooks y Auditoría — Campus MODO LÍDER®
 * Clave registrada: modolider2027 / creamillones1818 -> Melany de Lunática Make Up
 * Reglas:
 *  - SOLO los PDFs de Workbooks se pueden descargar, estampando automáticamente en cada página:
 *    "Para uso exclusivo de Melany de Lunática Make Up • Material con derechos de autor • Prohibida su copia y distribución."
 *  - Todo lo demás (otros PDFs, fotos/imágenes, videos, audios, docx, pptx) solo se puede VER online, sin descarga ni captura.
 */
(function () {
  if (window.__modoLiderProtectionLoaded) return;
  window.__modoLiderProtectionLoaded = true;

  var REGISTRO_CLAVE = {
    claveId: 'creamillones1818',
    alumno: 'Melany de Lunática Make Up',
    leyendaLegal:
      'Para uso exclusivo de Melany de Lunática Make Up • Material con derechos de autor (Lic. Romina Lorena Montiel - Método MODO LÍDER) • Prohibida su copia y distribución.'
  };

  function getAlumnaActiva() {
    var authed = localStorage.getItem('alumna_activa_modo_lider_v3') === 'true';
    if (!authed) return null;
    localStorage.setItem('alumna_nombre_registrado', REGISTRO_CLAVE.alumno);
    localStorage.setItem('alumna_clave_id', REGISTRO_CLAVE.claveId);
    return {
      alumno: REGISTRO_CLAVE.alumno,
      claveId: REGISTRO_CLAVE.claveId,
      leyendaLegal: REGISTRO_CLAVE.leyendaLegal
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

  // Cargar pdf-lib dinámicamente solo cuando se descarga un Workbook PDF
  var pdfLibPromise = null;
  function loadPdfLib() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib);
    if (pdfLibPromise) return pdfLibPromise;
    pdfLibPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js';
      s.onload = function () {
        if (window.PDFLib) resolve(window.PDFLib);
        else reject(new Error('PDFLib unavailable'));
      };
      s.onerror = function () { reject(new Error('Failed to load pdf-lib')); };
      document.head.appendChild(s);
    });
    return pdfLibPromise;
  }

  // Descargar Workbook PDF estampando marca de agua + pie legal en TODAS las páginas
  function downloadWatermarkedWorkbook(pdfPath, title, buttonEl) {
    var originalHtml = buttonEl.innerHTML;
    buttonEl.style.pointerEvents = 'none';
    buttonEl.innerHTML = '<span>⏳ Preparando PDF personalizado...</span>';

    sendAudit('DESCARGA_WORKBOOK', pdfPath, 'Workbook PDF estampado: ' + title);

    Promise.all([
      loadPdfLib(),
      fetch(pdfPath).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.arrayBuffer();
      })
    ])
      .then(function (results) {
        var PDFLib = results[0];
        var existingBytes = results[1];
        return PDFLib.PDFDocument.load(existingBytes).then(function (pdfDoc) {
          return pdfDoc.embedFont(PDFLib.StandardFonts.HelveticaBold).then(function (fontBold) {
            var pages = pdfDoc.getPages();
            var diagLine1 = 'USO EXCLUSIVO DE MELANY DE LUNATICA MAKE UP';
            var diagLine2 = 'MATERIAL CON DERECHOS DE AUTOR - PROHIBIDA SU COPIA Y DISTRIBUCION';
            var footerLine =
              'Para uso exclusivo de Melany de Lunatica Make Up | Material con derechos de autor (Lic. Romina Lorena Montiel - Modo Lider) | Prohibida su copia y distribucion.';

            pages.forEach(function (page) {
              var size = page.getSize();
              var w = size.width;
              var h = size.height;

              // Marca de agua diagonal suave en el centro de cada hoja
              page.drawText(diagLine1, {
                x: w * 0.14,
                y: h * 0.44,
                size: Math.max(13, Math.min(20, w * 0.026)),
                font: fontBold,
                color: PDFLib.rgb(0.54, 0.39, 0.02),
                opacity: 0.16,
                rotate: PDFLib.degrees(32)
              });
              page.drawText(diagLine2, {
                x: w * 0.14,
                y: h * 0.39,
                size: Math.max(8, Math.min(11, w * 0.0145)),
                font: fontBold,
                color: PDFLib.rgb(0.45, 0.32, 0.04),
                opacity: 0.15,
                rotate: PDFLib.degrees(32)
              });

              // Pie legal nítido en la parte inferior de cada hoja
              page.drawRectangle({
                x: 16,
                y: 8,
                width: w - 32,
                height: 15,
                color: PDFLib.rgb(0.98, 0.96, 0.92),
                opacity: 0.9
              });
              var footerSize = Math.max(6.2, Math.min(7.5, (w - 40) / 102));
              page.drawText(footerLine, {
                x: 22,
                y: 12.5,
                size: footerSize,
                font: fontBold,
                color: PDFLib.rgb(0.42, 0.28, 0.04),
                opacity: 0.92
              });
            });

            pdfDoc.setSubject(REGISTRO_CLAVE.leyendaLegal);
            pdfDoc.setKeywords(['Uso exclusivo Melany de Lunática Make Up', 'Derechos de autor', 'Prohibida su copia y distribución']);
            return pdfDoc.save();
          });
        });
      })
      .then(function (watermarkedBytes) {
        var blob = new Blob([watermarkedBytes], { type: 'application/pdf' });
        var url = URL.createObjectURL(blob);
        var cleanName = (pdfPath.split('/').pop() || 'Workbook_Modo_Lider.pdf').replace(/\.pdf$/i, '') + '_Melany_Lunatica_MakeUp.pdf';
        var tempLink = document.createElement('a');
        tempLink.href = url;
        tempLink.download = cleanName;
        document.body.appendChild(tempLink);
        tempLink.click();
        document.body.removeChild(tempLink);
        setTimeout(function () { URL.revokeObjectURL(url); }, 15000);
      })
      .catch(function () {
        // Fallback seguro si no carga pdf-lib: abrir en visor solo lectura
        window.open(
          '/visor_solo_lectura.html?file=' + encodeURIComponent(pdfPath) + '&title=' + encodeURIComponent(title),
          '_blank',
          'noopener,noreferrer'
        );
      })
      .finally(function () {
        buttonEl.style.pointerEvents = '';
        buttonEl.innerHTML = originalHtml;
      });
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

      // A. PDFs de WORKBOOKS -> SÍ se pueden descargar, pero ESTAMPANDO el aviso legal y nombre en cada hoja
      if (isWorkbookPdf(localPath, title, txt)) {
        a.removeAttribute('download');
        a.setAttribute('href', '#');
        a.removeAttribute('target');
        a.innerHTML = '<span>&#11015; Descargar Workbook PDF</span>';
        a.addEventListener('click', function (e) {
          e.preventDefault();
          downloadWatermarkedWorkbook(localPath, title, a);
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

        if (hasDownloadAttr || looksLikeDownloadBtn || txt.indexOf('ver') !== -1 || txt.indexOf('leer') !== -1) {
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
