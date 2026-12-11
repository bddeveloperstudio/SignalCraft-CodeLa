import { doc, getDoc, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
import { db, CONTACT_EMAIL, escapeHtml } from "./firebase-init.js";
import { loadShowcase } from "./showcase.js";

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.tab;
    document.getElementById(`tab-${target}`).classList.add("active");
    if (target === "showcase") loadShowcase();
    if (target === "updates") loadUpdates();
  });
});

document.getElementById("btn-copy-email").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(CONTACT_EMAIL); } catch {}
  document.getElementById("copy-status").textContent = `Email: ${CONTACT_EMAIL}`;
});

function injectScripts(el, html) {
  el.innerHTML = html;
  el.querySelectorAll("script").forEach(old => {
    const s = document.createElement("script");
    Array.from(old.attributes).forEach(a => s.setAttribute(a.name, a.value));
    s.textContent = old.textContent;
    old.replaceWith(s);
  });
}

async function loadAds() {
  try {
    const snap = await getDoc(doc(db, "site_settings", "main"));
    if (!snap.exists()) return;
    if (snap.data().adsenseHead) injectScripts(document.getElementById("adsense-head-slot"), snap.data().adsenseHead);
    if (snap.data().adsenseBanner) injectScripts(document.getElementById("adsense-banner-slot"), snap.data().adsenseBanner);
  } catch {}
}

async function loadUpdates() {
  const box = document.getElementById("updates-list");
  box.innerHTML = "<p>Loading updates...</p>";
  try {
    const q = query(collection(db, "future_updates"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) { box.innerHTML = "<p>No updates posted yet.</p>"; return; }
    box.innerHTML = "";
    snap.forEach(d => {
      const item = d.data();
      const div = document.createElement("div");
      div.className = "update-card";
      div.innerHTML = `<span class="tag">${escapeHtml(item.status || "Upcoming")}</span><h4>${escapeHtml(item.title)}</h4><p style="color:#94a3b8;">${escapeHtml(item.description)}</p>`;
      box.appendChild(div);
    });
  } catch (e) { box.innerHTML = `<p>Error: ${escapeHtml(e.message)}</p>`; }
}

const legalModal = document.getElementById("legal-modal");
document.getElementById("link-privacy").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("legal-title").textContent = "Privacy Policy — SignalCraft CodeLab";
  document.getElementById("legal-body").innerHTML = `<p><strong>Company:</strong> JS SignalCraft | <strong>Owner:</strong> Zakir</p><h4>1. Data</h4><p>Published site titles, creator names, and code are stored for platform display.</p><h4>2. Ads</h4><p>Google AdSense or third-party ads may use cookies.</p><h4>3. Contact</h4><p>${CONTACT_EMAIL}</p>`;
  legalModal.classList.add("open");
});

document.getElementById("link-terms").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("legal-title").textContent = "Terms of Service — SignalCraft CodeLab";
  document.getElementById("legal-body").innerHTML = `<p><strong>Company:</strong> JS SignalCraft | <strong>Owner:</strong> Zakir</p><h4>1. Usage</h4><p>Educational web creation inside SignalCraft CodeLab.</p><h4>2. Rules</h4><p>No malicious scripts or abuse allowed. Contact: ${CONTACT_EMAIL}</p>`;
  legalModal.classList.add("open");
});
document.getElementById("close-legal").addEventListener("click", () => legalModal.classList.remove("open"));

loadAds();