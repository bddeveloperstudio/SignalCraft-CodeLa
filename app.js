window.showPage = (p) => {
  ['home','classes','mission','profile','help','chat','settings'].forEach(x=>{
    document.getElementById(x+'Page').style.display = x===p ? 'block':'none';
  });
};
document.getElementById('googleLogin').onclick = () => {
  alert('Google Login - আপনার Gmail দিয়ে ঢুকবেন, পাসওয়ার্ড টাইপ করবেন না');
  document.getElementById('userInfo').innerText = 'Logged in as Student';
};