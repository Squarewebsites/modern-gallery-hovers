// ---------------- 3D Tilt / Parallax ----------------
document.querySelectorAll('.mg-hover-tilt').forEach(item => {
  item.addEventListener('mousemove', e => {
    const rect = item.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width/2;
    const cy = rect.height/2;
    const dx = (x-cx)/cx;
    const dy = (y-cy)/cy;
    item.style.transform = `rotateY(${dx*10}deg) rotateX(${-dy*10}deg)`;
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
});

// ---------------- Cursor Trail for Interactive Masks ----------------
document.querySelectorAll('.mg-hover-mask').forEach(item => {
  item.addEventListener('mousemove', e => {
    const rect = item.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    item.style.setProperty('--mask-x', x + 'px');
    item.style.setProperty('--mask-y', y + 'px');
  });
});

// ---------------- Optional: tiny glitch randomness ----------------
document.querySelectorAll('.mg-hover-glitch').forEach(item => {
  setInterval(() => {
    if(item.matches(':hover')){
      const randX = Math.random()*10-5;
      const randY = Math.random()*10-5;
      item.style.transform = `translate(${randX}px,${randY}px)`;
    } else {
      item.style.transform = '';
    }
  }, 150);
});