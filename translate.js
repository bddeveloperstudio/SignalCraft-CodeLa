const words={
 en:{login:"Login with Gmail",pass:"I Passed This Class"},
 bn:{login:"Gmail দিয়ে লগইন",pass:"এই ক্লাস পাশ করলাম"},
 hi:{login:"Gmail से लॉगिन",pass:"मैंने यह क्लास पास की"},
 ur:{login:"Gmail سے لاگ ان",pass:"میں نے یہ کلاس پاس کی"},
 ar:{login:"تسجيل الدخول بـ Gmail",pass:"لقد اجتزت هذا الفصل"},
 es:{login:"Iniciar con Gmail",pass:"Pasé esta clase"},
 fr:{login:"Connexion Gmail",pass:"J'ai réussi"},
 pt:{login:"Entrar com Gmail",pass:"Passei nesta aula"},
 id:{login:"Masuk dengan Gmail",pass:"Saya Lulus Kelas Ini"}
};
document.getElementById('langSelect').onchange=(e)=>{
  let l=words[e.target.value]||words.en;
  document.getElementById('loginBtn').innerText=l.login;
  document.getElementById('passBtn').innerText=l.pass;
};