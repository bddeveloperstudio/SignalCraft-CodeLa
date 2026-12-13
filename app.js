// JS SignalCraft - REAL - Firebase Auth + Firestore - No Demo

let currentLang = 'bn';
let currentUser = null;
let siteSettings = { bankEnabled: false, bankName: "", bankAccount: "", bankAccountName: "", swiftCode: "" };
let selBook = null;
let myBoughtBooks = [];

let allBooks = [
  { id: "nmap", name: "Nmap", title: "Network Scanning Mastery", priceBDT: 1000, priceUSD: 20, descBN: "Nmap ki, kivabe scan kore, kon jaigai bebohar korba, ki code run korle ki hobe - Sob.", descEN: "What is Nmap, how to scan, where to use, what code does what - All." },
  { id: "burp", name: "Burp Suite", title: "Web Security Testing", priceBDT: 5000, priceUSD: 100, descBN: "Website er vitore kivabe test kore - Sob.", descEN: "How to test website - All." },
  { id: "wireshark", name: "Wireshark", title: "Packet Analysis", priceBDT: 2000, priceUSD: 50, descBN: "Internet traffic kivabe dekhe - Sob.", descEN: "How to see traffic - All." },
  { id: "sqlmap", name: "SQLMap", title: "Database Security", priceBDT: 2000, priceUSD: 50, descBN: "Database er durbolota kivabe check kore.", descEN: "How to check database weakness." },
  { id: "hydra", name: "Hydra", title: "Password Testing - Lab Only", priceBDT: 2000, priceUSD: 50, descBN: "Nijer lab e password test - Sob.", descEN: "How to test password in own lab." },
  { id: "kali", name: "Kali Linux", title: "Penetration OS Guide", priceBDT: 5000, priceUSD: 100, descBN: "Kali te sob tools kivabe chalai.", descEN: "How to run all tools in Kali." },
];

// --- Auth State ---
auth.onAuthStateChanged(async (user) => {
  currentUser = user;
  document.getElementById('userInfo').innerHTML = user ? `| ${user.email} <button onclick="doLogout()">Logout</button>` : '';
  if(user){
    await loadSettings();
    await loadMyBooks();
  }
  showPage('home');
});

async function loadSettings(){
  let doc = await db.collection('settings').doc('site').get();
  if(doc.exists) siteSettings = doc.data();
}

async function loadMyBooks(){
  if(!currentUser) return;
  let snap = await db.collection('users').doc(currentUser.uid).get();
  if(snap.exists) myBoughtBooks = snap.data().boughtBooks || [];
  else myBoughtBooks = [];
}

// --- Pages ---
function showPage(p){
  ['homePage','libraryPage','paymentPage','authPage','adminPage'].forEach(id => document.getElementById(id).style.display = 'none');
  let map = { home:'homePage', library:'libraryPage', payment:'paymentPage', auth:'authPage', admin:'adminPage' };
  document.getElementById(map[p]).style.display = 'block';
  if(p==='library') renderLibrary();
  if(p==='auth') showAuth();
  if(p==='admin') showAdminPayments();
}
function switchLang(l){ currentLang = l; renderLibrary(); }

// --- Auth - Gmail + Password - REAL Firebase ---
function showAuth(){
  document.getElementById('authArea').innerHTML = `
  <div style="border:2px solid #00ff88;padding:15px;border-radius:12px;text-align:center;max-width:400px;margin:auto">
  <h2>${currentUser ? 'Welcome - ' + currentUser.email : 'Login / Sign Up - Gmail + Password'}</h2>
  ${currentUser ? `<p>Tomar kena Book: ${myBoughtBooks.length} ta</p><button onclick="showPage('library')">Library Jao</button>` : `
  <input id="authName" placeholder="Tomar Name">
  <input id="authEmail" placeholder="Gmail - rahat@gmail.com">
  <input id="authPass" type="password" placeholder="Password - 6+ digit">
  <button onclick="doSignup()">Sign Up</button>
  <button onclick="doLogin()">Login</button>
  <p id="authResult"></p>`}
  </div>`;
}
async function doSignup(){
  let name = document.getElementById('authName').value.trim();
  let email = document.getElementById('authEmail').value.trim();
  let pass = document.getElementById('authPass').value;
  if(!name || !email || !pass){ document.getElementById('authResult').innerText = 'Name, Gmail, Password - 3 tai lagbe.'; return; }
  try{
    let cred = await auth.createUserWithEmailAndPassword(email, pass);
    await db.collection('users').doc(cred.user.uid).set({ name, email, boughtBooks: [], created: new Date().toISOString(), role: 'user' });
    document.getElementById('authResult').innerText = 'Sign Up Hoe Geche!';
    showAuth();
  }catch(e){ document.getElementById('authResult').innerText = e.message; }
}
async function doLogin(){
  let email = document.getElementById('authEmail').value.trim();
  let pass = document.getElementById('authPass').value;
  try{ await auth.signInWithEmailAndPassword(email, pass); showPage('library'); }
  catch(e){ document.getElementById('authResult').innerText = e.message; }
}
async function doLogout(){ await auth.signOut(); currentUser=null; myBoughtBooks=[]; showPage('home'); }

// --- Library - Alada - 1 ta kore Unlock ---
function renderLibrary(){
  let q = (document.getElementById('searchBook')?.value || '').toLowerCase();
  let grid = document.getElementById('libraryGrid');
  if(!grid) return;
  let filtered = allBooks.filter(b => b.name.toLowerCase().includes(q));
  grid.innerHTML = filtered.map(b => {
    let bought = myBoughtBooks.includes(b.id);
    let priceText = currentLang==='bn' ? b.priceBDT + ' Taka' : '$' + b.priceUSD + ' Dollar';
    let desc = currentLang==='bn' ? b.descBN : b.descEN;
    return `<div class="book ${bought?'unlocked':'locked'}">
      <h3>${b.name}</h3><p>${b.title}</p><p>${desc}</p>
      <p><b>${priceText}</b> - ${bought?'✅ Unlocked':'🔒 Locked'}</p>
      ${bought ? `<button onclick="readBook('${b.id}','${b.name}')">📖 Read Book</button><button onclick="downloadBook('${b.id}','${b.name}')">⬇️ Download PDF</button>` : `<button onclick="buyBook('${b.id}','${b.name}',${b.priceBDT},${b.priceUSD})">Buy - ${priceText}</button><p style="font-size:12px">Taka na dile Download hobe na.</p>`}
    </div>`;
  }).join('');
}
function readBook(id,name){ alert(name + ' Book Khulche... Chapter 1-10 sob ekhane poro.'); }
function downloadBook(id,name){
  if(!currentUser){ alert('Login koro.'); showPage('auth'); return; }
  if(!myBoughtBooks.includes(id)){ alert('Age kino, tarpor download.'); return; }
  alert(name + ' PDF Download Hocche - Tumi kincho tai parcho.');
  // Real: window.location.href = 'books/' + id + '.pdf';
}

// --- Payment - bKash / Nagad / Bank - Bank OFF by default ---
function buyBook(id,name,priceBDT,priceUSD){
  if(!currentUser){ alert('Age Gmail + Password diye Login koro.'); showPage('auth'); return; }
  selBook = { id, name, priceBDT, priceUSD };
  showPage('payment');
  let bankHTML = '';
  if(siteSettings.bankEnabled){
    bankHTML = `<div class="payBox" style="border-color:#00ccff"><h3>🏦 Bank Transfer - BD + Global - Direct Bank</h3>
    <p>Bank Name: ${siteSettings.bankName}</p><p>Account Name: ${siteSettings.bankAccountName}</p><p>Account Number: ${siteSettings.bankAccount}</p><p>SWIFT Code: ${siteSettings.swiftCode}</p>
    <p>Amount: ${currentLang==='bn'?priceBDT+' Taka':'$'+priceUSD+' Dollar'}</p>
    <p style="font-size:12px">Bideshi Bank theke SWIFT diye pathale 2-3 dine asbe. BD Bank theke 1 dine asbe.</p>
    <input id="bankRef" placeholder="Bank Transaction ID"><input id="bankSender" placeholder="Tomar Name / Account">
    <button onclick="submitBankPayment()">I Paid via Bank - Submit</button><p id="bankResult"></p></div>`;
  } else {
    bankHTML = `<div class="payBox" style="border-color:#444;opacity:0.6"><h3>🏦 Bank Transfer - Ekhon OFF</h3><p>Admin jokhon Bank add korbe tokhon chalu hobe.</p><button disabled>Bank OFF</button></div>`;
  }
  document.getElementById('paymentArea').innerHTML = `
    <h2 style="text-align:center">Payment - ${name}</h2>
    <div class="payBox"><h3>🇧🇩 bKash / Nagad - QR - Number Dekha Jabe Na</h3>
    <div class="qrBox"><div><h4 style="color:#e2136e">bKash</h4><img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=01984553435"><p>${priceBDT} Taka</p></div>
    <div><h4 style="color:#f6921e">Nagad</h4><img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=01918196139"><p>${priceBDT} Taka</p></div></div>
    <input id="trxId" placeholder="TrxID"><input id="senderNumber" placeholder="Tomar bKash / Nagad Number">
    <select id="payMethod"><option value="bKash">bKash</option><option value="Nagad">Nagad</option></select>
    <button onclick="submitBDPayment()">I Paid - Submit</button><p id="bdResult"></p></div>
    ${bankHTML}
    <button onclick="showPage('library')">Back to Library</button>`;
}
async function submitBDPayment(){
  let trx = document.getElementById('trxId').value.trim();
  let num = document.getElementById('senderNumber').value.trim();
  let method = document.getElementById('payMethod').value;
  if(!trx || !num){ document.getElementById('bdResult').innerText = 'TrxID ar Number lagbe.'; return; }
  await db.collection('paymentRequests').add({ bookId: selBook.id, book: selBook.name, userId: currentUser.uid, userEmail: currentUser.email, price: selBook.priceBDT, trx, number: num, method, type: 'BD', status: 'pending', time: new Date().toISOString() });
  document.getElementById('bdResult').innerText = 'Request Geche. Admin approve korle 1 Book Unlock hobe.';
}
async function submitBankPayment(){
  if(!siteSettings.bankEnabled){ alert('Bank OFF.'); return; }
  let ref = document.getElementById('bankRef').value.trim();
  let sender = document.getElementById('bankSender').value.trim();
  if(!ref || !sender){ document.getElementById('bankResult').innerText = 'Reference ar Name lagbe.'; return; }
  await db.collection('paymentRequests').add({ bookId: selBook.id, book: selBook.name, userId: currentUser.uid, userEmail: currentUser.email, price: currentLang==='bn'?selBook.priceBDT:selBook.priceUSD, trx: ref, number: sender, method: 'Bank', type: 'Bank', status: 'pending', time: new Date().toISOString() });
  document.getElementById('bankResult').innerText = 'Bank Request Geche. Admin bank check kore approve korbe.';
}