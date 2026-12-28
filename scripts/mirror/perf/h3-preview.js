/*hi-perf:h3-preview*/
(function(){var R=document.getElementById('h3');if(!R){return}var wl=R.querySelector('.wl'),fp=R.querySelector('.fp2');if(!wl){return}if(!fp){return}if(!window.matchMedia('(pointer:fine)').matches){return}
var rows=Array.prototype.slice.call(wl.querySelectorAll('a')),ims=Array.prototype.slice.call(fp.querySelectorAll('img'));
function pre(){ims.forEach(function(i){if(!i.getAttribute('src')){i.src=i.getAttribute('data-src')}})}
if(document.readyState==='complete'){setTimeout(pre,300)}else{window.addEventListener('load',function(){setTimeout(pre,300)})}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){if(es[0].isIntersecting){pre();io.disconnect()}},{rootMargin:'800px 0px'}):null;if(io){io.observe(wl)}
var x=-1,y=-1,cx=0,cy=0,on=false,act=-1,raf=0,fw=0,fh=0;
function setAct(i){if(i===act){return}act=i;ims.forEach(function(m,k){m.classList.toggle('a',k===i)});rows.forEach(function(r,k){r.classList.toggle('hov',k===i)})}
function hide(){if(on){on=false;fp.classList.remove('on')}setAct(-1)}
function paint(){raf=0;cx+=(x-cx)*0.38;cy+=(y-cy)*0.38;fp.style.transform='translate3d('+(cx-fw/2).toFixed(1)+'px,'+(cy-fh/2).toFixed(1)+'px,0) rotate('+((x-cx)*0.04).toFixed(2)+'deg)';
if(on&&(Math.abs(x-cx)>0.05||Math.abs(y-cy)>0.05)){raf=requestAnimationFrame(paint)}else if(on&&(cx!==x||cy!==y)){cx=x;cy=y;fp.style.transform='translate3d('+(cx-fw/2).toFixed(1)+'px,'+(cy-fh/2).toFixed(1)+'px,0) rotate(0.00deg)'}}
function show(i){pre();if(!on){on=true;cx=x;cy=y;fw=fp.offsetWidth;fh=fp.offsetHeight;fp.classList.add('on');if(!raf)raf=requestAnimationFrame(paint)}else if(!raf){raf=requestAnimationFrame(paint)}setAct(i)}
function rowAt(t){var a=t&&t.closest?t.closest('#h3 .wl a'):null;return a?rows.indexOf(a):-1}
wl.addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;var i=rowAt(e.target);if(i<0){hide();return}show(i)},{passive:true});
wl.addEventListener('mouseleave',hide);
var scrollRaf=0;
window.addEventListener('scroll',function(){if(!on||scrollRaf)return;scrollRaf=requestAnimationFrame(function(){scrollRaf=0;if(!on)return;var el=document.elementFromPoint(x,y);var a=el?el.closest('#h3 .wl a'):null;var i=a?rows.indexOf(a):-1;if(i<0){hide()}else{setAct(i)}})},{passive:true});
})();
