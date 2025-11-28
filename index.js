 // link to open when clicking images
  const TARGET_URL = "https://youtube.com/shorts/tp_9CbfSpkA?si=QT27OHtt50U9BhdV";

  // make the product images open the YouTube short
  document.querySelectorAll('.imgwrap img').forEach(img=>{
    img.addEventListener('click', (e)=>{
      // If data-link exists use it, else use global
      const link = img.dataset.link || TARGET_URL;
      // open in new tab
      window.open(link, '_blank');
    });
    // slight keyboard accessibility
    img.setAttribute('tabindex', '0');
    img.addEventListener('keydown', (ev) => {
      if(ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        const link = img.dataset.link || TARGET_URL;
        window.open(link, '_blank');
      }
    });
  });

  // toggle heart fill
  function toggleHeart(el){
    const active = el.dataset.active === '1';
    if(!active){
      el.dataset.active = '1';
      el.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M20.8 8.6c0 6.4-8.8 11.6-8.8 11.6S3.2 15 3.2 8.6C3.2 6 4.9 4.2 7 4.2c1.5 0 2.8.9 3.5 2.1.7-1.2 2-2.1 3.5-2.1 2.1 0 3.8 1.8 3.8 4.4z" fill="#ff3b60"/></svg>';
    } else {
      el.dataset.active = '0';
      el.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M20.8 8.6c0 6.4-8.8 11.6-8.8 11.6S3.2 15 3.2 8.6C3.2 6 4.9 4.2 7 4.2c1.5 0 2.8.9 3.5 2.1.7-1.2 2-2.1 3.5-2.1 2.1 0 3.8 1.8 3.8 4.4z" stroke="#444" stroke-width="1.2" fill="transparent"/></svg>';
    }
  }

  // reveal-on-scroll using IntersectionObserver
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // reveal once
      }
    });
  }, {threshold: 0.12});

  document.querySelectorAll('.card').forEach(card => observer.observe(card));

  // optional: scroll to top on load for demo
  window.scrollTo({top:0,behavior:'smooth'});