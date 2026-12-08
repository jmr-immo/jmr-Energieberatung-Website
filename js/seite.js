/* Interaktive Bausteine der Unterseiten (Check, Förderrechner). Zahlen aus dem Wiki, Stand Dezember 2026. */
(function(){
  function eur(n){return Math.round(n).toLocaleString('de-DE')+' €';}
  function zahl(v){return parseInt(String(v||'').replace(/[^\d]/g,''),10)||0;}

  /* Ja/Nein-Check */
  document.querySelectorAll('.sx-check').forEach(function(box){
    var erg=box.querySelector('.sx-erg'),min=+box.dataset.min||1;
    box.querySelectorAll('.sx-jn').forEach(function(g){
      g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
        g.querySelectorAll('button').forEach(function(x){x.classList.toggle('an',x===b);});
        var gr=box.querySelectorAll('.sx-jn'),an=box.querySelectorAll('.sx-jn .an'),ja=box.querySelectorAll('.sx-jn .an[data-v="1"]').length;
        if(an.length<gr.length&&ja<min)return;
        var ok=ja>=min;erg.className='sx-erg '+(ok?'ja':'nein');erg.innerHTML=ok?box.dataset.ja:box.dataset.nein;
        if(window.jmrTrackEvent)jmrTrackEvent('seiten_check',{ergebnis:ok?'ja':'nein'});
      });
    });
  });

  /* Förderrechner */
  var WE=function(n,a,b,c){return a+Math.min(Math.max(n-1,0),5)*b+Math.max(n-6,0)*c;};
  var R={
    heizung:function(k,n){var cap=WE(n,28000,15000,8000);var f=Math.min(k,cap);
      return{lo:f*.30,hi:Math.min(f,28000)*.80+Math.max(0,f-28000)*.30,satz:'30 bis 80 %',cap:'Förderfähig bis '+eur(cap)+(n>1?' bei '+n+' Wohneinheiten':'')+'. Mehr als 30 % gibt es nur mit Boni für die selbstgenutzte Wohneinheit, der obere Wert rechnet sie für eine Wohneinheit.'};},
    huelle:function(k,n,i){var c1=WE(n,30000,15000,8000),c2=WE(n,60000,30000,15000);
      var lo=Math.min(k,c1)*.15,hi=i?lo+Math.max(0,Math.min(k,c2)-c1)*.20:lo;
      return{lo:lo,hi:hi,satz:i?'15 %, darüber 20 %':'15 %',cap:'Förderfähig bis '+eur(i?c2:c1)+' je Kalenderjahr'+(i?' mit iSFP; die 20 % gelten nur für den Teil über '+eur(c1)+'.':'.')};},
    kfw266:function(k,n){var cap=n*100000,f=Math.min(k,cap),z=Math.min(f*.30,300000);
      return{lo:z,hi:z,satz:'30 %',cap:'Förderfähig bis 100.000 € je neuer Wohneinheit, höchstens 300.000 € Zuschuss je Unternehmen.'};},
    nwgEm:function(k,a){var cap=a*500;var z=Math.min(k,cap)*.15;
      return{lo:z,hi:z,satz:'15 %',cap:'Förderfähig bis 500 € je m² Nettogrundfläche und Kalenderjahr, hier '+eur(cap)+'.'};},
    nwgHzg:function(k,a){var cap=28000+197*Math.max(0,Math.min(a,400)-150)+118*Math.max(0,Math.min(a,1000)-400)+79*Math.max(0,a-1000);var z=Math.min(k,cap)*.30;
      return{lo:z,hi:z,satz:'30 %',cap:'Förderfähig bis '+eur(cap)+' je Gebäude (gestaffelt nach Fläche, Stand bis 31.01.2027).'};}
  };
  document.querySelectorAll('.sx-rechner').forEach(function(box){
    var t=box.dataset.typ,i1=box.querySelector('#sx-r1'),i2=box.querySelector('#sx-r2'),i3=box.querySelector('#sx-r3');
    function upd(){var k=zahl(i1.value),n=Math.max(1,zahl(i2.value)),r=R[t](k,n,i3&&i3.value==='1');
      box.querySelector('.sx-cap').textContent=r.cap;
      var same=Math.round(r.lo)===Math.round(r.hi);
      box.querySelector('.sx-o1').textContent=k?(same?eur(r.hi):eur(r.lo)+' bis '+eur(r.hi)):'0 €';
      box.querySelector('.sx-o1l').textContent='Mögliche Förderung (ca.) · '+r.satz;
      box.querySelector('.sx-o2').textContent=k?(same?eur(k-r.hi):eur(k-r.hi)+' bis '+eur(k-r.lo)):'0 €';}
    [i1,i2,i3].forEach(function(el){if(el){el.addEventListener('input',upd);el.addEventListener('change',upd);}});
    i1.addEventListener('blur',function(){var v=zahl(i1.value);i1.value=v?v.toLocaleString('de-DE'):'';});
    upd();
  });
})();
/* FAQ-Suche */
(function(){var q=document.getElementById('faq-q');if(!q)return;var it=[].slice.call(document.querySelectorAll('.faq-item'));
  var leer=document.createElement('p');leer.className='faq-leer';leer.textContent='Keine passende Frage gefunden. Fragen Sie uns gern direkt.';leer.hidden=true;
  var w=document.querySelector('.faq-wrap');if(w)w.appendChild(leer);
  q.addEventListener('input',function(){var t=q.value.trim().toLowerCase(),n=0;
    it.forEach(function(d){var ok=!t||d.textContent.toLowerCase().indexOf(t)>=0;d.hidden=!ok;if(ok)n++;if(t&&ok&&t.length>3)d.open=true;else if(!t)d.open=false;});
    leer.hidden=n>0;});
})();
