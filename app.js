import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  increment,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDZRVTP777yf3TgXisrv1jR5Cn1owr1DJs",
  authDomain: "signalcraft-codelab.firebaseapp.com",
  projectId: "signalcraft-codelab",
  storageBucket: "signalcraft-codelab.firebasestorage.app",
  messagingSenderId: "167015094425",
  appId: "1:167015094425:web:1edde91b7591ab7dcdc008",
  measurementId: "G-53REJYBRZK"
};

const CONTACT_EMAIL = "mdzakir2007zakir@gmail.com";

const app = initializeApp(firebaseConfig);
try {
  getAnalytics(app);
} catch (e) {
  console.warn("Analytics skipped:", e.message);
}
const db = getFirestore(app);

const lessons = {
  1: {
    label: "Step 1: HTML",
    text: `<strong>Step 1 — HTML Structure:</strong> Put headings inside <code>&lt;h1&gt;</code>, text inside <code>&lt;p&gt;</code>, and buttons inside <code>&lt;button&gt;</code>.`,
    html: `<div class="card">\n  <h1>Hello SignalCraft!</h1>\n  <p>Building my website step by step.</p>\n  <button id="actionBtn">Test Button</button>\n</div>`,
    css: `body { font-family: sans-serif; background: #0b1120; color: #fff; display: grid; place-items: center; height: 100vh; margin: 0; }`,
    js: `// Step 3 adds JavaScript interactivity`
  },
  2: {
    label: "Step 2: CSS",
    text: `<strong>Step 2 — CSS Design:</strong> Style colors, borders, and spacing in <code>style.css</code>.`,
    html: `<div class="card">\n  <h1>My Styled Page</h1>\n  <p>Custom colors and clean spacing.</p>\n  <button id="actionBtn">Explore</button>\n</div>`,
    css: `body { font-family: sans-serif; background: #090d16; color: #fff; display: grid; place-items: center; height: 100vh; margin: 0; }\n.card { background: #131c31; border: 2px solid #00f0ff; padding: 26px; border-radius: 14px; text-align: center; }\nbutton { background: #ff7b00; color: #fff; border: none; padding: 10px 18px; border-radius: 8px; cursor: pointer; }`,
    js: `// Step 3 adds JavaScript interactivity`
  },
  3: {
    label: "Step 3: JS Events",
    text: `<strong>Step 3 — JavaScript Events:</strong> Make buttons respond when clicked using <code>addEventListener</code>.`,
    html: `<div class="card">\n  <h2 id="msg">Click the button below</h2>\n  <button id="actionBtn">Trigger JS</button>\n</div>`,
    css: `body { font-family: sans-serif; background: #070b14; color: #fff; display: grid; place-items: center; height: 100vh; margin: 0; }\n.card { background: #151e32; padding: 24px; border-radius: 12px; border: 1px solid #9d4edd; text-align: center; }\nbutton { background: #00e676; color: #000; border: none; padding: 9px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; }`,
    js: `document.getElementById("actionBtn").addEventListener("click", () => {\n  document.getElementById("msg").textContent = "JavaScript is running!";\n});`
  },
  4: {
    label: "Step 4: Counter",
    text: `<strong>Step 4 — Interactive Counter:</strong> Combine HTML, CSS, and JS to build a working web app.`,
    html: `<div class="box">\n  <h3>Signal Counter</h3>\n  <p id="num">0</p>\n  <button id="incBtn">+1 Increase</button>\n</div>`,
    css: `body { font-family: sans-serif; background: #0b0f19; color: #fff; display: grid; place-items: center; height: 100vh; margin: 0; text-align: center; }\n.box { background: #151e32; border: 1px solid #00f0ff; padding: 26px; border-radius: 14px; }\n#num { font-size: 2rem; color: #00f0ff; margin: 10px 0; }\nbutton { background: #ff7b00; color: #fff; border: none; padding: 10px 18px; border-radius: 8px; font-weight: bold; cursor: pointer; }`,
    js: `let count = 0;\ndocument.getElementById("incBtn").addEventListener("click", () => {\n  count++;\n  document.getElementById("num").textContent = count;\n});`
  },
  5: {
    label: "Step 5: Full Page",
    text: `<strong>Step 5 — Complete Website:</strong> Customize your page and publish it live so all users can visit it.`,
    html: `<header><h1>SignalCraft Creator</h1><p>Built inside SignalCraft CodeLab</p></header><main><div class="card"><h3>Welcome</h3><p>Publish this site so everyone can see it.</p><button id="likeBtn">Likes: <span id="likes">0</span></button></div></main>`,
    css: `body { margin: 0; font-family: sans-serif; background: #090d16; color: #fff; text-align: center; }\nheader { background: linear-gradient(90deg, #ff7b00, #9d4edd); padding: 26px 14px; }\nmain { padding: 24px 14px; }\n.card { max-width: 400px; margin: auto; background: #131c31; padding: 20px; border-radius: 12px; border: 1px solid #00f0ff; }\nbutton { background: #00f0ff; color: #000; border: none; padding: 9px 16px; border-radius: 7px; font-weight: bold; cursor: pointer; }`,
    js: `let l = 0;\ndocument.getElementById("likeBtn").addEventListener("click", () => { l++; document.getElementById("likes").textContent = l; });`
  }
};

let currentStep = 1;
let allSites = [];

const htmlArea = document.getElementById("code-html");
const cssArea = document.getElementById("code-css");
const jsArea = document.getElementById("code-js");
const previewFrame = document.getElementById("live-preview");
const stepsBar = document.getElementById("step-buttons-bar");

function escapeHtml(str) {
  return String(str || "").replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function buildFullDocument(html, css, js) {
  return `<!DOCTYPE html><html><head><style>${css}</style></head><body>${html}<script>${js}<\/script></body></html>`;
}

function runCode() {
  previewFrame.srcdoc = buildFullDocument(htmlArea.value, cssArea.value, jsArea.value);
}

function selectStep(step) {
  currentStep = step;
  document.getElementById("lesson-instruction").innerHTML = lessons[step].text;
  stepsBar.querySelectorAll(".step-btn").forEach((b, i) => b.classList.toggle("active", i + 1 === step));
}

function loadStepIntoEditor(step) {
  htmlArea.value = lessons[step].html;
  cssArea.value = lessons[step].css;
  jsArea.value = lessons[step].js;
  runCode();
}

Object.keys(lessons).forEach(stepKey => {
  const btn = document.createElement("button");
  btn.className = "step-btn" + (Number(stepKey) === 1 ? " active" : "");
  btn.textContent = lessons[stepKey].label;
  btn.addEventListener("click", () => selectStep(Number(stepKey)));
  stepsBar.appendChild(btn);
});

document.getElementById("btn-insert-guide").addEventListener("click", () => loadStepIntoEditor(currentStep));
document.getElementById("btn-run").addEventListener("click", runCode);
document.getElementById("btn-clear-editor").addEventListener("click", () => {
  htmlArea.value = "";
  cssArea.value = "";
  jsArea.value = "";
  runCode();
});

document.getElementById("btn-copy-code").addEventListener("click", async () => {
  const active = document.querySelector(".code-area.active");
  try { await navigator.clipboard.writeText(active.value); } catch {}
  document.getElementById("publish-status").textContent = "Copied active code.";
});

document.getElementById("btn-download-html").addEventListener("click", () => {
  const blob = new Blob([buildFullDocument(htmlArea.value, cssArea.value, jsArea.value)], { type: "text/html" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "signalcraft-website.html";
  a.click();
});

document.getElementById("btn-fullscreen-preview").addEventListener("click", () => {
  document.getElementById("viewer-title").textContent = "Live Workspace Preview";
  document.getElementById("viewer-author").textContent = "SignalCraft CodeLab";
  document.getElementById("viewer-frame").srcdoc = buildFullDocument(htmlArea.value, cssArea.value, jsArea.value);
  document.getElementById("viewer-modal").classList.add("open");
});

document.querySelectorAll(".ed-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".ed-tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".code-area").forEach(a => a.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(`code-${tab.dataset.editor}`).classList.add("active");
  });
});

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.tab;
    document.getElementById(`tab-${target}`).classList.add("active");
    if (target === "showcase") loadShowcase();
  });
});

document.getElementById("btn-copy-email").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(CONTACT_EMAIL); } catch {}
  document.getElementById("copy-status").textContent = `Copied: ${CONTACT_EMAIL}`;
});

document.getElementById("btn-publish").addEventListener("click", async () => {
  const title = document.getElementById("site-title").value.trim();
  const author = document.getElementById("author-name").value.trim();
  const statusEl = document.getElementById("publish-status");

  if (!title || !author) {
    statusEl.textContent = "Please enter both Website Title and Creator Name.";
    return;
  }

  statusEl.textContent = "Publishing website...";
  try {
    await addDoc(collection(db, "published_sites"), {
      title,
      author,
      html: htmlArea.value,
      css: cssArea.value,
      js: jsArea.value,
      likes: 0,
      createdAt: serverTimestamp()
    });
    statusEl.textContent = "Published live for all users!";
    document.getElementById("site-title").value = "";
  } catch (e) {
    statusEl.textContent = "Error: " + e.message;
  }
});

async function loadShowcase() {
  const grid = document.getElementById("showcase-grid");
  grid.innerHTML = "<p>Loading community websites...</p>";
  try {
    const q = query(collection(db, "published_sites"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    allSites = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    renderSites(allSites);
  } catch (e) {
    grid.innerHTML = `<p>Error: ${escapeHtml(e.message)}</p>`;
  }
}

function renderSites(list) {
  const grid = document.getElementById("showcase-grid");
  if (!list.length) {
    grid.innerHTML = "<p>No websites published yet. Publish yours from Guided Academy!</p>";
    return;
  }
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
      </div>
    `;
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
  renderSites(allSites.filter(s =>
    (s.title || "").toLowerCase().includes(term) ||
    (s.author || "").toLowerCase().includes(term)
  ));
});

document.getElementById("close-viewer").addEventListener("click", () => {
  document.getElementById("viewer-modal").classList.remove("open");
  document.getElementById("viewer-frame").srcdoc = "";
});

const legalModal = document.getElementById("legal-modal");
document.getElementById("link-privacy").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("legal-title").textContent = "Privacy Policy — SignalCraft CodeLab";
  document.getElementById("legal-body").innerHTML = `
    <p><strong>Company:</strong> JS SignalCraft | <strong>Owner:</strong> Zakir</p>
    <h4>1. Data</h4>
    <p>Published site titles, creator names, and code are stored to display sites inside SignalCraft CodeLab.</p>
    <h4>2. Contact</h4>
    <p>${CONTACT_EMAIL}</p>
  `;
  legalModal.classList.add("open");
});

document.getElementById("link-terms").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("legal-title").textContent = "Terms of Service — SignalCraft CodeLab";
  document.getElementById("legal-body").innerHTML = `
    <p><strong>Company:</strong> JS SignalCraft | <strong>Owner:</strong> Zakir</p>
    <h4>1. Usage</h4>
    <p>Educational coding and live web creation inside SignalCraft CodeLab.</p>
    <h4>2. Rules</h4>
    <p>No harmful scripts or abuse allowed. Contact: ${CONTACT_EMAIL}</p>
  `;
  legalModal.classList.add("open");
});

document.getElementById("close-legal").addEventListener("click", () => legalModal.classList.remove("open"));

selectStep(1);
loadStepIntoEditor(1);