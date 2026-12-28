/*hi-perf:h3-credit*/
(function(){var R=document.getElementById('h3');if(!R){return}var hz=R.querySelector('.hz'),img=R.querySelector('.hzimg'),im=R.querySelector('.hzimg img'),cr=R.querySelector('.credit'),r3=R.querySelector('.mqr.r3'),roll=R.querySelector('.roll');var mob=window.matchMedia('(max-width:760px)').matches;var red=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var SH=parseFloat(getComputedStyle(R).getPropertyValue('--facex'))||0;
var P=window.__hiH3||(window.__hiH3={fns:[],raf:0,sched:function(){var S=window.__hiH3;if(S.raf)return;S.raf=requestAnimationFrame(function(){S.raf=0;for(var i=0;i<S.fns.length;i++){S.fns[i]()}})}});
var vh=window.innerHeight||0,hzTop=0,hzH=0,rollTop=0,rollH=0,base=0;
var lastCr=null,lastCrT=null,lastTr=null,lastR3=null;
function measure(){vh=window.innerHeight||document.documentElement.clientHeight;var r;
if(hz){r=hz.getBoundingClientRect();hzTop=r.top+window.scrollY;hzH=r.height}
if(roll){r=roll.getBoundingClientRect();rollTop=r.top+window.scrollY;rollH=r.height}
if(r3){base=r3.scrollWidth/3}}
function update(){var y=window.scrollY||window.pageYOffset||0;
if(img&&!mob&&y+vh>hzTop&&y<hzTop+hzH){var cp=img.style.clipPath;if(!cp){cp=getComputedStyle(img).clipPath}var m=cp&&cp.match(/inset\(([\d.]+)%\s+([\d.]+)%\s+([\d.]+)%\s+([\d.]+)%/);
if(m){if(cr){var rr='calc('+m[2]+'% + 12px)',tt='calc('+m[1]+'% + 12px)';if(rr!==lastCr||tt!==lastCrT){cr.style.right=rr;cr.style.top=tt;cr.style.bottom='auto';lastCr=rr;lastCrT=tt}}
var e=1-Math.min(1,parseFloat(m[4])/58),k=Math.max(0,1-e*1.8);k=k*k;if(im){var tv=(SH*k).toFixed(2)+'% '+((-4)*k).toFixed(2)+'%';if(tv!==lastTr){im.style.translate=tv;lastTr=tv}}}}
if(r3&&roll){var rb=rollTop+rollH-y,rt=rollTop-y;if(rb>0&&rt<vh){var o=red?0:Math.max(0,vh-rt)*0.3,t='translateX('+(o-base).toFixed(1)+'px)';if(t!==lastR3){r3.style.transform=t;lastR3=t}}}}
P.fns.push(update);
function schedule(){P.sched()}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',function(){measure();schedule()});
window.addEventListener('load',function(){measure();schedule()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){measure();schedule()});
measure();update();
})();
