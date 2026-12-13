// 100 Classes - এরপর আর ক্লাস নাই, শুধু মিশন
let classesDone = parseInt(localStorage.getItem('myClassesDone')) || 0;
let allClasses = [];
for(let i=1; i<=100; i++){
  if(i<=10) allClasses.push(`Class ${i} - Basic: কম্পিউটার, ইন্টারনেট, নিরাপদ থাকা`);
  else if(i<=30) allClasses.push(`Class ${i} - HTML / CSS / JS: ওয়েবসাইট বানানো`);
  else if(i<=50) allClasses.push(`Class ${i} - Python: কোডিং শেখা`);
  else if(i<=70) allClasses.push(`Class ${i} - Cyber Security: হ্যাক থেকে বাঁচা`);
  else if(i<=90) allClasses.push(`Class ${i} - Ethical Hacking: রক্ষা করা শেখা`);
  else allClasses.push(`Class ${i} - Final: মানুষকে সাহায্য করা, প্রজেক্ট`);
}

function showClasses(){
  document.getElementById('classProgress').innerText = `তুমি ${classesDone} / 100 ক্লাস শেষ করছো`;
  if(classesDone >= 100){
    document.getElementById('classArea').innerHTML = `<h3 style="color:#00ff88">🎉 100 ক্লাস শেষ!</h3><p>এখন আর ক্লাস নাই। এখন থেকে শুধু মিশন থাকবে। Mission পেজে যাও।</p><button onclick="showPage('mission')">Mission এ যাও</button>`;
    return;
  }
  document.getElementById('classArea').innerHTML = allClasses.map((c,i)=>{
    let done = i < classesDone;
    return `<div style="border:1px solid #333;padding:10px;margin:5px;border-radius:8px">${done?'✅':''} ${c} ${!done && i===classesDone ? `<button onclick="doneClass()">এই ক্লাস শেষ করলাম</button>`:''}</div>`;
  }).join('');
}
window.doneClass = () => { classesDone++; localStorage.setItem('myClassesDone', classesDone); showClasses(); };
showClasses();