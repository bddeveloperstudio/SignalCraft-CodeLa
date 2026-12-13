// settings.js
let mySettings=JSON.parse(localStorage.getItem('mySettings'))||{notification:true,sound:true,darkMode:true};
function showSettings(){
  document.getElementById('settingsArea').innerHTML=`<h3>Settings</h3><p>Notification: ${mySettings.notification?'ON':'OFF'} <button id="tN">Change</button></p><p>Sound: ${mySettings.sound?'ON':'OFF'} <button id="tS">Change</button></p><p>Dark Mode: ${mySettings.darkMode?'ON':'OFF'} <button id="tD">Change</button></p><button id="logout2" style="background:red;color:white">Logout</button><button id="delBtn">Delete Account</button><p id="setMsg"></p>`;
  document.getElementById('tN').onclick=()=>{mySettings.notification=!mySettings.notification;localStorage.setItem('mySettings',JSON.stringify(mySettings));showSettings();};
  document.getElementById('tS').onclick=()=>{mySettings.sound=!mySettings.sound;localStorage.setItem('mySettings',JSON.stringify(mySettings));showSettings();};
  document.getElementById('tD').onclick=()=>{mySettings.darkMode=!mySettings.darkMode;document.body.style.background=mySettings.darkMode?'#050810':'#fff';document.body.style.color=mySettings.darkMode?'#fff':'#000';localStorage.setItem('mySettings',JSON.stringify(mySettings));showSettings();};
  document.getElementById('logout2').onclick=()=>{localStorage.removeItem('loggedEmail');location.reload();};
  document.getElementById('delBtn').onclick=()=>{if(confirm('Delete Account?')){localStorage.clear();location.reload();}};
}
showSettings();

// help.js
document.getElementById('helpArea').innerHTML=`<h3>Help Center</h3><input id="helpText" placeholder="What help do you need?"><button id="askHelp">Ask For Help</button><div id="helpList"><p>One student needs help: My ID is hacked</p></div><p id="helpMsg"></p>`;
document.getElementById('askHelp').onclick=()=>{let t=document.getElementById('helpText').value;if(!t)return;document.getElementById('helpMsg').innerText='Help requested: '+t;};

// messenger.js
document.getElementById('chatArea').innerHTML=`<h3>Student Messenger</h3><div id="chatBox"><p>SCOUT-07: Hello everyone</p></div><input id="chatInput" placeholder="Write message"><button id="sendChat">Send</button>`;
document.getElementById('sendChat').onclick=()=>{let t=document.getElementById('chatInput').value;if(!t)return;document.getElementById('chatBox').innerHTML+=`<p>You: ${t}</p>`;};