function showToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function applyLegalAndAdSenseConfig() {
  const cfg = window.SignalCraftState.config;
  const privEl = document.getElementById("privacy-link-el");
  const termsEl = document.getElementById("terms-link-el");
  if (privEl && cfg.legal && cfg.legal.privacyUrl) privEl.href = cfg.legal.privacyUrl;
  if (termsEl && cfg.legal && cfg.legal.termsUrl) termsEl.href = cfg.legal.termsUrl;

  const headerSlot = document.getElementById("adsense-header-slot");
  const footerSlot = document.getElementById("adsense-footer-slot");
  if (!headerSlot || !footerSlot) return;

  if (cfg.adsense && cfg.adsense.enabled) {
    headerSlot.innerHTML = cfg.adsense.headerSlotHtml || "";
    footerSlot.innerHTML = cfg.adsense.footerSlotHtml || "";
  } else {
    headerSlot.innerHTML = "";
    footerSlot.innerHTML = "";
  }
}

function updateHeaderAuthUI() {
  const bar = document.getElementById("auth-status-bar");
  const adminNavBtn = document.getElementById("nav-admin-btn");
  const user = window.SignalCraftState.user;
  const profile = window.SignalCraftState.profile;

  if (!user) {
    adminNavBtn.classList.add("hidden");
    bar.innerHTML = `
      <button class="btn btn-primary" id="google-login-btn">Sign in with Google</button>
    `;
    document.getElementById("google-login-btn").onclick = async () => {
      try {
        const provider = new firebase.auth.GoogleAuthProvider();
        await auth.signInWithPopup(provider);
      } catch (err) {
        showToast("Login failed: " + err.message);
      }
    };
    return;
  }

  const isAdmin = (user.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase();
  if (isAdmin) {
    adminNavBtn.classList.remove("hidden");
  } else {
    adminNavBtn.classList.add("hidden");
  }

  const avatarSrc = (profile && profile.maskAvatar) || (window.MASK_AVATARS ? window.MASK_AVATARS[0].dataUrl : "");
  const codenameText = (profile && profile.codename) || "Member";

  bar.innerHTML = `
    <img src="${avatarSrc}" alt="Mask Avatar" style="width:34px;height:34px;border-radius:50%;border:1px solid var(--accent-cyan);" />
    <span class="badge">${codenameText}</span>
    <button class="btn btn-danger" id="logout-btn">Logout</button>
  `;

  document.getElementById("logout-btn").onclick = async () => {
    await auth.signOut();
    showToast("Signed out.");
  };
}

function setActiveView(viewName) {
  window.SignalCraftState.currentView = viewName;
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
  });

  const rootEl = document.getElementById("app-root");
  if (viewName === "home") {
    renderHomeView(rootEl);
  } else if (viewName === "lab") {
    window.SignalCraftLab.renderLabView(rootEl);
  } else if (viewName === "books") {
    window.SignalCraftBooks.renderBooksView(rootEl);
  } else if (viewName === "chat") {
    window.SignalCraftChat.renderChatView(rootEl);
  } else if (viewName === "profile") {
    window.SignalCraftProfile.renderProfileView(rootEl);
  } else if (viewName === "admin") {
    window.SignalCraftAdmin.renderAdminView(rootEl);
  }
}

function renderHomeView(rootEl) {
  const profile = window.SignalCraftState.profile;
  const unlockedCount = profile && profile.unlockedBooks ? profile.unlockedBooks.length : 0;

  rootEl.innerHTML = `
    <div class="card">
      <span class="badge badge-green">JS SignalCraft • Official Platform</span>
      <h1 style="margin-top:10px;font-size:1.75rem;">Ethical Hacking Lab, Tool Books &amp; Codename Lounge</h1>
      <p class="muted" style="margin-top:6px;">
        Company: <strong>JS SignalCraft</strong> • Owner: <strong>Zakir</strong> • Contact Email: <strong>mdzakir2007zakir@gmail.com</strong>
      </p>
      <div class="grid-3" style="margin-top:18px;">
        <div class="card" style="background:#09111e;margin:0;">
          <h3>Ethical Hacking Lab</h3>
          <p class="muted">100 structured classes plus missions after Class 100. From Class 20 onward, each class provides 10 simulated tools with basic starter code and a safe terminal.</p>
          <button class="btn btn-primary" style="margin-top:12px;" onclick="setActiveView('lab')">Open Lab</button>
        </div>
        <div class="card" style="background:#09111e;margin:0;">
          <h3>Hack Books Store</h3>
          <p class="muted">60 tool handbooks (৳1,000 each) with full start-to-finish usage and complete code unlocked after payment approval, plus instant file download.</p>
          <button class="btn btn-success" style="margin-top:12px;" onclick="setActiveView('books')">Browse 60 Books (${unlockedCount} Unlocked)</button>
        </div>
        <div class="card" style="background:#09111e;margin:0;">
          <h3>Codename Chat</h3>
          <p class="muted">Group chat where members communicate using their Codename rather than real names, paired with masked profile avatars.</p>
          <button class="btn btn-warning" style="margin-top:12px;" onclick="setActiveView('chat')">Enter Codename Chat</button>
        </div>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("year-span").textContent = String(new Date().getFullYear());

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.onclick = () => setActiveView(btn.getAttribute("data-view"));
  });

  await ensureSiteConfigLoaded();
  updateHeaderAuthUI();
  setActiveView("home");

  auth.onAuthStateChanged(async (user) => {
    await syncUserProfile(user);
    updateHeaderAuthUI();
    setActiveView(window.SignalCraftState.currentView);
  });
});