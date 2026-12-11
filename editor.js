import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
import { db, buildFullDocument } from "./firebase-init.js";
import { lessons } from "./lessons.js";

const htmlArea = document.getElementById("code-html");
const cssArea = document.getElementById("code-css");
const jsArea = document.getElementById("code-js");
const previewFrame = document.getElementById("live-preview");
const stepsBar = document.getElementById("step-buttons-bar");
let currentStep = 1;

Object.keys(lessons).forEach(stepKey => {
  const btn = document.createElement("button");
  btn.className = "step-btn" + (Number(stepKey) === 1 ? " active" : "");
  btn.textContent = lessons[stepKey].label;
  btn.addEventListener("click", () => selectStep(Number(stepKey)));
  stepsBar.appendChild(btn);
});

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

function runCode() {
  previewFrame.srcdoc = buildFullDocument(htmlArea.value, cssArea.value, jsArea.value);
}

document.getElementById("btn-insert-guide").addEventListener("click", () => loadStepIntoEditor(currentStep));
document.getElementById("btn-run").addEventListener("click", runCode);
document.getElementById("btn-clear-editor").addEventListener("click", () => {
  htmlArea.value = ""; cssArea.value = ""; jsArea.value = ""; runCode();
});

document.getElementById("btn-copy-code").addEventListener("click", async () => {
  const active = document.querySelector(".code-area.active");
  await navigator.clipboard.writeText(active.value);
  document.getElementById("publish-status").textContent = "Copied active code to clipboard.";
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

document.getElementById("btn-publish").addEventListener("click", async () => {
  const title = document.getElementById("site-title").value.trim();
  const author = document.getElementById("author-name").value.trim();
  const statusEl = document.getElementById("publish-status");
  if (!title || !author) { statusEl.textContent = "Enter both Website Title and Creator Name."; return; }
  try {
    await addDoc(collection(db, "published_sites"), {
      title, author, html: htmlArea.value, css: cssArea.value, js: jsArea.value, likes: 0, createdAt: serverTimestamp()
    });
    statusEl.textContent = "Published live for all users!";
    document.getElementById("site-title").value = "";
  } catch (e) { statusEl.textContent = "Error: " + e.message; }
});

selectStep(1);
loadStepIntoEditor(1);