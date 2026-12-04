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
  /* Fliktiteln visar undersidan medan den är öppen, t.ex. "prices – musik maus" */
  var baseTitle = document.title;

  Array.prototype.forEach.call(document.querySelectorAll(".overlay"), function (el) {
    overlays[el.id] = el;
  });

  function setBackgroundInert(on) {
    if (!home) return;
    home.inert = on;
    if (on) home.setAttribute("aria-hidden", "true");
    else home.removeAttribute("aria-hidden");
  }

  /* Nedåtrörelsen när en undersida stängs: .is-closing (se overlay.css) tas bort när
     animationen är klar, eller efter 0,7 s om animationend uteblir. */
  function startClosing(el) {
    var timer;
    function done(event) {
      if (event && event.target !== el) return;
      stopClosing(el);
    }
    el.classList.add("is-closing");
    el.addEventListener("animationend", done);
    timer = setTimeout(done, 700);
    el._stopClosing = function () {
      el.removeEventListener("animationend", done);
      clearTimeout(timer);
    };
  }

  function stopClosing(el) {
    if (el._stopClosing) el._stopClosing();
    el._stopClosing = null;
    el.classList.remove("is-closing");
  }

  function open(id) {
    var el = overlays[id];
    if (!el || el === current) return;
    /* Byte direkt från en undersida till en annan: den gamla försvinner utan animation */
    if (current) hide(false, true);

    current = el;
    stopClosing(el);
    el.classList.add("is-open");
    var heading = el.querySelector(".overlay__title");
    if (heading) document.title = heading.textContent.trim() + " – musik maus";
    el.scrollTop = 0;
    root.classList.add("overlay-open");
    setBackgroundInert(true);
    el.focus({ preventScroll: true });
  }

  function hide(restoreFocus, instant) {
    if (!current) return;
    var el = current;
    var id = el.id;

    el.classList.remove("is-open");
    if (!instant) startClosing(el);
    current = null;
    document.title = baseTitle;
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

/* Formuläret på Book a session
   - Skickas till Formspree med fetch, så att sidan inte laddas om. Utan JavaScript
     skickas det som vanligt och Formspree visar sin egen tack-sida.
   - Egen validering med tydliga meddelanden under fälten (texterna står i formulärets
     data-msg-*-attribut, så att varje språksida har sina egna).
   - Lyckas det döljs fälten och ett tack visas; annars visas ett felmeddelande med e-postadressen. */

(function () {
  "use strict";

  Array.prototype.forEach.call(document.querySelectorAll(".book-form"), setup);

  function setup(form) {
    var email = form.elements.email;
    var message = form.elements.message;
    var button = form.querySelector(".form-button");
    var buttonText = button.textContent;
    var fields = form.querySelector(".book-form__fields");
    var success = form.querySelector(".book-form__status--success");
    var failure = form.querySelector(".book-form__status--error");

    form.noValidate = true;

    function problem(input) {
      if (!input.value.trim()) {
        return input === email ? form.dataset.msgEmailMissing : form.dataset.msgMessageMissing;
      }
      if (input.validity.typeMismatch) return form.dataset.msgEmailInvalid;
      return "";
    }

    function check(input) {
      var text = problem(input);
      var error = document.getElementById(input.id + "-error");
      error.textContent = text;
      error.hidden = !text;
      if (text) {
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", error.id);
      } else {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
      }
      return !text;
    }

    /* Ett fält som har fått ett fel kontrolleras igen medan man skriver */
    [email, message].forEach(function (input) {
      input.addEventListener("input", function () {
        if (input.hasAttribute("aria-invalid")) check(input);
      });
    });

    function showFailure() {
      failure.hidden = false;
      failure.focus();
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      failure.hidden = true;

      var emailOk = check(email);
      var messageOk = check(message);
      if (!emailOk || !messageOk) {
        (emailOk ? message : email).focus();
        return;
      }

      if (form.action.indexOf("YOUR_FORM_ID") !== -1) {
        console.warn("Formspree är inte inställt: byt YOUR_FORM_ID i formulärets action.");
        showFailure();
        return;
      }

      button.disabled = true;
      button.textContent = form.dataset.msgSending;

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (response) {
          if (!response.ok) throw new Error("HTTP " + response.status);
          form.reset();
          fields.hidden = true;
          success.hidden = false;
          success.focus();
        })
        .catch(showFailure)
        .then(function () {
          button.disabled = false;
          button.textContent = buttonText;
        });
    });
  }
})();
