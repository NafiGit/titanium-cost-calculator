(function () {
  "use strict";

  var MODELS = [
    { name: "Gemini Titanium", priceIn: 6, priceOut: 30, pass: 76.19 },
    { name: "Gemini 4 Neon", priceIn: 3, priceOut: 15, pass: 46.03 },
    { name: "Gemini 4 Carbon", priceIn: 4, priceOut: 20, pass: 11.90 }
  ];

  var tokIn = document.getElementById("tokIn");
  var tokOut = document.getElementById("tokOut");
  var cardsEl = document.getElementById("cards");

  function num(el) {
    var v = parseFloat(el.value);
    return isFinite(v) && v >= 0 ? v : 0;
  }
  function money(x) {
    return "$" + x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function field(label, cls, value, step, max) {
    return '<label>' + label + '<input type="number" class="' + cls + '" min="0"' +
      (max ? ' max="' + max + '"' : "") + ' step="' + step + '" value="' + value + '"></label>';
  }

  MODELS.forEach(function (m, i) {
    var card = document.createElement("article");
    card.className = "card";
    card.innerHTML =
      "<h2>" + m.name + "</h2>" +
      '<div class="inputs">' +
      field("Input $/1M", "pin", m.priceIn, "0.01") +
      field("Output $/1M", "pout", m.priceOut, "0.01") +
      field("Pass@1 %", "pass", m.pass, "0.01", 100) +
      "</div>" +
      '<dl class="outputs">' +
      '<div><dt>Cost per attempt</dt><dd class="o-attempt"></dd></div>' +
      '<div><dt>Cost per solved task</dt><dd class="o-solved"></dd></div>' +
      '<div><dt>Solved tasks per $100</dt><dd class="o-per100"></dd></div>' +
      "</dl>" +
      '<div class="bar-label">Solved tasks per $100: <span class="o-barval"></span></div>' +
      '<div class="bar-track"><div class="bar-fill" role="img"></div></div>' +
      '<p class="warn"></p>';
    cardsEl.appendChild(card);
    m.el = card;
  });

  function render() {
    var tin = num(tokIn), tout = num(tokOut);
    var rows = MODELS.map(function (m) {
      var e = m.el;
      var pin = num(e.querySelector(".pin"));
      var pout = num(e.querySelector(".pout"));
      var pass = Math.min(num(e.querySelector(".pass")), 100);
      var attempt = tin / 1e6 * pin + tout / 1e6 * pout;
      var frac = pass / 100;
      var valid = frac > 0 && attempt > 0;
      var solved = frac > 0 ? attempt / frac : null;
      var per100 = valid ? 100 / solved : 0;
      return { m: m, attempt: attempt, frac: frac, solved: solved, per100: per100 };
    });
    var max = Math.max.apply(null, rows.map(function (r) { return r.per100; }));

    rows.forEach(function (r) {
      var e = r.m.el;
      e.querySelector(".o-attempt").textContent = money(r.attempt);
      e.querySelector(".o-solved").textContent = r.solved === null ? "n/a" : money(r.solved);
      e.querySelector(".o-per100").textContent = r.frac > 0 && r.attempt > 0 ? r.per100.toFixed(1) : (r.frac > 0 ? "n/a" : "0.0");
      e.querySelector(".o-barval").textContent = e.querySelector(".o-per100").textContent;
      var pct = max > 0 ? (r.per100 / max) * 100 : 0;
      var fill = e.querySelector(".bar-fill");
      fill.style.width = pct + "%";
      fill.setAttribute("aria-label", r.m.name + " solved tasks per 100 dollars: " + e.querySelector(".o-per100").textContent);
      e.querySelector(".warn").textContent = r.frac <= 0
        ? "0% pass rate: no tasks solved, cost per solved task is undefined."
        : (r.attempt <= 0 ? "Cost per attempt is $0, so solved tasks per $100 is undefined." : "");
    });
  }

  document.addEventListener("input", render);
  render();
})();
