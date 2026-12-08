const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pb=document.getElementById('pb'),nav=document.getElementById('nav');
function sc(){const h=document.documentElement.scrollHeight-innerHeight;if(pb)pb.style.width=(scrollY/h*100)+'%';nav.classList.toggle('scrolled',scrollY>20)}
addEventListener('scroll',sc,{passive:true});sc();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis')}),{threshold:.12});
document.querySelectorAll('.fade').forEach(el=>io.observe(el));

/* --- HEADLINE WORT-WECHSEL --- */
(function(){const a=document.getElementById('rot-adj'),n=document.getElementById('rot-noun');if(!a||!n||RM)return;
  const w=[['passenden','Förderung'],['richtigen','Strategie'],['nötigen','Weitsicht']];let i=0;
  setInterval(()=>{a.style.opacity=n.style.opacity='0';
    setTimeout(()=>{i=(i+1)%w.length;a.textContent=w[i][0];n.textContent=w[i][1];a.style.opacity=n.style.opacity='1';},550);
  },3000);
})();

/* --- TOPOGRAFISCHE HÖHENLINIEN --- */
(function(){
  const c=document.getElementById('topo');if(!c||RM)return;
  const x=c.getContext('2d');let w,h,cs=34,cols,rows,cx,cy,t=0;
  function size(){w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;cols=Math.ceil(w/cs)+2;rows=Math.ceil(h/cs)+2;cx=cols*.52;cy=rows*.34}
  size();addEventListener('resize',size);
  function field(i,j){return Math.sin(i*.33+t)+Math.sin(j*.42-t*.7)+Math.sin((i+j)*.22+t*.5)+1.7*Math.sin(Math.hypot(i-cx,j-cy)*.30-t*.85)}
  function ip(x1,y1,v1,x2,y2,v2,L){const f=(L-v1)/(v2-v1);return[x1+(x2-x1)*f,y1+(y2-y1)*f]}
  const levels=[-2.4,-1.6,-.8,0,.8,1.6,2.4];
  function loop(){
    x.clearRect(0,0,w,h);
    const g=[];for(let j=0;j<rows;j++){g[j]=[];for(let i=0;i<cols;i++)g[j][i]=field(i,j)}
    for(let li=0;li<levels.length;li++){
      const L=levels[li],emph=(li===3);
      x.strokeStyle=emph?'rgba(31,168,90,.20)':'rgba(31,111,165,.13)';x.lineWidth=emph?1.4:1;x.beginPath();
      for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){
        const x0=i*cs-cs,y0=j*cs-cs,a=g[j][i],b=g[j][i+1],cc=g[j+1][i+1],d=g[j+1][i];
        let s=0;if(a>L)s|=1;if(b>L)s|=2;if(cc>L)s|=4;if(d>L)s|=8;if(s===0||s===15)continue;
        const top=()=>ip(x0,y0,a,x0+cs,y0,b,L),right=()=>ip(x0+cs,y0,b,x0+cs,y0+cs,cc,L),
              bot=()=>ip(x0,y0+cs,d,x0+cs,y0+cs,cc,L),left=()=>ip(x0,y0,a,x0,y0+cs,d,L);
        let sg=[];
        switch(s){
          case 1:case 14:sg=[left(),top()];break;
          case 2:case 13:sg=[top(),right()];break;
          case 3:case 12:sg=[left(),right()];break;
          case 4:case 11:sg=[right(),bot()];break;
          case 6:case 9:sg=[top(),bot()];break;
          case 7:case 8:sg=[left(),bot()];break;
          case 5:sg=[left(),top(),right(),bot()];break;
          case 10:sg=[top(),right(),left(),bot()];break;
        }
        if(sg.length>=2){x.moveTo(sg[0][0],sg[0][1]);x.lineTo(sg[1][0],sg[1][1]);}
        if(sg.length===4){x.moveTo(sg[2][0],sg[2][1]);x.lineTo(sg[3][0],sg[3][1]);}
      }
      x.stroke();
    }
    t+=.006;requestAnimationFrame(loop);
  }loop();
})();

/* --- SPOTLIGHT + CARD-GLOW --- */
if(!RM){
  document.querySelectorAll('.dark,.footer').forEach(s=>s.addEventListener('mousemove',e=>{const r=s.getBoundingClientRect();s.style.setProperty('--mx',(e.clientX-r.left)+'px');s.style.setProperty('--my',(e.clientY-r.top)+'px')}));
  document.querySelectorAll('.card').forEach(c=>c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));
}
/* --- MAGNET + TILT --- */
if(!RM&&matchMedia('(pointer:fine)').matches){
  document.querySelectorAll('.magnetic').forEach(b=>{
    b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.045}px,${(e.clientY-r.top-r.height/2)*.06}px)`});
    b.addEventListener('mouseleave',()=>b.style.transform='');
  });
  document.querySelectorAll('.tilt').forEach(c=>{
    c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateX(${-py*4}deg) rotateY(${px*5}deg) translateY(-4px)`});
    c.addEventListener('mouseleave',()=>c.style.transform='');
  });
}
/* --- COUNT-UP --- */
function countUp(el){const full=el.dataset.full,m=full.match(/(\d[\d.]*)/);if(!m||RM){el.innerHTML=full;return}
  const raw=m[1].replace(/\./g,''),target=+raw,pre=full.slice(0,m.index),post=full.slice(m.index+m[1].length),t0=performance.now(),dur=950;
  const sep=m[1].includes('.'),fmt=n=>sep&&n>=1000?n.toLocaleString('de-DE'):n;
  (function tick(t){const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.innerHTML=pre+fmt(Math.round(e*target))+post;if(p<1)requestAnimationFrame(tick)})(t0);
}

/* --- LIQUID-GLASS Glanzlicht (folgt dem Cursor) --- */
function bindGlass(){if(RM)return;document.querySelectorAll('.wz-opt').forEach(b=>{if(b._g)return;b._g=1;b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--gx',((e.clientX-r.left)/r.width*100)+'%');b.style.setProperty('--gy',((e.clientY-r.top)/r.height*100)+'%')})})}
bindGlass();

/* --- Info-Popups (Begriffe einfach erklärt) --- */
const INFO={
  isfp:{tag:'Begriff erklärt',title:'Was ist ein iSFP?',img:'img/s/isfp-laptop-1200.webp',body:'<p>Der <b>individuelle Sanierungsfahrplan (iSFP)</b> ist ein vom Staat gefördertes Beratungsdokument. Ein Energieberater schaut sich Ihr Haus an und erstellt einen Plan: <b>welche Maßnahme wann sinnvoll ist</b> und wie sie aufeinander aufbauen.</p><p>Der iSFP ist <b>keine Pflicht</b>. Der iSFP-Bonus lohnt sich vor allem bei <b>größeren Sanierungen</b>: Liegen die förderfähigen Kosten eines Antrags über der Grenze ohne iSFP (beim Einfamilienhaus <b>30.000 €</b>), gibt es <b>auf den Teil darüber 20 % statt 15 %</b>. Voraussichtlich ab dem <b>1. Quartal 2027</b> gibt es für Häuser mit sehr hohem Energiebedarf zusätzliche 5 % auf Dämmmaßnahmen, ebenfalls nur mit gefördertem iSFP.</p>'},
  lca:{tag:'Begriff erklärt',title:'Was ist eine LCA?',img:'img/s/lca-1200.webp',body:'<p>Die <b>Ökobilanz (LCA, Life Cycle Assessment)</b> berechnet, wie viele Treibhausgase ein Gebäude über seinen <b>gesamten Lebenszyklus</b> verursacht: von der Herstellung der Baustoffe über den Betrieb bis zum Rückbau.</p><p>Beim Neubau ist die LCA der <b>Nachweis</b> für die KfW-Stufe „Klimafreundlicher Neubau" (KFN) und damit die Voraussetzung für den <b>zinsverbilligten KfW-Kredit von bis zu 100.000 € pro Wohneinheit</b>.</p><p>Wir erstellen die LCA und sorgen dafür, dass die geforderten Grenzwerte eingehalten werden.</p>'},
  baubegleitung:{tag:'Begriff erklärt',title:'Was ist Baubegleitung?',img:'img/s/baubegleitung-popup-1200.webp',body:'<p>Bei der <b>Baubegleitung</b> ist ein Energieberater während der Sanierung oder beim Neubau an Ihrer Seite: Er prüft, ob alles <b>fachlich richtig und nach Plan</b> umgesetzt wird. Außerdem kümmert er sich um die <b>Nachweise, die die Förderung verlangt</b>.</p><p>Für viele Förderungen ist diese Begleitung sogar <b>Pflicht</b> und sie ist selbst <b>bis zu 50 % förderfähig</b>. Sie sorgt dafür, dass am Ende kein Geld verloren geht, weil ein Detail nicht stimmt.</p><p>Bei uns haben Sie dafür einen festen Ansprechpartner, der den Überblick behält und die Fördernachweise im Blick hat.</p>'}
};
function openInfo(key){
  const d=INFO[key];if(!d)return;
  document.getElementById('infoModalTag').textContent=d.tag;
  document.getElementById('infoModalTitle').textContent=d.title;
  document.getElementById('infoModalBody').innerHTML=d.body;
  const card=document.getElementById('infoModalCard'),media=document.getElementById('infoModalMedia');
  if(d.img){media.style.backgroundImage='url("'+d.img+'")';card.classList.add('has-media');}
  else{media.style.backgroundImage='';card.classList.remove('has-media');}
  const m=document.getElementById('infoModal');m.hidden=false;document.body.style.overflow='hidden';
}
function closeInfo(){const m=document.getElementById('infoModal');if(m){m.hidden=true;document.body.style.overflow='';}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeInfo();});

/* --- EINSTEIGER: interaktives Haus steht als eigenes Skript am Seitenende --- */
/* Überleitung Haus → Ablauf: scrollt zur „Beraten, planen, begleiten"-Sektion,
   blendet einen bauteilspezifischen Kontextsatz ein und hebt den passenden Schritt hervor */
const ABLAUF={
  dach:{txt:'Für Ihr <b>Dach / die oberste Geschossdecke</b> heißt das: Wir prüfen, ob die günstigere Geschossdecken-Dämmung reicht und ob sie zuerst drankommt.'},
  fassade:{txt:'Für Ihre <b>Fassade</b> heißt das: Wir rechnen die große Investition vorher durch, bevor irgendetwas beauftragt wird.'},
  fenster:{txt:'Für <b>Fenster & Türen</b> heißt das: Wir legen die Reihenfolge zur Dämmung fest, damit Förderung und Wirkung stimmen.'},
  heizung:{txt:'Für Ihre <b>Heizung</b> heißt das: Wir prüfen die Wärmepumpen-Eignung und klären, welche Förderung Ihnen zusteht.'},
  keller:{txt:'Für Ihre <b>Kellerdecke</b> heißt das: Wir sagen Ihnen, ob diese oft günstige Maßnahme bei Ihnen den Anfang machen sollte.'}
};
function ablaufFromHouse(k){
  const c=ABLAUF[k];
  const ctx=document.getElementById('chainContext'),ctxt=document.getElementById('chainContextTxt');
  // bauteilspezifischen Kontextsatz setzen (Reflow → Fade-Animation läuft auch beim Wiederholen)
  if(c&&ctx&&ctxt){
    ctxt.innerHTML=c.txt;
    ctx.classList.remove('show');void ctx.offsetWidth;ctx.classList.add('show');
  }else if(ctx){ctx.classList.remove('show');}
  // Zur dunkelblauen Sektion scrollen: deren Oberkante an den Fensteroberrand (Navbar
  // überlagert, gewollt), damit von der hellen Sektion oben nichts mehr zu sehen ist.
  const moat=document.getElementById('moat');
  if(moat){requestAnimationFrame(()=>{requestAnimationFrame(()=>{
    const top=moat.getBoundingClientRect().top+window.scrollY;
    const maxY=document.documentElement.scrollHeight-window.innerHeight;
    window.scrollTo({top:Math.max(0,Math.min(maxY,top)),behavior:'smooth'});
  });});}
}
/* --- WEGWEISER (2 Schritte) --- */
const WZ={
  sanieren:{label:'Bestand sanieren',ic:'A',code:'/// A · BESTAND',q2:'Welche Maßnahme steht an?',
    title:'Bestand sanieren: Ihre Förder-Einordnung',sub:'Je nach Maßnahme greifen unterschiedliche Förderungen. Hier eine grobe Einordnung. Den passenden Weg finden wir gemeinsam im Erstgespräch.',
    foerder:[{big:'bis 80<small>%</small>',lbl:'Zuschuss für die neue Heizung, je nach Einkommen und Boni'},{big:'bis 20<small>%</small>',lbl:'BAFA-Zuschuss auf Dämmung, Fenster und Anlagentechnik (mit iSFP)'},{big:'bis 50<small>%</small>',lbl:'auf Energieberatung & Baubegleitung'}],
    steps:['Wir prüfen, ob ein iSFP (Sanierungsfahrplan) sich für Sie lohnt','Förderung bei BAFA/KfW: Wir prüfen die passende Förderung und unterstützen beim Antrag','Umsetzung mit Baubegleitung, bis die Förderung fließt'],
    subs:[{l:'Dach / OGD',m:'daemmung',f:'Dämmung Dach / oberste Geschossdecke',d:'Steildach, Flachdach oder oberste Geschossdecke.'},{l:'Fassade',m:'daemmung',f:'Fassadendämmung',d:'Außenwand dämmen, z. B. mit WDVS.'},{l:'Fenster / Türen',m:'fenster',f:'Fenster & Außentüren',d:'Wärmedämmende Fenster und Türen.'},{l:'Keller / Kellerdecke',m:'daemmung',f:'Dämmung Keller / Kellerdecke',d:'Dämmung von Kellerdecke oder erdberührten Bauteilen.'},{l:'Heizung',m:'heizung',f:'Heizungstausch (Wärmepumpe, Pelletheizung & Co.)',d:'Neue Wärmepumpe, Pelletheizung & Co.'},{l:'Komplettsanierung',m:'komplett',f:'Schrittweise Komplettsanierung zum Effizienzhaus'}]},
  neubau:{label:'Neu bauen',ic:'B',code:'/// B · NEUBAU',q2:'Was bauen Sie?',
    title:'Neu bauen: Effizienzhaus mit LCA',sub:'Die Ökobilanz (LCA) ist der Nachweis für die KfW-Stufe „Klimafreundlicher Neubau", der eigentliche Förder-Hebel im Neubau.',
    foerder:[{big:'100.000 €',lbl:'KfW-Kredit je Wohneinheit (Klimafreundlicher Neubau)'},{big:'LCA',lbl:'Ökobilanz als Nachweis, Pflicht für die KFN-Förderung'},{big:'Im Kredit',lbl:'Fachplanung, Baubegleitung und Ökobilanz zählen zu den förderfähigen Kosten'}],
    steps:['Ökobilanz / LCA über den 50-Jahre-Lebenszyklus','KFN-Förderung bei der KfW: Wir unterstützen beim Antrag','Baubegleitung durch uns'],
    subs:[{l:'Einfamilienhaus',f:'Effizienzhaus-Neubau (EFH)'},{l:'Mehrfamilienhaus',f:'MFH-Neubau, bis 100.000 € je Wohneinheit'},{l:'Bauträger / Projekt',f:'Bauträger-Projekt, LCA über alle Einheiten'}]},
  invest:{label:'Kaufen & investieren',ic:'C',code:'/// C · INVEST',q2:'Was planen Sie mit dem Objekt?',
    title:'Kaufen & investieren: Invest-Check',sub:'Energetische Kaufberatung und Sanierungsstrategie.',
    foerder:[{big:'1 Anlaufstelle',lbl:'für Energie und Strategie aus einer Hand'},{big:'bis 80<small>%</small>',lbl:'Heizungsförderung für Selbstnutzer, Vermieter 30 %'},{big:'bis 50<small>%</small>',lbl:'auf Energieberatung & Baubegleitung'}],
    steps:['Invest-Check: energetische & wirtschaftliche Bewertung','Strategie: Sanierung oder Umnutzung','Förderung sichern, dann Umsetzung'],
    subs:[
      {l:'Gewerbe zu Wohnen',dl:'Gewerbe zu Wohnen (KfW 266)',m:'kfw266',f:'gefördert über KfW 266 & 261',
        title:'Gewerbe zu Wohnen: KfW 266 & 261',
        sub:'Der Bund fördert die Umnutzung von Gewerbeflächen in Wohnraum. Anträge sind nach heutigem Stand bis 31.12.2026 möglich. Die Sanierung auf das Niveau Effizienzhaus 85 EE fördern Sie wahlweise über den KfW-Kredit 261 oder über die BEG Einzelmaßnahmen. Wir erstellen das Energiekonzept und weisen den Standard nach.',
        foerder:[{big:'bis 30.000 €',lbl:'KfW 266: Zuschuss je neuer Wohneinheit (30 % der Kosten)'},{big:'bis 150.000 €',lbl:'KfW 261: zinsgünstiger Kredit je Wohneinheit, Tilgungszuschuss je nach Stufe'},{big:'bis 50<small>%</small>',lbl:'auf die Baubegleitung, wenn die Sanierung über die BEG läuft'}]},
      {l:'Jung kauft Alt',dl:'Jung kauft Alt (KfW 308)',f:'Familie kauft & saniert einen Altbau (KfW 308)',
        title:'Jung kauft Alt: Förderkredit für Familien',
        sub:'Zinsverbilligter KfW-Kredit (308) für Familien mit Kind, die einen sanierungsbedürftigen Altbau zur Selbstnutzung kaufen. Die anschließende Sanierung fördern Sie entweder als Effizienzhaus 85 EE über den KfW-Kredit 261 oder über die Einzelmaßnahmen-Variante (Heizung, Fenster, Fassade, Dach). Den energetischen Nachweis erstellen wir, beim Antrag unterstützen wir Sie.',
        foerder:[{big:'bis 180.000 €',lbl:'zinsgünstiger KfW-Kredit, je nach Kinderzahl'},{big:'EH 85 EE',lbl:'Zielniveau, das wir nachweisen (oder Einzelmaßnahmen-Variante)'},{big:'Familie + Kind',lbl:'für Selbstnutzer mit Kind; plus Familienzuschlag bei der Heizungsförderung'}]},
      {l:'Kaufen & sanieren',f:'Kauf-Check + Sanierungsstrategie',
        title:'Kaufen & sanieren: Kauf-Check + Strategie',
        sub:'Vor dem Kauf prüfen wir das Objekt energetisch und wirtschaftlich und entwickeln eine Sanierungsstrategie. So wissen Sie vorher, welche Förderung sich nach dem Kauf realistisch erschließen lässt.',
        foerder:[{big:'bis 20<small>%</small>',lbl:'BAFA-Zuschuss auf Einzelmaßnahmen an Dach, Fassade, Fenstern (mit iSFP)'},{big:'bis 150.000 €',lbl:'KfW 261: zinsgünstiger Kredit je Wohneinheit, Tilgungszuschuss je nach Stufe'},{big:'bis 50<small>%</small>',lbl:'auf Energieberatung & Baubegleitung'}]}
    ]},
  nwg:{label:'Gewerbe / Nichtwohngebäude',ic:'N',code:'/// N · NICHTWOHNGEBÄUDE',q2:'Welche Maßnahme steht an?',
    title:'Bestand sanieren: Nichtwohngebäude',sub:'Für Büro, Praxis, Handel, Halle oder kommunale Gebäude gelten eigene Regeln und eigene Programme.',
    foerder:[{big:'50<small>%</small>',lbl:'Zuschuss auf Fachplanung und Baubegleitung'}],
    subs:[
      {l:'Dach / OGD',fv:'Einzelmaßnahmen',m:'nwgEm',f:'Dämmung Dach / oberste Geschossdecke',d:'Steildach, Flachdach oder oberste Geschossdecke.',title:'Dach dämmen am Nichtwohngebäude',
        sub:'Die Dämmung von Dach oder oberster Geschossdecke fördert das BAFA als Einzelmaßnahme. Wir prüfen die technischen Anforderungen und begleiten bis zum Nachweis.'},
      {l:'Fassade',fv:'Einzelmaßnahmen',m:'nwgEm',f:'Fassadendämmung',d:'Außenwand dämmen, z. B. mit WDVS.',title:'Fassade dämmen am Nichtwohngebäude',
        sub:'Die Dämmung der Außenwand fördert das BAFA als Einzelmaßnahme. Wir prüfen die technischen Anforderungen und begleiten bis zum Nachweis.'},
      {l:'Fenster / Türen',fv:'Einzelmaßnahmen',m:'nwgEm',f:'Fenster, Außentüren und sommerlicher Wärmeschutz',d:'Fenster, Außentüren und sommerlicher Wärmeschutz.',title:'Fenster und Türen am Nichtwohngebäude',
        sub:'Neue Fenster, Außentüren und der sommerliche Wärmeschutz werden als Einzelmaßnahme vom BAFA gefördert. Wir prüfen die technischen Anforderungen und begleiten bis zum Nachweis.'},
      {l:'Keller / Bodenplatte',fv:'Einzelmaßnahmen',m:'nwgEm',f:'Dämmung Kellerdecke / Bodenplatte',d:'Kellerdecke, Bodenplatte oder erdberührte Bauteile.',title:'Keller und Boden dämmen',
        sub:'Die Dämmung von Kellerdecke, Bodenplatte oder erdberührten Bauteilen fördert das BAFA als Einzelmaßnahme. Wir prüfen die technischen Anforderungen und begleiten bis zum Nachweis.'},
      {l:'Heizung',fv:'Einzelmaßnahmen',m:'nwgHzg',f:'Heizung mit erneuerbaren Energien oder Heizungsoptimierung',d:'Neue Heizung oder Optimierung der bestehenden.',title:'Heizung im Nichtwohngebäude',
        sub:'Eine neue Heizung auf Basis erneuerbarer Energien fördert die KfW mit einem Zuschuss, für Kommunen über ein eigenes Programm. Die Optimierung einer bestehenden Heizung fördert das BAFA. Wir prüfen, welcher Weg zu Ihrer Anlage passt.'},
      {l:'Lüftung & Kühlung',fv:'Einzelmaßnahmen',m:'nwgEm',f:'Lüftung mit Wärmerückgewinnung, Raumkühlung, Gebäudeautomation',d:'Mit Wärmerückgewinnung, dazu Gebäudeautomation.',title:'Lüftung, Kühlung und Gebäudeautomation',
        sub:'Lüftungsanlagen mit Wärme- oder Kälterückgewinnung, Raumkühlung und Gebäudeautomation ab Klasse B gehören im Nichtwohngebäude zu den geförderten Einzelmaßnahmen.'},
      {l:'Komplett sanieren',fv:'Komplettsanierung',m:'nwgEg',f:'Effizienzgebäude über die KfW',d:'Effizienzgebäude mit KfW-Kredit oder Zuschuss für Kommunen.',title:'Komplettsanierung zum Effizienzgebäude',
        sub:'Wird das ganze Gebäude saniert, läuft die Förderung über einen KfW-Kredit mit Tilgungszuschuss, für Kommunen als Zuschuss. Wir legen die passende Stufe fest und weisen sie nach.'}
    ]},
  nwgb:{label:'Gewerbe / Nichtwohngebäude',ic:'N',code:'/// N · ENERGIEBERATUNG',q2:'Wie groß ist das Gebäude ungefähr?',
    title:'Energieberatung für Nichtwohngebäude',
    sub:'Wir nehmen das Gebäude auf, rechnen es nach DIN V 18599 und zeigen in einem Sanierungskonzept, welche Maßnahmen in welcher Reihenfolge sinnvoll sind. Das BAFA bezuschusst die Beratung (EBN), Anträge nach heutigem Stand bis 31.12.2026. Mieter und Pächter können die Förderung nicht beantragen.',
    foerder:[],
    subs:[
      {l:'Unter 200 m²',fv:'Energieberatung (Sanierungsfahrplan NWG)',ngf:'unter 200 m²',f:'Energieberatung NWG, unter 200 m² Nettoraumfläche',d:'Kleines Büro, Praxis, Laden.',
        foerder:[{big:'50<small>%</small>',lbl:'BAFA-Zuschuss auf das Beratungshonorar'},{big:'bis 850 €',lbl:'Zuschuss bei weniger als 200 m² Nettoraumfläche'},{big:'DIN V 18599',lbl:'Berechnung für Hülle, Heizung, Lüftung, Kühlung und Beleuchtung'}]},
      {l:'200 bis 500 m²',fv:'Energieberatung (Sanierungsfahrplan NWG)',ngf:'200 bis 500 m²',f:'Energieberatung NWG, 200 bis 500 m² Nettoraumfläche',d:'Mittleres Gebäude, z. B. Ärztehaus, Kita, Vereinsheim.',
        foerder:[{big:'50<small>%</small>',lbl:'BAFA-Zuschuss auf das Beratungshonorar'},{big:'bis 2.500 €',lbl:'Zuschuss bei 200 bis 500 m² Nettoraumfläche'},{big:'DIN V 18599',lbl:'Berechnung für Hülle, Heizung, Lüftung, Kühlung und Beleuchtung'}]},
      {l:'Über 500 m²',fv:'Energieberatung (Sanierungsfahrplan NWG)',f:'Energieberatung NWG, über 500 m² Nettoraumfläche',d:'Größeres Gebäude, z. B. Schule, Halle, Verwaltung.',
        foerder:[{big:'50<small>%</small>',lbl:'BAFA-Zuschuss auf das Beratungshonorar'},{big:'bis 4.000 €',lbl:'Zuschuss bei mehr als 500 m² Nettoraumfläche'},{big:'DIN V 18599',lbl:'Berechnung für Hülle, Heizung, Lüftung, Kühlung und Beleuchtung'}]}
    ]},
  nwgn:{label:'Gewerbe / Nichtwohngebäude',ic:'N',code:'/// N · NEUBAU',q2:'Wer baut?',
    title:'Neubau mit Ökobilanz',
    sub:'Für den klimafreundlichen Neubau eines Nichtwohngebäudes ist die Ökobilanz (LCA) der Nachweis für die KfW-Förderung. Wir erstellen sie und begleiten den Bau.',
    foerder:[],
    subs:[
      {l:'Unternehmen',fv:'Neubau',f:'Klimafreundlicher Neubau NWG, KfW-Kredit (Unternehmen)',d:'Firma, Selbstständige, Verein, gemeinnützige Organisation.',
        title:'Neubau: KfW-Kredit für Unternehmen',
        sub:'Den klimafreundlichen Neubau eines Nichtwohngebäudes fördert die KfW mit einem zinsgünstigen Kredit, zum Beispiel für Büro, Praxis, Halle oder Vereinsheim. Nachweis ist die Ökobilanz (LCA), die wir erstellen. Wir begleiten den Bau bis zur Bestätigung.',
        foerder:[{big:'bis 1.500 €',lbl:'KfW-Kredit je m² Nettoraumfläche, höchstens 7,5 Mio. € je Vorhaben'},{big:'bis 2.000 €',lbl:'je m² mit QNG-Siegel, höchstens 10 Mio. € je Vorhaben'},{big:'LCA',lbl:'Ökobilanz als Nachweis für die Förderung'}]},
      {l:'Privatperson',fv:'Neubau',f:'Klimafreundlicher Neubau NWG, KfW-Kredit (Privatperson)',d:'Sie bauen privat, z. B. ein Büro- oder Geschäftshaus zur Vermietung.',
        title:'Neubau: KfW-Kredit für Privatpersonen',
        sub:'Auch Privatpersonen können den klimafreundlichen Neubau eines Nichtwohngebäudes über den zinsgünstigen KfW-Kredit finanzieren, etwa ein Geschäftshaus, das sie vermieten. Nachweis ist die Ökobilanz (LCA), die wir erstellen. Wir begleiten den Bau bis zur Bestätigung.',
        foerder:[{big:'bis 1.500 €',lbl:'KfW-Kredit je m² Nettoraumfläche, höchstens 7,5 Mio. € je Vorhaben'},{big:'bis 2.000 €',lbl:'je m² mit QNG-Siegel, höchstens 10 Mio. € je Vorhaben'},{big:'LCA',lbl:'Ökobilanz als Nachweis für die Förderung'}]},
      {l:'Kommune',fv:'Neubau',f:'Klimafreundlicher Neubau NWG, Zuschuss für Kommunen',d:'Gemeinde, Stadt, Landkreis, Zweckverband.',
        title:'Neubau: Zuschuss für Kommunen',
        sub:'Kommunen erhalten für den klimafreundlichen Neubau eines Nichtwohngebäudes einen Zuschuss der KfW. Nachweis ist die Ökobilanz (LCA), die wir erstellen. Wir begleiten den Bau bis zur Bestätigung.',
        foerder:[{big:'10<small>%</small>',lbl:'KfW-Zuschuss, bis 750.000 €, mit QNG-Siegel bis 1 Mio. €'},{big:'bis 1.500 €',lbl:'förderfähig je m² Nettoraumfläche, mit QNG-Siegel bis 2.000 €'},{big:'LCA',lbl:'Ökobilanz als Nachweis für die Förderung'}]}
    ]}
};
/* Schätz-Rechner: grobe Spannen aus Wiki (KfW 458 / BAFA BEG EM / KfW 261) */
const MEASURES={
  heizung:{satzMin:30,satzMax:80,we:true,note:'Heizungsförderung (KfW 458): 30 % Grundförderung, mit Boni (Klimageschwindigkeit 16 %, Einkommensbonus 40, 30 oder 10 % je nach Haushaltseinkommen) bis 70 %. Für selbstnutzende Eigentümer mit einem zu versteuernden Haushaltseinkommen bis 30.000 € liegt die Obergrenze bei 80 %. Familien mit mindestens einem Kind unter 18 rechnen über den Familienzuschlag 10.000 € vom Einkommen ab, die Grenze liegt dann bei 40.000 €. Förderfähig bis 28.000 € für die 1. Wohneinheit (weitere gestaffelt). Stand bis 31.01.2027, ab Februar 2027 sinken Grenze und Klimabonus schrittweise. Einkommens- und Klimabonus gelten nur für selbstgenutzte Wohneinheiten.',caps:we=>{const c=28000+Math.min(Math.max(we-1,0),5)*15000+Math.max(we-6,0)*8000;return{cap:c,capMax:c,maxZ:28000*0.8+(c-28000)*0.3};}},
  daemmung:{satzMin:15,satzMax:20,we:true,note:'BAFA-Einzelmaßnahme an der Gebäudehülle (Dämmung): 15 % Zuschuss. Mit gefördertem iSFP kommen 5 Prozentpunkte hinzu, allerdings nur auf den Teil der Kosten oberhalb der Grenze ohne iSFP. Förderfähig bis 30.000 € für die 1. Wohneinheit, je 15.000 € für die 2. bis 6. und je 8.000 € ab der 7. Wohneinheit; mit iSFP 60.000 €, je 30.000 € und je 15.000 €.',caps:we=>({cap:30000+Math.min(Math.max(we-1,0),5)*15000+Math.max(we-6,0)*8000,capMax:60000+Math.min(Math.max(we-1,0),5)*30000+Math.max(we-6,0)*15000}),calc:(cost,cp)=>({low:Math.min(cost,cp.cap)*0.15,high:Math.min(cost,cp.cap)*0.15+Math.max(0,Math.min(cost,cp.capMax)-cp.cap)*0.20})},
  fenster:{satzMin:15,satzMax:20,we:true,note:'BAFA-Einzelmaßnahme (Fenster/Außentüren): 15 % Zuschuss. Mit gefördertem iSFP kommen 5 Prozentpunkte hinzu, allerdings nur auf den Teil der Kosten oberhalb der Grenze ohne iSFP. Förderfähig bis 30.000 € für die 1. Wohneinheit, je 15.000 € für die 2. bis 6. und je 8.000 € ab der 7. Wohneinheit; mit iSFP 60.000 €, je 30.000 € und je 15.000 €.',caps:we=>({cap:30000+Math.min(Math.max(we-1,0),5)*15000+Math.max(we-6,0)*8000,capMax:60000+Math.min(Math.max(we-1,0),5)*30000+Math.max(we-6,0)*15000}),calc:(cost,cp)=>({low:Math.min(cost,cp.cap)*0.15,high:Math.min(cost,cp.cap)*0.15+Math.max(0,Math.min(cost,cp.capMax)-cp.cap)*0.20})},
  komplett:{satzMin:0,satzMax:10,kredit:true,we:true,note:'KfW-Effizienzhaus (Kredit bis 150.000 € je Wohneinheit): Der Tilgungszuschuss hängt von der Effizienzhaus-Stufe ab. Die Erneuerbare-Energien-Klasse ist inzwischen Standard, die Tilgungszuschüsse sind dafür niedriger und der Zinsvorteil ist höher. Bei den Stufen Effizienzhaus 85 EE und 70 EE gibt es ohne Boni keinen Tilgungszuschuss mehr, dort zählt allein der günstige Zins. Der Rechner zeigt die Stufen ohne Boni. Mit Boni sind bis 40 % möglich: Nachhaltigkeitsklasse (NH) plus 5, Worst Performing Building plus 10, serielles Sanieren plus 15 Prozentpunkte. Grobe Orientierung, maßgeblich ist das aktuelle KfW-Merkblatt.',caps:we=>({cap:we*150000,capMax:we*150000})},
  kfw266:{satzMin:30,satzMax:30,we:true,weLbl:'neue Wohneinheiten',note:'Gewerbe zu Wohnen (KfW 266): Zuschuss von 30 % der reinen Umbaukosten der Umnutzung. Förderfähig bis 100.000 € je neuer Wohneinheit, entspricht bis 30.000 € Zuschuss je WE; Unternehmens-Deckel 300.000 € (De-minimis). Nur die Umbaukosten der Umnutzung zählen, nicht die energetische Sanierung. Voraussetzung: mind. Effizienzhaus 85 EE. Anträge nach heutigem Stand bis 31.12.2026. Mit der BEG (z. B. KfW 261) kombinierbar.',caps:we=>{const c=we*100000;return{cap:c,capMax:c,maxZ:Math.min(we*30000,300000)};}},
  /* Nichtwohngebäude: gerechnet über die Nettoraumfläche (NRF) */
  nwgEm:{satzMin:15,satzMax:15,ngf:true,note:'BAFA-Einzelmaßnahme am Nichtwohngebäude: 15 % Zuschuss. Förderfähig bis 500 € je m² Nettoraumfläche und Kalenderjahr, gemeinsam für Hülle, Anlagentechnik und Heizungsoptimierung. Fachplanung und Baubegleitung zusätzlich mit 50 %, bis 5 € je m² und höchstens 20.000 € im Jahr.',caps:a=>({cap:a*500,capMax:a*500})},
  nwgOpt:{satzMin:15,satzMax:15,ngf:true,note:'Heizungsoptimierung am Nichtwohngebäude: 15 % Zuschuss, nur bei Gebäuden bis 1.000 m² beheizter Fläche. Die Grenze von 500 € je m² Nettoraumfläche und Kalenderjahr teilt sie sich mit Hülle und Anlagentechnik.',caps:a=>({cap:a*500,capMax:a*500})},
  nwgHzg:{satzMin:30,satzMax:30,ngf:true,note:'Heizung im Nichtwohngebäude (KfW 522, Kommunen KfW 422): 30 % Zuschuss. Förderfähig bis 28.000 € für die ersten 150 m², darüber 197 € je m² bis 400 m², 118 € je m² bis 1.000 m² und 79 € je m² darüber. Die Grenze gilt je Gebäude insgesamt. Stand bis 31.01.2027, danach sinken die Werte leicht. Die Optimierung einer bestehenden Heizung fördert das BAFA mit 15 % (Gebäude bis 1.000 m² beheizter Fläche).',caps:a=>{const c=28000+197*Math.max(0,Math.min(a,400)-150)+118*Math.max(0,Math.min(a,1000)-400)+79*Math.max(0,a-1000);return{cap:c,capMax:c};}},
  nwgEg:{satzMin:0,satzMax:40,kredit:true,ngf:true,note:'Effizienzgebäude Nichtwohngebäude (KfW 263): Kredit bis 2.000 € je m² Nettoraumfläche, höchstens 10 Mio. € je Vorhaben. Tilgungszuschuss je nach Stufe 0 bis 10 %, mit Boni (NH plus 5, Worst Performing Building plus 10, serielles Sanieren plus 15) bis 40 %. Kommunen erhalten einen Zuschuss bis 55 %.',caps:a=>{const c=Math.min(a*2000,10000000);return{cap:c,capMax:c};}}
};
let curMeasure=null;
function eur(n){return Math.round(n).toLocaleString('de-DE')+' €'}
function parseCost(s){return parseInt((s||'').replace(/[^\d]/g,''),10)||0}
function weStep(d){const i=document.getElementById('calc-we'),g=MEASURES[curMeasure]&&MEASURES[curMeasure].ngf;i.value=Math.max(g?50:1,(parseInt(i.value.replace(/[^\d]/g,''),10)||(g?500:1))+d*(g?50:1));calcUpdate();}
function setupCalc(m){curMeasure=m;const M=MEASURES[m],wi=document.getElementById('calc-we');document.getElementById('calc-cost').value='';wi.value=M.ngf?500:1;
  wi.readOnly=!M.ngf;wi.tabIndex=M.ngf?0:-1;wi.inputMode='numeric';wi.oninput=M.ngf?calcUpdate:null;wi.setAttribute('aria-label',M.ngf?'Nettoraumfläche in m²':'Anzahl Wohneinheiten');
  document.getElementById('cf-we').style.display=(M.we||M.ngf)?'block':'none';
  document.getElementById('cf-we-lbl').textContent=M.ngf?'Nettoraumfläche (m²)':(M.weLbl||'Wohneinheiten');
  document.getElementById('calc-note').textContent=MEASURES[m].note;calcUpdate();}
function calcUpdate(){
  const m=MEASURES[curMeasure];if(!m)return;
  const cost=parseCost(document.getElementById('calc-cost').value),out=document.getElementById('calc-out');
  const we=Math.max(1,parseInt((document.getElementById('calc-we').value||'').replace(/[^\d]/g,''),10)||1);
  const cp=m.caps(we);
  document.getElementById('calc-cap').textContent=(m.kredit&&m.ngf?'Kreditrahmen: bis ':'Förderfähige Kosten: bis ')+eur(cp.cap)+(cp.capMax>cp.cap?' (mit iSFP bis '+eur(cp.capMax)+')':'')+(m.ngf?' · '+we.toLocaleString('de-DE')+' m² Nettoraumfläche':(m.we&&we>1?' · '+we+' '+(m.weLbl||'Wohneinheiten'):''));
  if(!cost){out.innerHTML='';return;}
  let low,high;
  if(m.calc){const r=m.calc(cost,cp);low=r.low;high=r.high;}
  else{low=Math.min(cost,cp.cap)*m.satzMin/100;high=Math.min(cost,cp.capMax)*m.satzMax/100;}
  if(cp.maxZ){low=Math.min(low,cp.maxZ);high=Math.min(high,cp.maxZ);}
  const fl=m.kredit?'Tilgungszuschuss (ca.)':'Mögliche Förderung (ca.)';
  const same=Math.round(low)===Math.round(high);
  const fv=same?eur(high):`${eur(low)} bis ${eur(high)}`;
  const fs=same?`${m.satzMin} %`:`${m.satzMin} bis ${m.satzMax} %`;
  const eLow=Math.max(0,cost-high),eHigh=Math.max(0,cost-low);
  const ev=Math.round(eLow)===Math.round(eHigh)?eur(eHigh):`${eur(eLow)} bis ${eur(eHigh)}`;
  out.innerHTML=`<div class="calc-box"><div class="v">${fv}</div><div class="k">${fl} · ${fs}</div></div>`+
    `<div class="calc-box eig"><div class="v">${ev}</div><div class="k">Geschätzter Eigenanteil (ca.)</div></div>`;
}
let curGoal=null,lastGoal=null,lastFocus='',lastGoalLabel='',lastSub='',wzUnlockedPaths={},curPathKey='',preResStep='wz-q2';
const FORM={sanieren:'Bestand sanieren',neubau:'Neu bauen',invest:'Kaufen & investieren',nwg:'Gewerbe / Nichtwohngebäude',nwgb:'Gewerbe / Nichtwohngebäude',nwgn:'Gewerbe / Nichtwohngebäude'};
const GOALKEY={'Bestand sanieren':'sanieren','Neu bauen':'neubau','Kaufen & investieren':'invest','Noch unklar':null};
function populateDetail(disp){
  const det=document.getElementById('vorhaben-detail');if(!det)return;
  if(disp==='Noch unklar'){det.innerHTML='<option selected>Noch unklar</option>';det.disabled=true;return;}
  if(disp==='Gewerbe / Nichtwohngebäude'){det.disabled=false;det.innerHTML='<option value="" disabled selected>Bitte auswählen …</option>'+['Energieberatung (Sanierungsfahrplan NWG)','Einzelmaßnahmen','Komplettsanierung','Neubau','Noch unklar'].map(o=>`<option value="${o}">${o}</option>`).join('');return;}
  const k=GOALKEY[disp];
  if(!k){det.innerHTML='<option value="" disabled selected>Bitte auswählen …</option>';det.disabled=true;return;}
  det.disabled=false;det.innerHTML='<option value="" disabled selected>Bitte auswählen …</option>'+WZ[k].subs.map(s=>`<option value="${s.l}">${s.dl||s.l}</option>`).join('');
}
function presetInvest(detailVal){
  const sel=document.getElementById('vorhaben');if(!sel)return;
  if(window.jmrGebaeude)jmrGebaeude('Wohngebäude');
  sel.value='Kaufen & investieren';populateDetail(sel.value);
  const det=document.getElementById('vorhaben-detail');
  if(det){det.disabled=false;det.value=detailVal;}
  [sel,det].forEach(el=>{if(!el)return;el.style.borderColor='var(--steel)';el.style.boxShadow='0 0 0 3px rgba(31,111,165,.18)';});
  setTimeout(()=>{[sel,det].forEach(el=>{if(el)el.style.boxShadow='';});},1600);
}
function presetGzw(){presetInvest('Gewerbe zu Wohnen');}
function presetJka(){presetInvest('Jung kauft Alt');}
function progToggle(btn){var sec=btn.closest('section');if(!sec)return;sec.classList.add('prog-open');btn.setAttribute('aria-expanded','true');if(window.jmrTrackEvent){window.jmrTrackEvent('abschnitt_aufklappen',{sektion:sec.id});}}
/* Kontaktformular: per AJAX an Formspree senden, Status inline anzeigen */
(function(){
  const form=document.getElementById('kontaktForm');if(!form)return;
  const status=document.getElementById('kfStatus'),btn=document.getElementById('kfSubmit');
  form.addEventListener('submit',async function(e){
    e.preventDefault();
    if(form.action.includes('FORM_ID_EINTRAGEN')){
      if(window.turnstile)turnstile.reset();status.hidden=false;status.className='kf-status err';
      status.textContent='Formular ist noch nicht angebunden (Formspree-ID fehlt).';return;
    }
    btn.disabled=true;btn.style.opacity='.6';
    try{
      const res=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});
      if(res.ok){
        if(window.jmrTrackConversion){window.jmrTrackConversion();}
        if(window.jmrTrackEvent){window.jmrTrackEvent('generate_lead',{stelle:'kontaktformular_startseite'});}
        form.reset();
        status.hidden=false;status.className='kf-status ok';
        status.textContent='Vielen Dank! Ihre Anfrage ist bei uns eingegangen. Wir melden uns innerhalb von 24 Stunden.';
        form.querySelectorAll('.fld-row,.fld,button').forEach(el=>el.style.display='none');
      }else{
        if(window.turnstile)turnstile.reset();status.hidden=false;status.className='kf-status err';
        status.textContent='Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt an info@jmr-energieberatung.de.';
      }
    }catch(err){
      if(window.turnstile)turnstile.reset();status.hidden=false;status.className='kf-status err';
      status.textContent='Keine Verbindung. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt an info@jmr-energieberatung.de.';
    }
    btn.disabled=false;btn.style.opacity='';
  });
})();
function wzToContact(){
  if(!lastGoal)return;
  const sel=document.getElementById('vorhaben');
  if(sel&&FORM[lastGoal]){
    if(window.jmrGebaeude)jmrGebaeude(/^nwg/.test(lastGoal)?'Nichtwohngebäude':'Wohngebäude');
    sel.value=FORM[lastGoal];populateDetail(FORM[lastGoal]);
    const det=document.getElementById('vorhaben-detail');if(det&&lastSub)det.value=lastSub;
    if(/^nwg/.test(lastGoal)){const ka=document.getElementById('kf-art');if(ka&&lastArt)ka.value=lastArt;const kn=document.getElementById('kf-ngf');if(kn&&lastNgf)kn.value=lastNgf;}
    sel.style.borderColor='var(--steel)';sel.style.boxShadow='0 0 0 3px rgba(31,111,165,.18)';setTimeout(()=>{sel.style.boxShadow=''},1600);
  }
  // Name und Kontaktdaten aus dem Förder-Check übernehmen, damit niemand sie zweimal eintippen muss
  {const wf=document.getElementById('wzForm'),kf=document.getElementById('kontaktForm');
   if(wf&&kf)['Vorname','Nachname','Telefon','E-Mail'].forEach(n=>{const a=wf.querySelector('[name="'+n+'"]'),b=kf.querySelector('[name="'+n+'"]');if(a&&b&&a.value.trim()&&!b.value.trim())b.value=a.value.trim();});}
  // Förder-Check-Eingaben/Berechnung als verstecktes Feld ans Formular übergeben (erscheint in der Formspree-Mail)
  const hf=document.getElementById('kf-foerdercheck');
  if(hf){
    const parts=[];
    if(lastGoalLabel)parts.push('Ziel: '+lastGoalLabel);
    if(lastArt&&/^nwg/.test(lastGoal))parts.push('Gebäudeart: '+lastArt);
    if(lastSub)parts.push('Maßnahme: '+lastSub);
    else if(lastFocus)parts.push('Fokus: '+lastFocus);
    if(lastSub&&lastFocus&&lastFocus!==lastSub)parts.push('Auswahl: '+lastFocus);
    if(lastNgf)parts.push('Fläche: '+lastNgf);
    const costEl=document.getElementById('calc-cost');
    if(costEl&&costEl.value.trim())parts.push('Geplante Kosten: '+costEl.value.trim()+' €');
    const weWrap=document.getElementById('cf-we'),weEl=document.getElementById('calc-we');
    if(weWrap&&weWrap.style.display!=='none'&&weEl&&weEl.value&&(weEl.value!=='1'||!weEl.readOnly))parts.push((weEl.readOnly?'Wohneinheiten: ':'Nettoraumfläche: ')+weEl.value+(weEl.readOnly?'':' m²'));
    const out=document.getElementById('calc-out');
    if(out&&out.textContent.trim())parts.push('Berechnung: '+Array.from(out.querySelectorAll('*')).filter(function(e){return !e.children.length;}).map(function(e){return e.textContent.replace(/\s+/g,' ').trim();}).filter(Boolean).join(' '));
    hf.value=parts.join(' | ');
  }
}
function show(id){if(id==='wz-contact'){if(window.jmrTrackOnce){window.jmrTrackOnce('foerdercheck_kontaktschritt',{stelle:'startseite'});}if(window.jmrAdsConversion){window.jmrAdsConversion('foerdercheck_kontakt',true);}}document.querySelectorAll('.wz-step').forEach(s=>s.classList.remove('active'));document.getElementById(id).classList.add('active');var big=(id==='wz-res'||id==='wz-contact'||id==='wz-cost');var ld=document.getElementById('wz-lead');if(ld)ld.style.display=big?'none':'block';document.getElementById('wz').classList.toggle('res-open',big);if(window.matchMedia&&window.matchMedia('(max-width:560px)').matches){var a=document.querySelector('#wegweiser .wz-head-m')||document.getElementById('wz');if(a){var y=a.getBoundingClientRect().top+window.pageYOffset-78;window.scrollTo({top:y<0?0:y,behavior:'smooth'});}}}
function wzGoal(k){curGoal=k;const d=WZ[k];
  document.getElementById('q2-question').textContent=d.q2;
  document.getElementById('q2-opts').innerHTML=d.subs.map((s,i)=>`<button class="wz-opt" onclick="wzSub(${i})"><span class="oar">→</span><span class="opt-ic">${i+1}</span><span class="opt-txt"><strong>${s.l}</strong><span class="opt-d">${s.d||s.f}</span></span><span class="opt-cue">Auswählen →</span></button>`).join('');
  bindGlass();
  show('wz-q2');
}
function wzSub(i){const d=WZ[curGoal],sub=d.subs[i];lastGoal=curGoal;lastGoalLabel=d.label;lastFocus=sub.f;lastSub=sub.fv||sub.l;lastNgf=sub.ngf||'';curPathKey=curGoal+'|'+sub.l;
  document.getElementById('res-ic').textContent=d.ic;
  document.getElementById('res-title').textContent=sub.title||d.title;
  document.getElementById('res-sub').innerHTML=sub.sub||d.sub;
  document.getElementById('res-focus').textContent='Fokus: '+sub.f;
  var nd=document.querySelector('#wz-res .res-nudge');if(nd){nd.textContent=/^nwg/.test(curGoal)?'Nächster Schritt: Im kostenlosen Erstgespräch klären wir, welcher Weg zu Ihrem Gebäude passt und welche Förderung sich daraus ergibt.':'Nächster Schritt: Im kostenlosen Erstgespräch gehen wir ins Detail und finden den Weg, der sich für Sie wirklich lohnt (z. B. ob ein iSFP sinnvoll ist oder welche Maßnahmen wirklich Sinn machen und welche nicht).';}
  const calc=document.getElementById('res-calc'),fg=document.getElementById('res-foerder');
  const isCalc=!!sub.m;
  if(isCalc){fg.style.display='none';fg.innerHTML='';calc.style.display='block';setupCalc(sub.m);}
  else{calc.style.display='none';fg.style.display='grid';const fd=sub.foerder||d.foerder;fg.innerHTML=fd.map(f=>`<div class="fbox"><div class="pct" data-full="${f.big}">${f.big}</div><div class="lbl">${f.lbl}</div></div>`).join('');document.querySelectorAll('#res-foerder .pct').forEach(countUp);}
  preResStep=isCalc?'wz-cost':'wz-q2';
  if(isCalc){show('wz-cost');}
  else if(wzUnlockedPaths[curPathKey]){show('wz-res');}
  else{show('wz-contact');}
}
function wzBack(){show(preResStep)}
function wzReset(){var g=curGoal;curGoal=null;show(/^nwg/.test(g||'')?'wz-q1n':'wz-q1')}
const NWG_ART=[['Büro / Verwaltung','Büro, Rathaus, Verwaltung'],['Praxis','Arzt-, Zahnarzt-, Therapiepraxis'],['Handel','Laden, Supermarkt, Kaufhaus'],['Hotel / Gastronomie','Hotel, Pension, Restaurant'],['Werkstatt / Halle','Werkstatt, Lager, Produktion'],['Schule / Kita / Sporthalle','Bildung und Sport'],['Vereinsheim / Gemeindehaus','Verein, Kirche, Gemeinde'],['Wohn- und Geschäftshaus','Wohnungen mit Laden oder Büro'],['Sonstiges','anderes Nichtwohngebäude']];
let lastArt='',lastNgf='';
function wzBau(b){if(b==='nwg'){lastArt='';show('wz-qart');}else{lastArt='';show('wz-q1');}}
function wzArt(i){lastArt=NWG_ART[i][0];show('wz-q1n');}
(function(){var o=document.getElementById('art-opts');if(o)o.innerHTML=NWG_ART.map((a,i)=>`<button class="wz-opt" onclick="wzArt(${i})"><span class="opt-txt"><strong>${a[0]}</strong><span class="opt-d">${a[1]}</span></span></button>`).join('');})();
function wzNwg(k){wzGoal(k==='sanieren'?'nwg':k==='beratung'?'nwgb':'nwgn');}
function wzCostNext(){if(wzUnlockedPaths[curPathKey]){show('wz-res');}else{show('wz-contact');}}
function buildFcSummary(){var parts=[];if(lastGoalLabel)parts.push('Ziel: '+lastGoalLabel);if(lastArt&&/^nwg/.test(lastGoal))parts.push('Gebäudeart: '+lastArt);if(lastSub)parts.push('Maßnahme: '+lastSub);else if(lastFocus)parts.push('Fokus: '+lastFocus);if(lastSub&&lastFocus&&lastFocus!==lastSub)parts.push('Auswahl: '+lastFocus);if(lastNgf)parts.push('Fläche: '+lastNgf);var costEl=document.getElementById('calc-cost');if(costEl&&costEl.value.trim())parts.push('Geplante Kosten: '+costEl.value.trim()+' €');var weWrap=document.getElementById('cf-we'),weEl=document.getElementById('calc-we');if(weWrap&&weWrap.style.display!=='none'&&weEl&&weEl.value&&(weEl.value!=='1'||!weEl.readOnly))parts.push((weEl.readOnly?'Wohneinheiten: ':'Nettoraumfläche: ')+weEl.value+(weEl.readOnly?'':' m²'));var out=document.getElementById('calc-out');if(out&&out.textContent.trim())parts.push('Berechnung: '+Array.from(out.querySelectorAll('*')).filter(function(e){return !e.children.length;}).map(function(e){return e.textContent.replace(/\s+/g,' ').trim();}).filter(Boolean).join(' '));return parts.join(' | ');}
(function(){var form=document.getElementById('wzForm');if(!form)return;var status=document.getElementById('wzStatus'),btn=document.getElementById('wzSubmit');form.addEventListener('submit',async function(e){e.preventDefault();if(wzUnlockedPaths[curPathKey]){show('wz-res');return;}var fc=document.getElementById('wz-fc');if(fc)fc.value=buildFcSummary();btn.disabled=true;btn.style.opacity='.6';try{var res=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});if(res.ok){if(window.jmrTrackConversion){window.jmrTrackConversion();}if(window.jmrTrackEvent){window.jmrTrackEvent('generate_lead',{stelle:'foerder_check'});}wzUnlockedPaths[curPathKey]=true;btn.disabled=false;btn.style.opacity='';show('wz-res');}else{if(window.turnstile)turnstile.reset();status.hidden=false;status.className='kf-status err';status.textContent='Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder rufen Sie uns an: 0681 9697198.';btn.disabled=false;btn.style.opacity='';}}catch(err){if(window.turnstile)turnstile.reset();status.hidden=false;status.className='kf-status err';status.textContent='Keine Verbindung. Bitte versuchen Sie es erneut oder rufen Sie uns an: 0681 9697198.';btn.disabled=false;btn.style.opacity='';}});})();
/* Detail-Dropdown initial befüllen */
populateDetail(document.getElementById('vorhaben').value);

/* UTM-/Klick-Parameter: an interne Unterseiten-Links anhängen + als versteckte Felder ins Kontaktformular (erscheint in der Formspree-Mail) */
(function(){
  var keep=new URLSearchParams();
  new URLSearchParams(location.search).forEach(function(v,k){ if(/^(utm_|gclid$|fbclid$|msclkid$|gad_|gbraid$|wbraid$)/i.test(k)) keep.set(k,v); });
  if(keep.toString()){
    // an interne .html-Unterseiten-Links anhängen, damit die Parameter erhalten bleiben
    document.querySelectorAll('a[href]').forEach(function(a){
      try{
        var u=new URL(a.getAttribute('href'), location.href);
        if(u.hostname===location.hostname && /\.html?$/i.test(u.pathname)){
          keep.forEach(function(v,k){ if(!u.searchParams.has(k)) u.searchParams.set(k,v); });
          a.setAttribute('href', u.pathname+u.search+u.hash);
        }
      }catch(e){}
    });
  }
  var form=document.getElementById('kontaktForm');
  if(form){
    function addHidden(n,v){ if(!v)return; var i=document.createElement('input'); i.type='hidden'; i.name=n; i.value=v; form.appendChild(i); }
    keep.forEach(function(v,k){ addHidden(k,v); });
    addHidden('Seite', location.href);
    addHidden('Referrer', document.referrer);
  }
})();

/* GA4-Events für Klicks: klar benannt nach Stelle (feuern nur bei Statistik-Zustimmung über window.jmrTrackEvent) */
(function(){
  // liefert eine lesbare Stelle (Sektion/Bereich), an der der Klick passiert ist
  function stelle(el){
    if(el.closest('nav.nav')) return 'nav';
    if(el.closest('footer')) return 'footer';
    if(el.closest('header.hero')) return 'hero';
    var sec=el.closest('section');
    if(sec&&sec.id) return sec.id.replace(/-/g,'_');
    return 'sonstige';
  }
  document.addEventListener('click',function(e){
    if(!window.jmrTrackEvent)return;
    var el=e.target.closest('a[href^="tel:"],a[href^="mailto:"],a[href$="faq.html"],a.btn,.wz-opt');
    if(!el)return;
    var href=(el.getAttribute&&el.getAttribute('href'))||'';
    var txt=(el.textContent||'').replace(/\s+/g,' ').trim().slice(0,60);
    var loc=stelle(el);
    if(href.indexOf('tel:')===0){var sp=!!(window.jmrIsSmartphone&&window.jmrIsSmartphone());window.jmrTrackEvent('klick_telefon',{stelle:loc,geraet:sp?'smartphone':'andere'});var stC=null;try{stC=JSON.parse(localStorage.getItem('jmr-consent-v2')||'null');}catch(x){}if(sp&&stC&&stC.marketing&&typeof window.gtag==='function'){window.gtag('event','conversion',{'send_to':'AW-18244917669/8rLHCIeUs8gcEKWz7ftD'});}}
    else if(href.indexOf('mailto:')===0){window.jmrTrackEvent('klick_email',{stelle:loc});if(window.jmrAdsConversion){window.jmrAdsConversion('email');}}
    else if(el.classList&&el.classList.contains('wz-opt')){var ot=el.querySelector('strong');window.jmrTrackEvent('foerdercheck_select',{schritt:/wzBau/.test(el.getAttribute('onclick')||'')?'gebaeude':/wzArt/.test(el.getAttribute('onclick')||'')?'gebaeudeart':(/wzGoal|wzNwg/.test(el.getAttribute('onclick')||'')?'ziel':'massnahme'),auswahl:(ot?ot.textContent:txt).trim(),stelle:'startseite'});}
    else if(href.indexOf('faq')===0||/faq\.html$/.test(href)){window.jmrTrackEvent('klick_faq',{stelle:loc});}
    else if(href.indexOf('#kontakt')===0||href.indexOf('/#kontakt')===0||href.indexOf('/erstgespraech')===0){window.jmrTrackEvent('klick_erstgespraech_'+loc,{label:txt});window.jmrTrackEvent('klick_formular_button',{stelle:loc,label:txt});if(window.jmrAdsConversion){window.jmrAdsConversion('formular_button');}}
    else if(href.indexOf('#wegweiser')===0){window.jmrTrackEvent('klick_foerdercheck_'+loc,{label:txt});}
    else{window.jmrTrackEvent('klick_button',{stelle:loc,label:txt,ziel:href});}
  });
})();

/* GA4: Abschnitt gesehen: feuert je Sektion einmal, sobald der Nutzer dort hinscrollt */
(function(){
  if(!('IntersectionObserver' in window))return;
  var seen={};
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting && !seen[en.target.id]){
        seen[en.target.id]=1;
        if(window.jmrTrackEvent){window.jmrTrackEvent('abschnitt_'+en.target.id.replace(/-/g,'_'),{});}
      }
    });
  },{threshold:0,rootMargin:'0px 0px -55% 0px'});
  document.querySelectorAll('section[id]').forEach(function(s){io.observe(s);});
})();

/* Handy: Buttons, die zum Kontakt führen, scrollen direkt zum Formular-Kasten (nicht zur Überschrift darüber) */
(function(){
  document.querySelectorAll('a[href="#kontakt"]').forEach(function(a){
    a.addEventListener('click',function(e){
      if(!window.matchMedia('(max-width:560px)').matches)return;
      var card=document.querySelector('#kontakt .ccard');
      if(!card)return;
      e.preventDefault();
      var y=card.getBoundingClientRect().top+window.scrollY-80;
      window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
    });
  });
})();
;
window.hxMehr=ablaufFromHouse;
(function(){
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NS='http://www.w3.org/2000/svg',XL='http://www.w3.org/1999/xlink';
const ORDER=['dach','fassade','fenster','keller','lueftung','heizung','fbh','pv'];
const IC={
 dach:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12 12 4l9 8"/><path d="M6 10v9h12v-9"/></svg>',
 fassade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="10" height="18" rx="1"/><path d="M15 5h4v14h-4M8 7h4M8 11h4M8 15h4"/></svg>',
 fenster:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 3v18M4 12h16"/></svg>',
 lueftung:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 12c0-3 2-4 4-4M12 12c3 0 4 2 4 4M12 12c0 3-2 4-4 4M12 12c-3 0-4-2-4-4"/></svg>',
 fbh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19h18"/><path d="M5 16c2-2 3 2 5 0s3 2 5 0 3 2 5 0"/><path d="M8 11c0-2 1-2 1-4M12 11c0-2 1-2 1-4M16 11c0-2 1-2 1-4"/></svg>',
 keller:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h18"/><path d="M3 12h18" stroke-dasharray="2 2"/><path d="M5 12v8h14v-8"/></svg>',
 heizung:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="12" rx="2"/><circle cx="9" cy="13" r="3"/><path d="M15 11h3M15 14h3"/></svg>',
 pv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18 7 8h13l-3 10z"/><path d="M5.5 13h13M12 8l-2 10"/><path d="M9 3v2M4 5l1.5 1.5"/></svg>'
};
const D={
 dach:{name:'Dach dämmen',teaser:'Warme Luft steigt nach oben',tag:'Dach & oberste Geschossdecke',title:'Dach dämmen',w:.9,hot:[300,148],box:[205,40,390,300],
  u:'Warme Luft steigt nach oben. Über ein ungedämmtes Dach oder eine ungedämmte oberste Geschossdecke geht deshalb viel Wärme verloren.',
  s:'Dämmung zwischen den Sparren und eine luftdichte Ebene halten die Wärme im Haus. Wird der Dachboden nicht bewohnt, reicht oft die günstigere Dämmung der obersten Geschossdecke.',
  check:['Ist der Dachraum bewohnt oder nur Abstellfläche?','Zustand von Dachhaut, Sparren und Luftdichtheit','Gilt nach einem Hauskauf die Pflicht, die oberste Geschossdecke zu dämmen?'],
  f:'BAFA-Zuschuss 15 %, mit Sanierungsfahrplan bis 20 %.'},
 fassade:{name:'Fassade dämmen',teaser:'Die größte Fläche der Hülle',tag:'Außenwände',title:'Fassade dämmen',w:1.2,hot:[270,372],box:[200,190,240,160],
  u:'Außenwände sind die größte Fläche der Gebäudehülle. Ohne Dämmung kühlen sie innen stark ab. Das kostet Heizenergie und kann an kalten Ecken Schimmel begünstigen.',
  s:'Eine Dämmung von außen senkt den Wärmeverlust deutlich. Die Wände fühlen sich innen wärmer an. Das Mauerwerk ist vor Witterung geschützt.',
  check:['Lohnt sich die Fassade jetzt oder erst, wenn ohnehin Putz oder Gerüst anstehen?','Wie Fenster und Dämmung zusammen geplant werden','Feuchte und Zustand des Mauerwerks'],
  f:'BAFA-Zuschuss 15 %, mit Sanierungsfahrplan bis 20 %.'},
 fenster:{name:'Fenster erneuern',teaser:'Wärmeverlust und Zugluft',tag:'Fenster & Außentüren',title:'Fenster erneuern',w:.7,hot:[530,239],box:[440,172,170,135],
  u:'Alte Fenster verlieren deutlich mehr Wärme als die Wand daneben. Durch undichte Fugen zieht es außerdem.',
  s:'Neue Fenster mit Dreifachverglasung werden luftdicht eingebaut und an die Dämmung angeschlossen. Das hält Wärme drinnen und Lärm draußen.',
  check:['Reihenfolge: zuerst Fenster oder zuerst Fassade?','Luftdichter Einbau ohne Wärmebrücken','Lüftungskonzept, damit keine Feuchte entsteht'],
  f:'BAFA-Zuschuss 15 %, mit Sanierungsfahrplan bis 20 %.'},
 keller:{name:'Kellerdecke dämmen',teaser:'Oft ein guter erster Schritt',tag:'Kellerdecke',title:'Kellerdecke dämmen',w:.4,hot:[440,393],box:[278,350,250,150],
  u:'Über eine ungedämmte Kellerdecke kühlt der Fußboden im Erdgeschoss aus.',
  s:'Dämmplatten unter der Kellerdecke sind oft schnell angebracht und gehören zu den günstigeren Maßnahmen. Der Boden darüber wird spürbar wärmer.',
  check:['Raumhöhe im Keller und Leitungen an der Decke','Ob die Kellerdecke ein guter erster Schritt ist','Feuchte im Keller'],
  f:'BAFA-Zuschuss 15 %, mit Sanierungsfahrplan bis 20 %.'},
 lueftung:{name:'Lüftung',teaser:'Frische Luft, die Wärme bleibt',tag:'Lüftung',title:'Lüftung mit Wärmerückgewinnung',w:.35,hot:[270,209],box:[208,186,186,92],
  u:'Gelüftet wird nur über die Fenster. Nach einer Sanierung ist die Gebäudehülle dichter, ohne Lüftungskonzept steigt dann die Luftfeuchte. An kalten Stellen kann Schimmel entstehen.',
  s:'Dezentrale Lüftungsgeräte mit Wärmerückgewinnung sitzen in der Außenwand. Sie tauschen verbrauchte gegen frische Luft und halten dabei einen Großteil der Wärme im Haus.',
  check:['Lüftungskonzept: Reicht Lüften über die Fenster noch aus?','Wo die Geräte in der Außenwand Platz finden','Schallschutz und Filterwechsel'],
  f:'BAFA-Zuschuss 15 %, mit Sanierungsfahrplan bis 20 %.'},
 heizung:{name:'Wärmepumpe',teaser:'Womit Sie künftig heizen',tag:'Heizung',title:'Heizung erneuern',w:1.4,hot:[312,446],box:[148,330,400,172],
  u:'Eine alte Öl- oder Gasheizung verbrennt fossile Brennstoffe. Der CO₂-Preis macht sie zusätzlich teurer.',
  s:'Eine Wärmepumpe nutzt Umweltwärme. Sie arbeitet am besten, wenn das Haus mit niedrigen Vorlauftemperaturen warm wird. Ein Pufferspeicher gleicht Schwankungen aus.',
  check:['Heizlast: Wie viel Leistung braucht das Haus wirklich?','Reichen die vorhandenen Heizkörper für eine Wärmepumpe?','Welche Boni Ihnen bei der Förderung zustehen'],
  f:'KfW-Zuschuss: 30 % Grundförderung, mit Boni bis 70 %, bei geringerem Einkommen bis 80 %.'},
 fbh:{name:'Fußbodenheizung',teaser:'Wärme über die ganze Fläche',tag:'Wärmeverteilung',title:'Fußbodenheizung',w:.25,hot:[480,287],box:[282,240,240,160],
  u:'Heizkörper geben die Wärme an wenigen Stellen ab und brauchen dafür eine höhere Vorlauftemperatur.',
  s:'Eine Fußbodenheizung verteilt die Wärme über die ganze Fläche und kommt mit niedrigen Vorlauftemperaturen aus. Das passt gut zu einer Wärmepumpe.',
  check:['Aufbauhöhe und Estrich: Ist eine Fußbodenheizung im Bestand machbar?','Reichen eventuell größere Heizkörper?','Abstimmung mit dem Heizungstausch'],
  f:'Im Zusammenhang mit dem Heizungstausch zählt eine Flächenheizung zu den förderfähigen Kosten. Auch als Heizungsoptimierung ist sie förderfähig.'},
 pv:{name:'Photovoltaik',teaser:'Strom vom eigenen Dach',tag:'Photovoltaik',title:'Solarstrom nutzen',w:.4,hot:[490,122],box:[390,56,300,270],
  u:'Die Dachfläche bleibt ungenutzt. Strom für den Haushalt und eine spätere Wärmepumpe kommt vollständig aus dem Netz.',
  s:'Eine Photovoltaikanlage erzeugt Strom auf dem eigenen Dach. Zusammen mit einer Wärmepumpe lässt sich ein Teil des Heizstroms selbst erzeugen.',
  check:['Ausrichtung, Neigung und Verschattung der Dachfläche','Passt die Anlage zum Verbrauch, auch mit Wärmepumpe?','Abstimmung mit einer anstehenden Dachsanierung'],
  f:'Welche Finanzierung für die Anlage in Frage kommt, besprechen wir im Erstgespräch.'}
};
const LBL={
 dach:{fs:7,u:[['Dachziegel',300,141,252,116,'end'],['Sparren ohne Dämmung',450,114,450,146,'middle'],['Warme Luft entweicht nach oben',null,null,466,72,'start']],
       s:[['Dachziegel',300,141,252,116,'end'],['Zwischensparrendämmung',450,114,450,146,'middle'],['Luftdichte Ebene',360,116,360,166,'middle']]},
 fassade:{fs:4.6,u:[['Außenputz',260.4,268,322,264,'start'],['Mauerwerk ohne Dämmung',270,281,322,280,'start'],['Kalte Wandoberfläche innen',281,307,322,308,'start']],
       s:[['Wärmedämmung außen (WDVS)',253,268,322,264,'start'],['Mauerwerk',270,281,322,280,'start'],['Wärmere Wandoberfläche innen',281,307,322,308,'start']]},
 fenster:{fs:3.6,u:[['Alter Holzrahmen',529,219,502,222,'end'],['Zweifachverglasung',530,240,502,232,'end'],['Undichte Fugen, Zugluft',525,261,502,256,'end']],
       s:[['Neuer Rahmen',532,219,502,222,'end'],['Dreifachverglasung',532,240,502,232,'end'],['Luftdicht eingebaut',526,261,502,256,'end']]},
 keller:{fs:5,u:[['Kellerdecke ohne Dämmung',400,399,400,421,'middle'],['Kalter Fußboden',335,387,318,357,'start']],
       s:[['Dämmung unter der Kellerdecke',400,404,400,423,'middle'],['Wärmerer Fußboden',335,387,318,357,'start']]},
 heizung:{fs:7,u:[['Ölkessel',311,468,311,492,'middle'],['Öltank',420,468,420,492,'middle'],['Abgas über den Schornstein',358,340,366,342,'start']],
       s:[['Wärmepumpe',184,354,184,345,'middle'],['Pufferspeicher',312,468,312,492,'middle'],['Leitung zum Speicher',236,430,236,448,'middle']]},
 lueftung:{fs:3.2,u:[['Lüften nur über das Fenster',270,240,300,236,'start']],
       s:[['Lüftungsgerät über dem Fenster',281,209,300,222,'start'],['Wärmetauscher: Frischluft wird vorgewärmt',270,209,300,233,'start']]},
 fbh:{fs:5,u:[['Heizkörper',307,275,330,256,'start']],
       s:[['Heizrohre im Estrich',430,287,430,266,'middle']]},
 pv:{fs:7,u:[['Ungenutzte Dachfläche',500,132,588,190,'start']],
       s:[['Photovoltaik-Module',500,128,588,190,'start'],['Solarstrom ins Haus',517,236,510,238,'end']]}
};
const svg=document.getElementById('hxSvg'),root=document.getElementById('hx');
const PICK=root.dataset.auswahl!=='aus',MEHR=root.dataset.mehr||'',MEHRT=root.dataset.mehrText||'Mehr dazu ›';
// Photovoltaik: im Haus sichtbar, aber ohne Nahansicht und ohne Erklärung (keine Förderung)
const ZO=ORDER.filter(k=>k!=='pv');
const cL=document.getElementById('clipLR'),cR=document.getElementById('clipRR');
const divLine=document.getElementById('divLine'),divGrip=document.getElementById('divGrip'),divHit=document.getElementById('divHit'),divider=document.getElementById('divider');
const lL=document.getElementById('lblL'),lR=document.getElementById('lblR');
if(!PICK){lL.textContent='UNSANIERT';lR.textContent='SANIERT';}
const EDGE=22; // Abstand des Griffs zum Bildrand (Einheiten)
function lim(){const f=FULL();return [f[0]+EDGE,f[0]+f[2]-EDGE];}
let split=400,cur=null,san=false,vbRAF=null,wipeRAF=null,swayTok=0;
const sel=Object.fromEntries(ORDER.map(k=>[k,true]));

/* ---------- Urzustand rechts als Kopie (für nicht gewählte Maßnahmen) ---------- */
ORDER.concat(['rad']).forEach(k=>{const src=document.getElementById('u-'+k);if(!src)return;const c=src.cloneNode(true);c.removeAttribute('id');c.setAttribute('class','ru');c.dataset.k=k;document.getElementById('ruHost').appendChild(c);});
/* ---------- Zusammensetzung rechts ---------- */
function compose(){
  ORDER.forEach(k=>{const on=sel[k]||cur===k;
    document.querySelectorAll(`#layerR .ru[data-k="${k}"]`).forEach(e=>e.style.display=on?'none':'');
    document.querySelectorAll(`#layerR .rs[data-k="${k}"]`).forEach(e=>e.style.display=on?'':'none');
  });
  const fbh=sel.fbh||cur==='fbh';
  const pvhp=(sel.pv||cur==='pv')&&(sel.heizung||cur==='heizung');
  document.querySelectorAll('#layerR .rs[data-k="pvhp"]').forEach(e=>e.style.display=pvhp?'':'none');
  document.querySelectorAll('#layerR .ru[data-k="rad"]').forEach(e=>e.style.display=fbh?'none':'');
  document.querySelectorAll('#layerR .rs[data-k="fbh"]').forEach(e=>e.style.display=fbh?'':'none');
  // Energieklassen: G (Index 7) minus Summe der gewählten Maßnahmen, alle zusammen ≈ B
  const red=ORDER.reduce((a,k)=>a+(sel[k]?D[k].w:0),0), idx=7-red;
  if(!document.getElementById('mkV'))return;
  document.getElementById('mkV').style.left='86%';
  document.getElementById('mkN').style.left=(86-red/ORDER.reduce((a,k)=>a+D[k].w,0)*74)+'%';
}
/* ---------- Liste ---------- */
const SHORT={dach:'Dach',fassade:'Fassade',fenster:'Fenster',keller:'Kellerdecke',lueftung:'Lüftung',heizung:'Wärmepumpe',fbh:'Fußbodenheizung',pv:'Photovoltaik'};
function renderList(){if(!document.getElementById('chips'))return;document.getElementById('chips').innerHTML=ORDER.map(k=>`<button type="button" class="cp" data-k="${k}" aria-pressed="${sel[k]}"><span class="ci">${IC[k]}</span>${SHORT[k]}</button>`).join('');
  document.querySelectorAll('#chips .cp').forEach(b=>b.addEventListener('click',()=>toggle(b.dataset.k)));renderEm();}
function renderEm(){const m=document.getElementById('mzEm');m.innerHTML=emitSeg();m.classList.toggle('on',sel.heizung);bindSeg(m);}
function emitSeg(){return '';}
function bindSeg(scope){scope.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();setEmit(b.dataset.e);}));}
function setEmit(e){emit=e;if(!sel.heizung)toggle('heizung',true);compose();buildLod();
  document.querySelectorAll('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.e===emit));
  if(cur)renderDetail(true);}
function toggle(k,val){sel[k]=val===undefined?!sel[k]:val;compose();if(k==='fbh'||k==='pv')buildLod();
  const cp=document.querySelector(`#chips .cp[data-k="${k}"]`);if(cp)cp.setAttribute('aria-pressed',sel[k]);renderEm();
  if(cur===k)renderDetail();
  // kurz zeigen, was sich geändert hat: Regler ein Stück nach links, falls er ganz rechts steht
  {const [a,b]=lim();if(!cur&&split>b-80){mark();animSplit(400);}}
}

/* ---------- Hotspots ---------- */
(function(){const host=document.getElementById('hots');
  host.innerHTML=ZO.map(k=>{const [x,y]=D[k].hot,lbl=D[k].name,w=lbl.length*5.6+18,right=x>560;
    return `<g class="hot" data-k="${k}" tabindex="0" role="button" aria-label="${lbl} ansehen" transform="translate(${x} ${y})"><circle class="pulse" r="10"/><circle class="dot" r="10"/><path class="plus" d="M-4 0 H4 M0 -4 V4"/><g class="tip" transform="translate(${right?-w-14:14} -25)"><rect width="${w}" height="17" rx="8.5"/><text x="${w/2}" y="11.6" text-anchor="middle">${lbl}</text></g></g>`;}).join('');
  host.querySelectorAll('.hot').forEach(h=>{h.addEventListener('click',e=>{e.stopPropagation();pick(h.dataset.k);});
    h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(h.dataset.k);}});});
})();

/* ---------- Beschriftungen ---------- */
function buildLod(){
  document.getElementById('lodL').innerHTML='';document.getElementById('lodR').innerHTML='';
  LBL.heizung.s=LBL.heizung.s.slice(0,3).concat([sel.fbh?['Fußbodenheizung',440,385,440,368,'middle']:['Heizkörper',493,373,476,352,'end']],sel.pv?[['Wechselrichter',488,434,488,454,'middle']]:[]);
    const mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e;};
  [['u','lodL'],['s','lodR']].forEach(([st,id])=>{const host=document.getElementById(id);
    Object.keys(LBL).forEach(k=>{const L=LBL[k],fs=L.fs,g=mk('g',{class:'lod lod-'+k}),inner=mk('g',{class:st,'font-size':fs}),lbl=mk('g',{class:'lbl'}),num=mk('g',{class:'num'});
      inner.appendChild(lbl);inner.appendChild(num);g.appendChild(inner);host.appendChild(g); // vorher einhängen, damit die Textbreite messbar ist
      L[st].forEach((it,i)=>{const [t,tx,ty,lx,ly,an]=it;
        // Beschriftung als Etikett: Text in weißem Feld, Hinweislinie mit Knick, Punkt am Bauteil
        const te=mk('text',{x:lx,y:ly,'text-anchor':an});te.textContent=t;lbl.appendChild(te);
        const tl=Math.max(te.getComputedTextLength()||0,t.length*fs*.5),px=fs*.8,h=fs*2,w=tl+2*px;
        const rx0=an==='start'?lx-px:an==='end'?lx-tl-px:lx-tl/2-px,ry0=ly-fs*1.36;
        lbl.insertBefore(mk('rect',{x:rx0,y:ry0,width:w,height:h,rx:h/2,class:'pill','stroke-width':fs*.08}),te);
        if(tx!==null){let sx,sy,d;const cy=ry0+h/2;
          if(an==='middle'){sx=lx;sy=ty<ly?ry0:ry0+h;d=`M${sx} ${sy} L${tx} ${ty}`;}
          else{const left=tx<rx0;sx=left?rx0:rx0+w;sy=cy;const kx=sx+(left?-1:1)*fs*1.1;d=`M${sx} ${sy} H${kx} L${tx} ${ty}`;}
          lbl.insertBefore(mk('path',{d,class:'lead','stroke-width':fs*.09}),lbl.firstChild);
          lbl.appendChild(mk('circle',{cx:tx,cy:ty,r:fs*.34,class:'tgt','stroke-width':fs*.13}));}
        const nx=tx!==null?tx:lx,ny=tx!==null?ty:ly-fs*.4,ng=mk('g',{class:'nb'});ng.appendChild(mk('circle',{cx:nx,cy:ny,r:fs}));
        const nt=mk('text',{x:nx,y:ny,'text-anchor':'middle','dominant-baseline':'central'});nt.textContent=i+1;ng.appendChild(nt);num.appendChild(ng);});
      });});
  if(cur){const b=svg.viewBox.baseVal;sizeBadges(b.width);}
}
buildLod();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>buildLod());
function sizeBadges(vbw){const px=svg.getBoundingClientRect().width/vbw,r=11/px;
  document.querySelectorAll('.lod .nb').forEach(g=>{g.querySelector('circle').setAttribute('r',r);g.querySelector('text').setAttribute('font-size',r*1.15);});}

/* ---------- Ansicht ---------- */
const FULL_D=[-10,40,820,448],FULL_M=[150,40,500,504];
const FULL=()=>innerWidth<=600?FULL_M:FULL_D;
function fit(b){const f=FULL(),A=f[2]/f[3],r=innerWidth>600?.66:1;let [x,y,w,h]=b;const W=Math.max(w/r,h*A),H=W/A,cx=x+w/2,cy=y+h/2;return [cx-r*W/2,cy-H/2,W,H];}
function applyFull(){const f=FULL();svg.style.setProperty('--ar',f[2]/f[3]);
  lL.setAttribute('x',f[0]+16);lL.setAttribute('y',f[1]+26);lR.setAttribute('x',f[0]+f[2]-24);lR.setAttribute('y',f[1]+26);
  if(!cur)svg.setAttribute('viewBox',f.join(' '));}
// Zoomfahrt: Maßstab logarithmisch, Mittelpunkt so, dass ein Zoom wie um einen festen Punkt wirkt.
// Bei langen Wegen auf ähnlicher Zoomstufe kurz etwas herauszoomen. Wird eine Fahrt unterbrochen,
// geht die neue ohne erneutes Anfahren weiter (kein Ruckeln beim schnellen Weiterklicken).
let vbBusy=false;
// Handy: Zoomfahrt als CSS-Transform (läuft auf der Grafikkarte), danach wird der viewBox gesetzt und scharf gerechnet
const MOB=()=>innerWidth<=600;
function animVBcss(to,done){
  if(svg._end)svg._end();
  const b=svg.viewBox.baseVal,from=[b.x,b.y,b.width,b.height],Wpx=svg.clientWidth;
  if(RM||!Wpx){svg.setAttribute('viewBox',to.join(' '));done&&done();return;}
  const tf=(a,z)=>{const k=Wpx/a[2],sc=a[2]/z[2];return `translate(${-(z[0]-a[0])*k*sc}px,${-(z[1]-a[1])*k*sc}px) scale(${sc})`;};
  const zin=to[2]<=from[2];
  svg.classList.add('moving');svg.style.transformOrigin='0 0';svg.style.transition='none';
  if(zin){svg.style.transform='none';}else{svg.setAttribute('viewBox',to.join(' '));svg.style.transform=tf(to,from);}
  void svg.getBoundingClientRect();
  svg.style.transition='transform .72s cubic-bezier(.65,0,.35,1)';
  svg.style.transform=zin?tf(from,to):'none';
  let fertig=false;const end=e=>{if(e&&e.type==='transitionend'&&(e.target!==svg||e.propertyName!=='transform'))return;if(fertig)return;fertig=true;clearTimeout(svg._tm);svg.removeEventListener('transitionend',end);svg._end=null;
    svg.style.transition='none';svg.setAttribute('viewBox',to.join(' '));svg.style.transform='';svg.classList.remove('moving');done&&done();};
  svg._end=end;svg.addEventListener('transitionend',end);svg._tm=setTimeout(end,900);}
function animVB(to,done){if(MOB())return animVBcss(to,done);const b=svg.viewBox.baseVal,from=[b.x,b.y,b.width,b.height];
  cancelAnimationFrame(vbRAF);
  if(RM){svg.setAttribute('viewBox',to.join(' '));done&&done();return;}
  const inter=vbBusy;vbBusy=true;svg.classList.add('moving');
  const lw=Math.log(to[2]/from[2]),lh=Math.log(to[3]/from[3]),geo=Math.abs(lw)>.18;
  const c0=[from[0]+from[2]/2,from[1]+from[3]/2],c1=[to[0]+to[2]/2,to[1]+to[3]/2];
  const dist=Math.hypot(c1[0]-c0[0],c1[1]-c0[1]),hop=geo?0:Math.min(.28,dist/Math.max(from[2],to[2])*.35);
  const dur=inter?720:Math.round(780+Math.min(260,Math.abs(lw)*220)),t0=performance.now();
  (function tick(t){let p=Math.min(1,(t-t0)/dur);
    p=inter?1-Math.pow(1-p,3):(p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2);
    const k=1+hop*Math.sin(Math.PI*p);
    const w=from[2]*Math.exp(lw*p),h=from[3]*Math.exp(lh*p);
    const q=geo?(from[2]-w)/(from[2]-to[2]):p;
    const cx=c0[0]+(c1[0]-c0[0])*q,cy=c0[1]+(c1[1]-c0[1])*q,W=w*k,H=h*k;
    svg.setAttribute('viewBox',`${cx-W/2} ${cy-H/2} ${W} ${H}`);
    if(p<1)vbRAF=requestAnimationFrame(tick);else{svg.setAttribute('viewBox',to.join(' '));vbBusy=false;svg.classList.remove('moving');done&&done();}})(t0);}

/* ---------- Regler ---------- */
function setClip(x){cL.setAttribute('width',x+200);cR.setAttribute('x',x);cR.setAttribute('width',1000-x);divLine.setAttribute('x1',x);divLine.setAttribute('x2',x);divHit.setAttribute('x',x-16);divGrip.setAttribute('transform',`translate(${x} 300)`);}
function setSplit(x){const [a,b]=lim();split=Math.max(a,Math.min(b,x));setClip(split);
  lL.style.opacity=split<300?0:1;lR.style.opacity=split>520?0:1;
  {const [a,b]=lim();divider.setAttribute('aria-valuenow',Math.round((split-a)/(b-a)*100));}}
function full(s){if(s){cL.setAttribute('width',0);cR.setAttribute('x',-200);cR.setAttribute('width',1200);}else{cL.setAttribute('width',1200);cR.setAttribute('x',1200);cR.setAttribute('width',0);}}
function toX(cx){const r=svg.getBoundingClientRect(),b=svg.viewBox.baseVal;return b.x+(cx-r.left)/r.width*b.width;}
let drag=false,touched=false,pend=null,moved=false,downX=0;function mark(){touched=true;swayTok++;cancelAnimationFrame(animRAF);}
let animRAF=null;
function queue(x){pend=x;if(!queue.r)queue.r=requestAnimationFrame(()=>{queue.r=null;if(pend!==null)setSplit(pend);pend=null;});}
let downY=0,tapOnly=false;
svg.addEventListener('pointerdown',e=>{
  if(cur||e.button>0||e.target.closest('.hot'))return;
  mark();moved=false;downX=e.clientX;downY=e.clientY;
  const near=e.target.closest('.divider')||Math.abs(toX(e.clientX)-split)<30;
  // Touch: nur am Griff ziehen, sonst Tippen = hinspringen (damit Scrollen nicht den Regler verschiebt)
  tapOnly=(e.pointerType==='touch'&&!near);
  if(tapOnly)return;
  drag=true;try{svg.setPointerCapture(e.pointerId);}catch(_){}
  if(near)queue(toX(e.clientX));else animSplit(toX(e.clientX));
});
svg.addEventListener('pointermove',e=>{if(!drag)return;if(Math.abs(e.clientX-downX)>3){moved=true;cancelAnimationFrame(animRAF);}if(moved)queue(toX(e.clientX));});
function endDrag(e){
  if(tapOnly){tapOnly=false;if(Math.abs(e.clientX-downX)<8&&Math.abs(e.clientY-downY)<8)animSplit(toX(e.clientX));return;}
  if(!drag)return;drag=false;try{svg.releasePointerCapture(e.pointerId);}catch(_){}}
svg.addEventListener('pointerup',endDrag);svg.addEventListener('pointercancel',e=>{tapOnly=false;drag=false;});svg.addEventListener('lostpointercapture',()=>{drag=false;});
divider.addEventListener('keydown',e=>{if(cur)return;if(e.key==='ArrowLeft'){mark();setSplit(split-20);e.preventDefault();}if(e.key==='ArrowRight'){mark();setSplit(split+20);e.preventDefault();}});
svg.addEventListener('click',e=>{if(cur&&!e.target.closest('.hot'))reset();});
function animSplit(to){cancelAnimationFrame(animRAF);if(RM){setSplit(to);return;}const from=split,t0=performance.now();(function t(n){let p=Math.min(1,(n-t0)/380);p=1-Math.pow(1-p,3);setSplit(from+(to-from)*p);if(p<1)animRAF=requestAnimationFrame(t);})(t0);}
// Regler pendelt zweimal sanft hin und her: beim ersten Sichtkontakt und nach jedem Zurück aus der Nahansicht
function sway(){if(RM)return;const tok=++swayTok,c=400;let t0=null;
  function tick(t){if(tok!==swayTok||cur)return;if(t0===null)t0=t;const d=t-t0;if(svg.classList.contains('ruhig')){animRAF=requestAnimationFrame(tick);return;}setSplit(c+16*Math.sin(d/4200*Math.PI*2));animRAF=requestAnimationFrame(tick);}
  animRAF=requestAnimationFrame(tick);}
{const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){if(!touched)sway();io.disconnect();}},{threshold:.4});io.observe(svg);}

/* ---------- Zoom & Detail ---------- */
// Regler gleitet zur Seite statt zu springen (Hineinzoomen: ganz saniert, Zurück: wieder zur alten Stelle)
function slideClip(a,z,dur,done){cancelAnimationFrame(wipeRAF);cancelAnimationFrame(animRAF);
  if(RM){done&&done();return;}const t0=performance.now();svg.classList.add('gleit');
  (function t(n){let p=Math.min(1,(n-t0)/dur);p=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;setClip(a+(z-a)*p);
    if(p<1)wipeRAF=requestAnimationFrame(t);else{svg.classList.remove('gleit');done&&done();}})(t0);}
function wipe(s){const b=svg.viewBox.baseVal;if(RM){full(s);return;}cancelAnimationFrame(wipeRAF);svg.classList.remove('gleit');
  const a=s?b.x+b.width+4:b.x-4,z=s?b.x-4:b.x+b.width+4,t0=performance.now();svg.classList.add('wiping');
  (function t(n){let p=Math.min(1,(n-t0)/650);p=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;setClip(a+(z-a)*p);if(p<1)wipeRAF=requestAnimationFrame(t);else{svg.classList.remove('wiping');full(s);}})(t0);}
function setState(s,animate){san=s;compose();if(animate)wipe(s);else full(s);
  document.getElementById('togU').classList.toggle('on',!s);document.getElementById('togS').classList.toggle('on',s);document.getElementById('hxTog').classList.toggle('san',s);}
document.getElementById('togU').addEventListener('click',e=>{e.stopPropagation();if(san){setState(false,true);renderDetail(true);}});
document.getElementById('togS').addEventListener('click',e=>{e.stopPropagation();if(!san){if(cur&&!sel[cur])toggle(cur,true);setState(true,true);renderDetail(true);}});
function pick(k){mark();const first=!cur;cur=k;
  svg.classList.add('zoomed');ORDER.forEach(o=>svg.classList.remove('z-'+o));svg.classList.add('z-'+k);root.classList.add('zoomed');
  if(first&&!RM){san=true;compose();
    document.getElementById('togU').classList.remove('on');document.getElementById('togS').classList.add('on');document.getElementById('hxTog').classList.add('san');
    if(MOB()){slideClip(split,FULL()[0]-10,320,()=>{if(cur===k){full(true);const tv=fit(D[k].box);animVB(tv);sizeBadges(tv[2]);}});}
    else slideClip(split,FULL()[0]-10,620,()=>{if(cur)full(true);});}
  else setState(true,false);
  if(!(first&&!RM&&MOB())){const tv=fit(D[k].box);animVB(tv);sizeBadges(tv[2]);}
  renderDetail();
  if(MOB()&&first){const hd=document.getElementById('nav'),hh=hd?hd.getBoundingClientRect().height:64;
    const top=root.getBoundingClientRect().top+scrollY-hh-8;scrollTo({top,behavior:RM?'auto':'smooth'});}
}
function renderDetail(soft){const k=cur,d=D[k],i=ZO.indexOf(k);
  const txt=san?d.s:d.u;
  const body=document.getElementById('cdBody'),h0=body.offsetHeight;
  body.innerHTML=`<h3>${d.title}</h3>${k==='heizung'?emitSeg():''}
    <p class="txt">${txt}</p>
    <div class="fb"><div class="h">Förderung</div><p>${d.f}</p></div>
    <div class="cta"><a class="btn btn-green" href="#kontakt">Erstgespräch anfragen</a>${MEHR?`<a class="more" href="${MEHR}">${MEHRT}</a>`:''}</div>
    ${k==='pv'?'':'<p class="note">Ohne Gewähr, Stand Oktober 2026.</p>'}`;
  if(!soft){body.classList.remove('swap');void body.offsetWidth;body.classList.add('swap');}
  // Höhe der Karte gleitet statt zu springen
  body.style.height='';
  if(!RM&&h0&&innerWidth>600){const h1=body.offsetHeight;body.style.height=h0+'px';void body.offsetHeight;body.style.height=h1+'px';
    clearTimeout(body._t);body._t=setTimeout(()=>{body.style.height='';},420);}
  bindSeg(body);
  document.getElementById('cdCnt').textContent=`${i+1} / ${ZO.length}`;
  document.getElementById('cdPrev').onclick=()=>pick(ZO[(i+ZO.length-1)%ZO.length]);
  document.getElementById('cdNext').onclick=()=>pick(ZO[(i+1)%ZO.length]);
  // Sprungmarke auf der Seite (z. B. Ablauf): Hook der Startseite nutzen, falls vorhanden
  const mo=body.querySelector('.more');if(mo&&MEHR.charAt(0)==='#'&&typeof window.hxMehr==='function'){mo.onclick=e=>{e.preventDefault();reset();window.hxMehr(k);};}
}
function reset(){if(!cur)return;cur=null;san=false;compose();
  svg.classList.remove('zoomed');ORDER.forEach(o=>svg.classList.remove('z-'+o));root.classList.remove('zoomed');
  const back=400;
  if(RM){animVB(FULL());setSplit(back);}
  else if(MOB()){animVB(FULL(),()=>{if(cur)return;const b=svg.viewBox.baseVal;slideClip(b.x-10,back,520,()=>{if(!cur){setSplit(back);sway();}});});}
  else{animVB(FULL());const b=svg.viewBox.baseVal;slideClip(b.x-10,back,820,()=>{if(!cur){setSplit(back);sway();}});}
  renderList();}
document.getElementById('hxBack').addEventListener('click',reset);
document.getElementById('cdX').addEventListener('click',reset);
document.addEventListener('keydown',e=>{if(e.key==='Escape')reset();});

let lastW=innerWidth;applyFull();addEventListener('resize',()=>{if(innerWidth===lastW)return;lastW=innerWidth;applyFull();if(cur){const tv=fit(D[cur].box);svg.setAttribute('viewBox',tv.join(' '));sizeBadges(tv[2]);}});
renderList();compose();setSplit(400);
new IntersectionObserver(es=>svg.classList.toggle('ruhig',!es[0].isIntersecting)).observe(svg);
})();
