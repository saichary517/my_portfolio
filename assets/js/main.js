// basic site JS: mobile nav toggle, cursor follower, year & reach box
document.addEventListener('DOMContentLoaded', ()=> {
  // year
  const years = [...document.querySelectorAll('[id^=year]')];
  years.forEach(el => el.textContent = new Date().getFullYear());

  // nav toggles
  const toggles = document.querySelectorAll('.nav-toggle');
  toggles.forEach(btn => {
    btn.addEventListener('click', e => {
      const nav = document.querySelector('.nav');
      if (nav) nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
  });

  // reach/close
  const reach = document.getElementById('reach');
  const close = document.getElementById('reachClose');
  if(close && reach) close.addEventListener('click', ()=> reach.style.display = 'none');

  // fake form handler (no backend in this static demo)
  window.submitForm = function(e){
    e.preventDefault();
    const msg = document.getElementById('formMsg');
    msg.textContent = 'Thanks! Message sent (demo). I will get back to you soon.';
    e.target.reset();
  };

  // cursor follower
  const follower = document.createElement('div');
  follower.className = 'cursor-follower';
  document.body.appendChild(follower);
  let mx = -100, my = -100;
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    follower.style.left = mx + 'px';
    follower.style.top = my + 'px';
  });

  // make the avatar react to mouse tilt for a 'magical' feeling
  const avatarRing = document.querySelector('.avatar-ring');
  if(avatarRing){
    document.addEventListener('mousemove', (e)=>{
      const rect = avatarRing.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx)/rect.width*8;
      const dy = (e.clientY - cy)/rect.height*8;
      avatarRing.style.transform = `rotateX(${ -dy }deg) rotateY(${ dx }deg) scale(1.02)`;
    });
    document.addEventListener('mouseleave', ()=> avatarRing.style.transform = '');
  }
});
