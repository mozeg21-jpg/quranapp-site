(function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  var all=document.querySelectorAll('.reveal');
  var force=/static/.test(location.search+location.hash);
  if(force||!('IntersectionObserver' in window)){all.forEach(function(el){el.classList.add('in')})}
  else{all.forEach(function(el){io.observe(el)});setTimeout(function(){all.forEach(function(el){if(!el.classList.contains('in')&&el.getBoundingClientRect().top<innerHeight){el.classList.add('in')}})},1200)}
  var st=document.querySelector('.stars');
  if(st){for(var i=0;i<46;i++){var s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animationDelay=(Math.random()*4)+'s';s.style.animationDuration=(3+Math.random()*4)+'s';st.appendChild(s)}}
  document.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})});
  document.querySelectorAll('.btn').forEach(function(b){b.addEventListener('click',function(e){var h=b.getAttribute('href');if(!h||h==='#'){e.preventDefault()}var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');s.className='ripple';s.style.width=s.style.height=d+'px';s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';b.appendChild(s);setTimeout(function(){s.remove()},600)})});
  var seal=document.querySelector('.hero .seal');
  if(seal&&matchMedia('(pointer:fine)').matches){document.addEventListener('pointermove',function(e){var x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);seal.style.transform='rotateY('+(x*-14)+'deg) rotateX('+(y*10)+'deg)'},{passive:true})}
})();
