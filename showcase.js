import { collection, getDocs, doc, updateDoc, increment, query, orderBy } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
import { db, buildFullDocument, escapeHtml } from "./firebase-init.js";

let allSites = [];

export async function loadShowcase() {
  const grid = document.getElementById("showcase-grid");
  grid.innerHTML = "<p>Loading community websites...</p>";
  try {
    const q = query(collection(db, "published_sites"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    allSites = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    renderSites(allSites);
  } catch (e) { grid.innerHTML = `<p>Error: ${escapeHtml(e.message)}</p>`; }
}

function renderSites(list) {
  const grid = document.getElementById("showcase-grid");
  if (!list.length) { grid.innerHTML = "<p>No matching websites found.</p>"; return; }
  grid.innerHTML = "";
  list.forEach(site => {
    const card = document.createElement("div");
    card.className = "site-card";
    card.innerHTML = `
      <h4>${escapeHtml(site.title)}</h4>
      <div class="meta">By <strong>${escapeHtml(site.author)}</strong></div>
      <div class="card-actions">
        <button class="btn-secondary launch-btn">Launch</button>
        <button class="btn-outline like-btn">♥ <span>${site.likes || 0}</span></button>
      </div>`;
    card.querySelector(".launch-btn").addEventListener("click", () => {
      document.getElementById("viewer-title").textContent = site.title;
      document.getElementById("viewer-author").textContent = `By ${site.author} — SignalCraft CodeLab`;
      document.getElementById("viewer-frame").srcdoc = buildFullDocument(site.html || "", site.css || "", site.js || "");
      document.getElementById("viewer-modal").classList.add("open");
    });
    card.querySelector(".like-btn").addEventListener("click", async (e) => {
      const span = e.currentTarget.querySelector("span");
      span.textContent = Number(span.textContent) + 1;
      await updateDoc(doc(db, "published_sites", site.id), { likes: increment(1) });
    });
    grid.appendChild(card);
  });
}

document.getElementById("search-sites").addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase().trim();
  renderSites(allSites.filter(s => (s.title || "").toLowerCase().includes(term) || (s.author || "").toLowerCase().includes(term)));
});

document.getElementById("close-viewer").addEventListener("click", () => {
  document.getElementById("viewer-modal").classList.remove("open");
  document.getElementById("viewer-frame").srcdoc = "";
});