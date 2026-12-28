/*hi-perf:h3-scroll*/
(function(){var R=document.getElementById('h3');if(!R)return;var mob=window.matchMedia('(max-width:760px)').matches,red=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var rv=R.querySelectorAll('.rv');if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)})}else{rv.forEach(function(e){e.classList.add('in')})}
function cl(v){return v<0?0:v>1?1:v}function lerp(a,b,t){return a+(b-a)*t}function ease(t){return 1-Math.pow(1-t,3)}
var hz=R.querySelector('.hz'),img=R.querySelector('.hzimg'),im=img&&img.querySelector('img'),hero=R.querySelector('.hz .hero'),cap=R.querySelector('.hzcap');
var r1=R.querySelector('.mqr.r1'),r2=R.querySelector('.mqr.r2'),roll=R.querySelector('.roll');
var words=R.querySelectorAll('.st .wd'),st=R.querySelector('.st');
var cards=R.querySelectorAll('.sc'),stack=R.querySelector('.stack');
/* trends-anchor-dec14b */var L0=58,T0=14;function cL0(){L0=58;T0=14;if(mob||!hz)return;var r=R.querySelector('.stmt .r'),s=R.querySelector('.hz .stk');if(!r||!s)return;var x=0,el=r;while(el&&el!==s){x+=el.offsetLeft;el=el.offsetParent}if(el!==s)return;var w=s.offsetWidth;if(!w)return;L0=Math.max(58,Math.min(80,(x+25)/w*100))}
cL0();
var P=window.__hiH3||(window.__hiH3={fns:[],raf:0,sched:function(){var S=window.__hiH3;if(S.raf)return;S.raf=requestAnimationFrame(function(){S.raf=0;for(var i=0;i<S.fns.length;i++){S.fns[i]()}})}});
var vh=window.innerHeight||0,hzTop=0,hzH=0,rollTop=0,rollH=0,stTop=0,stH=0,stackTop=0,stackBot=0;
var lastClip=null,lastScale=null,lastO=null,lastHop=null,lastHtr=null,lastCop=null,lastCtr=null,lastR1=null,lastR2=null,lastN=-1;
var lastCardTr=[],lastCardFl=[];
function measure(){vh=window.innerHeight||document.documentElement.clientHeight;var r;
if(hz){r=hz.getBoundingClientRect();hzTop=r.top+window.scrollY;hzH=r.height}
if(roll){r=roll.getBoundingClientRect();rollTop=r.top+window.scrollY;rollH=r.height}
if(st){r=st.getBoundingClientRect();stTop=r.top+window.scrollY;stH=r.height}
if(stack){r=stack.getBoundingClientRect();stackTop=r.top+window.scrollY;stackBot=r.bottom+window.scrollY}}
function frame(){var y=window.scrollY||window.pageYOffset||0;
if(!mob&&!red&&hz&&y<hzTop+hzH+2){var p=cl((y-hzTop)/(hzH-vh+80)),e=ease(p);
var t=lerp(T0,0,e),rr=lerp(9,0,e),b=lerp(44,0,e),l=lerp(L0,0,e),rad=lerp(6,0,e);var clip='inset('+t+'% '+rr+'% '+b+'% '+l+'% round '+rad+'px)';
if(clip!==lastClip){img.style.clipPath=clip;lastClip=clip}
var sc='scale('+lerp(1.15,1,e)+')';if(sc!==lastScale){im.style.transform=sc;lastScale=sc}
var ov=cl((p-.55)/.3),ovs=''+ov;if(ovs!==lastO){img.style.setProperty('--o',ovs);lastO=ovs}
var hp=cl(p/.45),ho=''+(1-hp),ht='translateY('+(-hp*80)+'px) scale('+(1-hp*.06)+')';
if(ho!==lastHop||ht!==lastHtr){hero.style.opacity=ho;hero.style.transform=ht;lastHop=ho;lastHtr=ht}
var cp=cl((p-.62)/.25),co=''+cp,ct='translateY('+((1-cp)*30)+'px)';
if(co!==lastCop||ct!==lastCtr){cap.style.opacity=co;cap.style.transform=ct;lastCop=co;lastCtr=ct}}
if(roll&&!red){var rb=rollTop+rollH-y,rt=rollTop-y;if(rb>0&&rt<vh){var o=(vh-rt)*.35;var q1='translateX('+(-o)+'px)',q2='translateX('+(o-600)+'px)';if(q1!==lastR1){r1.style.transform=q1;lastR1=q1}if(q2!==lastR2){r2.style.transform=q2;lastR2=q2}}}
if(st&&words.length){var sp=cl((vh*.85-(stTop-y))/(stH*.9+vh*.25)),n=Math.floor(sp*words.length*1.05);
if(red){if(lastN!==words.length){for(var i=0;i<words.length;i++)words[i].classList.add('on');lastN=words.length}}
else if(n!==lastN){for(var j=0;j<words.length;j++)words[j].classList.toggle('on',j<n);lastN=n}}
if(!mob&&!red&&cards.length>1&&stack&&y+vh>stackTop-400&&y<stackBot+400){var pairs=[],k;
for(k=0;k<cards.length-1;k++){pairs.push([cards[k].getBoundingClientRect(),cards[k+1].getBoundingClientRect()])}
for(k=0;k<cards.length-1;k++){var cr=pairs[k][0],nx=pairs[k][1],c=cl((cr.bottom-nx.top)/cr.height),tr='scale('+(1-c*.06)+')',fl='brightness('+(1-c*.35)+')';if(lastCardTr[k]!==tr){cards[k].style.transform=tr;lastCardTr[k]=tr}if(lastCardFl[k]!==fl){cards[k].style.filter=fl;lastCardFl[k]=fl}}}}
P.fns.push(frame);
var led=R.querySelectorAll('.led .lg b');if('IntersectionObserver' in window&&!red){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io2.unobserve(e.target);var el=e.target,raw=el.getAttribute('data-v')||el.textContent,m=raw.match(/([\$]?)([\d.]+)(.*)/);if(!m)return;var pre=m[1],num=parseFloat(m[2]),suf=m[3],dec=(m[2].split('.')[1]||'').length,t0=null;function st2(ts){if(!t0)t0=ts;var q=cl((ts-t0)/1400),v=num*ease(q);el.textContent=pre+v.toFixed(dec)+suf;if(q<1)requestAnimationFrame(st2)}requestAnimationFrame(st2)})},{threshold:.4});led.forEach(function(b){io2.observe(b)})}
var fp=R.querySelector('.fp'),fi=fp&&fp.querySelector('img'),wl=R.querySelector('.wl');if(fp&&wl&&!mob){var mx=0,my=0,cx=0,cy=0,run=false,fw=0,fh=0;
function mv(){cx+=(mx-cx)*.18;cy+=(my-cy)*.18;fp.style.transform='translate3d('+(cx-fw/2)+'px,'+(cy-fh/2)+'px,0) rotate('+((mx-cx)*.04)+'deg)';if(fp.classList.contains('on')&&(Math.abs(mx-cx)>.05||Math.abs(my-cy)>.05))requestAnimationFrame(mv);else{run=false}}
wl.querySelectorAll('a').forEach(function(a){var s=a.querySelector('.pv img');a.addEventListener('mouseenter',function(){if(s&&fi)fi.src=s.getAttribute('src');fw=fp.offsetWidth;fh=fp.offsetHeight;fp.classList.add('on');if(!run){run=true;requestAnimationFrame(mv)}});a.addEventListener('mouseleave',function(){fp.classList.remove('on')})});
wl.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;if(fp.classList.contains('on')&&!run){run=true;requestAnimationFrame(mv)}},{passive:true})}
function schedule(){P.sched()}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',function(){cL0();measure();schedule()});
window.addEventListener('load',function(){measure();schedule()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){cL0();measure();schedule()});
measure();frame();
})();
