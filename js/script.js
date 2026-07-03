document.addEventListener('DOMContentLoaded',function(){
  var preloader=document.querySelector('.preloader');
  window.addEventListener('load',function(){setTimeout(function(){preloader.classList.add('loaded')},1000)});
  var header=document.querySelector('.header');
  window.addEventListener('scroll',function(){if(window.scrollY>80){header.classList.add('scrolled')}else{header.classList.remove('scrolled')}});
  var hamburger=document.querySelector('.hamburger'),mobileNav=document.querySelector('.mobile-nav');
  if(hamburger&&mobileNav){hamburger.addEventListener('click',function(){hamburger.classList.toggle('active');mobileNav.classList.toggle('active');document.body.style.overflow=mobileNav.classList.contains('active')?'hidden':''});mobileNav.querySelectorAll('a').forEach(function(l){l.addEventListener('click',function(){hamburger.classList.remove('active');mobileNav.classList.remove('active');document.body.style.overflow=''})})}
  function animateCounters(){document.querySelectorAll('.counter').forEach(function(c){var t=parseInt(c.getAttribute('data-target')),cur=0,inc=t/50;var tmr=setInterval(function(){cur+=inc;if(cur>=t){c.textContent=t.toLocaleString();clearInterval(tmr)}else{c.textContent=Math.floor(cur).toLocaleString()}},25)})}
  var statsEl=document.querySelector('.hero-stats-grid');
  if(statsEl){var obs=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){animateCounters();obs.unobserve(en.target)}})},{threshold:.5});obs.observe(statsEl)}
  var tSlides=document.querySelectorAll('.testimonial-slide'),tDots=document.querySelectorAll('.testimonial-dot'),curT=0;
  function showT(i){tSlides.forEach(function(s){s.classList.remove('active')});tDots.forEach(function(d){d.classList.remove('active')});tSlides[i].classList.add('active');tDots[i].classList.add('active');curT=i}
  tDots.forEach(function(d,i){d.addEventListener('click',function(){showT(i)})});
  if(tSlides.length>0){setInterval(function(){showT((curT+1)%tSlides.length)},6500)}
  var backToTop=document.querySelector('.back-to-top');
  if(backToTop){window.addEventListener('scroll',function(){if(window.scrollY>500){backToTop.classList.add('visible')}else{backToTop.classList.remove('visible')}});backToTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})})}
  var contactForm=document.getElementById('contactForm');if(contactForm){contactForm.addEventListener('submit',function(e){e.preventDefault();alert('Thank you for your inquiry! Our team will contact you within 24 hours.');contactForm.reset()})}
  var enrollForm=document.getElementById('enrollForm');if(enrollForm){enrollForm.addEventListener('submit',function(e){e.preventDefault();alert('Enrollment request submitted! We will send you the course details and payment info shortly.');enrollForm.reset()})}
});
