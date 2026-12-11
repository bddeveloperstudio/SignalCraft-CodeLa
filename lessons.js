export const lessons = {
  1: {
    label: "Step 1: HTML",
    text: `<strong>Step 1 — HTML Structure:</strong> Create headings with <code>&lt;h1&gt;</code>, text with <code>&lt;p&gt;</code>, and buttons with <code>&lt;button&gt;</code>.`,
    html: `<div class="card">\n  <h1>Hello SignalCraft!</h1>\n  <p>Building my website step by step.</p>\n  <button id="actionBtn">Test Button</button>\n</div>`,
    css: `body { font-family: sans-serif; background: #0b1120; color: #fff; display: grid; place-items: center; height: 100vh; margin: 0; }`,
    js: `// Step 3 adds JavaScript interactivity`
  },
  2: {
    label: "Step 2: CSS",
    text: `<strong>Step 2 — CSS Styling:</strong> Style colors, borders, and spacing using CSS properties.`,
    html: `<div class="card">\n  <h1>My Styled Page</h1>\n  <p>Custom colors and clean spacing.</p>\n  <button id="actionBtn">Explore</button>\n</div>`,
    css: `body { font-family: sans-serif; background: #090d16; color: #fff; display: grid; place-items: center; height: 100vh; margin: 0; }\n.card { background: #131c31; border: 2px solid #00f0ff; padding: 26px; border-radius: 14px; text-align: center; }\nbutton { background: #ff7b00; color: #fff; border: none; padding: 10px 18px; border-radius: 8px; cursor: pointer; }`,
    js: `// Step 3 adds JavaScript interactivity`
  },
  3: {
    label: "Step 3: JS Events",
    text: `<strong>Step 3 — JavaScript Events:</strong> Listen to button clicks and update content dynamically.`,
    html: `<div class="card">\n  <h2 id="msg">Click the button below</h2>\n  <button id="actionBtn">Trigger JS</button>\n</div>`,
    css: `body { font-family: sans-serif; background: #070b14; color: #fff; display: grid; place-items: center; height: 100vh; margin: 0; }\n.card { background: #151e32; padding: 24px; border-radius: 12px; border: 1px solid #9d4edd; text-align: center; }\nbutton { background: #00e676; color: #000; border: none; padding: 9px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; }`,
    js: `document.getElementById("actionBtn").addEventListener("click", () => {\n  document.getElementById("msg").textContent = "JavaScript is running!";\n});`
  },
  4: {
    label: "Step 4: Counter App",
    text: `<strong>Step 4 — Interactive Counter:</strong> Use variables and state updates to build a working web app.`,
    html: `<div class="box">\n  <h3>Signal Counter</h3>\n  <p id="num">0</p>\n  <button id="incBtn">+1 Increase</button>\n</div>`,
    css: `body { font-family: sans-serif; background: #0b0f19; color: #fff; display: grid; place-items: center; height: 100vh; margin: 0; text-align: center; }\n.box { background: #151e32; border: 1px solid #00f0ff; padding: 26px; border-radius: 14px; }\n#num { font-size: 2rem; color: #00f0ff; margin: 10px 0; }\nbutton { background: #ff7b00; color: #fff; border: none; padding: 10px 18px; border-radius: 8px; font-weight: bold; cursor: pointer; }`,
    js: `let count = 0;\ndocument.getElementById("incBtn").addEventListener("click", () => {\n  count++;\n  document.getElementById("num").textContent = count;\n});`
  },
  5: {
    label: "Step 5: Full Page",
    text: `<strong>Step 5 — Complete Website:</strong> Combine header, card, and interactive button, then publish live!`,
    html: `<header><h1>SignalCraft Creator</h1><p>Built inside SignalCraft CodeLab</p></header><main><div class="card"><h3>Welcome</h3><p>Publish this site so everyone can see it.</p><button id="likeBtn">Likes: <span id="likes">0</span></button></div></main>`,
    css: `body { margin: 0; font-family: sans-serif; background: #090d16; color: #fff; text-align: center; }\nheader { background: linear-gradient(90deg, #ff7b00, #9d4edd); padding: 26px 14px; }\nmain { padding: 24px 14px; }\n.card { max-width: 400px; margin: auto; background: #131c31; padding: 20px; border-radius: 12px; border: 1px solid #00f0ff; }\nbutton { background: #00f0ff; color: #000; border: none; padding: 9px 16px; border-radius: 7px; font-weight: bold; cursor: pointer; }`,
    js: `let l = 0;\ndocument.getElementById("likeBtn").addEventListener("click", () => { l++; document.getElementById("likes").textContent = l; });`
  }
};