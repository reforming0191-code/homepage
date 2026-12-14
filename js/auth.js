/* ============================================================
   로그인 · 내 서재 (Supabase)
   ------------------------------------------------------------
   - Supabase JS는 필요할 때만 불러옵니다(첫 화면을 가볍게 유지).
   - 설정이 비어 있으면 아무 것도 불러오지 않고, 화면에 안내만 보여 줍니다.
   - 여기서 쓰는 키는 공개용 anon 키뿐입니다. 실제 보호는 DB의 RLS 정책이 합니다.
   - 화면에 넣는 값은 모두 textContent 로만 다룹니다.
   ============================================================ */
(function () {
  "use strict";

  var R = window.REFORMING || {};
  var CFG = window.SUPABASE_CONFIG || {};
  var VENDOR = "./js/vendor/supabase-2.120.0.js";

  var state = {
    client: null,
    session: null,
    configured: false,
    mode: "signin",
    busy: false
  };

  function el(tag, className, text) {
    if (typeof R.el === "function") return R.el(tag, className, text);
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string" && text) node.textContent = text;
    return node;
  }

  function clear(node) {
    if (typeof R.clear === "function") return R.clear(node);
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function byId(id) { return document.getElementById(id); }

  function toggle(id, show) {
    var node = byId(id);
    if (node) node.hidden = !show;
  }

  function isConfigured() {
    var url = typeof CFG.url === "string" ? CFG.url.trim() : "";
    var key = typeof CFG.anonKey === "string" ? CFG.anonKey.trim() : "";
    return /^https:\/\/[^\s]+$/i.test(url) && key.length > 40;
  }

  function currentEmail() {
    return state.session && state.session.user ? (state.session.user.email || "") : "";
  }

  /* ---------- 머리글 상태 ---------- */

  function setHeader() {
    var signedIn = !!(state.session && state.session.user);
    toggle("library-open", signedIn);
    toggle("auth-user", signedIn);
    toggle("auth-open", !signedIn);
    var email = byId("auth-user-email");
    if (email) email.textContent = signedIn ? currentEmail() : "";
    var out = byId("auth-signout");
    if (out) out.hidden = !signedIn;
  }

  function setSession(session) {
    state.session = session || null;
    setHeader();
  }

  /* ---------- 로그인 화면 ---------- */

  function setMessage(text, kind) {
    var msg = byId("auth-msg");
    if (!msg) return;
    msg.textContent = text || "";
    msg.className = "auth-msg" + (kind ? " is-" + kind : "");
  }

  function setMode(mode) {
    state.mode = mode === "signup" ? "signup" : "signin";
    var isSignup = state.mode === "signup";

    var t1 = byId("tab-signin");
    var t2 = byId("tab-signup");
    if (t1) t1.setAttribute("aria-selected", String(!isSignup));
    if (t2) t2.setAttribute("aria-selected", String(isSignup));

    var submit = byId("auth-submit");
    if (submit) submit.textContent = isSignup ? "회원가입" : "로그인";

    var pw = byId("auth-password");
    if (pw) pw.setAttribute("autocomplete", isSignup ? "new-password" : "current-password");

    var hint = byId("auth-hint");
    if (hint) {
      hint.textContent = isSignup
        ? "8자 이상으로 정해 주세요. 확인 메일이 한 번 갑니다."
        : "가입할 때 정한 비밀번호를 입력해 주세요.";
    }

    setMessage("", null);
  }

  function openAuth(mode, opener) {
    setMode(mode || "signin");

    var note = byId("auth-demo-note");
    if (note) note.hidden = state.configured;

    var form = byId("auth-form");
    if (form) {
      var fields = form.querySelectorAll("input, button");
      for (var i = 0; i < fields.length; i++) fields[i].disabled = !state.configured;
    }

    if (R.openSheet) R.openSheet("auth-dialog", null, opener);

    if (state.configured) {
      if (!state.client) {
        setMessage("로그인 기능을 연결하는 중입니다. 잠시만 기다려 주세요.", null);
        loadClient();
      }
      var email = byId("auth-email-input");
      if (email) window.setTimeout(function () { email.focus(); }, 120);
    }
  }

  /* ---------- 오류 문구 ---------- */

  function friendly(error) {
    var text = (error && (error.message || error.error_description)) || "";
    var map = [
      [/invalid login credentials/i, "이메일 또는 비밀번호가 맞지 않습니다."],
      [/email not confirmed/i, "확인 메일의 링크를 먼저 눌러 주세요. 메일이 안 보이면 스팸함도 확인해 주세요."],
      [/user already registered/i, "이미 가입된 이메일입니다. 로그인해 주세요."],
      [/password should be at least/i, "비밀번호가 너무 짧습니다. 8자 이상으로 정해 주세요."],
      [/unable to validate email/i, "이메일 주소 형식을 확인해 주세요."],
      [/rate limit|too many requests/i, "요청이 너무 많습니다. 1분 뒤에 다시 시도해 주세요."],
      [/failed to fetch|network/i, "네트워크에 연결하지 못했습니다. 연결을 확인해 주세요."]
    ];
    for (var i = 0; i < map.length; i++) {
      if (map[i][0].test(text)) return map[i][1];
    }
    return "처리하지 못했습니다. 잠시 뒤 다시 시도해 주세요.";
  }

  /* ---------- 로그인 · 가입 실행 ---------- */

  function setBusy(busy) {
    state.busy = busy;
    var btn = byId("auth-submit");
    if (!btn) return;
    btn.disabled = busy || !state.configured;
    btn.textContent = busy ? "처리 중…" : (state.mode === "signup" ? "회원가입" : "로그인");
  }

  function onSubmit(event) {
    event.preventDefault();
    if (state.busy) return;
    if (!state.configured) {
      setMessage("Supabase를 먼저 연결해 주세요. README의 ‘Supabase 연결’을 참고하세요.", "error");
      return;
    }
    if (!state.client) {
      setMessage("아직 연결 중입니다. 몇 초 뒤 다시 눌러 주세요.", null);
      loadClient();
      return;
    }

    var emailInput = byId("auth-email-input");
    var pwInput = byId("auth-password");
    var email = (emailInput && emailInput.value ? emailInput.value : "").trim();
    var password = pwInput && pwInput.value ? pwInput.value : "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setMessage("이메일 주소를 확인해 주세요.", "error");
      if (emailInput) emailInput.focus();
      return;
    }
    if (password.length < 8) {
      setMessage("비밀번호는 8자 이상이어야 합니다.", "error");
      if (pwInput) pwInput.focus();
      return;
    }

    setBusy(true);
    setMessage("", null);

    var request = state.mode === "signup"
      ? state.client.auth.signUp({ email: email, password: password })
      : state.client.auth.signInWithPassword({ email: email, password: password });

    request.then(function (res) {
      setBusy(false);
      if (res && res.error) {
        setMessage(friendly(res.error), "error");
        return;
      }

      var data = (res && res.data) || {};

      if (state.mode === "signup" && !data.session) {
        if (pwInput) pwInput.value = "";
        setMessage("가입 확인 메일을 보냈습니다. 메일함에서 확인 링크를 누른 뒤 로그인해 주세요.", "ok");
        return;
      }

      setMessage("로그인했습니다. 내 서재에서 구입한 책을 보실 수 있습니다.", "ok");
      if (pwInput) pwInput.value = "";

      window.setTimeout(function () {
        var dlg = byId("auth-dialog");
        if (dlg && R.closeSheet) R.closeSheet(dlg);
      }, 800);
    }).catch(function () {
      setBusy(false);
      setMessage("연결하지 못했습니다. 네트워크를 확인하고 다시 시도해 주세요.", "error");
    });
  }

  function signOut() {
    var lib = byId("library-dialog");
    if (lib && R.closeSheet) R.closeSheet(lib);
    if (!state.client) {
      setSession(null);
      return;
    }
    state.client.auth.signOut().then(function () {
      setSession(null);
    }).catch(function () {
      setSession(null);
    });
  }

  /* ---------- 내 서재 ---------- */

  function openLibrary(opener) {
    if (R.openSheet) R.openSheet("library-dialog", null, opener);
    loadLibrary();
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function shortDate(value) {
    if (!value) return "";
    var date = new Date(value);
    if (isNaN(date.getTime())) return "";
    return date.getFullYear() + "." + pad(date.getMonth() + 1) + "." + pad(date.getDate());
  }

  function miniCover(book) {
    var cover = el("div", "cover lib-cover-art theme-" + (book.theme || "navy") + " pattern-frame");
    var initial = (book.title || "?").trim().slice(0, 1);
    cover.appendChild(el("span", "lib-mono", initial));
    return cover;
  }

  function bookFromRow(row) {
    var meta = row && row.books ? row.books : {};
    var slug = meta.slug || "";
    var found = (slug && typeof R.findBook === "function") ? R.findBook(slug) : null;
    if (found) return found;
    return {
      id: slug || (row && row.book_id) || "",
      title: meta.title || "제목을 불러오지 못했습니다",
      subtitle: meta.subtitle || "",
      author: meta.author || "",
      theme: meta.cover_theme || "navy",
      pattern: "frame"
    };
  }

  function buildItem(row) {
    var book = bookFromRow(row);
    var item = el("li", "lib-item");

    var coverWrap = el("div", "lib-cover");
    coverWrap.appendChild(miniCover(book));
    item.appendChild(coverWrap);

    var main = el("div", "lib-main");
    main.appendChild(el("h3", "lib-title", book.title));
    if (book.subtitle) main.appendChild(el("p", "lib-sub", book.subtitle));

    var bought = shortDate(row && row.granted_at);
    if (bought) main.appendChild(el("p", "lib-date", bought + " 구입"));

    var actions = el("div", "lib-actions");
    var url = row && row.download_url ? String(row.download_url) : "";
    if (url) {
      var link = el("a", "btn btn-buy", "내려받기");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      actions.appendChild(link);
    } else {
      actions.appendChild(el("span", "lib-pending", "파일 준비 중"));
    }

    if (book.id) {
      var detail = el("button", "btn btn-outline", "책 소개");
      detail.type = "button";
      detail.setAttribute("data-open-book", book.id);
      actions.appendChild(detail);
    }

    main.appendChild(actions);
    item.appendChild(main);
    return item;
  }

  function stateMessage(text) {
    return el("p", "lib-state", text);
  }

  function renderSignedOut(body) {
    body.appendChild(stateMessage("로그인하면 구입한 전자책이 이곳에 모입니다."));
    var btn = el("button", "btn btn-primary lib-cta", "로그인 · 회원가입");
    btn.type = "button";
    btn.addEventListener("click", function () { openAuth("signin", btn); });
    body.appendChild(btn);
  }

  function renderEmpty(body) {
    body.appendChild(stateMessage("아직 서재에 담긴 책이 없습니다."));
    body.appendChild(el("p", "lib-hint", "전자책을 구입하시면 결제 확인 뒤 이곳에 자동으로 들어옵니다."));
    var btn = el("button", "btn btn-ghost lib-cta", "도서 목록 보기");
    btn.type = "button";
    btn.addEventListener("click", function () {
      var dlg = byId("library-dialog");
      if (dlg && R.closeSheet) R.closeSheet(dlg);
      var target = byId("books");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
    body.appendChild(btn);
  }

  function renderError(body, error) {
    var message = (error && error.message) || "";
    var code = (error && (error.code || error.status)) || "";
    var hint = "잠시 뒤 다시 시도해 주세요.";

    if (code === "42P01" || /relation .* does not exist|does not exist/i.test(message)) {
      hint = "데이터베이스에 서재 테이블이 없습니다. supabase_schema.sql 을 Supabase SQL Editor에서 실행했는지 확인해 주세요.";
    } else if (code === "42501" || /permission denied|row-level security/i.test(message)) {
      hint = "권한(RLS) 설정을 확인해 주세요. 로그인한 본인의 자료만 읽을 수 있게 만들어져 있어야 합니다.";
    } else if (/JWT|api key|invalid/i.test(message)) {
      hint = "Supabase 주소나 anon 키가 맞는지 js/supabase-config.js 를 확인해 주세요.";
    }

    body.appendChild(stateMessage("서재를 불러오지 못했습니다."));
    body.appendChild(el("p", "lib-hint", hint));
    if (message) body.appendChild(el("p", "lib-error-detail", String(message).slice(0, 160)));
  }

  function renderDemo(body) {
    body.appendChild(stateMessage("Supabase가 아직 연결되지 않았습니다."));
    body.appendChild(el("p", "lib-hint", "js/supabase-config.js 에 프로젝트 주소와 anon 키를 넣고, supabase_schema.sql 을 실행하면 이 서재가 켜집니다."));
    body.appendChild(el("p", "lib-hint", "자세한 순서는 README.md 의 ‘Supabase 연결’에 있습니다."));
  }

  function buildAccountBox() {
    var box = el("div", "lib-account");
    box.appendChild(el("p", "lib-account-label", "로그인한 계정"));
    box.appendChild(el("p", "lib-account-email", currentEmail()));
    var out = el("button", "link-button", "로그아웃");
    out.type = "button";
    out.addEventListener("click", signOut);
    box.appendChild(out);
    return box;
  }

  function loadLibrary() {
    var body = byId("library-body");
    var sub = byId("library-sub");
    if (!body) return;

    clear(body);

    if (!state.configured) {
      if (sub) sub.textContent = "구입한 전자책을 모아 둡니다.";
      renderDemo(body);
      return;
    }

    if (!state.session) {
      if (sub) sub.textContent = "구입한 전자책을 모아 둡니다.";
      renderSignedOut(body);
      return;
    }

    if (sub) {
      sub.textContent = currentEmail() ? currentEmail() + " 계정의 서재입니다." : "구입한 전자책을 모아 둡니다.";
    }
    body.appendChild(stateMessage("불러오는 중입니다…"));

    if (!state.client) {
      clear(body);
      body.appendChild(stateMessage("아직 연결 중입니다. 잠시 뒤 다시 열어 주세요."));
      return;
    }

    state.client
      .from("user_library")
      .select("book_id, granted_at, download_url, books:book_id (slug, title, subtitle, author, cover_theme)")
      .order("granted_at", { ascending: false })
      .then(function (res) {
        clear(body);
        if (res && res.error) {
          renderError(body, res.error);
          return;
        }
        var rows = res && Array.isArray(res.data) ? res.data : [];
        if (!rows.length) {
          renderEmpty(body);
        } else {
          var list = el("ul", "lib-list");
          rows.forEach(function (row) { list.appendChild(buildItem(row)); });
          body.appendChild(list);
        }
        body.appendChild(buildAccountBox());
      })
      .catch(function (error) {
        clear(body);
        renderError(body, error);
      });
  }

  /* ---------- Supabase 불러오기 ---------- */

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      if (window.supabase && window.supabase.createClient) { resolve(); return; }
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = function () { resolve(); };
      script.onerror = function () { reject(new Error("supabase-js load failed")); };
      document.head.appendChild(script);
    });
  }

  function loadClient() {
    if (state.client) return;
    loadScript(VENDOR).then(function () {
      if (!window.supabase || !window.supabase.createClient) throw new Error("no client");
      state.client = window.supabase.createClient(CFG.url.trim(), CFG.anonKey.trim(), {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          flowType: "pkce"
        }
      });
      return state.client.auth.getSession();
    }).then(function (res) {
      setSession(res && res.data ? res.data.session : null);
      state.client.auth.onAuthStateChange(function (event, session) {
        setSession(session);
        window.setTimeout(function () {
          var dlg = byId("library-dialog");
          if (dlg && dlg.open) loadLibrary();
        }, 0);
      });
    }).catch(function () {
      state.client = null;
      var msg = byId("auth-msg");
      if (msg && !msg.textContent) {
        setMessage("로그인 모듈을 불러오지 못했습니다. 새로고침한 뒤 다시 시도해 주세요.", "error");
      }
    });
  }

  /* ---------- 연결 ---------- */

  function bind() {
    var openBtn = byId("auth-open");
    if (openBtn) openBtn.addEventListener("click", function () { openAuth("signin", openBtn); });

    var libBtn = byId("library-open");
    if (libBtn) libBtn.addEventListener("click", function () { openLibrary(libBtn); });

    var outBtn = byId("auth-signout");
    if (outBtn) outBtn.addEventListener("click", signOut);

    var tabSignin = byId("tab-signin");
    if (tabSignin) tabSignin.addEventListener("click", function () { setMode("signin"); });

    var tabSignup = byId("tab-signup");
    if (tabSignup) tabSignup.addEventListener("click", function () { setMode("signup"); });

    var form = byId("auth-form");
    if (form) form.addEventListener("submit", onSubmit);
  }

  function init() {
    state.configured = isConfigured();
    bind();
    setHeader();
    if (!state.configured) return;

    if (document.readyState === "complete") {
      window.setTimeout(loadClient, 300);
    } else {
      window.addEventListener("load", function () { window.setTimeout(loadClient, 300); }, { once: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
