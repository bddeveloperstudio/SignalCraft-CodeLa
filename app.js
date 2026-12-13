// JS SignalCraft - app.js - FINAL - COMPLETE - Eitai Sesh
// LAB = Jekhane Sobai Shikhbe - Class + Mission
// Hack Tools Store = Jekhane Boi Kinbe - 60 ta Book - Dokan 1 TA
// allBooks - books.js theke asbe - ekhane allBooks likhben na
// Admin: jszakir21@gmail.com

let currentLang = 'bn';
let currentUser = null;
let siteSettings = {
  bkashEnabled: true,
  bkashNumber: "01984553435",
  bkashName: "",
  nagadEnabled: true,
  nagadNumber: "01918196139",
  nagadName: "",
  bankEnabled: false,
  bankName: "",
  bankAccountName: "",
  bankAccount: "",
  bankBranch: "",
  bankBranchAddress: "",
  swiftCode: "",
  iban: "",
  routingNumber: "",
  bankCountry: "Bangladesh",
  bankCurrency: "BDT + USD",
  bankWho: "both",
  bankNote: ""
};
let selBook = null;
let myBoughtBooks = [];

// ===== AUTH STATE =====
auth.onAuthStateChanged(async (user) => {
  currentUser = user;
  let ui = document.getElementById('userInfo');
  if(ui) ui.innerHTML = user ? `Login: ${user.email} <button onclick="doLogout()">Logout</button>` : 'Login koro nai - Login chara Buy / Download hobe na.';
  if(user){
    await loadSettings();
    await loadMyBooks();
  }
  showPage('home');
});

async function loadSettings(){
  try{
    let doc = await db.collection('settings').doc('site').get();
    if(doc.exists) siteSettings = { ...siteSettings, ...doc.data() };
  }catch(e){}
}
async function loadMyBooks(){
  if(!currentUser) return;
  try{
    let snap = await db.collection('users').doc(currentUser.uid).get();
    if(snap.exists) myBoughtBooks = snap.data().boughtBooks || [];
    else myBoughtBooks = [];
  }catch(e){ myBoughtBooks = []; }
}

// ===== PAGES - LAB + Hack Tools Store =====
function showPage(p){
  let allPages = ['homePage','labPage','libraryPage','classesPage','missionPage','profilePage','messengerPage','helpPage','settingsPage','rulesPage','paymentPage','authPage'];
  allPages.forEach(id => {
    let el = document.getElementById(id);
    if(el) el.style.display = 'none';
  });
  let map = {
    home:'homePage',
    lab:'labPage',
    library:'libraryPage',
    classes:'classesPage',
    mission:'missionPage',
    profile:'profilePage',
    messenger:'messengerPage',
    help:'helpPage',
    settings:'settingsPage',
    rules:'rulesPage',
    payment:'paymentPage',
    auth:'authPage'
  };
  let target = document.getElementById(map[p] || 'homePage');
  if(target) target.style.display = 'block';
  if(p==='library') renderLibrary();
  if(p==='lab') renderLab();
  if(p==='classes' && typeof renderClasses === 'function') renderClasses();
  if(p==='mission' && typeof renderMission === 'function') renderMission();
  if(p==='profile' && typeof renderProfile === 'function') renderProfile();
  if(p==='messenger' && typeof renderMessenger === 'function') renderMessenger();
  if(p==='help' && typeof renderHelp === 'function') renderHelp();
  if(p==='settings' && typeof renderSettings === 'function') renderSettings();
  if(p==='rules' && typeof renderRules === 'function') renderRules();
  if(p==='auth') showAuth();
}
function goAdmin(){ window.location.href = 'admin.html'; }
function switchLang(l){ currentLang = l; renderLibrary(); }

// ===== LAB - Jekhane Sobai Shikhbe =====
function renderLab(){
  let el = document.getElementById('labArea');
  if(!el) return;
  el.innerHTML = `
  <div class="card" style="text-align:center">
    <h3>🧪 LAB - Ekhane Sobai Shikhbe</h3>
    <p>Class Koro - Mission Sesh Koro - Practice Koro.</p>
    <button onclick="showPage('classes')">🎓 Classes - LAB er Vitor</button>
    <button onclick="showPage('mission')">🎯 Mission - LAB er Vitor</button>
    <p style="font-size:12px">LAB e Shikha Free - Boi Kinle Hack Tools Store theke Kinba.</p>
  </div>`;
}

// ===== AUTH - Gmail + Password =====
function showAuth(){
  document.getElementById('authArea').innerHTML = `
  <div class="card" style="max-width:400px;margin:auto;text-align:center">
  <h2>${currentUser ? 'Welcome - ' + currentUser.email : 'Login / Sign Up - Gmail + Password'}</h2>
  ${currentUser ? `<p>Tomar kena Book: ${myBoughtBooks.length} ta / 60 ta - Hack Tools Store theke</p><button onclick="showPage('library')">🛒 Hack Tools Store Jao</button><button onclick="showPage('lab')">🧪 LAB e Jao</button>` : `
  <input id="authName" placeholder="Tomar Name - Sign Up er somoy">
  <input id="authEmail" placeholder="Gmail - rahat@gmail.com">
  <input id="authPass" type="password" placeholder="Password - 6+ digit">
  <button onclick="doSignup()">Sign Up - Notun Account</button>
  <button onclick="doLogin()">Login - Purano Account</button>
  <p id="authResult"></p>
  <p style="font-size:12px">Login na korle Buy / Download korte parba na.</p>`}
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
    document.getElementById('authResult').innerText = 'Sign Up Hoe Geche! Welcome ' + name;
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

// ===== HACK TOOLS STORE - Jekhane Boi Kinbe - Dokan 1 TA =====
function renderLibrary(){
  let q = (document.getElementById('searchBook')?.value || '').toLowerCase();
  let grid = document.getElementById('libraryGrid');
  if(!grid) return;
  if(typeof allBooks === 'undefined'){ grid.innerHTML = '<p>books.js load hoy nai. index.html e books.js age bosano ache kina dekhen.</p>'; return; }
  let filtered = allBooks.filter(b => b.name.toLowerCase().includes(q) || b.title.toLowerCase().includes(q));
  grid.innerHTML = filtered.map(b => {
    let bought = myBoughtBooks.includes(b.id);
    let priceText = currentLang==='bn' ? b.priceBDT + ' Taka' : '$' + b.priceUSD + ' Dollar';
    let desc = currentLang==='bn' ? b.descBN : b.descEN;
    let level = b.priceBDT === 1000 ? 'Level 1 - Basic' : b.priceBDT === 2000 ? 'Level 2 - Medium' : b.priceBDT === 3000 ? 'Level 3 - Advance' : 'Level 4 - Pro';
    return `<div class="book ${bought?'unlocked':'locked'}">
      <h3>${b.name}</h3><p>${b.title}</p><p style="font-size:12px;color:#ffaa00">${level} - Hack Tools Store</p><p>${desc}</p>
      <p><b>${priceText}</b> - ${bought?'✅ Unlocked':'🔒 Locked'}</p>
      ${bought ? `<button onclick="readBook('${b.id}','${b.name}')">📖 Read Book</button><button onclick="downloadBook('${b.id}','${b.name}')">⬇️ Download PDF</button><p style="font-size:12px;color:#00ff88">Tumi kincho, ekhon porte ar download korte parba.</p>` : `<button onclick="buyBook('${b.id}','${b.name}',${b.priceBDT},${b.priceUSD})">Buy This Book - ${priceText}</button><p style="font-size:12px;color:#ffaa00">Taka na dile Download hobe na - Hack Tools Store</p>`}
    </div>`;
  }).join('');
}
function readBook(id,name){
  alert(name + ' Book Khulche - Hack Tools Store theke kincho...\n\nChapter 1: What is ' + name + '?\nChapter 2: Kivabe bebohar korba\nChapter 3: Kon jaigai bebohar korba\nChapter 4: Ki code run korle ki hobe\nChapter 5: LAB e practice\n\nPura book ekhane poro.');
}
function downloadBook(id,name){
  if(!currentUser){ alert('Age Login koro.'); showPage('auth'); return; }
  if(!myBoughtBooks.includes(id)){ alert('Age Hack Tools Store theke kino, tarpor download.'); return; }
  alert(name + ' PDF Download Hocche - Tumi taka diyecho tai parcho.');
}

// ===== PAYMENT - Hack Tools Store er Payment - bKash / Nagad / Bank =====
function buyBook(id,name,priceBDT,priceUSD){
  if(!currentUser){ alert('Age Gmail + Password diye Login koro. Login chara Buy hobe na.'); showPage('auth'); return; }
  selBook = { id, name, priceBDT, priceUSD };
  showPage('payment');
  renderPayment();
}
function renderPayment(){
  let bankHTML = '';
  if(siteSettings.bankEnabled){
    bankHTML = `<div class="payBox" style="border-color:#00ccff"><h3>🏦 Bank Transfer - BD + Bideshi - Direct Bank</h3>
    <p>BD + Bideshi - 2 jon e Bank e pathaite parbe. PayPal lagbe na.</p>
    <p><b>Bank Name:</b> ${siteSettings.bankName}</p>
    <p><b>Account Name:</b> ${siteSettings.bankAccountName}</p>
    <p><b>Account Number:</b> ${siteSettings.bankAccount}</p>
    <p><b>Branch:</b> ${siteSettings.bankBranch} - ${siteSettings.bankBranchAddress||''}</p>
    <p><b>SWIFT Code:</b> ${siteSettings.swiftCode}</p>
    ${siteSettings.iban ? `<p><b>IBAN:</b> ${siteSettings.iban}</p>` : ''}
    ${siteSettings.routingNumber ? `<p><b>Routing:</b> ${siteSettings.routingNumber}</p>` : ''}
    <p><b>Amount:</b> ${currentLang==='bn'? selBook.priceBDT + ' Taka' : '$' + selBook.priceUSD + ' Dollar'}</p>
    <p style="font-size:12px">${siteSettings.bankNote||'Book er nam + Gmail likhe pathao.'} | Bideshi Bank theke SWIFT diye pathale 2-3 dine asbe.</p>
    <input id="bankRef" placeholder="Bank Transaction ID / Reference">
    <input id="bankSender" placeholder="Tomar Name / Bank Account">
    <button onclick="submitBankPayment()">I Paid via Bank - Submit</button><p id="bankResult"></p></div>`;
  } else {
    bankHTML = `<div class="payBox" style="border-color:#444;opacity:0.6"><h3>🏦 Bank Transfer - Ekhon OFF Ache</h3><p>Bank Payment ekhon bondho. Admin jokhon Bank Account jukto korbe, tokhon chalu hobe.</p><button disabled>Bank OFF</button></div>`;
  }

  let bkashHTML = '';
  if(siteSettings.bkashEnabled){
    bkashHTML = `<div class="payBox"><h3>🇧🇩 bKash - QR Scan - Number Dekha Jabe Na</h3>
    <div class="qrBox"><div><h4 style="color:#e2136e">bKash</h4><img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${siteSettings.bkashNumber}"><p>${selBook.priceBDT} Taka</p></div></div>
    <input id="trxIdBkash" placeholder="bKash TrxID"><input id="senderBkash" placeholder="Tomar bKash Number">
    <button onclick="submitBDPayment('bKash')">I Paid via bKash - Submit</button><p id="bdResultBkash"></p></div>`;
  }
  let nagadHTML = '';
  if(siteSettings.nagadEnabled){
    nagadHTML = `<div class="payBox" style="border-color:#f6921e"><h3>📱 Nagad - QR Scan - Number Dekha Jabe Na</h3>
    <div class="qrBox"><div><h4 style="color:#f6921e">Nagad</h4><img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${siteSettings.nagadNumber}"><p>${selBook.priceBDT} Taka</p></div></div>
    <input id="trxIdNagad" placeholder="Nagad TrxID"><input id="senderNagad" placeholder="Tomar Nagad Number">
    <button onclick="submitBDPayment('Nagad')">I Paid via Nagad - Submit</button><p id="bdResultNagad"></p></div>`;
  }

  document.getElementById('paymentArea').innerHTML = `
    <h2 style="text-align:center">🛒 Hack Tools Store - Payment - ${selBook.name} Book</h2>
    <p style="text-align:center">${selBook.priceBDT} Taka | $${selBook.priceUSD} Dollar</p>
    ${bkashHTML}
    ${nagadHTML}
    ${bankHTML}
    <button onclick="showPage('library')">Back to Hack Tools Store</button>
    <button onclick="showPage('lab')">Back to LAB</button>`;
}
async function submitBDPayment(method){
  let trx = document.getElementById(method==='bKash' ? 'trxIdBkash' : 'trxIdNagad').value.trim();
  let num = document.getElementById(method==='bKash' ? 'senderBkash' : 'senderNagad').value.trim();
  if(!trx || !num){ document.getElementById(method==='bKash' ? 'bdResultBkash' : 'bdResultNagad').innerText = 'TrxID ar Number 2 tai lagbe.'; return; }
  await db.collection('paymentRequests').add({ bookId: selBook.id, book: selBook.name, userId: currentUser.uid, userEmail: currentUser.email, price: selBook.priceBDT, trx, number: num, method, type: 'BD', status: 'pending', time: new Date().toISOString() });
  document.getElementById(method==='bKash' ? 'bdResultBkash' : 'bdResultNagad').innerText = 'Request Geche. Admin approve korle 1 Book Unlock hobe - Hack Tools Store';
}
async function submitBankPayment(){
  if(!siteSettings.bankEnabled){ alert('Bank OFF.'); return; }
  let ref = document.getElementById('bankRef').value.trim();
  let sender = document.getElementById('bankSender').value.trim();
  if(!ref || !sender){ document.getElementById('bankResult').innerText = 'Bank Reference ar Name lagbe.'; return; }
  await db.collection('paymentRequests').add({ bookId: selBook.id, book: selBook.name, userId: currentUser.uid, userEmail: currentUser.email, price: currentLang==='bn'?selBook.priceBDT:selBook.priceUSD, trx: ref, number: sender, method: 'Bank', type: 'Bank', status: 'pending', time: new Date().toISOString() });
  document.getElementById('bankResult').innerText = 'Bank Request Geche. Admin bank check kore approve korbe.';
}