(function(){
  var t=document.querySelector('.tog'),n=document.getElementById('nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('on');t.setAttribute('aria-expanded',o)});}
  // "Xem thêm" for case galleries
  var more=document.getElementById('more');
  if(more){more.addEventListener('click',function(){
    var h=document.querySelectorAll('.gal .x'),i;
    for(i=0;i<h.length&&i<24;i++){h[i].classList.remove('x');}
    if(!document.querySelector('.gal .x')){more.parentNode.removeChild(more);}
  });}
  // lightbox
  var links=[].slice.call(document.querySelectorAll('[data-lb]')),lb,img,cap,cur=0;
  if(!links.length)return;
  function build(){
    lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
    lb.innerHTML='<button class="c" aria-label="Đóng">×</button><button class="p" aria-label="Ảnh trước">‹</button><img alt=""><button class="n" aria-label="Ảnh sau">›</button><div class="t"></div>';
    document.body.appendChild(lb);img=lb.querySelector('img');cap=lb.querySelector('.t');
    lb.addEventListener('click',function(e){if(e.target===lb||e.target.className==='c')close();});
    lb.querySelector('.p').addEventListener('click',function(){go(-1)});
    lb.querySelector('.n').addEventListener('click',function(){go(1)});
    var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
    lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)go(d<0?1:-1)});
  }
  function vis(){return links.filter(function(a){return a.offsetParent!==null})}
  function show(a){var v=vis();cur=v.indexOf(a);img.src=a.href;img.alt=a.querySelector('img').alt;cap.textContent=img.alt+' ('+(cur+1)+'/'+v.length+')';}
  function go(d){var v=vis();if(!v.length)return;show(v[(cur+d+v.length)%v.length]);}
  function close(){lb.classList.remove('on');document.body.style.overflow='';img.removeAttribute('src');}
  links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();if(!lb)build();show(a);lb.classList.add('on');document.body.style.overflow='hidden';});});
  document.addEventListener('keydown',function(e){if(!lb||!lb.classList.contains('on'))return;
    if(e.key==='Escape')close();else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1);});
})();
