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

  /* true när senaste inmatningen var en tryckning/ett klick, false efter en tangent.
     Används för att inte visa fokusramen på menylänken efter en tryckning (se hide). */
  var usingPointer = false;

  Array.prototype.forEach.call(document.querySelectorAll(".overlay"), function (el) {
    overlays[el.id] = el;
  });

  document.addEventListener("pointerdown", function () { usingPointer = true; }, true);
  document.addEventListener("keydown", function () { usingPointer = false; }, true);

  /* Teckningarna avkodas i förväg, så att de inte ritas upp mitt i öppningsrörelsen */
  function predecode() {
    Array.prototype.forEach.call(document.querySelectorAll(".overlay__art img"), function (img) {
      if (img.decode) img.decode().catch(function () {});
    });
  }
  if (document.readyState === "complete") predecode();
  else window.addEventListener("load", predecode);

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
    /* Två steg: först visas undersidan utanför skärmen med rörelsen pausad (.is-preparing),
       så att webbläsaren hinner lägga ut och rita den. Rörelsen startar nästa bildruta.
       Annars görs allt det arbetet i rörelsens första bildrutor, vilket ser hackigt ut. */
    el.classList.add("is-open", "is-preparing");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.classList.remove("is-preparing");
      });
    });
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

    el.classList.remove("is-open", "is-preparing");
    if (!instant) startClosing(el);
    current = null;
    document.title = baseTitle;
    root.classList.remove("overlay-open");
    setBackgroundInert(false);

    if (restoreFocus !== false && home) {
      var link = home.querySelector('a[href="#' + id + '"]');
      if (link) {
        /* Efter en tryckning/ett klick får länken fokus utan synlig ram (.no-focus-ring,
           se base.css) tills fokus flyttas därifrån. Med tangentbordet syns ramen som vanligt. */
        if (usingPointer) {
          link.classList.add("no-focus-ring");
          link.addEventListener("blur", function () {
            link.classList.remove("no-focus-ring");
          }, { once: true });
        }
        link.focus({ preventScroll: true, focusVisible: !usingPointer });
      }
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
   - Skickas till FormSubmit (formsubmit.co) med fetch, så att sidan inte laddas om.
     FormSubmit skickar det vidare till e-postadressen i formulärets action. Utan
     JavaScript skickas det som vanligt och FormSubmit visar sin egen sida.
   - Egen validering med tydliga meddelanden under fälten: e-post eller telefon (minst ett
     av dem) och ett meddelande (texterna står i formulärets
     data-msg-*-attribut, så att varje språksida har sina egna).
   - Lyckas det döljs fälten och ett tack visas; annars visas ett felmeddelande med e-postadressen. */

(function () {
  "use strict";

  Array.prototype.forEach.call(document.querySelectorAll(".book-form"), setup);

  function setup(form) {
    var email = form.elements.email;
    var phone = form.elements.phone;
    var message = form.elements.message;
    var button = form.querySelector(".form-button");
    var buttonText = button.textContent;
    var fields = form.querySelector(".book-form__fields");
    var success = form.querySelector(".book-form__status--success");
    var failure = form.querySelector(".book-form__status--error");

    form.noValidate = true;

    /* Telefon: siffror med valfria +, mellanslag, -, /, punkt och parenteser, minst 6 siffror */
    function phoneLooksValid(value) {
      return /^[+\d][\d\s\-\/().]*$/.test(value) && value.replace(/\D/g, "").length >= 6;
    }

    /* E-post eller telefon (eller båda) måste fyllas i. Saknas båda visas felet under e-posten. */
    function problem(input) {
      var value = input.value.trim();
      if (input === message) return value ? "" : form.dataset.msgMessageMissing;
      if (input === email) {
        if (!value) return phone.value.trim() ? "" : form.dataset.msgContactMissing;
        return input.validity.typeMismatch ? form.dataset.msgEmailInvalid : "";
      }
      if (input === phone) {
        return !value || phoneLooksValid(value) ? "" : form.dataset.msgPhoneInvalid;
      }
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
    [email, phone, message].forEach(function (input) {
      input.addEventListener("input", function () {
        if (input.hasAttribute("aria-invalid")) check(input);
        /* Skriver man ett telefonnummer försvinner felet "e-post eller telefon saknas" */
        if (input === phone && email.hasAttribute("aria-invalid")) check(email);
      });
    });

    function showFailure() {
      failure.hidden = false;
      failure.focus();
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      failure.hidden = true;

      var results = [email, phone, message].map(function (input) {
        return { input: input, ok: check(input) };
      });
      var firstBad = results.filter(function (r) { return !r.ok; })[0];
      if (firstBad) {
        firstBad.input.focus();
        return;
      }

      button.disabled = true;
      button.textContent = form.dataset.msgSending;

      /* Tomma kontaktfält skickas inte med (FormSubmit använder fältet "email" som svarsadress) */
      var data = new FormData(form);
      if (!email.value.trim()) data.delete("email");
      if (!phone.value.trim()) data.delete("phone");

      /* FormSubmits AJAX-adress: formsubmit.co/ajax/<adress>. Svaret är JSON med
         success "true" eller "false" (t.ex. innan adressen är aktiverad) och ett meddelande. */
      fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      })
        .then(function (response) {
          if (!response.ok) throw new Error("HTTP " + response.status);
          return response.json();
        })
        .then(function (data) {
          if (String(data.success) !== "true") {
            throw new Error("FormSubmit: " + (data.message || "inte skickat"));
          }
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

/* Språkbyte: intro-animationen spelas igen på den andra språksidan.
   Skriptet i <head> visar introt bara en gång per flik ("mm-intro" i sessionStorage);
   när man klickar på språklänken tas markeringen bort, så att nästa sida spelar det. */

(function () {
  "use strict";

  document.addEventListener("click", function (event) {
    if (!event.target.closest("a.lang__option")) return;
    try {
      sessionStorage.removeItem("mm-intro");
    } catch (e) {}
  });
})();
