import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDZRVTP777yf3TgXisrv1jR5Cn1owr1DJs",
  authDomain: "signalcraft-codelab.firebaseapp.com",
  projectId: "signalcraft-codelab",
  storageBucket: "signalcraft-codelab.firebasestorage.app",
  messagingSenderId: "167015094425",
  appId: "1:167015094425:web:1edde91b7591ab7dcdc008",
  measurementId: "G-53REJYBRZK"
};

export const CONTACT_EMAIL = "mdzakir2007zakir@gmail.com";
const app = initializeApp(firebaseConfig);
try { getAnalytics(app); } catch (e) {}
export const db = getFirestore(app);

export function buildFullDocument(html, css, js) {
  return `<!DOCTYPE html><html><head><style>${css}</style></head><body>${html}<script>${js}<\/script></body></html>`;
}

export function escapeHtml(str) {
  return String(str || "").replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}