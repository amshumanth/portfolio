document.addEventListener('DOMContentLoaded',()=>{
  // Year
  const y=document.getElementById('year');if(y) y.textContent=new Date().getFullYear();

  // Mobile nav toggle
  const navToggle=document.getElementById('nav-toggle');
  const body=document.body;
  navToggle && navToggle.addEventListener('click',()=>{
    body.classList.toggle('nav-open');
  });

  // Smooth scroll for same-page links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const el=document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
        // close nav on mobile
        body.classList.remove('nav-open');
      }
    });
  });

  // Contact form (demo only)
  const form=document.getElementById('contact-form');
  const msg=document.getElementById('form-msg');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const data=new FormData(form);
      // Simple validation
      const name=data.get('name')?.toString().trim();
      const email=data.get('email')?.toString().trim();
      const message=data.get('message')?.toString().trim();
      if(!name||!email||!message){
        if(msg) msg.textContent='Please fill all fields.';
        return;
      }
      // Demo: show success message
      if(msg) msg.textContent='Thanks — message received (demo).';
      form.reset();
    });
  }
});
