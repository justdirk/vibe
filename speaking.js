/* dirk.it — speaking page: video facade, copy-bio, inquiry form (shared by all locales) */
(function () {
  var T = {
    en: { badEmail: "That email address doesn't look right. Please check it, so we can reply.", ok: "Received — thank you. Dirk's office usually gets back to you within two working days.", req: "Please fill in the event, date, city, your name, email and a few words about the event.", reqGeneral: "Please add your name, email and a message.", fail: "Couldn't send right now — please email mail@dirk.it.", sending: "Sending…", btn: "Send inquiry →", copied: "Copied", copy: "Copy bio" },
    de: { badEmail: "Diese E-Mail-Adresse sieht nicht richtig aus. Bitte prüfen, damit wir antworten können.", ok: "Angekommen — danke. Dirks Büro meldet sich innerhalb von zwei Werktagen.", req: "Bitte Event, Datum, Stadt, Name, E-Mail und ein paar Worte zum Event ausfüllen.", reqGeneral: "Bitte Name, E-Mail und Nachricht ausfüllen.", fail: "Senden gerade nicht möglich — bitte an mail@dirk.it schreiben.", sending: "Wird gesendet…", btn: "Anfrage senden →", copied: "Kopiert", copy: "Bio kopieren" },
    es: { badEmail: "Esa dirección de email no parece correcta. Revísala para que podamos responderte.", ok: "Recibido — gracias. La oficina de Dirk responderá en dos días laborables.", req: "Por favor, completa evento, fecha, ciudad, nombre, email y unas líneas sobre el evento.", reqGeneral: "Por favor, añade tu nombre, email y un mensaje.", fail: "No se pudo enviar — escribe a mail@dirk.it.", sending: "Enviando…", btn: "Enviar solicitud →", copied: "Copiado", copy: "Copiar bio" },
    pt: { badEmail: "Esse e-mail não parece correto. Confira para que possamos responder.", ok: "Recebido — obrigado. O escritório do Dirk responde em até dois dias úteis.", req: "Preencha evento, data, cidade, nome, e-mail e algumas linhas sobre o evento.", reqGeneral: "Preencha nome, e-mail e mensagem.", fail: "Não foi possível enviar — escreva para mail@dirk.it.", sending: "Enviando…", btn: "Enviar pedido →", copied: "Copiado", copy: "Copiar bio" },
    it: { badEmail: "Questo indirizzo email non sembra corretto. Controllalo, così possiamo risponderti.", ok: "Ricevuto — grazie. L'ufficio di Dirk risponde entro due giorni lavorativi.", req: "Compila evento, data, città, nome, email e due righe sull'evento.", reqGeneral: "Inserisci nome, email e messaggio.", fail: "Invio non riuscito — scrivi a mail@dirk.it.", sending: "Invio…", btn: "Invia richiesta →", copied: "Copiato", copy: "Copia bio" }
  };
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var t = T[lang] || T.en;

  // scroll reveal + count-up (CSS only hides .rv when <html class="js">)
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function countUp(b) {
    var end = parseInt(b.getAttribute("data-count"), 10), suf = b.textContent.replace(/[0-9]/g, ""), t0 = null;
    if (!end || still) return;
    function step(ts) { if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 1400), e = 1 - Math.pow(1 - k, 3); b.textContent = Math.round(end * e) + suf; if (k < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  window.__rv = 1;
  var rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !still) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in"); io.unobserve(e.target);
        e.target.querySelectorAll("[data-count]").forEach(countUp);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add("in"); }); }

  var fac = document.getElementById("facade");
  if (fac) {
    var play = function () {
      if (fac.querySelector("iframe")) return;
      var i = document.createElement("iframe");
      i.src = "https://www.youtube-nocookie.com/embed/JUSHQc6ueKs?autoplay=1&rel=0";
      i.title = "Dirk Ahlborn — keynote";
      i.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      i.allowFullscreen = true;
      fac.innerHTML = ""; fac.appendChild(i);
    };
    fac.addEventListener("click", play);
    fac.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } });
  }

  document.querySelectorAll(".copybtn").forEach(function (b) {
    b.addEventListener("click", function () {
      var el = document.getElementById(b.getAttribute("data-copy")); if (!el || !navigator.clipboard) return;
      navigator.clipboard.writeText(el.textContent.trim()).then(function () { b.textContent = t.copied; setTimeout(function () { b.textContent = t.copy; }, 1600); });
    });
  });

  var f = document.getElementById("book"), m = document.getElementById("fmsg"), btn = document.getElementById("fbtn"), opened = Date.now();
  if (!f) return;
  var label = btn.textContent; // each form keeps its own button text after a failed send
  function say(text, err) { m.hidden = false; m.className = "msg" + (err ? " err" : ""); m.textContent = text; m.scrollIntoView({ block: "nearest" }); }
  f.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var kind = f.getAttribute("data-kind") || "speaking";
    var d = { kind: kind, opened: opened, lang: lang, page: location.pathname };
    new FormData(f).forEach(function (v, k) { d[k] = v; });
    var missing = kind === "speaking" ? (!d.event_name || !d.event_date || !d.event_city || !d.name || !d.email || !d.message) : (!d.name || !d.email || !d.message);
    if (missing) { say(kind === "speaking" ? t.req : t.reqGeneral, true); return; }
    var mail = f.querySelector('input[type="email"]');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(d.email).trim())) { say(t.badEmail, true); if (mail) mail.focus(); return; }
    btn.disabled = true; btn.textContent = t.sending;
    var stop = window.AbortController ? new AbortController() : null, timer = stop && setTimeout(function () { stop.abort(); }, 20000);
    fetch("https://aibertus.com/api/site-contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(d), signal: stop ? stop.signal : undefined })
      .then(function (r) { clearTimeout(timer); return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (x.ok && x.j.ok) { say(t.ok); f.querySelectorAll("input,select,textarea,button").forEach(function (el) { el.disabled = true; }); }
        else { say(x.j && x.j.error === "missing" ? (kind === "speaking" ? t.req : t.reqGeneral) : t.fail, true); btn.disabled = false; btn.textContent = label; }
      })
      .catch(function () { say(t.fail, true); btn.disabled = false; btn.textContent = label; });
  });
})();
