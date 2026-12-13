let mySettings = JSON.parse(localStorage.getItem('mySettings')) || {notification:true, sound:true, darkMode:true};
function showSettings(){
  document.getElementById('settingsArea').innerHTML = `<h3>⚙️ Settings</h3><p>🔔 Notification: ${mySettings.notification?'ON':'OFF'} <button id="tN">বদলাও</button></p><p>🔊 Sound: ${mySettings.sound?'ON':'OFF'} <button id="tS">বদলাও</button></p><p>🌙 Dark Mode: ${mySettings.darkMode?'ON':'OFF'} <button id="tD">বদলাও</button></p><button id="logoutBtn" style="background:red;color:white">Logout</button><button id="delBtn">Account Delete</button>`;
  document.getElementById('tN').onclick = () => { mySettings.notification=!mySettings.notification; localStorage.setItem('mySettings',JSON.stringify(mySettings)); showSettings(); };
  document.getElementById('tS').onclick = () => { mySettings.sound=!mySettings.sound; localStorage.setItem('mySettings',JSON.stringify(mySettings)); showSettings(); };
  document.getElementById('tD').onclick = () => { mySettings.darkMode=!mySettings.darkMode; document.body.style.background=mySettings.darkMode?'#050810':'#fff'; document.body.style.color=mySettings.darkMode?'#fff':'#000'; localStorage.setItem('mySettings',JSON.stringify(mySettings)); showSettings(); };
  document.getElementById('logoutBtn').onclick = () => { if(confirm('Logout করবা?')) location.reload(); };
  document.getElementById('delBtn').onclick = () => { if(confirm('সত্যি Delete করবা?')){ localStorage.clear(); location.reload(); } };
}
showSettings();