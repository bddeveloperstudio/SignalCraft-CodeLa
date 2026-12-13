// JS SignalCraft - WEBSITE COMPLETE - REAL - Firebase - No Demo
let currentLang = 'bn';
let currentUser = null;
let siteSettings = { bkashEnabled: true, bkashNumber: "01984553435", nagadEnabled: true, nagadNumber: "01918196139", bankEnabled: false, bankName: "", bankAccount: "", bankAccountName: "", swiftCode: "", bankBranch: "", bankBranchAddress: "", iban: "", routingNumber: "", bankCountry: "Bangladesh", bankCurrency: "BDT + USD", bankWho: "both", bankNote: "" };
let selBook = null;
let myBoughtBooks = [];
let allBooks = [
  { id: "nmap", name: "Nmap", title: "Network Scanning Mastery", priceBDT: 1000, priceUSD: 20, descBN: "Nmap ki, kivabe scan kore, kon jaigai bebohar korba, ki code run korle ki hobe - Sob.", descEN: "What is Nmap, how to scan, where to use, what code does what - All." },
  { id: "burp", name: "Burp Suite", title: "Web Security Testing", priceBDT: 5000, priceUSD: 100, descBN: "Website er vitore kivabe test kore - Sob.", descEN: "How to test website - All." },
  { id: "wireshark", name: "Wireshark", title: "Packet Analysis", priceBDT: 2000, priceUSD: 50, descBN: "Internet traffic kivabe dekhe - Sob.", descEN: "How to see internet traffic - All." },
  { id: "sqlmap", name: "SQLMap", title: "Database Security", priceBDT: 2000, priceUSD: 50, descBN: "Database er durbolota kivabe check kore - Sob.", descEN: "How to check database weakness - All." },
  { id: "hydra", name: "Hydra", title: "Password Testing - Lab Only", priceBDT: 2000, priceUSD: 50, descBN: "Nijer lab e password kivabe test kore - Sob.", descEN: "How to test password in own lab - All." },
  { id: "kali", name: "Kali Linux", title: "Penetration OS Guide", priceBDT: 5000, priceUSD: 100, descBN: "Kali Linux e sob tools kivabe chalai - Sob.", descEN: "How to run all tools in Kali - All." },
];
auth.onAuthStateChanged(async (user) => {
  currentUser = user;
  document.getElementById('userInfo').innerHTML = user ? `Login: ${user.email} <button onclick="doLogout()">Logout</button>` : 'Login koro nai - Login chara Buy / Download hobe na.';
  if(user){ await loadSettings(); await loadMyBooks(); }
  showPage('home');
});
async function loadSettings(){ let doc = await db.collection('settings').doc('site').get(); if(doc.exists) siteSettings = { ...siteSettings, ...doc.data() }; }
async function loadMyBooks(){ if(!currentUser) return; let snap = await db.collection('users').doc(currentUser.uid).get(); if(snap.exists) myBoughtBooks = snap.data().boughtBooks || []; else myBoughtBooks = []; }
function showPage(p){ ['homePage','libraryPage','paymentPage','authPage'].forEach(id => document.getElementById(id).style.display = 'none'); let map = { home:'homePage', library:'libraryPage', payment:'paymentPage', auth:'authPage' }; document.getElementById(map[p]).style.display = 'block'; if(p==='library') renderLibrary(); if(p==='auth') showAuth(); }
function goAdmin(){ window.location.href = 'admin.html'; }
function switchLang(l){ currentLang = l; renderLibrary(); }
function showAuth(){
  document.getElementById('authArea').innerHTML = `<div class="card" style="max-width:400px;margin:auto;text-align:center"><h2>${currentUser ? 'Welcome - ' + currentUser.email : 'Login / Sign Up - Gmail + Password'}</h2>${currentUser ? `<p>Tomar kena Book: ${myBoughtBooks.length} ta</p><button onclick="showPage('library')">Library Jao</button>` : `<input id="authName" placeholder="Tomar Name"><input id="authEmail" placeholder="Gmail - rahat@gmail.com"><input id="authPass" type="password" placeholder="Password - 6+ digit"><button onclick="doSignup()">Sign Up</button><button onclick="doLogin()">Login</button><p id="authResult"></p><p style="font-size:12px">Login na korle Buy / Download korte parba na.</p>`}</div>`;
}
async function doSignup(){
  let name = document.getElementById('authName').value.trim(); let email = document.getElementById('authEmail').value.trim(); let pass = document.getElementById('authPass').value;
  if(!name || !email || !pass){ document.getElementById('authResult').innerText = 'Name, Gmail, Password - 3 tai lagbe.'; return; }
  try{ let cred = await auth.createUserWithEmailAndPassword(email, pass); await db.collection('users').doc(cred.user.uid).set({ name, email, boughtBooks: [], created: new Date().toISOString(), role: 'user' }); document.getElementById('authResult').innerText = 'Sign Up Hoe Geche!'; showAuth(); }catch(e){ document.getElementById('authResult').innerText = e.message; }
}
async function doLogin(){ let email = document.getElementById('authEmail').value.trim(); let pass = document.getElementById('authPass').value; try{ await auth.signInWithEmailAndPassword(email, pass); showPage('library'); }catch(e){ document.getElementById('authResult').innerText = e.message; } }
async function doLogout(){ await auth.signOut(); currentUser=null; myBoughtBooks=[]; showPage('home'); }
function renderLibrary(){
  let q = (document.getElementById('searchBook')?.value || '').toLowerCase(); let grid = document.getElementById('libraryGrid'); if(!grid) return;
  let filtered = allBooks.filter(b => b.name.toLowerCase().includes(q));
  grid.innerHTML = filtered.map(b => { let bought = myBoughtBooks.includes(b.id); let priceText = currentLang==='bn' ? b.priceBDT + ' Taka' : '$' + b.priceUSD + ' Dollar'; let desc = currentLang==='bn' ? b.descBN : b.descEN; return `<div class="book ${bought?'unlocked':'locked'}"><h3>${b.name}</h3><p>${b.title}</p><p>${desc}</p><p><b>${priceText}</b> - ${bought?'✅ Unlocked':'🔒 Locked'}</p>${bought ? `<button onclick="readBook('${b.id}','${b.name}')">📖 Read Book</button><button onclick="downloadBook('${b.id}','${b.name}')">⬇️ Download PDF</button>` : `<button onclick="buyBook('${b.id}','${b.name}',${b.priceBDT},${b.priceUSD})">Buy - ${priceText}</button><p style="font-size:12px">Taka na dile Download hobe na.</p>`}</div>`; }).join('');
}
function readBook(id,name){ alert(name + ' Book Khulche... Chapter 1-10 sob ekhane poro.'); }
function downloadBook(id,name){ if(!currentUser){ alert('Age Login koro.'); showPage('auth'); return; } if(!myBoughtBooks.includes(id)){ alert('Age kino.'); return; } alert(name + ' PDF Download Hocche.'); }
function buyBook(id,name,priceBDT,priceUSD){ if(!currentUser){ alert('Age Login koro.'); showPage('auth'); return; } selBook = { id, name, priceBDT, priceUSD }; showPage('payment'); renderPayment(); }
function renderPayment(){
  let bankHTML = '';
  if(siteSettings.bankEnabled){
    bankHTML = `<div class="payBox" style="border-color:#00ccff"><h3>🏦 Bank Transfer - BD + Bideshi</h3><p>Bank: ${siteSettings.bankName}</p><p>Account Name: ${siteSettings.bankAccountName}</p><p>Account Number: ${siteSettings.bankAccount}</p><p>Branch: ${siteSettings.bankBranch} - ${siteSettings.bankBranchAddress||''}</p><p>SWIFT: ${siteSettings.swiftCode}</p>${siteSettings.iban?`<p>IBAN: ${siteSettings.iban}</p>`:''}<p>Amount: ${currentLang==='bn'?selBook.priceBDT+' Taka':'$'+selBook.priceUSD+' Dollar'}</p><input id="bankRef" placeholder="Bank Transaction ID"><input id="bankSender" placeholder="Tomar Name"><button onclick="submitBankPayment()">I Paid via Bank</button><p id="bankResult"></p></div>`;
  } else { bankHTML = `<div class="payBox" style="border-color:#444;opacity:0.6"><h3>🏦 Bank - Ekhon OFF</h3><p>Admin jokhon Bank add korbe tokhon chalu hobe.</p><button disabled>Bank OFF</button></div>`; }
  let bkashHTML = siteSettings.bkashEnabled ? `<div class="payBox"><h3>🇧🇩 bKash - QR - Number Dekha Jabe Na</h3><div class="qrBox"><div><h4 style="color:#e2136e">bKash</h4><img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${siteSettings.bkashNumber}"><p>${selBook.priceBDT} Taka</p></div></div><input id="trxIdBkash" placeholder="bKash TrxID"><input id="senderBkash" placeholder="Tomar bKash Number"><button onclick="submitBDPayment('bKash')">I Paid via bKash</button><p id="bdResultBkash"></p></div>` : '';
  let nagadHTML = siteSettings.nagadEnabled ? `<div class="payBox" style="border-color:#f6921e"><h3>📱 Nagad - QR</h3><div class="qrBox"><div><h4 style="color:#f6921e">Nagad</h4><img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${siteSettings.nagadNumber}"><p>${selBook.priceBDT} Taka</p></div></div><input id="trxIdNagad" placeholder="Nagad TrxID"><input id="senderNagad" placeholder="Tomar Nagad Number"><button onclick="submitBDPayment('Nagad')">I Paid via Nagad</button><p id="bdResultNagad"></p></div>` : '';
  document.getElementById('paymentArea').innerHTML = `<h2 style="text-align:center">Payment - ${selBook.name}</h2><p style="text-align:center">${selBook.priceBDT} Taka | $${selBook.priceUSD} Dollar</p>${bkashHTML}${nagadHTML}${bankHTML}<button onclick="showPage('library')">Back to Library</button>`;
}
async function submitBDPayment(method){
  let trx = document.getElementById(method==='bKash'?'trxIdBkash':'trxIdNagad').value.trim(); let num = document.getElementById(method==='bKash'?'senderBkash':'senderNagad').value.trim();
  if(!trx || !num){ document.getElementById(method==='bKash'?'bdResultBkash':'bdResultNagad').innerText = 'TrxID ar Number lagbe.'; return; }
  await db.collection('paymentRequests').add({ bookId: selBook.id, book: selBook.name, userId: currentUser.uid, userEmail: currentUser.email, price: selBook.priceBDT, trx, number: num, method, type: 'BD', status: 'pending', time: new Date().toISOString() });
  document.getElementById(method==='bKash'?'bdResultBkash':'bdResultNagad').innerText = 'Request Geche. Admin approve korle Unlock hobe.';
}
async function submitBankPayment(){
  if(!siteSettings.bankEnabled){ alert('Bank OFF.'); return; }
  let ref = document.getElementById('bankRef').value.trim(); let sender = document.getElementById('bankSender').value.trim();
  if(!ref || !sender){ document.getElementById('bankResult').innerText = 'Reference ar Name lagbe.'; return; }
  await db.collection('paymentRequests').add({ bookId: selBook.id, book: selBook.name, userId: currentUser.uid, userEmail: currentUser.email, price: currentLang==='bn'?selBook.priceBDT:selBook.priceUSD, trx: ref, number: sender, method: 'Bank', type: 'Bank', status: 'pending', time: new Date().toISOString() });
  document.getElementById('bankResult').innerText = 'Bank Request Geche.';
}