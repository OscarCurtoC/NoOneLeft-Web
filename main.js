// No One Left — promo site. Language switch, nav state, scroll reveal, trailer embed.
(function () {
  "use strict";

  // English lives in the HTML; this table only holds the other languages.
  var I18N = {
    es: {
      "nav.trailer": "Tráiler",
      "nav.features": "Características",
      "nav.press": "Prensa",
      "cta.wishlist": "Deseados",
      "cta.wishlistSteam": "Añadir a deseados en Steam",
      "hero.tag": "Supervivencia zombi cooperativa de sofá para 1–4 jugadores",
      "hero.sub": "Próximamente en PC",
      "trailer.title": "Tráiler",
      "trailer.soon": "Tráiler muy pronto",
      "features.title": "Sobrevivid juntos",
      "f1.title": "Un sofá. Cuatro supervivientes.",
      "f1.body": "Llama a hasta tres amigos y jugad juntos en pantalla partida, de 1 a 4 jugadores. ¿No hay sofá? Invítalos con Remote Play Together de Steam y compartid la pantalla en línea.",
      "f2.title": "Cada partida, un mapa nuevo",
      "f2.body": "Salas, caminos y sorpresas se generan en cada partida. Gana dinero con cada baja, abre salas nuevas, aguanta oleada tras oleada y gasta tus monedas en ventajas para la siguiente.",
      "f3.title": "Conoce a Skrungs",
      "f3.body": "Medio humano, medio zombi y siempre un poco borracho. Skrungs, el mercader ambulante, aparece en mitad de la partida con armas, mejoras y tratos de los que mejor no fiarse.",
      "c1.title": "Prueba modificadores locos",
      "c1.body": "Mejórate a ti, mejora tus armas y acumula distintos modificadores: balas de fuego, hielo, explosivas, teledirigidas, drones…",
      "c2.title": "Clases con habilidades",
      "c2.body": "Ninja, médico, caballero y más. Cada clase se juega distinto y aporta su propia habilidad al equipo.",
      "c3.title": "Variedad de enemigos",
      "c3.body": "Zombis básicos, voladores, raros y bosses que te obligan a cambiar de táctica.",
      "c4.title": "Eventos especiales",
      "c4.body": "Salas cerradas, hordas por sorpresa, apagones y muchos más cuando menos te lo esperas.",
      "c5.title": "Ventajas roguelite",
      "c5.body": "Gasta lo que ganas entre partidas en ventajas permanentes. Las partidas más fáciles pagan menos monedas.",
      "c6.title": "Hecho para el sofá",
      "c6.body": "Pensado para mando desde el primer día. Entra, elige clase y a jugar.",
      "band.title": "Que no se quede nadie atrás",
      "press.title": "Prensa",
      "press.dev": "Desarrollador",
      "press.platform": "Plataforma",
      "press.release": "Lanzamiento",
      "press.releaseVal": "Próximamente",
      "press.players": "Jugadores",
      "press.playersVal": "1–4 en cooperativo local · Remote Play Together",
      "press.genre": "Género",
      "press.genreVal": "Supervivencia zombi cooperativa cenital, roguelite",
      "press.body": "No One Left es un juego cooperativo de supervivencia zombi con vista cenital para 1 a 4 jugadores en una sola pantalla. Aguanta oleadas cada vez más duras, abre salas en un mapa generado por procedimientos y monta combos de armas absurdos con tus amigos.",
      "press.contact": "Claves, kit de prensa y entrevistas:",
      "footer.contact": "Contacto",
      "footer.rights": "Todos los derechos reservados."
    }
  };

  var nodes = document.querySelectorAll("[data-i18n]");
  var english = {};
  for (var i = 0; i < nodes.length; i++) english[nodes[i].getAttribute("data-i18n")] = nodes[i].textContent;

  function setLang(lang) {
    var table = I18N[lang] || {};
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      nodes[i].textContent = table[key] || english[key];
    }
    document.documentElement.lang = I18N[lang] ? lang : "en";
    var buttons = document.querySelectorAll(".lang button");
    for (var b = 0; b < buttons.length; b++) buttons[b].setAttribute("aria-pressed", String(buttons[b].dataset.lang === document.documentElement.lang));
    try { localStorage.setItem("nol-lang", document.documentElement.lang); } catch (e) {}
  }

  // Priority: ?lang= in the URL, then the visitor's last choice, then the browser language.
  var initial = new URLSearchParams(location.search).get("lang");
  if (!initial) { try { initial = localStorage.getItem("nol-lang"); } catch (e) {} }
  if (!initial) initial = (navigator.language || "en").slice(0, 2).toLowerCase();
  if (initial !== "en") setLang(initial);

  document.querySelector(".lang").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-lang]");
    if (btn) setLang(btn.dataset.lang);
  });

  // Solid nav once the hero scrolls away.
  var nav = document.querySelector(".nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 60); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Fade sections in as they enter the screen.
  var revealables = document.querySelectorAll(".feature, .card, .video, .press-grid, .band-inner");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.15 });
    revealables.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  // Trailer: set data-youtube="VIDEO_ID" in index.html. The iframe loads only on click
  // (youtube-nocookie, no YouTube cookies until the visitor presses play).
  var video = document.querySelector(".video");
  var id = video.getAttribute("data-youtube");
  if (id) {
    video.classList.add("has-video");
    video.querySelector(".video-overlay p").remove();
    video.querySelector(".video-placeholder img").src = "https://i.ytimg.com/vi/" + encodeURIComponent(id) + "/maxresdefault.jpg";
    video.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
      f.title = "No One Left trailer";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      video.innerHTML = "";
      video.appendChild(f);
    }, { once: true });
  }
})();
