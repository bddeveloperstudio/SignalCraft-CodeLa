let classesDone=parseInt(localStorage.getItem('myClassesDone'))||0;
let allClasses=[];
for(let i=1;i<=100;i++){
  if(i<=10) allClasses.push(`Class ${i} - Basic: Computer, Internet, Stay Safe`);
  else if(i<=30) allClasses.push(`Class ${i} - HTML / CSS / JS: Build Website`);
  else if(i<=50) allClasses.push(`Class ${i} - Python: Learn Coding`);
  else if(i<=70) allClasses.push(`Class ${i} - Cyber Security: Protect From Hack`);
  else if(i<=90) allClasses.push(`Class ${i} - Ethical Hacking: Learn To Protect`);
  else allClasses.push(`Class ${i} - Final: Help People, Project`);
}
function showClasses(){
  document.getElementById('classProgress').innerText=`You finished ${classesDone} / 100 Classes`;
  if(classesDone>=100){ document.getElementById('classArea').innerHTML=`<h3 style="color:#00ff88">100 Classes Finished!</h3><p>No more classes. Now only Mission.</p><button onclick="showPage('mission')">Go To Mission</button>`; return; }
  document.getElementById('classArea').innerHTML=allClasses.map((c,i)=>{
    let done=i<classesDone;
    return `<div style="border:1px solid #333;padding:10px;margin:5px;border-radius:8px">${done?'✅':''} ${c} ${!done&&i===classesDone?`<button onclick="doneClass()">Finish This Class</button>`:''}</div>`;
  }).join('');
}
window.doneClass=()=>{ classesDone++; localStorage.setItem('myClassesDone',classesDone); showClasses(); };
showClasses();