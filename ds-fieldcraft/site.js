(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* icons */
$$('i[data-ic]').forEach(function(el){var p=ICONS[el.dataset.ic];if(p)el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'});
/* contrast */
function lum(h){h=h.replace('#','');if(h.length==3)h=h.replace(/(.)/g,'$1$1');var c=[0,2,4].map(function(i){var v=parseInt(h.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function ratio(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
window.ratio=ratio;
function grade(r,large){return r>=7?'AAA':r>=4.5?'AA':(r>=3&&large)?'AA large':r>=3?'UI only':'Fail'}
$$('.cr').forEach(function(el){var r=ratio(el.dataset.fg,el.dataset.bg),g=grade(r,el.dataset.large);el.textContent=r.toFixed(1)+':1 '+g;if(g==='Fail')el.classList.add('fail')});
/* ramps */
var host=$('#ramps');
if(host){RAMPS.forEach(function(rp){
  var row=document.createElement('div');row.className='ramp';
  row.innerHTML='<div class="nm">'+rp.name+'<small>'+rp.note+'</small></div>';
  rp.steps.forEach(function(s){var b=document.createElement('button');var onW=ratio(s[1],'#FFFFFF'),onS=ratio(s[1],'#0E2229');var ink=onS>=onW?'#0E2229':'#FFFFFF',best=Math.max(onS,onW);
    b.style.background=s[1];b.style.color=ink;b.title='Copy '+s[1];b.setAttribute('aria-label',rp.name+' '+s[0]+' '+s[1]+', '+best.toFixed(1)+' to 1 with '+(ink==='#FFFFFF'?'white':'Spruce')+' text');
    if(rp.brand===s[0])b.classList.add('bd');
    b.innerHTML=s[0]+'<em>'+s[1].slice(1)+'</em><em>'+best.toFixed(1)+(ink==='#FFFFFF'?' W':' S')+'</em>';
    b.onclick=function(){copy(s[1])};row.appendChild(b)});
  host.appendChild(row)})}
function copy(t){try{navigator.clipboard.writeText(t)}catch(e){}toast('Copied '+t)}
$$('[data-copy]').forEach(function(el){el.onclick=function(){copy(el.dataset.copy)}});
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},1600)}
/* routing */
var pages=$$('.page'),links=$$('.nav a');
function route(){var id=(location.hash||'#home').slice(1);if(!$('#p-'+id))id='home';
  pages.forEach(function(p){p.classList.toggle('on',p.id==='p-'+id)});
  links.forEach(function(a){if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  var a=$('.nav a[aria-current]');$('#crumb').innerHTML=a?(id==='home'?'<b>Overview</b>':'<span>'+a.dataset.grp+'</span> / <b>'+a.textContent.trim()+'</b>'):'<b>Overview</b>';
  document.body.classList.remove('nav-open');window.scrollTo(0,0);
  $$('.trk.go').forEach(function(t){t.classList.remove('go')});$$('.stag.go').forEach(function(t){t.classList.remove('go')})}
window.addEventListener('hashchange',route);route();
/* theme */
function setTheme(t){document.documentElement.dataset.theme=t;$$('.theme button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===t)});try{localStorage.setItem('fc-ds-theme',t)}catch(e){}}
var saved=null;try{saved=localStorage.getItem('fc-ds-theme')}catch(e){}
setTheme(saved||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
$$('.theme button').forEach(function(b){b.onclick=function(){setTheme(b.dataset.t)}});
/* nav search + menu */
$('#find').addEventListener('input',function(e){var q=e.target.value.toLowerCase();links.forEach(function(a){a.hidden=q&&a.textContent.toLowerCase().indexOf(q)<0})});
$('.menu').onclick=function(){document.body.classList.toggle('nav-open')};
/* skip link */
$('#skip').onclick=function(e){e.preventDefault();$('#content').focus()};
/* motion demos */
$$('[data-play]').forEach(function(b){b.onclick=function(){var t=$(b.dataset.play);t.classList.remove('go');void t.offsetWidth;t.classList.add('go')}});
$$('[data-playall]').forEach(function(b){b.onclick=function(){$$('.durs .trk').forEach(function(t){t.classList.remove('go');void t.offsetWidth;t.classList.add('go')})}});
/* live demos: ripple, tabs, chips, segmented controls, search, composer */
var calm=matchMedia('(prefers-reduced-motion:reduce)');
document.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('.fc-btn');
  if(!b||b.disabled||calm.matches||e.button>0)return;var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement('span');
  s.className='rip';s.style.width=s.style.height=d+'px';s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';
  b.appendChild(s);setTimeout(function(){s.parentNode&&s.parentNode.removeChild(s)},500)});
document.addEventListener('click',function(e){var t=e.target,live=t.closest&&t.closest('[data-live]');if(!live)return;
  var tab=t.closest('.fc-tab');if(tab){$$('.fc-tab',tab.parentNode).forEach(function(x){x.classList.remove('on');x.removeAttribute('aria-current')});tab.classList.add('on');tab.setAttribute('aria-current','page');return}
  var sg=t.closest('.fc-seg button,.fc-vt button');if(sg){$$('button',sg.parentNode).forEach(function(x){x.classList.remove('on')});sg.classList.add('on');return}
  var ch=t.closest('.fc-chip');if(ch&&!ch.closest('a')){var sib=$$('.fc-chip',ch.parentNode);if(sib.some(function(x){return x.classList.contains('on')})){sib.forEach(function(x){x.classList.remove('on')});ch.classList.add('on')}return}
  var xb=t.closest('.fc-search .x');if(xb){var f=xb.closest('.fc-search'),i=$('.in',f);i.value='';i.focus();xb.hidden=true}});
$$('.fc-search .in').forEach(function(i){i.addEventListener('input',function(){var x=$('.x',i.parentNode);if(x)x.hidden=!i.value})});
$$('.fc-comp .ta').forEach(function(ta){if(ta.closest('[data-static]'))return;var ph=ta.classList.contains('ph'),hint=ta.textContent;ta.setAttribute('contenteditable','true');ta.setAttribute('role','textbox');ta.setAttribute('aria-label','Message');
  var send=$('.send',ta.parentNode);function sync(){var has=ta.textContent.trim().length>0&&!ta.classList.contains('ph');if(send)send.classList.toggle('off',!has)}
  ta.addEventListener('focus',function(){if(ta.classList.contains('ph')){ta.classList.remove('ph');ta.textContent=''}sync()});
  ta.addEventListener('blur',function(){if(!ta.textContent.trim()&&ph){ta.classList.add('ph');ta.textContent=hint}sync()});
  ta.addEventListener('input',sync)});
})();
