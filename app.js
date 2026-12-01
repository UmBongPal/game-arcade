(() => {
  const cfg = window.APP_CONFIG || {};
  const games = window.GAMES || [];
  const $ = (id) => document.getElementById(id);

  // ---------- 사이트 제목 ----------
  if (cfg.SITE_TITLE) {
    document.title = cfg.SITE_TITLE;
    $("siteTitle").textContent = cfg.SITE_TITLE;
    $("heroTitle").textContent = cfg.SITE_TITLE;
  }
  $("heroSub").textContent = cfg.SITE_SUBTITLE || "";

  // ---------- Supabase ----------
  const configured =
    cfg.SUPABASE_URL && !cfg.SUPABASE_URL.includes("YOUR-") &&
    cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_ANON_KEY.includes("YOUR-");
  const sb = configured && window.supabase
    ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY)
    : null;

  const GUEST_KEY = "arcade_guest";
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} },
  };

  // 현재 사용자 상태: null(미로그인) | { type: "google", name, avatar } | { type: "guest" }
  let user = null;
  let pendingUrl = null; // 로그인 전에 누른 게임 주소

  function setUser(next) {
    user = next;
    document.body.classList.toggle("locked", !user);
    $("userBox").hidden = !user;
    $("loginBtn").hidden = !!user;
    if (user) {
      $("userName").textContent = user.type === "guest" ? "게스트" : user.name;
      const av = $("userAvatar");
      if (user.avatar) { av.src = user.avatar; av.hidden = false; } else { av.hidden = true; }
      hideLogin();
      if (pendingUrl) { const u = pendingUrl; pendingUrl = null; openGame(u); }
    }
  }

  function fromSession(session) {
    if (!session) return null;
    const m = session.user.user_metadata || {};
    return {
      type: "google",
      name: m.full_name || m.name || session.user.email || "사용자",
      avatar: m.avatar_url || m.picture || "",
    };
  }

  // ---------- 로그인 창 ----------
  function showLogin() {
    $("loginError").hidden = true;
    $("loginOverlay").hidden = false;
    $("googleBtn").focus();
  }
  function hideLogin() { $("loginOverlay").hidden = true; }
  function showError(msg) { const e = $("loginError"); e.textContent = msg; e.hidden = false; }

  $("googleBtn").addEventListener("click", async () => {
    if (!sb) {
      showError("Supabase 설정이 아직 없어요. config.js에 URL과 anon 키를 넣어주세요.");
      return;
    }
    if (pendingUrl) store.set("arcade_pending", pendingUrl);
    const redirectTo = location.origin + location.pathname;
    const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo } });
    if (error) showError("로그인 실패: " + error.message);
  });

  $("guestBtn").addEventListener("click", () => {
    store.set(GUEST_KEY, "1");
    setUser({ type: "guest" });
  });

  $("loginBtn").addEventListener("click", () => { pendingUrl = null; showLogin(); });

  $("closeLogin").addEventListener("click", () => { pendingUrl = null; hideLogin(); });
  $("loginOverlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) { pendingUrl = null; hideLogin(); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("loginOverlay").hidden) { pendingUrl = null; hideLogin(); }
  });

  $("logoutBtn").addEventListener("click", async () => {
    store.del(GUEST_KEY);
    if (sb && user && user.type === "google") await sb.auth.signOut();
    setUser(null);
    window.scrollTo({ top: 0 });
    showLogin();
  });

  // ---------- 게임 카드 ----------
  function openGame(url) {
    window.location.href = url;
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  const palette = [
    ["#7c5cff", "#22d3ee"], ["#ff6b81", "#ffb86b"], ["#22c55e", "#06b6d4"],
    ["#f59e0b", "#ef4444"], ["#a855f7", "#ec4899"], ["#3b82f6", "#8b5cf6"],
  ];

  function render(list) {
    const grid = $("grid");
    grid.innerHTML = list.map((g, i) => {
      const [c1, c2] = palette[i % palette.length];
      const thumb = g.image
        ? `<img src="${esc(g.image)}" alt="${esc(g.title)} 미리보기" loading="lazy" onerror="this.remove()" />`
        : "";
      const tags = (g.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
      return `
        <a class="card" href="${esc(g.url)}" data-url="${esc(g.url)}">
          <div class="thumb" style="background:linear-gradient(135deg,${c1}55,${c2}55)">
            <span class="emoji">${esc(g.emoji || "🎮")}</span>
            ${thumb ? `<div style="position:absolute;inset:0">${thumb}</div>` : ""}
            <div class="lock">🔒 로그인 후 플레이</div>
            <span class="play">▶ PLAY</span>
          </div>
          <div class="body">
            <h3>${esc(g.title)}</h3>
            ${g.notice ? `<p class="notice">${esc(g.notice)}</p>` : ""}
            <p>${esc(g.desc)}</p>
            ${tags ? `<div class="tags">${tags}</div>` : ""}
          </div>
        </a>`;
    }).join("");
    $("empty").hidden = list.length > 0;
  }

  $("grid").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    e.preventDefault();
    const url = card.dataset.url;
    if (user) openGame(url);
    else { pendingUrl = url; showLogin(); }
  });

  $("search").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    render(!q ? games : games.filter((g) =>
      [g.title, g.desc, ...(g.tags || [])].join(" ").toLowerCase().includes(q)));
  });

  // ---------- 시작 ----------
  render(games);
  setUser(null);

  (async () => {
    if (sb) {
      const { data } = await sb.auth.getSession();
      if (data.session) {
        pendingUrl = store.get("arcade_pending");
        store.del("arcade_pending");
        setUser(fromSession(data.session));
      }
      sb.auth.onAuthStateChange((_evt, session) => {
        if (session) setUser(fromSession(session));
        else if (store.get(GUEST_KEY)) setUser({ type: "guest" });
        else setUser(null);
      });
    }
    if (!user && store.get(GUEST_KEY)) setUser({ type: "guest" });
    if (!user) showLogin();
  })();
})();
