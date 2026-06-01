/* script.js - handles mobile sidebar toggle and active link highlighting */
document.addEventListener('DOMContentLoaded', ()=> {
  const btn = document.getElementById('mobileBtn');
  const sidebar = document.querySelector('.sidebar');
  if(btn){
    btn.addEventListener('click', ()=> sidebar.classList.toggle('open'));
  }
  // highlight active link based on body data-page attribute
  const page = document.body.getAttribute('data-page');
  if(page){
    const link = document.querySelector(`.nav a[data-link="${page}"]`);
    if(link) link.classList.add('active');
  }
  // close sidebar when clicking outside on mobile
  document.addEventListener('click', (e)=>{
    if(window.innerWidth<=900){
      if(!e.target.closest('.sidebar') && !e.target.closest('#mobileBtn')){
        sidebar.classList.remove('open');
      }
    }
  });
});
