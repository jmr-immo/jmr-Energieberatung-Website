/* Kontaktformulare: erst das Gebäude, dann das Vorhaben. Bei Nichtwohngebäude zusätzlich Gebäudeart und Fläche.
   Eingebunden auf allen Seiten über _nav-quelle/menue.py. Das Feld "Vorhaben" bleibt für die Plattform erhalten
   (bei Nichtwohngebäude fest "Gewerbe / Nichtwohngebäude"). */
(function(){
  var WG=['Bestand sanieren','Kaufen &amp; investieren','Neu bauen','Noch unklar'];
  var NWG='Gewerbe / Nichtwohngebäude';
  window.jmrGebaeude=function(v){
    document.querySelectorAll('input[name="Gebäude"]').forEach(function(r){r.checked=(r.value===v);});
    var sel=document.getElementById('vorhaben');if(!sel)return;
    var isN=(v==='Nichtwohngebäude');
    if(isN){sel.innerHTML='<option selected>'+NWG+'</option>';sel.value=NWG;}
    else{sel.innerHTML='<option value="" disabled selected>Bitte auswählen …</option>'+WG.map(function(o){return '<option>'+o+'</option>';}).join('');}
    document.querySelectorAll('.kf-wg').forEach(function(el){el.hidden=isN;});
    document.querySelectorAll('.kf-nwg').forEach(function(el){el.hidden=!isN;el.querySelectorAll('select').forEach(function(s){s.disabled=!isN;});});
    if(window.populateDetail)populateDetail(isN?NWG:'');
  };
  function init(){document.querySelectorAll('.kf-nwg select').forEach(function(s){var w=s.closest('.kf-nwg');s.disabled=!!(w&&w.hidden);});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
