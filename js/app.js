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

  function storeLinks(book) {
    var links = [];
    STORE_LABELS.forEach(function (store) {
      var url = (book.stores && book.stores[store.key]) || "";
      if (url) links.push({ label: store.label, url: url });
    });
    return links;
  }

  /* ---------- 사이트 문구 채우기 ---------- */

  function applySite() {
    var fields = document.querySelectorAll("[data-site]");
    for (var i = 0; i < fields.length; i++) {
      var value = SITE[fields[i].getAttribute("data-site")];
      if (typeof value === "string" && value) fields[i].textContent = value;
    }

    var banner = document.getElementById("demo-banner");
    if (banner) banner.hidden = SITE.demoBanner !== true;

    var year = document.getElementById("footer-year");
    if (year) year.textContent = String(new Date().getFullYear());

    var emailNodes = document.querySelectorAll("#contact-email, #footer-email");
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

  /* ---------- 미리보기 여부 ---------- */

  /* catalog-data.js 의 previewReady 가 true 인 책에만 [무료 미리보기] 를 띄웁니다.
     sample 에는 [이 책에 대하여] 같은 머리말만 있고 본문 샘플 번역이 아직 없는 책은
     previewReady: false 로 두어, "미리보기" 배지·단추가 약속을 못 지키는 일을 막습니다. */
  function hasPreview(book) {
    return !!(book && book.previewReady === true && book.sample && book.sample.length);
  }

  function hasIntro(book) {
    return !!(book && book.sample && book.sample.length);
  }

  /* ---------- 표지 그림 (CSS) ---------- */

  function buildCover(book, size) {
    var cover = el("div", "cover cover-" + (size || "sm"));

    if (typeof book.coverImage === "string" && book.coverImage) {
      /* 표지 이미지가 있는 책: 그림을 그대로 보여 주고 CSS 글자·무늬는 넣지 않습니다. */
      cover.classList.add("cover-image");
      var img = document.createElement("img");
      img.className = "cover-img";
      img.src = book.coverImage;
      img.alt = book.title + " 표지";
      img.loading = "lazy";
      img.decoding = "async";
      cover.appendChild(img);
    } else {
      cover.classList.add("theme-" + (book.theme || "navy"));
      cover.classList.add("pattern-" + (book.pattern || "frame"));

      cover.appendChild(el("span", "cover-brand", "REFORMING"));
      cover.appendChild(el("span", "cover-title", book.title));
      cover.appendChild(el("span", "cover-foot", book.year || ""));
    }

    if (size === "sm" && hasPreview(book)) {
      cover.appendChild(el("span", "cover-badge", "미리보기"));
    }
    return cover;
  }

  function buildBadges(book) {
    var badges = el("p", "book-badges");
    badges.appendChild(el("span", "badge badge-" + (book.status || "upcoming"), statusLabel(book)));
    if (book.category) badges.appendChild(el("span", "badge badge-cat", filterLabel(book.category)));
    (book.formats || []).forEach(function (format) {
      badges.appendChild(el("span", "badge badge-format", format));
    });
    return badges;
  }

  /* ---------- 도서 카드 ---------- */

  function matches(book) {
    var okFilter;
    if (activeFilter === "all") okFilter = true;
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

    var titleWrap = el("h3", "book-title");
    var titleBtn = el("button", "title-button", book.title);
    titleBtn.type = "button";
    titleBtn.setAttribute("data-open-book", book.id);
    titleWrap.appendChild(titleBtn);

    body.appendChild(buildBadges(book));
    body.appendChild(titleWrap);
    if (book.subtitle) body.appendChild(el("p", "book-subtitle", book.subtitle));
    if (book.author) body.appendChild(el("p", "book-author", book.author));
    if (book.summary) body.appendChild(el("p", "book-summary", book.summary));

    var actions = el("div", "book-actions");
    var detail = el("button", "btn btn-primary", "책 소개");
    detail.type = "button";
    detail.setAttribute("data-open-book", book.id);
    actions.appendChild(detail);

    if (hasPreview(book)) {
      var preview = el("button", "btn btn-outline", "무료 미리보기");
      preview.type = "button";
      preview.setAttribute("data-open-sample", book.id);
      actions.appendChild(preview);
    } else if (hasIntro(book)) {
      var intro = el("button", "btn btn-outline", "이 책에 대하여");
      intro.type = "button";
      intro.setAttribute("data-open-sample", book.id);
      actions.appendChild(intro);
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

    if (status) {
      status.textContent = query
        ? "‘" + query + "’ 검색 결과 " + shown.length + "권"
        : filterLabel(activeFilter) + " " + shown.length + "권";
    }
  }

  /* ---------- 출간 안내 ---------- */

  function buildPublishBox(book) {
    var box = el("div", "publish-box");
    box.appendChild(el("p", "publish-lead", statusLabel(book) + "입니다"));

    var links = storeLinks(book);
    if (links.length) {
      var note = el("p", "publish-note", "출간되면 아래 서점에서 만나보실 수 있습니다.");
      box.appendChild(note);
      var stores = el("ul", "store-list");
      links.forEach(function (item) {
        var li = el("li", "store-item");
        var a = el("a", "store-link", item.label);
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        li.appendChild(a);
        stores.appendChild(li);
      });
      box.appendChild(stores);
    } else {
      box.appendChild(el("p", "publish-note", "출간되면 주요 서점을 통해 만나보실 수 있습니다. 일정이 정해지면 소식란에 올리고, 문의로 책 이름을 남겨 주시면 메일로도 알려 드립니다."));
    }

    if (hasPreview(book)) {
      var actions = el("div", "publish-actions");
      var sampleBtn = el("button", "btn btn-primary", "무료 미리보기");
      sampleBtn.type = "button";
      sampleBtn.setAttribute("data-open-sample", book.id);
      actions.appendChild(sampleBtn);
      box.appendChild(actions);
    } else if (hasIntro(book)) {
      box.appendChild(el("p", "publish-note", "무료 미리보기(본문 샘플 번역)는 번역을 마친 뒤 공개합니다."));
      var introActions = el("div", "publish-actions");
      var introBtn = el("button", "btn btn-outline", "이 책에 대하여");
      introBtn.type = "button";
      introBtn.setAttribute("data-open-sample", book.id);
      introActions.appendChild(introBtn);
      box.appendChild(introActions);
    }
    return box;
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

    main.appendChild(buildBadges(book));

    var h2 = el("h2", "detail-title", book.title);
    h2.id = "book-dialog-title";
    main.appendChild(h2);

    if (book.subtitle) main.appendChild(el("p", "detail-sub", book.subtitle));

    var specs = el("dl", "detail-specs");
    specRow(specs, "지은이", book.author);
    specRow(specs, "원제", book.originalTitle);
    specRow(specs, book.sourceLabel || "저본", [book.year, book.originalLang].filter(Boolean).join(" · "));
    specRow(specs, "판형", (book.formats || []).join(" / "));
    specRow(specs, "분량", book.pages);
    specRow(specs, "옮긴이", book.translator || "이수정");
    main.appendChild(specs);

    main.appendChild(buildPublishBox(book));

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

    var mail = el("p", "detail-foot");
    mail.appendChild(document.createTextNode("이 책에 대해 궁금한 점은 "));
    var link = el("a", null, SITE.email || "문의");
    link.href = mailHref("Reforming 도서 문의 — " + book.title);
    mail.appendChild(link);
    mail.appendChild(document.createTextNode(" 으로 보내 주세요."));
    main.appendChild(mail);

    wrap.appendChild(main);
    return wrap;
  }

  /* ---------- 이 책에 대하여 / 무료 미리보기 ---------- */

  function buildSample(book) {
    var ready = hasPreview(book);
    var wrap = el("article", "sample");
    wrap.appendChild(el("p", "sample-kicker", ready ? "무료 미리보기 · 샘플 번역" : "이 책에 대하여"));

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

    var foot = el("div", "sample-foot");
    foot.appendChild(el("p", "sample-foot-note", ready
      ? "미리보기는 번역의 일부입니다. 출간본과 문장이 다를 수 있습니다."
      : "무료 미리보기(본문 샘플 번역)는 번역을 마친 뒤 이곳에 올립니다."));
    var row = el("div", "sample-foot-actions");
    var detailBtn = el("button", "btn btn-primary", "책 소개 보기");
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

    /* 창은 한 번에 하나만 띄웁니다.
       미리보기 안의 [책 소개 보기] 처럼 다른 창 위에서 연 경우, 앞의 창을
       그대로 두면 새 창이 그 뒤에 깔려 아무 일도 일어나지 않은 것처럼 보입니다.
       (닫은 뒤 돌아갈 자리는 처음 연 버튼으로 이어 둡니다.) */
    var fromInsideSheet = !!(opener && opener.closest && opener.closest("dialog"));
    var keepFocus = fromInsideSheet ? returnFocus : opener;
    var openSheets = document.querySelectorAll("dialog.sheet[open]");
    for (var s = 0; s < openSheets.length; s++) {
      if (openSheets[s] !== dlg) closeSheet(openSheets[s]);
    }
    returnFocus = keepFocus || document.activeElement;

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

  function init() {
    applySite();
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
