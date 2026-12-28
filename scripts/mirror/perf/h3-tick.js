/*hi-perf:h3-tick*/
(function(){var R=document.getElementById('h3');if(!R){return}
var mm=function(q){return window.matchMedia(q).matches};var mob=mm('(max-width:760px)'),red=mm('(prefers-reduced-motion: reduce)'),fine=mm('(pointer:fine)');
function cl(v){return v<0?0:(v>1?1:v)}
R.querySelectorAll('.split').forEach(function(el){var w=el.textContent.trim().split(/\s+/);el.innerHTML=w.map(function(x,i){return '<span class="wm"><span class="wi" style="transition-delay:'+(i*0.025).toFixed(3)+'s">'+x+'</span></span>'}).join(' ')});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;if(t.classList.contains('lg')){t.classList.add('drawn')}else if(t.classList.contains('awr')){t.classList.add('shown')}else{t.classList.add('in')}io.unobserve(t)}})},{threshold:0.2});R.querySelectorAll('.split,.lg.drawl,img.awr').forEach(function(el){io.observe(el)})}else{R.querySelectorAll('.split').forEach(function(e){e.classList.add('in')})}
R.querySelectorAll('.mqr').forEach(function(m){if(m.querySelector(':scope > .hi-skew')){return}var w=document.createElement('div');w.className='hi-skew';while(m.firstChild){w.appendChild(m.firstChild)}m.appendChild(w)});
var pbar=R.querySelector('.pbar'),roll=R.querySelector('.roll'),work=R.querySelector('.work'),rises=R.querySelectorAll('.rise'),hw=R.querySelector('.hwrap'),tr=R.querySelector('.htrack');
var vh=window.innerHeight||0,docMax=1,hwTop=0,hwH=0,trEx=0,riseM=[];
function measure(){
 vh=window.innerHeight||document.documentElement.clientHeight;
 if(hw){var hr=hw.getBoundingClientRect();hwTop=hr.top+window.scrollY;hwH=hr.height}
 if(tr){trEx=Math.max(0,tr.scrollWidth-window.innerWidth)}
 riseM=[];rises.forEach(function(s){var r=s.getBoundingClientRect();riseM.push([r.top+window.scrollY,r.height])});
 docMax=Math.max(1,document.documentElement.scrollHeight-vh)}
function sizeH(){if(!hw){return}if(mob){hw.style.height='auto';return}if(red){return}var ex=tr.scrollWidth-window.innerWidth;hw.style.height=(ex+window.innerHeight)+'px'}
function remeasure(){sizeH();measure()}
var lastPbar=null,lastSkRoll=null,lastSkWork=null,lastHt=null,lastClip=[];
var last=window.scrollY||window.pageYOffset||0,vel=0,pending=false;
function onS(){if(!pending){pending=true;requestAnimationFrame(tick)}}
function tick(){
 pending=false;
 var y=window.scrollY||window.pageYOffset||0;
 if(pbar){var pt='scaleX('+(docMax>0?y/docMax:0)+')';if(pt!==lastPbar){pbar.style.transform=pt;lastPbar=pt}}
 var v=y-last;last=y;vel+=(v-vel)*0.12;var sk=Math.max(-9,Math.min(9,-vel*0.3));if(red){sk=0}
 var sr=sk.toFixed(2)+'deg';if(sr!==lastSkRoll){if(roll)roll.style.setProperty('--sk',sr);lastSkRoll=sr}
 var sw=(sk*0.6).toFixed(2)+'deg';if(sw!==lastSkWork){if(work)work.style.setProperty('--sk',sw);lastSkWork=sw}
 if(!red){for(var i=0;i<rises.length;i++){var m=riseM[i];if(!m)continue;var top=m[0]-y,bot=top+m[1];if(top>vh||bot<0)continue;var p=cl((vh-top)/(vh*0.75)),val;
 if(p>=1){val='none'}else{var sd=(1-p)*5,rd=(1-p)*48;val='inset(0 '+sd.toFixed(2)+'% 0 '+sd.toFixed(2)+'% round '+rd.toFixed(1)+'px '+rd.toFixed(1)+'px 0 0)'}
 if(lastClip[i]!==val){rises[i].style.clipPath=val;lastClip[i]=val}}}
 if(hw&&!mob&&!red){var span=hwH-(vh-80),hp=cl((80-(hwTop-y))/(span>0?span:1)),ht='translate3d('+(-hp*trEx).toFixed(1)+'px,0,0)';if(ht!==lastHt){tr.style.transform=ht;lastHt=ht}}
 if(Math.abs(vel)>0.02){pending=true;requestAnimationFrame(tick)}
 else if(vel!==0){vel=0;if(lastSkRoll!=='0.00deg'){if(roll)roll.style.setProperty('--sk','0.00deg');lastSkRoll='0.00deg'}if(lastSkWork!=='0.00deg'){if(work)work.style.setProperty('--sk','0.00deg');lastSkWork='0.00deg'}}}
remeasure();window.addEventListener('scroll',onS,{passive:true});window.addEventListener('resize',function(){remeasure();onS()});window.addEventListener('load',function(){remeasure();onS()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){remeasure();onS()});onS();
if(fine){if(!red){R.querySelectorAll('.reel,.lk,.sc .ar').forEach(function(b){b.classList.add('mag');b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);b.style.transform='translate('+(dx*0.25).toFixed(1)+'px,'+(dy*0.35).toFixed(1)+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})})}}
})();
