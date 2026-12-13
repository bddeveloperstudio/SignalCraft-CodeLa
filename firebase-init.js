const firebaseConfig = {
  apiKey: "AIzaSyDZRVTP777yf3TgXisrv1jR5Cn1owr1DJs",
  authDomain: "signalcraft-codelab.firebaseapp.com",
  projectId: "signalcraft-codelab",
  storageBucket: "signalcraft-codelab.firebasestorage.app",
  messagingSenderId: "167015094425",
  appId: "1:167015094425:web:1edde91b7591ab7dcdc008",
  measurementId: "G-53REJYBRZK"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

const ADMIN_EMAIL = "jszakir21@gmail.com";
const OWNER_CONTACT_EMAIL = "mdzakir2007zakir@gmail.com";
const COMPANY_NAME = "JS SignalCraft";
const OWNER_NAME = "Zakir";

const DEFAULT_SITE_CONFIG = {
  payments: {
    nagadNumber: "01918936139",
    nagadEnabled: true,
    bkashNumber: "01984553435",
    bkashEnabled: true,
    bankEnabled: false,
    bankName: "",
    bankAccountTitle: "",
    bankAccountNumber: "",
    bankBranchOrRouting: "",
    bankInstructions: ""
  },
  legal: {
    privacyUrl: "https://example.com/privacy-policy",
    termsUrl: "https://example.com/terms-of-service"
  },
  adsense: {
    enabled: false,
    clientId: "",
    headerSlotHtml: "",
    footerSlotHtml: ""
  }
};

window.SignalCraftState = {
  user: null,
  profile: null,
  config: JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG)),
  currentView: "home"
};

async function ensureSiteConfigLoaded() {
  try {
    const docRef = db.collection("siteConfig").doc("main");
    const snap = await docRef.get();
    if (!snap.exists) {
      await docRef.set(DEFAULT_SITE_CONFIG, { merge: true });
      window.SignalCraftState.config = JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG));
    } else {
      const data = snap.data();
      window.SignalCraftState.config = {
        payments: { ...DEFAULT_SITE_CONFIG.payments, ...(data.payments || {}) },
        legal: { ...DEFAULT_SITE_CONFIG.legal, ...(data.legal || {}) },
        adsense: { ...DEFAULT_SITE_CONFIG.adsense, ...(data.adsense || {}) }
      };
    }
  } catch (err) {
    console.warn("Using default site config until Firestore rules allow read/write:", err.message);
  }
  applyLegalAndAdSenseConfig();
}

function generateDefaultCodename(uid = "") {
  const prefixes = ["Ghost", "Cipher", "Phantom", "Vortex", "Specter", "Pulse", "Aegis", "Nomad"];
  const suffixes = ["Node", "Fox", "Runner", "Byte", "Hawk", "Guard", "Signal", "Drift"];
  const hash = uid.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const p = prefixes[hash % prefixes.length];
  const s = suffixes[(hash * 7) % suffixes.length];
  const num = 100 + (hash % 899);
  return `${p}_${s}_${num}`;
}

async function syncUserProfile(firebaseUser) {
  if (!firebaseUser) {
    window.SignalCraftState.user = null;
    window.SignalCraftState.profile = null;
    return;
  }

  const userRef = db.collection("users").doc(firebaseUser.uid);
  const snap = await userRef.get();
  const defaultAvatar = window.MASK_AVATARS ? window.MASK_AVATARS[0].dataUrl : "";
  const defaultCodename = generateDefaultCodename(firebaseUser.uid);

  if (!snap.exists) {
    const freshProfile = {
      uid: firebaseUser.uid,
      email: firebaseUser.email || "",
      codename: defaultCodename,
      maskAvatar: defaultAvatar,
      maskId: window.MASK_AVATARS ? window.MASK_AVATARS[0].id : "mask_cyber",
      unlockedBooks: [],
      completedClasses: [],
      completedMissions: [],
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    await userRef.set(freshProfile);
    window.SignalCraftState.profile = freshProfile;
  } else {
    const existing = snap.data();
    window.SignalCraftState.profile = {
      ...existing,
      codename: existing.codename || defaultCodename,
      maskAvatar: existing.maskAvatar || defaultAvatar,
      unlockedBooks: Array.isArray(existing.unlockedBooks) ? existing.unlockedBooks : [],
      completedClasses: Array.isArray(existing.completedClasses) ? existing.completedClasses : [],
      completedMissions: Array.isArray(existing.completedMissions) ? existing.completedMissions : []
    };
  }
}