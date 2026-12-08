/* Hauptmenü Dezember 2026 (zu css/menue.css): Ausklapp-Menüs, Handy-Abschnitte, aktive Seite. */
(function(){
  var drops=[].slice.call(document.querySelectorAll('.mm-drop'));
  var fine=window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var timer;
  function setOpen(d,on){
    d.classList.toggle('open',on);
    var t=d.querySelector('.mm-trig'); if(t)t.setAttribute('aria-expanded',on?'true':'false');
  }
  function closeAll(except){ drops.forEach(function(d){ if(d!==except)setOpen(d,false); }); }
  drops.forEach(function(d){
    var t=d.querySelector('.mm-trig');
    if(fine){
      d.addEventListener('mouseenter',function(){ clearTimeout(timer); closeAll(d); setOpen(d,true); });
      d.addEventListener('mouseleave',function(){ timer=setTimeout(function(){ setOpen(d,false); },180); });
    }
    if(t){
      t.addEventListener('click',function(e){
        // Geschlossen: Klick klappt auf. Offen: Link führt zur Übersicht.
        if(!d.classList.contains('open')){ e.preventDefault(); closeAll(d); setOpen(d,true); }
      });
      t.addEventListener('keydown',function(e){
        if(e.key==='ArrowDown'||e.key===' '){ e.preventDefault(); closeAll(d); setOpen(d,true); var a=d.querySelector('.mm-mega a'); if(a)a.focus(); }
      });
    }
    d.addEventListener('focusout',function(e){ if(!d.contains(e.relatedTarget))setOpen(d,false); });
  });
  document.addEventListener('click',function(e){ if(!e.target.closest('.mm-drop'))closeAll(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape')closeAll(); });
  document.querySelectorAll('.mm-mega a').forEach(function(a){ a.addEventListener('click',function(){ closeAll(); }); });

  document.querySelectorAll('.mm-mtog').forEach(function(b){
    b.addEventListener('click',function(){
      var sec=b.closest('.mm-sec'); var on=!sec.classList.contains('open');
      document.querySelectorAll('.mm-sec.open').forEach(function(s){ s.classList.remove('open'); s.querySelector('.mm-mtog').setAttribute('aria-expanded','false'); });
      sec.classList.toggle('open',on); b.setAttribute('aria-expanded',on?'true':'false');
    });
  });

  var path=location.pathname.replace(/index\.html$/,''); if(path.slice(-1)!=='/')path+='/';
  document.querySelectorAll('.mm-col a, .mm-mpanel a:not(.mm-over)').forEach(function(a){
    var raw=a.getAttribute('href')||''; var h=raw.split(/[?#]/)[0];
    if(h.length>1&&raw.indexOf('#')<0&&h===path){ a.classList.add('active'); a.setAttribute('aria-current','page'); }
  });
})();
