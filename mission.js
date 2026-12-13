let m = parseInt(localStorage.getItem('myMission')) || 101;
let pts = parseInt(localStorage.getItem('myPts')) || 0;
function showMissionAndProfile(){
  document.getElementById('missionArea').innerHTML = `<div style="border:1px solid #00ff88;padding:15px;border-radius:12px"><h3>🎯 Mission</h3><p id="mText">Mission ${m} - Help one person</p><p>মিশন শেষ করলে +5 পয়েন্ট</p><button id="doneM">Mission Done</button></div>`;
  document.getElementById('profileBox').innerHTML = `<div style="border:1px solid #ffaa00;padding:15px;border-radius:12px;margin-top:10px"><p>Points: <span id="pts">${pts}</span> <button id="addP">I Helped +1</button></p><p>এখন তুমি Mission ${m} এ আছো</p></div>`;
  document.getElementById('doneM').onclick = () => { m++; pts+=5; localStorage.setItem('myMission', m); localStorage.setItem('myPts', pts); alert('মিশন শেষ! +5 পয়েন্ট। এখন নতুন মিশন '+m+', পুরানটা আর আসবে না।'); showMissionAndProfile(); };
  document.getElementById('addP').onclick = () => { pts++; localStorage.setItem('myPts', pts); document.getElementById('pts').innerText = pts; showMissionAndProfile(); };
}
showMissionAndProfile();