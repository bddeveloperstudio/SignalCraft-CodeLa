// আসল প্রোফাইল - সব কিছু সেভ হয়ে থাকবে
let myProfile = JSON.parse(localStorage.getItem('myProfile')) || {
  codeName: 'SCOUT-' + Math.floor(Math.random()*1000),
  name: 'Student',
  photo: '🛡️',
  points: 0,
  level: 1,
  bio: 'I want to be Ethical Hacker'
};

function showProfile(){
  document.getElementById('profileBox').innerHTML = `
  <div style="border:1px solid #00ff88;padding:15px;border-radius:12px">
    <div style="font-size:50px">${myProfile.photo}</div>
    <h3>${myProfile.codeName}</h3>
    <p>নাম: ${myProfile.name}</p>
    <p>বায়ো: ${myProfile.bio}</p>
    <p>পয়েন্ট: ${myProfile.points} | লেভেল: ${myProfile.level}</p>
    <input id="editName" placeholder="নতুন নাম লিখো" value="${myProfile.name}">
    <input id="editBio" placeholder="নতুন বায়ো লিখো" value="${myProfile.bio}">
    <br>
    <button id="saveProfile">প্রোফাইল সেভ করো</button>
    <br>
    <button onclick="changePhoto('🛡️')">🛡️</button>
    <button onclick="changePhoto('😎')">😎</button>
    <button onclick="changePhoto('🦊')">🦊</button>
    <button onclick="changePhoto('🐯')">🐯</button>
    <button onclick="changePhoto('👽')">👽</button>
    <p>ছবি বদলাতে যেকোনো একটায় চাপ দাও</p>
  </div>`;
  
  document.getElementById('saveProfile').onclick = () => {
    myProfile.name = document.getElementById('editName').value;
    myProfile.bio = document.getElementById('editBio').value;
    localStorage.setItem('myProfile', JSON.stringify(myProfile));
    alert('প্রোফাইল সেভ হয়ে গেছে!');
    showProfile();
  };
}

window.changePhoto = (emoji) => {
  myProfile.photo = emoji;
  localStorage.setItem('myProfile', JSON.stringify(myProfile));
  showProfile();
};

window.addPoints = (n) => {
  myProfile.points += n;
  if(myProfile.points >= 100) myProfile.level++;
  localStorage.setItem('myProfile', JSON.stringify(myProfile));
  showProfile();
};

showProfile();