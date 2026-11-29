/* ---------- pilot: vstávání ze židle v 5 fázích ---------- */
const PILOT={...EX.s_sit,id:'s_sit_pilot',base:{k1:[166,227],k2:[163,227]},seg:[1.1,.8,1,.9,1.4,1.3,.9],
  fr:[{x:122,y:186,t:174,hd:178,ua1:55,fa1:75,ua2:52,fa2:72},
      {x:125,y:185,t:142,hd:152,ua1:85,fa1:88,ua2:82,fa2:86},
      {x:137,y:176,t:134,hd:146,ua1:92,fa1:92,ua2:90,fa2:90},
      {x:152,y:158,t:160,hd:168,ua1:60,fa1:64,ua2:58,fa2:62},
      {x:161,y:148,t:180,hd:180,ua1:6,fa1:10,ua2:-4,fa2:2},
      {x:161,y:148,t:180,hd:180,ua1:6,fa1:10,ua2:-4,fa2:2},
      {x:134,y:178,t:140,hd:150,ua1:84,fa1:86,ua2:82,fa2:84}]};
PILOT._fr=PILOT.fr.map(f=>({...BASE,...PILOT.base,...f}));
const PHASES=['1 · Sed na židli','2 · Předklon trupu','3 · Přenos váhy','4 · Vztyk','5 · Ustálení','5 · Ustálení','Pomalé dosednutí'];
const FIGS2=[];let speed=1,paused=false,last=performance.now(),clock=0;
function loop2(now){const dt=(now-last)/1000;last=now;if(!paused)clock+=dt*speed;
  for(const f of FIGS2){(f.old?drawFig:drawAvatar)(f.R,clock)}
  const tot=PILOT.seg.reduce((a,b)=>a+b,0);let t=clock%tot,i=0;while(i<PILOT.seg.length-1&&t>=PILOT.seg[i]){t-=PILOT.seg[i];i++}
  document.getElementById('phase').textContent=curP===PILOT?PHASES[i]:'';document.getElementById('phase').style.display=curP===PILOT?'':'none';requestAnimationFrame(loop2)}
FIGS2.push({R:mkAvatar(document.getElementById('pilot'),PILOT)});
FIGS2.push({R:mkFig(document.getElementById('pilotOld'),PILOT),old:1});
/* přepínač pilotů: židle + cviky na páteř (deformace trupu) */
const PILOTS=[['Vstávání ze židle',PILOT],['Kočka a kráva',EX.m_catcow],['Rolování páteře',EX.m_roll],['Mostík',EX.s_bridge]];let curP=PILOT;
const sel=document.createElement('div');sel.className='ctl';sel.style.marginTop='0';
PILOTS.forEach(([n,e],i)=>{const b=document.createElement('button');b.textContent=n;if(i)b.style.opacity=.55;b.onclick=()=>{curP=e;clock=0;
  [...sel.children].forEach(x=>x.style.opacity=.55);b.style.opacity=1;
  const s1=document.getElementById('pilot'),s2=document.getElementById('pilotOld');s1.parentNode.className='pane g-'+e.day;s2.parentNode.className='pane small g-'+e.day;
  FIGS2[0].R=mkAvatar(s1,e);FIGS2[1].R=mkFig(s2,e);document.getElementById('h2p').textContent='Pilot: '+n.toLowerCase()};sel.appendChild(b)});
document.querySelector('.pilot').before(sel);
const POSES=[['Stoj na jedné noze',EX.s_bal,0],['Sed',EX.s_sit,0],['Předklon ze židle',EX.s_sit,1.25],['Klik o stěnu',EX.s_push,1.5],['Kočka a kráva',EX.m_catcow,0],['Rolování páteře',EX.m_roll,4],['Mrtvý brouk (leh)',EX.c_dead,1.6],['Mostík',EX.s_bridge,2],['Prkno o stůl',EX.c_plank,0],['Anděl u zdi (zepředu)',EX.m_angel,2],['Roztahování gumy (zepředu)',EX.s_apart,1.5],['Protažení lýtka',EX.f_calf,2]];
const grid=document.getElementById('grid');
POSES.forEach(([n,e,t],i)=>{const d=document.createElement('div');d.className='cell';
  d.innerHTML=`<div class="pane g-${e.day}"><svg class="fg"></svg></div><div class="pane small g-${e.day}"><svg class="fg"></svg></div><b>${n}</b>`;grid.appendChild(d);
  const [a,b]=d.querySelectorAll('svg');drawAvatar(mkAvatar(a,e),t);drawFig(mkFig(b,e),t)});
document.getElementById('pp').onclick=e=>{paused=!paused;e.target.textContent=paused?'▶ Přehrát':'⏸ Pauza'};
document.getElementById('spd').oninput=e=>{speed=+e.target.value;document.getElementById('spdv').textContent=speed+'×'};
requestAnimationFrame(loop2);
window.__lab={EX,PILOT,mkAvatar,drawAvatar};
