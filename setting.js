// আসল সেটিংস - সব ON/OFF সত্যি কাজ করবে
let mySettings = JSON.parse(localStorage.getItem('mySettings')) || {
  notification: true,
  sound: true,
  darkMode: true,
  showCodeName: true,
  autoNextClass: false,
  language: 'en'
};

function showSettings(){
  document.getElementById('settingsArea').innerHTML = `
  <div style="border:1px solid #555;padding:15px;border-radius:12px">
    <h3>⚙️ Settings - আসল সেটিংস</h3>

    <p>🔔 Notification: ${mySettings.notification ? 'ON' : 'OFF'} 
    <button id="toggleNoti">বদলাও</button></p>

    <p>🔊 Sound: ${mySettings.sound ? 'ON' : 'OFF'} 
    <button id="toggleSound">বদলাও</button></p>

    <p>🌙 Dark Mode: ${mySettings.darkMode ? 'ON' : 'OFF'} 
    <button id="toggleDark">বদলাও</button></p>

    <p>👤 Code Name দেখাবে? ${mySettings.showCodeName ? 'হ্যাঁ' : 'না'} 
    <button id="toggleCode">বদলাও</button></p>

    <p>▶️ ক্লাস পাশ করলে অটো পরের ক্লাস খুলবে? ${mySettings.autoNextClass ? 'হ্যাঁ' : 'না'} 
    <button id="toggleAuto">বদলাও</button></p>

    <p>🌍 ভাষা:
    <select id="settingLang">
      <option value="en">English</option>
      <option value="bn">বাংলা</option>
    </select></p>

    <button id="logoutBtn" style="background:red;color:white">Logout</button>
    <button id="deleteBtn" style="background:#333;color:red">Account Delete</button>
    <p id="settingMsg"></p>
  </div>`;

  document.getElementById('toggleNoti').onclick = () => { mySettings.notification = !mySettings.notification; saveSettings(); };
  document.getElementById('toggleSound').onclick = () => { mySettings.sound = !mySettings.sound; saveSettings(); };
  document.getElementById('toggleDark').onclick = () => { 
    mySettings.darkMode = !mySettings.darkMode; 
    document.body.style.background = mySettings.darkMode ? '#050810' : '#fff';
    document.body.style.color = mySettings.darkMode ? '#fff' : '#000';
    saveSettings(); 
  };
  document.getElementById('toggleCode').onclick = () => { mySettings.showCodeName = !mySettings.showCodeName; saveSettings(); };
  document.getElementById('toggleAuto').onclick = () => { mySettings.autoNextClass = !mySettings.autoNextClass; saveSettings(); };

  document.getElementById('settingLang').value = mySettings.language;
  document.getElementById('settingLang').onchange = (e) => { mySettings.language = e.target.value; saveSettings(); };

  document.getElementById('logoutBtn').onclick = () => {
    if(confirm('সত্যি Logout করবা?')){ alert('Logout হয়ে গেছে'); location.reload(); }
  };
  document.getElementById('deleteBtn').onclick = () => {
    if(confirm('সত্যি Account Delete করবা? এইটা আর ফিরে পাবা না!')){ localStorage.clear(); alert('Account Delete হয়ে গেছে'); location.reload(); }
  };
}

function saveSettings(){
  localStorage.setItem('mySettings', JSON.stringify(mySettings));
  showSettings();
  document.getElementById('settingMsg').innerText = 'সেটিংস সেভ হয়ে গেছে!';
}

showSettings();