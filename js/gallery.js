(function () {
  var raw = Array.isArray(window.ARTWORKS) ? window.ARTWORKS : [];
  var info = window.SHOP_INFO || {};
  var works = prepare(raw);
  var current = -1;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  setUpReveal();

  var portfolioEl = document.getElementById("portfolio-grid");
  var shopEl = document.getElementById("shop-grid");
  var dialog = document.getElementById("detail");
  var home = document.getElementById("home");
  var selling = false;

  fillCounts();

  if ((!portfolioEl && !shopEl) || !dialog || !home) return;

  if (!works.length) {
    var emptyHost = portfolioEl || shopEl;
    emptyHost.innerHTML = '<p class="empty">No paintings yet. Add one in js/artworks.js, then refresh this page.</p>';
    return;
  }

  if (portfolioEl) renderCards(portfolioEl, listFor(portfolioEl));
  if (shopEl) renderCards(shopEl, listFor(shopEl));
  if (portfolioEl && portfolioEl.getAttribute("data-show") === "slider") wireSlider(portfolioEl);

  var photoBox = document.getElementById("detail-photo");
  var wallToggle = document.getElementById("detail-wall-toggle");
  var wallEl = document.getElementById("detail-wall");

  home.addEventListener("click", function (event) {
    var button = event.target.closest("[data-id]");
    if (!button) return;
    selling = sells(button.closest("[data-show]"));
    openById(button.getAttribute("data-id"));
  });

  document.getElementById("detail-close").addEventListener("click", function () {
    dialog.close();
  });
  document.getElementById("detail-prev").addEventListener("click", function () { step(-1); });
  document.getElementById("detail-next").addEventListener("click", function () { step(1); });

  if (wallToggle) {
    wallToggle.addEventListener("click", function () {
      setWall(!photoBox.classList.contains("is-wall"));
    });
    window.addEventListener("resize", function () {
      if (photoBox.classList.contains("is-wall")) drawWall();
    });
  }

  dialog.addEventListener("click", function (event) {
    var rect = dialog.getBoundingClientRect();
    var inside = event.clientX >= rect.left && event.clientX <= rect.right &&
      event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) dialog.close();
  });

  dialog.addEventListener("close", function () {
    current = -1;
    if (location.hash.indexOf("#painting-") === 0) setHash(location.pathname + location.search);
  });

  dialog.addEventListener("keydown", function (event) {
    // Arrow keys move between paintings, except inside the finish choice,
    // where they move between the options.
    if (event.target && event.target.closest && event.target.closest(".options")) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function () {
      if (dialog.open) dialog.close();
    });
  });

  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();

  /* Data --------------------------------------------------------------- */

  function prepare(list) {
    var seen = Object.create(null);
    return list.map(function (work) {
      var title = text(work && work.title) || "Untitled";
      var base = text(work && work.id) || slug(title) || "painting";
      var id = base;
      var n = 2;
      while (seen[id]) {
        id = base + "-" + n;
        n += 1;
      }
      seen[id] = true;
      return {
        id: id,
        title: title,
        year: work && work.year != null ? text(work.year) : "",
        medium: text(work && work.medium),
        size: text(work && work.size),
        status: normalizeStatus(work && work.status),
        price: text(work && work.price),
        framedPrice: text(work && work.framedPrice),
        image: imageSrc(work && work.image),
        description: text(work && work.description),
        proof: text(work && work.proof),
        paypalLink: text(work && work.paypalLink),
        paypalButtonId: text(work && work.paypalButtonId),
        framedPaypalLink: text(work && work.framedPaypalLink),
        framedPaypalButtonId: text(work && work.framedPaypalButtonId),
        home: Boolean(work && work.home),
        shopHome: Boolean(work && work.shopHome),
        blank: Boolean(work && work.blank) || !text(work && work.image)
      };
    });
  }

  function sells(el) {
    var mode = el && el.getAttribute("data-show");
    return mode === "shop" || mode === "shop-home";
  }

  function listFor(el) {
    var mode = el.getAttribute("data-show") || "all";
    if (mode === "slider") return works.filter(function (work) { return !work.blank; });
    if (mode === "shop-home") return works.filter(function (work) { return work.shopHome; });
    if (mode === "shop") return works.filter(function (work) { return !work.blank; });
    return works;
  }

  function paintingCount() {
    return works.filter(function (work) { return !work.blank; }).length;
  }

  // Links marked data-count get a real number, so "See all" says how much is behind it.
  function fillCounts() {
    var n = paintingCount();
    if (!n) return;
    document.querySelectorAll("[data-count]").forEach(function (el) {
      el.textContent = "See all " + n + (n === 1 ? " painting" : " paintings");
    });
  }

  /* Cards -------------------------------------------------------------- */

  function renderCards(container, list) {
    container.replaceChildren();
    if (!list.length) {
      container.innerHTML = '<p class="empty">Nothing in this group yet.</p>';
      return;
    }
    var forSale = sells(container);
    list.forEach(function (work) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "art-card";
      button.setAttribute("data-id", work.id);
      button.setAttribute("data-status", work.status);

      var photo = document.createElement("span");
      photo.className = "art-photo";
      if (work.image && !work.blank) {
        var img = document.createElement("img");
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        fadeInWhenLoaded(img);
        img.src = work.image;
        photo.appendChild(img);
      } else if (work.blank) {
        photo.classList.add("is-blank");
        photo.textContent = "Coming soon";
      } else {
        photo.classList.add("is-missing");
        photo.textContent = "Add an image";
      }
      button.appendChild(photo);

      if (!work.blank) {
        var title = document.createElement("span");
        title.className = "art-title";
        title.textContent = work.title;
        button.appendChild(title);
      }
      button.setAttribute("aria-label", work.blank ? "Coming soon" : work.title + (forSale ? ", " + priceLabel(work) : ""));

      if (forSale) {
        var price = document.createElement("span");
        price.className = "art-price";
        if (work.status === "sold") price.classList.add("is-sold");
        if (work.status === "not-for-sale") price.classList.add("is-nfs");
        price.textContent = priceLabel(work);
        button.appendChild(price);
      }
      container.appendChild(button);
    });

    if (container.getAttribute("data-show") === "slider") {
      var more = document.createElement("a");
      more.className = "see-all-card";
      more.href = "portfolio.html";
      more.append("See all");
      var small = document.createElement("small");
      small.textContent = paintingCount() + " paintings →";
      more.appendChild(small);
      container.appendChild(more);
    }
  }

  function fadeInWhenLoaded(img) {
    img.classList.add("is-loading");
    function done() { img.classList.remove("is-loading"); }
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  }

  function wireSlider(scroller) {
    var prev = document.querySelector(".slider-prev");
    var next = document.querySelector(".slider-next");
    var drag = { on: false, x: 0, left: 0, moved: false };

    function stepCard(dir) {
      var card = scroller.querySelector(".art-card");
      var gap = parseFloat(getComputedStyle(scroller).columnGap) || 0;
      var amount = card ? card.getBoundingClientRect().width + gap : 280;
      scroller.scrollBy({ left: dir * amount, behavior: reduceMotion ? "auto" : "smooth" });
    }

    // Hide an arrow when there is nothing more in that direction.
    function updateArrows() {
      var max = scroller.scrollWidth - scroller.clientWidth - 2;
      if (prev) prev.disabled = scroller.scrollLeft <= 2;
      if (next) next.disabled = scroller.scrollLeft >= max;
    }

    if (prev) prev.addEventListener("click", function () { stepCard(-1); });
    if (next) next.addEventListener("click", function () { stepCard(1); });
    scroller.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    window.addEventListener("load", updateArrows);
    updateArrows();

    scroller.addEventListener("pointerdown", function (event) {
      if (event.pointerType === "touch") return;
      drag.on = true;
      drag.moved = false;
      drag.x = event.clientX;
      drag.left = scroller.scrollLeft;
    });
    scroller.addEventListener("pointermove", function (event) {
      if (!drag.on) return;
      var dx = event.clientX - drag.x;
      if (Math.abs(dx) > 6) drag.moved = true;
      scroller.scrollLeft = drag.left - dx;
    });
    function endDrag() { drag.on = false; }
    scroller.addEventListener("pointerup", endDrag);
    scroller.addEventListener("pointercancel", endDrag);
    scroller.addEventListener("click", function (event) {
      if (!drag.moved) return;
      event.preventDefault();
      event.stopPropagation();
      drag.moved = false;
    }, true);
  }

  /* Detail ------------------------------------------------------------- */

  function openById(id) {
    var index = works.findIndex(function (work) { return work.id === id; });
    if (index === -1) return;
    show(index);
  }

  function show(index) {
    var work = works[index];
    if (!work) return;
    current = index;

    var img = document.getElementById("detail-image");
    var missing = document.getElementById("detail-missing");
    setWall(false);
    photoBox.classList.toggle("is-blank", Boolean(work.blank));
    if (missing) missing.hidden = Boolean(work.image) || Boolean(work.blank);
    if (work.image && !work.blank) {
      img.hidden = false;
      img.src = work.image;
      img.alt = work.title;
    } else {
      img.hidden = true;
      img.removeAttribute("src");
      img.alt = "";
    }

    var canWall = Boolean(wallToggle && work.image && !work.blank && parseSize(work.size));
    if (wallToggle) wallToggle.hidden = !canWall;
    photoBox.classList.toggle("has-wall-toggle", canWall);

    var available = selling && work.status === "available";
    document.getElementById("detail-eyebrow").textContent = available ? "Original oil painting" : "Painting";
    document.getElementById("detail-title").textContent = work.title;
    // A real word of praise, a show or a collection goes right under the title.
    var proof = document.getElementById("detail-proof");
    if (proof) {
      proof.textContent = work.proof;
      proof.hidden = !work.proof;
    }
    document.getElementById("detail-description").textContent = work.description;

    var options = selling ? buyOptions(work) : [];
    var facts = document.getElementById("detail-facts");
    facts.replaceChildren();
    var rows = [];
    // The price comes first, large, and needs no "Price" label to read as one.
    // When there is a finish to choose, the choice shows the prices instead.
    if (selling && options.length < 2) rows.push(["Price", priceLabel(work), true]);
    rows.push(["Year", work.year], ["Medium", work.medium], ["Size", work.size]);
    rows.forEach(function (row) {
      if (!row[1]) return;
      var wrap = document.createElement("div");
      var dt = document.createElement("dt");
      var dd = document.createElement("dd");
      dt.textContent = row[0];
      dd.textContent = row[1];
      if (row[2]) {
        wrap.className = "is-highlight";
        dt.className = "visually-hidden";
      }
      wrap.append(dt, dd);
      facts.appendChild(wrap);
    });

    renderBuy(work, options);

    if (!dialog.open) dialog.showModal();
    setHash("#painting-" + work.id);
  }

  // One entry per finish the painting can be bought in, each with one price.
  function buyOptions(work) {
    if (work.status !== "available") return [];
    var list = [];
    var plain = buyOffer(work.paypalLink, work.paypalButtonId, work.status);
    var framed = buyOffer(work.framedPaypalLink, work.framedPaypalButtonId, work.status);
    if (work.price) list.push({ key: "unframed", name: work.framedPrice ? "Unframed" : "Original", price: formatPrice(work.price), offer: plain });
    if (work.framedPrice) list.push({ key: "framed", name: "Framed", price: formatPrice(work.framedPrice), offer: framed });
    return list;
  }

  function renderBuy(work, options) {
    var buy = document.getElementById("detail-buy");
    buy.replaceChildren();
    if (!selling) return;

    if (work.status === "sold") {
      buy.appendChild(note("This painting has sold."));
      buy.appendChild(row(askLink(work, "Ask about similar work", "btn-ghost")));
      return;
    }
    if (work.status !== "available") return;

    var scarcity = document.createElement("p");
    scarcity.className = "scarcity";
    scarcity.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z"/></svg><span>One of one. This is the only original.</span>';
    buy.appendChild(scarcity);

    if (!options.length) {
      buy.appendChild(row(askLink(work, "Ask about this painting", "btn-primary")));
      buy.appendChild(infoNote());
      return;
    }

    // Smart default: start on the first finish that can actually be bought.
    var chosen = options.find(function (option) { return option.offer; }) || options[0];

    if (options.length > 1) {
      var steps = document.createElement("ol");
      steps.className = "steps";
      steps.innerHTML = '<li data-step="1" aria-current="step">Choose a finish</li><li data-step="2">Pay on PayPal</li>';
      buy.appendChild(steps);

      var set = document.createElement("fieldset");
      set.className = "options";
      var legend = document.createElement("legend");
      legend.className = "visually-hidden";
      legend.textContent = "Choose a finish";
      set.appendChild(legend);
      options.forEach(function (option) {
        var label = document.createElement("label");
        label.className = "option";
        var input = document.createElement("input");
        input.type = "radio";
        input.name = "finish";
        input.value = option.key;
        input.checked = option === chosen;
        var name = document.createElement("span");
        name.className = "option-name";
        name.textContent = option.name;
        var price = document.createElement("span");
        price.className = "option-price";
        price.textContent = option.price;
        label.append(input, name, price);
        label.classList.toggle("is-checked", input.checked);
        input.addEventListener("change", function () {
          chosen = option;
          set.querySelectorAll(".option").forEach(function (el) {
            el.classList.toggle("is-checked", el.querySelector("input").checked);
          });
          updateAction();
        });
        set.appendChild(label);
      });
      buy.appendChild(set);
    }

    var actionRow = document.createElement("div");
    actionRow.className = "buy-row";
    buy.appendChild(actionRow);
    var payNote = document.createElement("p");
    payNote.className = "buy-note";
    buy.appendChild(payNote);
    buy.appendChild(infoNote());

    function updateAction() {
      actionRow.replaceChildren();
      payNote.classList.remove("is-warning");
      if (chosen.offer) {
        var link = document.createElement("a");
        link.className = "btn btn-primary";
        link.href = chosen.offer.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Get yours, " + chosen.price;
        actionRow.appendChild(link);
        if (chosen.offer.placeholder) {
          payNote.classList.add("is-warning");
          payNote.textContent = "Placeholder link. Replace the PayPal fields before sharing these buttons.";
        } else {
          payNote.textContent = "Opens PayPal in a new tab to pay.";
        }
      } else {
        actionRow.appendChild(askLink(work, "Ask to buy, " + chosen.price, "btn-primary"));
        payNote.textContent = "Online checkout isn't set up for this finish yet, so this opens an email to Liz.";
      }
    }
    updateAction();
  }

  // Shipping and returns, from SHOP_INFO in artworks.js when it is filled in.
  function infoNote() {
    var p = document.createElement("p");
    p.className = "buy-note";
    var shipping = text(info.shipping);
    var returns = text(info.returns);
    if (shipping || returns) {
      p.textContent = [shipping, returns].filter(Boolean).join(" ");
      return p;
    }
    p.append("Shipping, framing and returns are under ");
    var a = document.createElement("a");
    a.href = "index.html#faq";
    a.textContent = "Before you buy";
    p.append(a, ".");
    return p;
  }

  function note(message) {
    var p = document.createElement("p");
    p.className = "buy-note";
    p.textContent = message;
    return p;
  }

  function row(child) {
    var div = document.createElement("div");
    div.className = "buy-row";
    div.appendChild(child);
    return div;
  }

  function askLink(work, label, style) {
    var link = document.createElement("a");
    link.className = "btn " + style;
    link.href = "mailto:" + text(info.email) + "?subject=" + encodeURIComponent("About “" + work.title + "”");
    link.textContent = label;
    return link;
  }

  /* See it on a wall ---------------------------------------------------- */

  var SOFA_IN = 84;      // sofa width, inches
  var SOFA_H_IN = 32;    // sofa height, inches
  var GAP_IN = 10;       // space between the sofa back and the painting
  var SCENE_IN = 140;    // width of wall shown, inches

  function setWall(on) {
    if (!photoBox || !wallToggle) return;
    photoBox.classList.toggle("is-wall", on);
    wallToggle.setAttribute("aria-pressed", on ? "true" : "false");
    wallToggle.textContent = on ? "Back to the painting" : "See it on a wall";
    if (on) drawWall();
    else if (wallEl) wallEl.replaceChildren();
  }

  function drawWall() {
    var work = works[current];
    var size = work && parseSize(work.size);
    var img = document.getElementById("detail-image");
    if (!size || !wallEl) return;
    if (!img.complete || !img.naturalWidth) {
      img.addEventListener("load", drawWall, { once: true });
      return;
    }
    var w = photoBox.clientWidth;
    var h = photoBox.clientHeight;
    var floorTop = h * 0.74;
    // Sizes are written width × height, but the photo decides which way it hangs.
    var landscape = img.naturalWidth >= img.naturalHeight;
    var artW = landscape ? Math.max(size[0], size[1]) : Math.min(size[0], size[1]);
    var artH = landscape ? Math.min(size[0], size[1]) : Math.max(size[0], size[1]);
    var top = 40;
    var k = Math.min(w / SCENE_IN, (floorTop - top) / (SOFA_H_IN + GAP_IN + artH));

    wallEl.replaceChildren();
    var caption = document.createElement("p");
    caption.className = "wall-caption";
    caption.textContent = "To scale above an 84 in sofa. This painting is " + work.size + ".";

    var sofa = document.createElement("div");
    sofa.className = "wall-sofa";
    sofa.style.width = SOFA_IN * k + "px";
    sofa.style.bottom = (h - floorTop) - 2 + "px";
    sofa.innerHTML = '<svg viewBox="0 0 84 32" aria-hidden="true"><g fill="currentColor"><rect x="5" y="2" width="74" height="16" rx="3"/><rect x="0" y="9" width="10" height="19" rx="3"/><rect x="74" y="9" width="10" height="19" rx="3"/><rect x="7" y="16" width="70" height="11" rx="2" opacity="0.88"/><rect x="6" y="28" width="3" height="4"/><rect x="75" y="28" width="3" height="4"/></g></svg>';

    var art = document.createElement("div");
    art.className = "wall-art";
    art.style.width = artW * k + "px";
    art.style.height = artH * k + "px";
    art.style.bottom = (h - floorTop) + (SOFA_H_IN + GAP_IN) * k + "px";
    var copy = document.createElement("img");
    copy.src = img.src;
    copy.alt = "";
    art.appendChild(copy);

    wallEl.append(caption, art, sofa);
  }

  function parseSize(value) {
    var raw = text(value);
    var match = /(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)/i.exec(raw);
    if (!match) return null;
    var a = parseFloat(match[1]);
    var b = parseFloat(match[2]);
    if (!a || !b) return null;
    if (/cm/i.test(raw)) {
      a /= 2.54;
      b /= 2.54;
    }
    return [a, b];
  }

  /* Helpers ------------------------------------------------------------- */

  function step(delta) {
    if (current < 0 || works.length < 2) return;
    show((current + delta + works.length) % works.length);
  }

  function syncFromHash() {
    var hash = location.hash;
    if (hash.indexOf("#painting-") !== 0) {
      if (dialog.open) dialog.close();
      return;
    }
    selling = Boolean(shopEl) && !portfolioEl;
    openById(decodeURIComponent(hash.slice("#painting-".length)));
  }

  function buyOffer(link, buttonId, status) {
    if (status !== "available") return null;
    var placeholder = /placeholder/i.test(link) || /placeholder/i.test(buttonId);
    var url = httpUrl(link);
    if (!url && buttonId && !/placeholder/i.test(buttonId)) url = hosted(buttonId);
    if (!url && buttonId && /placeholder/i.test(buttonId)) url = hosted("PLACEHOLDER");
    if (!url) return null;
    return { url: url, placeholder: placeholder };
  }

  function hosted(id) {
    return "https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=" + encodeURIComponent(id);
  }

  function priceLabel(work) {
    if (work.blank) return "";
    if (work.status === "sold") return "Sold";
    if (work.status === "not-for-sale") return "Not for sale";
    if (!work.price) return "Price on request";
    return formatPrice(work.price);
  }

  function formatPrice(price) {
    var raw = text(price);
    if (!raw) return "";
    if (/^\$/.test(raw) || /[a-z]/i.test(raw)) return raw;
    var amount = Number(raw.replace(/,/g, ""));
    if (Number.isFinite(amount)) return "$" + amount.toLocaleString("en-US");
    return raw;
  }

  function normalizeStatus(value) {
    var status = String(value || "available").trim().toLowerCase().replace(/[\s_]+/g, "-");
    if (status === "sold") return "sold";
    if (status === "not-for-sale" || status === "nfs" || status === "notforsale") return "not-for-sale";
    return "available";
  }

  function imageSrc(value) {
    var src = text(value);
    if (!src) return "";
    if (/^https?:\/\//i.test(src) || src.indexOf("/") !== -1 || src.indexOf("\\") !== -1) return src;
    return "images/" + src;
  }

  function httpUrl(value) {
    if (!value) return "";
    try {
      var url = new URL(value, window.location.href);
      if (url.protocol === "http:" || url.protocol === "https:") return url.href;
    } catch (error) {
      return "";
    }
    return "";
  }

  function setHash(hash) {
    try {
      if ((location.pathname + location.search + location.hash) !== hash && location.hash !== hash) {
        history.replaceState(null, "", hash);
      }
    } catch (error) {
      // Some browsers block history changes on file:// pages. The painting still opens.
    }
  }

  // Sections slide in while they fade in, once, each as one group.
  function setUpReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        seen.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    items.forEach(function (el) { seen.observe(el); });
  }

  function slug(value) {
    return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function text(value) {
    return value == null ? "" : String(value).trim();
  }
})();
