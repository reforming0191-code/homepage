/* ============================================================
   Reforming 홈페이지 — 화면 동작
   이 파일은 건드리지 않으셔도 됩니다. 내용은 js/catalog-data.js 에서 고치세요.
   - 모든 글자는 textContent 로만 넣습니다(외부에서 온 값도 코드로 실행되지 않습니다).
   - 외부 라이브러리, 분석 도구, 쿠키를 쓰지 않습니다.
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.SITE_DATA || {};
  var SITE = DATA.site || {};
  var BOOKS = Array.isArray(DATA.books) ? DATA.books : [];
  var NOTICES = Array.isArray(DATA.notices) ? DATA.notices : [];
  var FILTERS = Array.isArray(DATA.filters) && DATA.filters.length
    ? DATA.filters
    : [{ id: "all", label: "전체" }];

  var STATUS = {
    "on-sale": "판매 중",
    upcoming: "출간 예정",
    editing: "교정 · 편집 중",
    translating: "번역 중"
  };

  var STORE_LABELS = [
    { key: "kyobo", label: "교보문고" },
    { key: "yes24", label: "예스24" },
    { key: "aladin", label: "알라딘" },
    { key: "milli", label: "밀리의 서재" }
  ];

  var activeFilter = "all";
  var query = "";
  var returnFocus = null;

  /* ---------- 작은 도우미 ---------- */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string" && text) node.textContent = text;
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function formatPrice(value) {
    var num = Number(value);
    if (!isFinite(num) || num <= 0) return "";
    return num.toLocaleString("ko-KR") + (SITE.currency || "원");
  }

  function hasEmail() {
    return typeof SITE.email === "string" && SITE.email.indexOf("@") > 0;
  }

  function mailHref(subject) {
    if (!hasEmail()) return "#contact";
    var value = "mailto:" + SITE.email;
    if (subject) value += "?subject=" + encodeURIComponent(subject);
    return value;
  }

  function statusLabel(book) {
    return STATUS[book.status] || "준비 중";
  }

  function isOnSale(book) {
    return book.status === "on-sale";
  }

  function filterLabel(id) {
    for (var i = 0; i < FILTERS.length; i++) {
      if (FILTERS[i].id === id) return FILTERS[i].label;
    }
    return "";
  }

  function findBook(id) {
    for (var i = 0; i < BOOKS.length; i++) {
      if (BOOKS[i].id === id) return BOOKS[i];
    }
    return null;
  }

  /* ---------- 사이트 문구 채우기 ---------- */

  function applySite() {
    var fields = document.querySelectorAll("[data-site]");
    for (var i = 0; i < fields.length; i++) {
      var value = SITE[fields[i].getAttribute("data-site")];
      if (typeof value === "string" && value) fields[i].textContent = value;
    }

    var policies = DATA.policies || {};
    var notes = document.querySelectorAll("[data-policy]");
    for (var j = 0; j < notes.length; j++) {
      var policy = policies[notes[j].getAttribute("data-policy")];
      if (typeof policy === "string" && policy) notes[j].textContent = policy;
    }

    var banner = document.getElementById("demo-banner");
    if (banner) banner.hidden = SITE.demoBanner !== true;

    var year = document.getElementById("footer-year");
    if (year) year.textContent = String(new Date().getFullYear());

    var emailNodes = document.querySelectorAll("#contact-email, #footer-email, .privacy-mail");
    for (var k = 0; k < emailNodes.length; k++) {
      emailNodes[k].textContent = SITE.email || "[이메일]";
    }

    var mailLink = document.getElementById("contact-mailto");
    if (mailLink) {
      mailLink.setAttribute("href", mailHref("Reforming 홈페이지 문의"));
      if (!hasEmail()) {
        mailLink.setAttribute("title", "catalog-data.js 에 이메일 주소를 넣으면 메일이 열립니다.");
      }
    }

    var footerMail = document.getElementById("footer-email");
    if (footerMail) {
      footerMail.setAttribute("href", hasEmail() ? "mailto:" + SITE.email : "#contact");
    }
  }

  /* ---------- 전용 뷰어 안내 채우기 ---------- */

  function applyViewer() {
    var VIEWER = DATA.viewer || {};

    var fields = document.querySelectorAll("[data-viewer]");
    for (var i = 0; i < fields.length; i++) {
      var value = VIEWER[fields[i].getAttribute("data-viewer")];
      if (typeof value === "string" && value) fields[i].textContent = value;
    }

    var sizes = document.querySelectorAll("[data-viewer-size]");
    for (var j = 0; j < sizes.length; j++) {
      var key = sizes[j].getAttribute("data-viewer-size");
      var size = key === "pc" ? VIEWER.pcSize : (key === "apk" ? VIEWER.apkSize : "");
      if (typeof size === "string" && size) sizes[j].textContent = size;
    }

    var links = document.querySelectorAll("[data-viewer-link]");
    for (var k = 0; k < links.length; k++) {
      var kind = links[k].getAttribute("data-viewer-link");
      var url = kind === "pc" ? VIEWER.pcUrl : (kind === "apk" ? VIEWER.apkUrl : "");
      if (typeof url === "string" && url) links[k].setAttribute("href", url);
    }
  }

  /* ---------- 분류 버튼 ---------- */

  function renderFilters() {
    var box = document.getElementById("category-chips");
    if (!box) return;
    clear(box);

    FILTERS.forEach(function (item) {
      var btn = el("button", "chip", item.label);
      btn.type = "button";
      btn.setAttribute("data-filter", item.id);
      btn.setAttribute("aria-pressed", item.id === activeFilter ? "true" : "false");
      btn.addEventListener("click", function () {
        activeFilter = item.id;
        var all = box.querySelectorAll(".chip");
        for (var i = 0; i < all.length; i++) {
          all[i].setAttribute("aria-pressed", all[i] === btn ? "true" : "false");
        }
        renderBooks();
      });
      box.appendChild(btn);
    });
  }

  /* ---------- 표지 그림 (CSS) ---------- */

  function buildCover(book, size) {
    var cover = el("div", "cover cover-" + (size || "sm"));
    cover.classList.add("theme-" + (book.theme || "navy"));
    cover.classList.add("pattern-" + (book.pattern || "frame"));

    cover.appendChild(el("span", "cover-brand", "REFORMING"));
    cover.appendChild(el("span", "cover-title", book.title));
    cover.appendChild(el("span", "cover-foot", book.year || ""));

    if (size === "sm" && book.sample && book.sample.length) {
      cover.appendChild(el("span", "cover-badge", "샘플"));
    }
    return cover;
  }

  /* ---------- 구매 버튼 ---------- */

  function buildBuyAction(book, size) {
    var base = "btn " + (size === "large" ? "btn-primary btn-lg" : "btn-buy");

    if (isOnSale(book) && book.buyUrl) {
      var link = el("a", base, "전자책 구매하기");
      link.href = book.buyUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("data-buy", book.id);
      return link;
    }

    if (isOnSale(book) && !book.buyUrl) {
      var pending = el("span", base + " is-disabled", "판매 링크 준비 중");
      pending.setAttribute("aria-disabled", "true");
      return pending;
    }

    var notify = el("a", base, "출간 알림 신청");
    notify.href = mailHref("출간 알림 신청 — " + book.title);
    notify.setAttribute("data-notify", book.id);
    if (!hasEmail()) {
      notify.setAttribute("title", "catalog-data.js 에 이메일 주소를 넣으면 메일이 열립니다.");
    }
    return notify;
  }

  function buildPriceLine(book) {
    var wrap = el("p", "book-price");
    var amount = formatPrice(book.price);
    if (amount) {
      if (!isOnSale(book)) wrap.appendChild(el("span", "price-lead", "출간 예정가 "));
      wrap.appendChild(el("span", "price-value", amount));
    } else {
      wrap.appendChild(el("span", "price-value", "가격 미정"));
    }
    if (book.priceNote) wrap.appendChild(el("span", "price-note", book.priceNote));
    return wrap;
  }

  /* ---------- 도서 카드 ---------- */

  function matches(book) {
    var okFilter;
    if (activeFilter === "all") okFilter = true;
    else if (activeFilter === "on-sale") okFilter = isOnSale(book);
    else if (activeFilter === "upcoming") okFilter = book.status === "upcoming";
    else okFilter = book.category === activeFilter;

    if (!okFilter) return false;
    if (!query) return true;

    var hay = [
      book.title, book.subtitle, book.author, book.authorEn,
      book.originalTitle, book.year, book.summary, book.description,
      (book.toc || []).join(" ")
    ].join(" ").toLowerCase();

    return hay.indexOf(query) !== -1;
  }

  function buildBookCard(book) {
    var li = el("li", "book-card");

    var coverBtn = el("button", "card-cover");
    coverBtn.type = "button";
    coverBtn.setAttribute("data-open-book", book.id);
    coverBtn.setAttribute("aria-label", book.title + " 상세 보기");
    coverBtn.appendChild(buildCover(book, "sm"));

    var body = el("div", "book-card-body");

    var badges = el("p", "book-badges");
    badges.appendChild(el("span", "badge badge-" + (book.status || "upcoming"), statusLabel(book)));
    if (book.category) badges.appendChild(el("span", "badge badge-cat", filterLabel(book.category)));
    (book.formats || []).forEach(function (format) {
      badges.appendChild(el("span", "badge badge-format", format));
    });

    var titleWrap = el("h3", "book-title");
    var titleBtn = el("button", "title-button", book.title);
    titleBtn.type = "button";
    titleBtn.setAttribute("data-open-book", book.id);
    titleWrap.appendChild(titleBtn);

    body.appendChild(badges);
    body.appendChild(titleWrap);
    if (book.subtitle) body.appendChild(el("p", "book-subtitle", book.subtitle));
    if (book.author) body.appendChild(el("p", "book-author", book.author));

    body.appendChild(buildPriceLine(book));

    var actions = el("div", "book-actions");
    actions.appendChild(buildBuyAction(book, "small"));

    if (book.sample && book.sample.length) {
      var preview = el("button", "btn btn-outline", "무료 미리보기");
      preview.type = "button";
      preview.setAttribute("data-open-sample", book.id);
      actions.appendChild(preview);
    }

    body.appendChild(actions);
    li.appendChild(coverBtn);
    li.appendChild(body);
    return li;
  }

  function renderBooks() {
    var grid = document.getElementById("book-grid");
    var empty = document.getElementById("empty-state");
    var status = document.getElementById("catalog-status");
    if (!grid) return;

    clear(grid);
    var shown = BOOKS.filter(matches);

    shown.forEach(function (book) {
      grid.appendChild(buildBookCard(book));
    });

    if (empty) empty.hidden = shown.length !== 0;

    var saleEmpty = document.getElementById("empty-sale");
    var defaultEmpty = document.getElementById("empty-default");
    var showSaleMessage = shown.length === 0 && !query && activeFilter === "on-sale";
    if (saleEmpty) saleEmpty.hidden = !showSaleMessage;
    if (defaultEmpty) defaultEmpty.hidden = showSaleMessage;

    if (status) {
      status.textContent = query
        ? "‘" + query + "’ 검색 결과 " + shown.length + "권"
        : filterLabel(activeFilter) + " " + shown.length + "권";
    }
  }

  /* ---------- 도서 상세 ---------- */

  function specRow(list, term, value) {
    if (!value) return;
    var row = el("div", "spec-row");
    row.appendChild(el("dt", null, term));
    row.appendChild(el("dd", null, value));
    list.appendChild(row);
  }

  function buildDetail(book) {
    var wrap = el("div", "detail");

    var coverCol = el("div", "detail-cover");
    coverCol.appendChild(buildCover(book, "lg"));
    wrap.appendChild(coverCol);

    var main = el("div", "detail-main");

    var badges = el("p", "book-badges");
    badges.appendChild(el("span", "badge badge-" + (book.status || "upcoming"), statusLabel(book)));
    if (book.category) {
      badges.appendChild(el("span", "badge badge-cat", filterLabel(book.category)));
    }
    (book.formats || []).forEach(function (format) {
      badges.appendChild(el("span", "badge badge-format", format));
    });
    main.appendChild(badges);

    var h2 = el("h2", "detail-title", book.title);
    h2.id = "book-dialog-title";
    main.appendChild(h2);

    if (book.subtitle) main.appendChild(el("p", "detail-sub", book.subtitle));

    var specs = el("dl", "detail-specs");
    specRow(specs, "원저자", book.author);
    specRow(specs, "원제", book.originalTitle);
    specRow(specs, book.sourceLabel || "저본", [book.year, book.originalLang].filter(Boolean).join(" · "));
    specRow(specs, "판형", (book.formats || []).join(" / "));
    specRow(specs, "분량", book.pages);
    specRow(specs, "옮긴이", SITE.name || "Reforming");
    main.appendChild(specs);

    var box = el("div", "buy-box");
    var priceRow = el("div", "buy-price-row");
    priceRow.appendChild(el("strong", "buy-price", formatPrice(book.price) || "가격 미정"));
    if (book.priceNote) priceRow.appendChild(el("span", "buy-price-note", book.priceNote));
    box.appendChild(priceRow);

    var actions = el("div", "buy-actions");
    actions.appendChild(buildBuyAction(book, "large"));
    if (book.sample && book.sample.length) {
      var sampleBtn = el("button", "btn btn-outline", "무료 미리보기");
      sampleBtn.type = "button";
      sampleBtn.setAttribute("data-open-sample", book.id);
      actions.appendChild(sampleBtn);
    }
    box.appendChild(actions);

    var buyNote = el("p", "buy-note");
    buyNote.textContent = isOnSale(book) && book.buyUrl
      ? "결제는 연결된 판매 페이지에서 이루어집니다. 결제가 끝나면 전용 뷰어의 내 서재에서 이 책을 열람하실 수 있습니다."
      : "아직 판매 전입니다. 알림을 신청해 주시면 출간과 동시에 알려 드립니다.";
    box.appendChild(buyNote);
    main.appendChild(box);

    if (book.description) {
      main.appendChild(el("h3", "detail-h3", "책 소개"));
      main.appendChild(el("p", "detail-text", book.description));
    }

    if (book.toc && book.toc.length) {
      main.appendChild(el("h3", "detail-h3", "목차"));
      var toc = el("ol", "toc-list");
      book.toc.forEach(function (line) {
        toc.appendChild(el("li", null, line));
      });
      main.appendChild(toc);
    }

    main.appendChild(el("h3", "detail-h3", "다른 서점에서 구매"));
    var stores = el("ul", "store-list");
    STORE_LABELS.forEach(function (store) {
      var url = (book.stores && book.stores[store.key]) || "";
      var item = el("li", "store-item");
      if (url) {
        var a = el("a", "store-link", store.label);
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        item.appendChild(a);
      } else {
        item.appendChild(el("span", "store-off", store.label + " · 출간 후 연결"));
      }
      stores.appendChild(item);
    });
    main.appendChild(stores);

    wrap.appendChild(main);
    return wrap;
  }

  /* ---------- 무료 미리보기 ---------- */

  function buildSample(book) {
    var wrap = el("article", "sample");
    wrap.appendChild(el("p", "sample-kicker", "무료 미리보기 · 샘플 번역"));

    var h2 = el("h2", "sample-title", book.title);
    h2.id = "sample-dialog-title";
    wrap.appendChild(h2);
    if (book.subtitle) wrap.appendChild(el("p", "sample-sub", book.subtitle));

    var bodyBox = el("div", "sample-body");
    (book.sample || []).forEach(function (block) {
      var type = block.type || "p";
      if (type === "h") bodyBox.appendChild(el("h3", "sample-h", block.text));
      else if (type === "q") bodyBox.appendChild(el("p", "sample-q", block.text));
      else if (type === "a") bodyBox.appendChild(el("p", "sample-a", block.text));
      else if (type === "note") bodyBox.appendChild(el("p", "sample-note", block.text));
      else bodyBox.appendChild(el("p", "sample-p", block.text));
    });
    wrap.appendChild(bodyBox);

    var foot = el("div", "sample-buy");
    var price = el("p", "sample-price");
    price.appendChild(el("strong", null, formatPrice(book.price) || "가격 미정"));
    if (book.priceNote) price.appendChild(el("span", null, book.priceNote));
    foot.appendChild(price);

    var row = el("div", "sample-buy-actions");
    row.appendChild(buildBuyAction(book, "large"));
    var detailBtn = el("button", "btn btn-ghost", "책 소개 보기");
    detailBtn.type = "button";
    detailBtn.setAttribute("data-open-book", book.id);
    row.appendChild(detailBtn);
    foot.appendChild(row);
    wrap.appendChild(foot);

    return wrap;
  }

  /* ---------- 소식 ---------- */

  function renderNotices() {
    var list = document.getElementById("notice-list");
    if (!list) return;
    clear(list);

    NOTICES.slice().sort(function (a, b) {
      return String(b.date || "").localeCompare(String(a.date || ""));
    }).forEach(function (notice) {
      var li = el("li", "notice-item");
      var details = el("details", "notice-details");
      var summary = el("summary", "notice-summary");

      summary.appendChild(el("time", "notice-date", notice.date || ""));
      summary.appendChild(el("span", "notice-title", notice.title || ""));
      if (notice.isSample) summary.appendChild(el("span", "badge badge-sample", "샘플"));
      summary.appendChild(el("span", "notice-caret", "＋"));

      details.appendChild(summary);
      if (notice.body) details.appendChild(el("p", "notice-body", notice.body));
      li.appendChild(details);
      list.appendChild(li);
    });
  }

  /* ---------- 대화상자 ---------- */

  function syncLock() {
    var anyOpen = document.querySelector("dialog[open]");
    document.body.classList.toggle("is-locked", !!anyOpen);
  }

  function openSheet(dialogId, node, opener) {
    var dlg = document.getElementById(dialogId);
    if (!dlg) return;

    if (node) {
      var host = dlg.querySelector(".sheet-inner");
      if (host) {
        var slot = host.querySelector(".dialog-slot");
        if (!slot) {
          slot = el("div", "dialog-slot");
          host.appendChild(slot);
        }
        clear(slot);
        slot.appendChild(node);
      }
    }

    var fromInsideSheet = !!(opener && opener.closest && opener.closest("dialog"));
    if (!fromInsideSheet) returnFocus = opener || document.activeElement;

    if (!dlg.open) {
      if (typeof dlg.showModal === "function") {
        try {
          dlg.showModal();
        } catch (err) {
          dlg.setAttribute("open", "");
        }
      } else {
        dlg.setAttribute("open", "");
      }
    }

    dlg.scrollTop = 0;
    var inner = dlg.querySelector(".sheet-inner");
    if (inner) inner.scrollTop = 0;
    syncLock();
  }

  function closeSheet(dlg) {
    if (!dlg || !dlg.open) return;
    if (typeof dlg.close === "function") dlg.close();
    else dlg.removeAttribute("open");
    syncLock();
    if (!document.querySelector("dialog[open]") && returnFocus && typeof returnFocus.focus === "function") {
      returnFocus.focus();
      returnFocus = null;
    }
  }

  function openBook(id, opener) {
    var book = findBook(id);
    if (!book) return;
    openSheet("book-dialog", buildDetail(book), opener);
  }

  function openSample(id, opener) {
    var book = findBook(id);
    if (!book) return;
    openSheet("sample-dialog", buildSample(book), opener);
  }

  /* ---------- 이벤트 ---------- */

  function toggleNav(open) {
    var nav = document.getElementById("site-nav");
    var toggle = document.querySelector(".nav-toggle");
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", !!open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    document.body.classList.toggle("nav-open", !!open);
  }

  function bindEvents() {
    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || !target.closest) return;

      var bookBtn = target.closest("[data-open-book]");
      if (bookBtn) {
        event.preventDefault();
        openBook(bookBtn.getAttribute("data-open-book"), bookBtn);
        return;
      }

      var sampleBtn = target.closest("[data-open-sample]");
      if (sampleBtn) {
        event.preventDefault();
        openSample(sampleBtn.getAttribute("data-open-sample"), sampleBtn);
        return;
      }

      var gotoBtn = target.closest("[data-goto]");
      if (gotoBtn) {
        event.preventDefault();
        var gotoId = gotoBtn.getAttribute("data-goto");
        var openDialog = target.closest("dialog");
        if (openDialog) closeSheet(openDialog);
        var dest = document.getElementById(gotoId);
        if (dest) {
          window.setTimeout(function () {
            dest.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 80);
        }
        return;
      }

      var opener = target.closest("[data-open]");
      if (opener) {
        event.preventDefault();
        openSheet(opener.getAttribute("data-open"), null, opener);
        return;
      }

      var closer = target.closest("[data-close]");
      if (closer) {
        event.preventDefault();
        closeSheet(document.getElementById(closer.getAttribute("data-close")));
        return;
      }

      if (target.tagName === "DIALOG" && target.classList.contains("sheet")) {
        closeSheet(target);
      }
    });

    var sheets = document.querySelectorAll("dialog.sheet");
    for (var i = 0; i < sheets.length; i++) {
      sheets[i].addEventListener("close", syncLock);
      sheets[i].addEventListener("cancel", function () {
        window.setTimeout(syncLock, 0);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      var nav = document.getElementById("site-nav");
      if (nav && nav.classList.contains("is-open")) toggleNav(false);
    });

    var search = document.getElementById("book-search");
    var clearBtn = document.getElementById("search-clear");
    if (search) {
      search.addEventListener("input", function () {
        query = search.value.trim().toLowerCase();
        if (clearBtn) clearBtn.hidden = query.length === 0;
        renderBooks();
      });
      search.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && search.value) {
          event.stopPropagation();
          search.value = "";
          query = "";
          if (clearBtn) clearBtn.hidden = true;
          renderBooks();
        }
      });
    }

    if (clearBtn && search) {
      clearBtn.addEventListener("click", function () {
        search.value = "";
        query = "";
        clearBtn.hidden = true;
        renderBooks();
        search.focus();
      });
    }

    var navToggle = document.querySelector(".nav-toggle");
    if (navToggle) {
      navToggle.addEventListener("click", function () {
        var isOpen = navToggle.getAttribute("aria-expanded") === "true";
        toggleNav(!isOpen);
      });
    }

    var nav = document.getElementById("site-nav");
    if (nav) {
      nav.addEventListener("click", function (event) {
        if (event.target.tagName === "A") toggleNav(false);
      });
    }

    var copyBtn = document.getElementById("copy-email");
    if (copyBtn) copyBtn.addEventListener("click", copyEmail);

    var header = document.querySelector(".site-header");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-stuck", window.scrollY > 8);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  function copyEmail() {
    var status = document.getElementById("copy-status");
    var address = SITE.email || "";
    if (!hasEmail()) {
      if (status) status.textContent = "이메일 주소가 아직 설정되지 않았습니다.";
      return;
    }

    var done = function (ok) {
      if (!status) return;
      status.textContent = ok
        ? "주소를 복사했습니다. " + address
        : "복사가 되지 않으면 주소를 길게 눌러 선택해 주세요. " + address;
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).then(function () {
        done(true);
      }).catch(function () {
        done(fallbackCopy(address));
      });
      return;
    }
    done(fallbackCopy(address));
  }

  function fallbackCopy(text) {
    try {
      var box = document.createElement("textarea");
      box.value = text;
      box.setAttribute("readonly", "");
      box.style.position = "fixed";
      box.style.top = "-1000px";
      document.body.appendChild(box);
      box.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(box);
      return ok;
    } catch (err) {
      return false;
    }
  }

  /* ---------- 시작 ---------- */

  /* 다른 파일(js/auth.js)이 쓰는 작은 연결고리 */
  window.REFORMING = {
    el: el,
    clear: clear,
    formatPrice: formatPrice,
    findBook: findBook,
    buildCover: buildCover,
    openSheet: openSheet,
    closeSheet: closeSheet,
    statusLabel: statusLabel
  };

  function init() {
    applySite();
    applyViewer();
    renderFilters();
    renderBooks();
    renderNotices();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
