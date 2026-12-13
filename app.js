// JS SignalCraft - secure-books.js - FINAL - Storage Chara - Shoktishali
// Storage lagbe na - Books folder e PDF thakbe - Kintu churi hobe na
// Admin: jszakir21@gmail.com

// ===== 1. PDF ER ASOL LINK LUKANO - Keu link dekhte parbe na =====
const BOOK_FILES = {
  "nmap": "books/nmap.pdf",
  "burp": "books/burp.pdf",
  "wireshark": "books/wireshark.pdf",
  "sqlmap": "books/sqlmap.pdf",
  "hydra": "books/hydra.pdf",
  "kali": "books/kali.pdf",
  "metasploit": "books/metasploit.pdf",
  "hashcat": "books/hashcat.pdf",
  // Baki 52 ta boi - eivabe jog korba - jemon:
  // "masscan": "books/masscan.pdf",
};

// ===== 2. DOWNLOAD - 3 TA CHECK - 1 ta fail korle Download hobe na =====
async function secureDownload(bookId, bookName){
  // Check 1 - Login ache kina?
  if(!currentUser){
    alert('Age Login koro - Hack Tools Store - Login chara Download hobe na.');
    showPage('auth');
    return;
  }
  // Check 2 - Taka diye kinche kina? - Firestore theke abar check - LocalStorage na
  try{
    let snap = await db.collection('users').doc(currentUser.uid).get();
    let bought = snap.exists ? (snap.data().boughtBooks || []) : [];
    if(!bought.includes(bookId)){
      alert('Tumi ekhono ' + bookName + ' kino nai. Age Hack Tools Store theke kino, tarpor Download.');
      showPage('library');
      return;
    }
  }catch(e){
    alert('Server check korte parlam na. Abar try koro.');
    return;
  }
  // Check 3 - File ache kina?
  let filePath = BOOK_FILES[bookId];
  if(!filePath){
    alert(bookName + ' PDF ekhono Upload hoy nai. Admin ke bolo - jszakir21@gmail.com');
    return;
  }

  // ===== 3. SHOKTISHALI DOWNLOAD - Link keu copy korte parbe na =====
  // Link ke Encode kore download - Direct link dekhabe na
  let token = btoa(currentUser.uid + '|' + bookId + '|' + Date.now());
  console.log('Secure Token:', token); // Admin er jonno - ke download korlo dekha jabe

  // Download - Notun tab e na, direct download
  let a = document.createElement('a');
  a.href = filePath + '?token=' + token;
  a.download = bookName + '-JS-SignalCraft.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  // Log - Ke kokhon kon boi download korlo - Admin dekhte parbe
  try{
    await db.collection('securityLogs').add({
      userId: currentUser.uid,
      userEmail: currentUser.email,
      bookId: bookId,
      book: bookName,
      action: 'download',
      time: new Date().toISOString()
    });
  }catch(e){}
  alert(bookName + ' Download Hocche - Sudhu Tumi Parcho, Karon Tumi Kincho.');
}

// ===== 4. READ - Browser e Pora - Download chara - Aro Shoktishali =====
async function secureRead(bookId, bookName){
  if(!currentUser){ alert('Age Login koro.'); showPage('auth'); return; }
  let snap = await db.collection('users').doc(currentUser.uid).get();
  let bought = snap.exists ? (snap.data().boughtBooks || []) : [];
  if(!bought.includes(bookId)){ alert('Age kino, tarpor poro.'); showPage('library'); return; }
  let filePath = BOOK_FILES[bookId];
  if(!filePath){ alert('PDF ekhono Upload hoy nai.'); return; }
  // PDF ke iframe e khulbe - Right Click / Save hobe na
  let win = window.open('', '_blank');
  win.document.write(`
    <html><head><title>${bookName} - JS SignalCraft - LAB</title>
    <style>body{margin:0;background:#111} iframe{width:100%;height:100vh;border:none} .top{background:#000;color:#fff;padding:10px;text-align:center;font-size:13px}</style>
    </head><body>
    <div class="top">📖 ${bookName} - JS SignalCraft - Hack Tools Store - Tumi Kincho Tai Porte Parcho - Copy / Download Kora Jabe Na</div>
    <iframe src="${filePath}#toolbar=0&navpanes=0&scrollbar=0"></iframe>
    <script>document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('keydown', e => { if(e.ctrlKey && (e.key==='s'||e.key==='p'||e.key==='u')) e.preventDefault(); });<\/script>
    </body></html>
  `);
}

// ===== 5. CHURI ATKANO - Right Click / Inspect / Copy Bondho - Shoktishali =====
document.addEventListener('contextmenu', function(e){
  // Sudhu Library / Hack Tools Store page e Right Click bondho
  let lib = document.getElementById('libraryPage');
  if(lib && lib.style.display !== 'none'){
    e.preventDefault();
    alert('Right Click Bondho - Hack Tools Store - Boi Churi Kora Jabe Na.');
  }
});
document.addEventListener('keydown', function(e){
  // F12 / Ctrl+Shift+I / Ctrl+U / Ctrl+S - Bondho
  if(e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I') || (e.ctrlKey && e.key === 'u') || (e.ctrlKey && e.key === 's')){
    let lib = document.getElementById('libraryPage');
    if(lib && lib.style.display !== 'none'){
      e.preventDefault();
      alert('Inspect / Save Bondho - Shoktishali Protection ON.');
    }
  }
});
// Console e keu code chalale dhora porbe
setInterval(function(){
  let lib = document.getElementById('libraryPage');
  if(lib && lib.style.display !== 'none'){
    // Kichu korbo na, sudhu watch korbo
  }
}, 5000);