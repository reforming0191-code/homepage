/* ============================================================
   Reforming 홈페이지 — 자료실 화면 동작
   - resources/index.json 을 읽어 목록 카드와 분류 필터를 그립니다.
   - 글자는 모두 textContent 로만 넣습니다(코드로 실행되지 않습니다).
   - 외부 라이브러리·분석 도구·쿠키를 쓰지 않습니다.
   자료를 더하거나 고칠 때는 resources/index.json 만 편집하세요.
   ============================================================ */
(function () {
  "use strict";

  var DEFAULT_CATEGORIES = [
    { id: "all", label: "전체" },
    { id: "editions", label: "판본 대조" },
    { id: "errata", label: "정오표" },
    { id: "translation-notes", label: "번역 노트" },
    { id: "references", label: "참고 자료" }
  ];

  var grid = document.getElementById("resource-grid");
  var chipsBox = document.getElementById("resource-chips");
  var statusBox = document.getElementById("resource-status");
  var emptyBox = document.getElementById("resource-empty");
  var emptyText = document.getElementById("resource-empty-text");

  var categories = DEFAULT_CATEGORIES.slice();
  var items = [];
  var active = "all";
  var returnFocus = null;
  var loaded = false;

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

  /* 링크 주소는 상대 경로만 허용하고 script: 같은 주소는 막습니다. */
  function safeHref(value) {
    if (typeof value !== "string") return "";
    var v = value.trim();
    if (!v) return "";
    if (/^[a-z][a-z0-9+.-]*:/i.test(v) && !/^https?:/i.test(v)) return "";
    return v;
  }

  function categoryLabel(id) {
    for (var i = 0; i < categories.length; i++) {
      if (categories[i].id === id) return categories[i].label;
    }
    return "";
  }

  function formatDate(value) {
    if (typeof value !== "string") return "";
    var m = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? value.replace(/-/g, ".") : value;
  }

  function sortKey(item) {
    return String(item.updated || item.issued || "");
  }

  /* ---------- 분류 필터 ---------- */

  function renderChips() {
    if (!chipsBox) return;
    clear(chipsBox);

    categories.forEach(function (cat) {
      var btn = el("button", "chip", cat.label);
      btn.type = "button";
      btn.setAttribute("data-category", cat.id);
      btn.setAttribute("aria-pressed", cat.id === active ? "true" : "false");
      btn.addEventListener("click", function () {
        active = cat.id;
        var all = chipsBox.querySelectorAll(".chip");
        for (var i = 0; i < all.length; i++) {
          all[i].setAttribute("aria-pressed", all[i] === btn ? "true" : "false");
        }
        renderList();
      });
      chipsBox.appendChild(btn);
    });
  }

  /* ---------- 자료 카드 ---------- */

  function addFileButton(box, file) {
    var href = safeHref(file && file.href);
    if (!href) return;

    var a = el("a", "btn btn-outline res-file");
    a.href = href;
    a.setAttribute("download", "");

    if (file.type) a.appendChild(el("span", "res-file-type", String(file.type).toUpperCase()));
    var label = el("span", null, file.label || "내려받기");
    a.appendChild(label);
    if (file.size) a.appendChild(el("span", "res-size", " · " + file.size));

    box.appendChild(a);
  }

  function buildCard(item) {
    var li = el("li", "res-card");

    var head = el("div", "res-card-head");
    var label = categoryLabel(item.category);
    if (label) head.appendChild(el("span", "badge badge-res", label));
    var date = item.updated || item.issued;
    if (date) {
      var time = el("time", "res-date", formatDate(date));
      time.setAttribute("datetime", date);
      head.appendChild(time);
    }
    li.appendChild(head);

    var title = el("h3", "res-title");
    var detailHref = safeHref(item.detail);
    if (detailHref) {
      var a = el("a", null, item.title || "제목 없음");
      a.href = detailHref;
      title.appendChild(a);
    } else {
      title.textContent = item.title || "제목 없음";
    }
    li.appendChild(title);

    if (item.summary) li.appendChild(el("p", "res-summary", item.summary));

    var meta = el("p", "res-meta");
    if (item.issued) meta.appendChild(el("span", null, "발행 " + formatDate(item.issued)));
    if (item.updated && item.updated !== item.issued) {
      meta.appendChild(el("span", null, "갱신 " + formatDate(item.updated)));
    }
    if (meta.childNodes.length) li.appendChild(meta);

    var actions = el("div", "res-actions");
    if (detailHref) {
      var view = el("a", "btn btn-primary", "웹에서 보기");
      view.href = detailHref;
      actions.appendChild(view);
    } else if (item.summary || (item.paragraphs && item.paragraphs.length)) {
      var viewBtn = el("button", "btn btn-primary", "웹에서 보기");
      viewBtn.type = "button";
      viewBtn.addEventListener("click", function () {
        openModal(item, viewBtn);
      });
      actions.appendChild(viewBtn);
    }
    (item.files || []).forEach(function (file) {
      addFileButton(actions, file);
    });
    li.appendChild(actions);

    return li;
  }

  function renderList() {
    if (!grid) return;
    clear(grid);

    var shown = items.filter(function (item) {
      return active === "all" || item.category === active;
    }).sort(function (a, b) {
      return sortKey(b).localeCompare(sortKey(a));
    });

    shown.forEach(function (item) {
      grid.appendChild(buildCard(item));
    });

    if (emptyBox) emptyBox.hidden = shown.length !== 0;
    if (emptyText && shown.length === 0) {
      emptyText.textContent = active === "all"
        ? "아직 자료실에 올라온 자료가 없습니다. 새 자료가 준비되는 대로 이곳에 올립니다."
        : "‘" + categoryLabel(active) + "’ 분류에 등록된 자료가 아직 없습니다. 다른 분류를 골라 보시거나 나중에 다시 찾아 주세요.";
    }

    if (statusBox) {
      var name = active === "all" ? "전체" : categoryLabel(active);
      statusBox.textContent = name + " " + shown.length + "건";
      statusBox.classList.remove("res-error");
    }
  }

  /* ---------- 상세 페이지가 없는 자료의 요약 창 ---------- */

  function openModal(item, opener) {
    var dlg = document.getElementById("res-dialog");
    var slot = document.getElementById("res-dialog-body");
    if (!dlg || !slot) return;
    clear(slot);
    returnFocus = opener || document.activeElement;

    var label = categoryLabel(item.category);
    if (label) {
      var badges = el("p", "article-badges");
      badges.appendChild(el("span", "badge badge-res", label));
      slot.appendChild(badges);
    }

    var heading = el("h2", "res-modal-title", item.title || "");
    heading.id = "res-dialog-title";
    slot.appendChild(heading);
    var metaBits = [];
    if (item.issued) metaBits.push("발행 " + formatDate(item.issued));
    if (item.updated && item.updated !== item.issued) metaBits.push("갱신 " + formatDate(item.updated));
    if (metaBits.length) slot.appendChild(el("p", "res-modal-meta", metaBits.join(" · ")));

    var body = el("div", "res-modal-body");
    if (item.summary) body.appendChild(el("p", null, item.summary));
    (item.paragraphs || []).forEach(function (text) {
      if (typeof text === "string" && text) body.appendChild(el("p", null, text));
    });
    slot.appendChild(body);

    var actions = el("div", "res-modal-actions");
    (item.files || []).forEach(function (file) {
      addFileButton(actions, file);
    });
    if (actions.childNodes.length) slot.appendChild(actions);

    if (typeof dlg.showModal === "function") {
      try { dlg.showModal(); } catch (err) { dlg.setAttribute("open", ""); }
    } else {
      dlg.setAttribute("open", "");
    }
    document.body.classList.add("is-locked");
    var closeBtn = dlg.querySelector(".sheet-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(dlg) {
    if (!dlg || !dlg.open) return;
    if (typeof dlg.close === "function") dlg.close();
    else dlg.removeAttribute("open");
    document.body.classList.remove("is-locked");
    if (returnFocus && typeof returnFocus.focus === "function") {
      returnFocus.focus();
      returnFocus = null;
    }
  }

  /* ---------- index.json 읽기 ---------- */

  function showError() {
    if (statusBox) {
      statusBox.textContent = "자료 목록을 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.";
      statusBox.classList.add("res-error");
    }
    if (emptyBox) emptyBox.hidden = false;
    if (emptyText) emptyText.textContent = "자료 목록 파일(resources/index.json)을 읽지 못했습니다. 잠시 뒤 다시 시도해 주세요.";
  }

  function applyData(data) {
    if (data && Array.isArray(data.categories) && data.categories.length) {
      var hasAll = data.categories.some(function (c) { return c && c.id === "all"; });
      categories = (hasAll ? [] : [{ id: "all", label: "전체" }]).concat(
        data.categories.filter(function (c) { return c && typeof c.id === "string" && typeof c.label === "string"; })
      );
    }
    items = (data && Array.isArray(data.items) ? data.items : []).filter(function (it) {
      return it && typeof it === "object";
    });
    loaded = true;
    renderChips();
    renderList();
  }

  function loadIndex() {
    if (!grid) return;
    if (statusBox) statusBox.textContent = "자료 목록을 불러오는 중입니다…";

    fetch("./index.json", { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(applyData)
      .catch(showError);
  }

  /* ---------- 메뉴·머리글·창 공통 동작 ---------- */

  function toggleNav(open) {
    var nav = document.getElementById("site-nav");
    var toggle = document.querySelector(".nav-toggle");
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", !!open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  function bindChrome() {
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
        if (event.target && event.target.tagName === "A") toggleNav(false);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      var openNav = document.getElementById("site-nav");
      if (openNav && openNav.classList.contains("is-open")) toggleNav(false);
    });

    var header = document.querySelector(".site-header");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-stuck", window.scrollY > 8);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    var dlg = document.getElementById("res-dialog");
    if (dlg) {
      dlg.addEventListener("click", function (event) {
        var closer = event.target && event.target.closest ? event.target.closest("[data-close]") : null;
        if (closer) {
          event.preventDefault();
          closeModal(dlg);
          return;
        }
        if (event.target === dlg) closeModal(dlg);
      });
      dlg.addEventListener("close", function () {
        document.body.classList.remove("is-locked");
      });
      dlg.addEventListener("cancel", function () {
        window.setTimeout(function () {
          document.body.classList.remove("is-locked");
        }, 0);
      });
    }
  }

  function init() {
    bindChrome();
    loadIndex();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* 테스트·디버그용 (화면에는 쓰지 않음) */
  window.__resourcesState = function () {
    return { loaded: loaded, active: active, total: items.length };
  };
})();
