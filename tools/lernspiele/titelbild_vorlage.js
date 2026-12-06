/* Titelseite für die Lernspiele: Spielkarte mit Foto (Unsplash), Spielname und Modul, bevor das Spiel startet.
   Gebaut von tools/lernspiele/titelbild.py – Änderungen an der Gestaltung in tools/lernspiele/titelbild_vorlage.js machen.
   Eingebunden mit <script src="lernspiel_titelbild.js"></script> vor </body>.
   Nach „Spielen“ bleibt sie in diesem Browser-Tab weg; neuer Tab = Titelseite wieder da.
   Auf Schüler-Handys, die per QR einem Live-Spiel beitreten (?s=, ?r=, ?join= …), erscheint sie nicht. */
(function(){
  if(window.__lstb)return;window.__lstb=1;
  var D=/*DATA*/{};
  var f=decodeURIComponent(location.pathname.split('/').pop()||'');
  var d=D[f];if(!d)return;
  try{var q=new URLSearchParams(location.search);if(['s','r','join','room','code','sid'].some(function(k){return q.has(k);}))return;}catch(e){}
  var SK='lstb:'+f;
  try{if(sessionStorage.getItem(SK))return;}catch(e){}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function go(){
    var h1=document.querySelector('h1');
    var name=(h1&&h1.textContent.trim())||document.title.split(/\s[–-]\s/)[0];
    var img='https://images.unsplash.com/'+d.p+'?auto=format&fit=crop&w=1200&h=760&q=75';
    var css='#lstb{position:fixed;inset:0;z-index:2147483000;overflow:auto;display:flex;align-items:center;justify-content:center;padding:28px 18px;'
      +'background:#12312f repeating-linear-gradient(135deg,rgba(255,255,255,.035) 0 14px,transparent 14px 28px);'
      +'font:16px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#fff;transition:opacity .35s,transform .35s}'
      +'#lstb.out{opacity:0;transform:scale(1.04)}'
      +'#lstb .w{width:100%;max-width:600px;text-align:center}'
      +'#lstb .ph{position:relative;margin:6px auto 30px;width:100%;aspect-ratio:16/10;border-radius:22px;border:7px solid #fffdf6;'
      +'background:#2a4a47 center/cover no-repeat;transform:rotate(-2deg);box-shadow:0 18px 40px rgba(0,0,0,.45);animation:lstbIn .6s cubic-bezier(.2,1.4,.4,1)}'
      +'#lstb .st{position:absolute;top:-16px;right:-12px;background:#ff6b4a;color:#fff;font-weight:900;letter-spacing:.12em;font-size:14px;'
      +'padding:8px 14px;border-radius:12px;transform:rotate(7deg);box-shadow:0 4px 0 #b8402a}'
      +'#lstb .c{display:inline-block;color:#12312f;background:#ffd166;font-weight:800;font-size:13px;letter-spacing:.08em;text-transform:uppercase;padding:4px 12px;border-radius:999px}'
      +'#lstb h2{margin:12px 0 4px;font-family:inherit;color:#fff;font-size:clamp(30px,7vw,52px);line-height:1.05;font-weight:900;letter-spacing:-.01em;text-shadow:0 3px 0 rgba(0,0,0,.25)}'
      +'#lstb .t{opacity:.85;color:#fff;font-size:17px;margin:0 0 22px}'
      +'#lstb button{border:0;outline:0;width:auto;cursor:pointer;background:#ff6b4a;color:#fff;font:inherit;font-weight:900;font-size:22px;padding:14px 38px;border-radius:999px;'
      +'box-shadow:0 6px 0 #b8402a;transition:transform .1s}'
      +'#lstb button:focus-visible{outline:3px solid #ffd166;outline-offset:4px}#lstb button:hover{transform:translateY(-2px)}#lstb button:active{transform:translateY(4px);box-shadow:0 2px 0 #b8402a}'
      +'#lstb .cr{margin-top:22px;font-size:12px;opacity:.6}#lstb .cr a{color:#fff}'
      +'@keyframes lstbIn{from{opacity:0;transform:rotate(-8deg) scale(.85)}}'
      +'@media (max-height:620px){#lstb .ph{max-width:420px;margin-bottom:22px}}';
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var o=document.createElement('div');o.id='lstb';o.setAttribute('role','dialog');o.setAttribute('aria-label',name);
    o.innerHTML='<div class="w"><div class="ph" style="background-image:url(\''+img+'\')"><span class="st">🎮 LERNSPIEL</span></div>'
      +'<span class="c">'+esc(d.c)+'</span><h2>'+esc(name)+'</h2>'+(d.t?'<p class="t">'+esc(d.t)+'</p>':'')
      +'<button type="button">▶ Spielen</button>'
      +'<div class="cr">Foto: <a href="https://unsplash.com/@'+esc(d.u)+'?utm_source=kla_tafel&utm_medium=referral" target="_blank" rel="noopener">'+esc(d.n)+'</a> / '
      +'<a href="https://unsplash.com/?utm_source=kla_tafel&utm_medium=referral" target="_blank" rel="noopener">Unsplash</a></div></div>';
    document.body.appendChild(o);
    var b=o.querySelector('button');
    function close(){try{sessionStorage.setItem(SK,'1');}catch(e){}document.removeEventListener('keydown',kd);o.classList.add('out');setTimeout(function(){o.remove();},360);}
    function kd(e){if(e.key==='Enter'||e.key===' '||e.key==='Escape'){e.preventDefault();close();}}
    b.onclick=close;document.addEventListener('keydown',kd);
    try{b.focus({preventScroll:true});}catch(e){}
  }
  if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();
