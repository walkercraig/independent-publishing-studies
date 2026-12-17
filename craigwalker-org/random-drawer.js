/* ==========================================================================
   craigwalker.org — Static Archive Randomizer (Zero-dependency vanilla JS)
   Surfaces one random notebook entry, one random photograph, and one random
   commonplace quote on each visit (with an understated "Another" control).
   In Jekyll, the <script type="application/json"> pools are emitted at build
   time directly from _posts, _data/photos.yml, and _data/quotes.yml.
   ========================================================================== */
(function () {
  function pickDifferent(pool, currentIndex) {
    if (!pool || pool.length <= 1) return 0;
    var next = Math.floor(Math.random() * pool.length);
    if (next === currentIndex) {
      next = (next + 1) % pool.length;
    }
    return next;
  }

  function initDrawer(config) {
    var dataEl = document.getElementById(config.dataId);
    var hostEl = document.getElementById(config.hostId);
    if (!dataEl || !hostEl) return;

    var pool;
    try {
      pool = JSON.parse(dataEl.textContent);
    } catch (e) {
      return;
    }
    if (!Array.isArray(pool) || !pool.length) return;

    var currentIndex = -1;

    function render(index) {
      currentIndex = index;
      config.render(hostEl, pool[index], function () {
        render(pickDifferent(pool, currentIndex));
      });
    }

    render(Math.floor(Math.random() * pool.length));
  }

  document.addEventListener("DOMContentLoaded", function () {
    /* 1. Random Notebook Entry (observation, note, or verse) */
    initDrawer({
      dataId: "notebook-pool",
      hostId: "notebook-slot",
      render: function (el, item, onNext) {
        el.innerHTML =
          '<div class="notebook-meta-row">' +
            '<div class="notebook-meta">' + item.meta + '</div>' +
            '<button type="button" class="drawer-shuffle" aria-label="Show another notebook entry">Another</button>' +
          '</div>' +
          item.html;
        var btn = el.querySelector(".drawer-shuffle");
        if (btn) btn.addEventListener("click", onNext);
      }
    });

    /* 2. Random Photograph Box */
    initDrawer({
      dataId: "photo-pool",
      hostId: "photo-slot",
      render: function (el, item, onNext) {
        var pos = item.position ? ' style="object-position:' + item.position + ';"' : "";
        el.innerHTML =
          '<div class="notebook-meta-row">' +
            '<div class="notebook-meta">' + item.meta + '</div>' +
            '<button type="button" class="drawer-shuffle" aria-label="Show another photograph">Another</button>' +
          '</div>' +
          '<figure class="cw-figure" style="margin: 0.5rem 0 0;">' +
            '<img class="cw-figure__photo" src="' + item.src + '" alt="' + item.alt + '"' + pos + ' loading="lazy">' +
            '<figcaption>' + item.caption + '</figcaption>' +
          '</figure>';
        var btn = el.querySelector(".drawer-shuffle");
        if (btn) btn.addEventListener("click", onNext);
      }
    });

    /* 3. Random Commonplace Extract / Quote */
    initDrawer({
      dataId: "quote-pool",
      hostId: "quote-slot",
      render: function (el, item, onNext) {
        el.innerHTML =
          '<div class="almanac-extract__rubric">' +
            '<span>' + item.rubric + '</span>' +
            ' &middot; <button type="button" class="drawer-shuffle" aria-label="Show another commonplace quote">Another</button>' +
          '</div>' +
          '<blockquote>' + item.quote + '</blockquote>' +
          '<cite>' + item.cite + '</cite>';
        var btn = el.querySelector(".drawer-shuffle");
        if (btn) btn.addEventListener("click", onNext);
      }
    });
  });
})();
