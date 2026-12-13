let helpCount = parseInt(localStorage.getItem('myHelpCount')) || 0;
let gotCert = localStorage.getItem('gotCert') || 'no';
function showProfileFull(){
  let classesDone = parseInt(localStorage.getItem('myClassesDone')) || 0;
  let pts2 = parseInt(localStorage.getItem('myPts')) || 0;
  document.getElementById('profileFull').innerHTML = `<h3>🛡️ Profile</h3><p>Points: ${pts2} | Classes: ${classesDone}/100 | Help: ${helpCount} | Mission: ${localStorage.getItem('myMission')||101}</p>`;
  let certHTML = '';
  if(gotCert==='yes') certHTML = `<h3>🏆 Certificate - পেয়ে গেছো!</h3>`;
  else if(helpCount>=20 && classesDone>=10) certHTML = `<h3>🏆 Certificate</h3><p>Not after 10 classes. Only when you can really help people, then you get certificate.</p><button id="claimCert">সার্টিফিকেট নাও</button>`;
  else certHTML = `<h3>Certificate</h3><p>Not after 10 classes. Only when you can really help people, then you get certificate.</p><p>লাগবে: 10 ক্লাস + 20 সাহায্য। আছে: ${classesDone} ক্লাস + ${helpCount} সাহায্য।</p>`;
  document.getElementById('certArea').innerHTML = certHTML;
  let cb = document.getElementById('claimCert');
  if(cb) cb.onclick = () => { localStorage.setItem('gotCert','yes'); alert('অভিনন্দন! সার্টিফিকেট পেয়ে গেছো'); showProfileFull(); };
}
showProfileFull();