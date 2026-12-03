/* Overlays för undersidorna (about, book, prices, contact).
   - Adressens #hash styr vilken overlay som är öppen, så länkar går att dela och
     webbläsarens bakåtknapp stänger overlayen.
   - X och Esc stänger. Fokus flyttas in i overlayen och tillbaka till länken som öppnade den.
   - Startsidan bakom görs `inert` (går inte att klicka eller tabba till) och scrollen låses. */

(function () {
  "use strict";

  var root = document.documentElement;
  var home = document.querySelector(".home");
  var overlays = {};
  var current = null;
  /* true när overlayen öppnades med en länk på sidan: då går ”stäng” tillbaka i historiken */
  var openedFromPage = false;

  Array.prototype.forEach.call(document.querySelectorAll(".overlay"), function (el) {
    overlays[el.id] = el;
  });

  function setBackgroundInert(on) {
    if (!home) return;
    home.inert = on;
    if (on) home.setAttribute("aria-hidden", "true");
    else home.removeAttribute("aria-hidden");
  }

  function open(id) {
    var el = overlays[id];
    if (!el || el === current) return;
    if (current) hide(false);

    current = el;
    el.classList.add("is-open");
    el.scrollTop = 0;
    root.classList.add("overlay-open");
    setBackgroundInert(true);
    el.focus({ preventScroll: true });
  }

  function hide(restoreFocus) {
    if (!current) return;
    var id = current.id;

    current.classList.remove("is-open");
    current = null;
    root.classList.remove("overlay-open");
    setBackgroundInert(false);

    if (restoreFocus !== false && home) {
      var link = home.querySelector('a[href="#' + id + '"]');
      if (link) link.focus({ preventScroll: true });
    }
  }

  function sync() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (overlays[id]) {
      open(id);
    } else {
      openedFromPage = false;
      hide();
    }
  }

  function close() {
    if (!current) return;
    if (openedFromPage) {
      /* Tillbaka till startsidans adress (utan #); hashchange stänger overlayen */
      openedFromPage = false;
      history.back();
    } else {
      /* Sidan laddades direkt med t.ex. #prices: ta bort #hash utan ny historikpost */
      history.replaceState(null, "", location.pathname + location.search);
      sync();
    }
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (!link) return;

    if (link.classList.contains("overlay__close")) {
      event.preventDefault();
      close();
      return;
    }

    var href = link.getAttribute("href") || "";
    if (href.charAt(0) === "#" && overlays[href.slice(1)] && !current) {
      openedFromPage = true;
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && current) {
      event.preventDefault();
      close();
    }
  });

  window.addEventListener("hashchange", sync);
  sync();
})();
