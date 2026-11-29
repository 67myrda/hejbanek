/* ---------- Hejbánek: kreslený avatar nad stejnou kostrou ---------- */
const AV={out:'#1d1a33',skin:'#f4c8a6',skin2:'#dba27f',shirt:'#3d2b63',shirt2:'#2b1f48',shorts:'#261b3e',shorts2:'#1b1430',lime:'#c8f23a',lime2:'#a3c92a',sock:'#f3f1f7',sock2:'#cfcbd9',hair:'#3a2b25',hair2:'#5e504a',grey:'#8f8983',lens:'rgba(170,190,215,.38)'};
const SVGNS='http://www.w3.org/2000/svg';
const lerp2=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];
const P2=v=>v[0].toFixed(1)+' '+v[1].toFixed(1);
/* hlava z profilu: střed (0,0), obličej míří k +x, temeno k -y */
const HEAD_SIDE=`
<path d="M-9 10C-15 4-16-8-9-13C-3-17 8-16 12-10C14-7 14-4 14-2.5L17.6 2.6C18 4.6 16 5.2 14.6 5.2C15.6 7 15.5 9 14.3 10.5C14 14 10 16.3 5 16.2C1 16.1-4 14.5-9 10Z" fill="${AV.skin}" stroke="${AV.out}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M13.6 8.5C14.6 12.5 11 16.2 5 16.2C0 16.2-4 14.4-7.5 11C-3 12.6 3 12.4 7.8 10.6C10 9.8 12 9 13.6 8.5Z" fill="${AV.grey}" opacity=".5"/>
<ellipse cx="12.6" cy="13.4" rx="2.6" ry="2.2" fill="${AV.grey}" opacity=".75"/>
<circle cx="7" cy="5" r="3.2" fill="#f0957f" opacity=".3"/>
<path d="M-11-1C-16-8-12-16-4-17L-2.5-22L0.5-17.6L3.5-23L5.8-16.8L9.5-21L10.2-14C12.4-13 13.4-11.2 12.6-9.2C8.6-12.2 2.4-12.2-1.8-9.2C-4-6.4-5.4-2.8-6.6 1.4Z" fill="${AV.hair}" stroke="${AV.out}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-9-9C-6-12-2-13 1-12.5M-10-4C-8-6-5-7.5-3-7.5" stroke="${AV.hair2}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<ellipse cx="-2.2" cy="1.5" rx="3.6" ry="5.2" fill="${AV.skin}" stroke="${AV.out}" stroke-width="1.8"/>
<path d="M-2.6-1C-1 0-1 3-2.6 4" stroke="${AV.skin2}" stroke-width="1.3" fill="none"/>
<path d="M7.6-7.6L13.4-8.2" stroke="${AV.hair2}" stroke-width="1.6" stroke-linecap="round"/>
<path d="M9.4-3.4Q11-5.2 12.6-3.4" stroke="${AV.out}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<path d="M9.6 7.2Q13.6 12.4 16.3 7Z" fill="#fff" stroke="${AV.out}" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M7.4 5.8Q8.4 7.3 9.8 7.3" stroke="${AV.out}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<path d="M7.4-3.8L-1.8-2.6" stroke="#2a2a35" stroke-width="1.4" stroke-linecap="round"/>
<rect x="7.4" y="-6.2" width="8.6" height="5.4" rx="1.4" fill="${AV.lens}" stroke="#2a2a35" stroke-width="1.3"/>
<path d="M9-5L11.2-5" stroke="#fff" stroke-width="1" opacity=".7" stroke-linecap="round"/>`;
/* hlava zepředu */
const HEAD_FRONT=`
<ellipse cx="-13" cy="1" rx="3.4" ry="5" fill="${AV.skin}" stroke="${AV.out}" stroke-width="1.8"/>
<ellipse cx="13" cy="1" rx="3.4" ry="5" fill="${AV.skin}" stroke="${AV.out}" stroke-width="1.8"/>
<path d="M-12.5-4C-13-12-7-16 0-16S13-12 12.5-4C12.8 4 11 11 6 14.6C3 16.6-3 16.6-6 14.6C-11 11-12.8 4-12.5-4Z" fill="${AV.skin}" stroke="${AV.out}" stroke-width="2.2"/>
<path d="M-11 4C-10 10-6 15.4 0 15.6S10 10 11 4C8 8.6 4 9.4 0 9.4S-8 8.6-11 4Z" fill="${AV.grey}" opacity=".5"/>
<ellipse cx="0" cy="13.6" rx="3" ry="2.2" fill="${AV.grey}" opacity=".75"/>
<circle cx="-8" cy="4" r="3" fill="#f0957f" opacity=".3"/><circle cx="8" cy="4" r="3" fill="#f0957f" opacity=".3"/>
<path d="M-13-3C-15-11-9-17-3-17L-1.5-22.5L1-17.6L3.5-23.5L5.2-17.2L8.5-21L8.8-15.2C12-13.5 14-9 13-3C11-8 9-10.5 6-11.4C1-12.4-5-11.5-9-9C-11-7.5-12.2-5.5-13-3Z" fill="${AV.hair}" stroke="${AV.out}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-9.8-7.6L-4-8.4M4-8.4L9.8-7.6" stroke="${AV.hair2}" stroke-width="1.6" stroke-linecap="round"/>
<path d="M-8.4-3.2Q-6.6-5-4.8-3.2M4.8-3.2Q6.6-5 8.4-3.2" stroke="${AV.out}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<rect x="-11" y="-6.4" width="9" height="5.8" rx="1.6" fill="${AV.lens}" stroke="#2a2a35" stroke-width="1.3"/>
<rect x="2" y="-6.4" width="9" height="5.8" rx="1.6" fill="${AV.lens}" stroke="#2a2a35" stroke-width="1.3"/>
<path d="M-2-4.4Q0-5.6 2-4.4M-11-4.8L-12.6-4.2M11-4.8L12.6-4.2" stroke="#2a2a35" stroke-width="1.3" fill="none"/>
<path d="M-1.2 0.5Q0 3.5 1.4 0.8" stroke="${AV.skin2}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path d="M-6 6.4Q0 12.6 6 6.4Z" fill="#fff" stroke="${AV.out}" stroke-width="1.5" stroke-linejoin="round"/>`;
function avEl(par,tag,attrs){const e=document.createElementNS(SVGNS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);par.appendChild(e);return e}
function mkAvatar(svg,ex){svg.setAttribute('viewBox','0 0 300 260');svg.setAttribute('preserveAspectRatio','xMidYMid meet');
  svg.innerHTML=`<line class="gr" x1="0" y1="${G}" x2="300" y2="${G}"/><g>${props(ex.props)}</g><ellipse class="sh" cx="150" cy="${G+2}" rx="44" ry="5"/>`;
  const F=!!ex.base.front,R={svg,ex,F,t0:performance.now()};
  const g=n=>avEl(svg,'g',{class:n});
  const st=(par,w,c,cap='round')=>avEl(par,'path',{fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':cap,'stroke-linejoin':'round'});
  const limbLeg=(par,far)=>{const k=far?2:0,sk=far?AV.skin2:AV.skin,sh=far?AV.shorts2:AV.shorts;
    return{o:[st(par,20,AV.out),st(par,16,AV.out),st(par,14.5,AV.out),st(par,13.5,AV.out)],
      shorts:st(par,16.4,sh),thigh:st(par,12,sk),shin:st(par,10.4,sk),sock:st(par,10.8,far?AV.sock2:AV.sock,'butt'),shoe:st(par,10,far?AV.lime2:AV.lime),sole:st(par,2.4,AV.out,'round')}};
  const limbArm=(par,far)=>{const sk=far?AV.skin2:AV.skin;
    return{o:[st(par,15,AV.out),st(par,13,AV.out),st(par,12,AV.out)],hO:avEl(par,'circle',{r:6.4,fill:AV.out}),
      sleeve:st(par,11.6,far?AV.shirt2:AV.shirt),cuff:st(par,11.8,far?AV.lime2:AV.lime,'butt'),up:st(par,9.6,sk),fore:st(par,8.8,sk),hand:avEl(par,'circle',{r:4.7,fill:sk})}};
  const gFar=g('farL'),gFarA=g('farA');
  R.leg2=limbLeg(gFar,!F);R.arm2=limbArm(gFarA,!F);
  const gT=g('tor');
  R.neckO=st(gT,10.5,AV.out);R.neck=st(gT,7.4,AV.skin);
  R.torso=avEl(gT,'path',{fill:AV.shirt,stroke:AV.out,'stroke-width':2.4,'stroke-linejoin':'round'});
  R.shorts=avEl(gT,'path',{fill:AV.shorts,stroke:AV.out,'stroke-width':2.4,'stroke-linejoin':'round'});
  R.belt=st(gT,2.6,AV.lime);R.stripe=st(gT,2.4,AV.lime);
  R.head=avEl(svg,'g',{});R.head.innerHTML=F?HEAD_FRONT:HEAD_SIDE;
  const gNear=g('nearL'),gNearA=g('nearA');
  R.leg1=limbLeg(gNear,false);R.arm1=limbArm(gNearA,false);
  R.bn=avEl(svg,'g',{});if(ex.band)ex.band.forEach(()=>avEl(R.bn,'line',{class:'bn'}));
  R.sh=svg.querySelector('.sh');
  drawAvatar(R,0);return R}
function setLine(el,pts){el.setAttribute('d','M'+pts.map(P2).join('L'))}
function drawLeg(L2,Hi,l,F){const K=l.K,A=l.A,T=l.T,sP=lerp2(Hi,K,.62),sk=lerp2(K,A,.78),fd=[T[0]-A[0],T[1]-A[1]],fl=Math.hypot(...fd)||1,heel=[A[0]-fd[0]/fl*(F?1:4),A[1]-fd[1]/fl*(F?1:4)];
  const nd=[fd[1]/fl,-fd[0]/fl];/* normála chodidla pro podrážku */
  setLine(L2.o[0],[Hi,sP]);setLine(L2.o[1],[lerp2(Hi,K,.5),K]);setLine(L2.o[2],[K,A]);setLine(L2.o[3],[heel,T]);
  setLine(L2.shorts,[Hi,sP]);setLine(L2.thigh,[lerp2(Hi,K,.55),K]);setLine(L2.shin,[K,A]);setLine(L2.sock,[sk,A]);setLine(L2.shoe,[heel,T]);
  const s=F?0:3.2;setLine(L2.sole,[[heel[0]-nd[0]*s,heel[1]-nd[1]*s],[T[0]-nd[0]*s,T[1]-nd[1]*s]])}
function drawArm(A2,S,a){const E=a.E,W=a.W,sl=lerp2(S,E,.42),cf=lerp2(S,E,.36);
  setLine(A2.o[0],[S,sl]);setLine(A2.o[1],[lerp2(S,E,.4),E]);setLine(A2.o[2],[E,W]);
  A2.hO.setAttribute('cx',W[0].toFixed(1));A2.hO.setAttribute('cy',W[1].toFixed(1));
  setLine(A2.sleeve,[S,sl]);setLine(A2.cuff,[cf,sl]);setLine(A2.up,[lerp2(S,E,.4),E]);setLine(A2.fore,[E,W]);
  A2.hand.setAttribute('cx',W[0].toFixed(1));A2.hand.setAttribute('cy',W[1].toFixed(1))}
/* trup: obrys podél prohnuté páteře, bříško na přední straně */
function torsoPath(q,p,F,u0,u1){const H=q.H,S=q.S,pp=dir(p.t+90),m=[(H[0]+S[0])/2+pp[0]*p.ar*1.6,(H[1]+S[1])/2+pp[1]*p.ar*1.6],fw=dir(p.t-90);
  const B=u=>[(1-u)*(1-u)*H[0]+2*(1-u)*u*m[0]+u*u*S[0],(1-u)*(1-u)*H[1]+2*(1-u)*u*m[1]+u*u*S[1]];
  const Tg=u=>{const x=2*(1-u)*(m[0]-H[0])+2*u*(S[0]-m[0]),y=2*(1-u)*(m[1]-H[1])+2*u*(S[1]-m[1]),l=Math.hypot(x,y)||1;return[x/l,y/l]};
  const W=F?[[0,14,14],[.32,15.5,15.5],[.62,15.5,15.5],[.85,16.5,16.5],[1,14.5,14.5]]:[[0,11,10.5],[.28,15.6,9.4],[.52,14.6,9.4],[.8,12.4,10.4],[1,10,9]];
  const wAt=u=>{for(let i=1;i<W.length;i++)if(u<=W[i][0]){const a=W[i-1],b=W[i],k=(u-a[0])/(b[0]-a[0]);return[a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]}return[W[W.length-1][1],W[W.length-1][2]]};
  const fr=[],bk=[];for(let i=0;i<=10;i++){const u=u0+(u1-u0)*i/10,c=B(u),t=Tg(u);let n=[-t[1],t[0]];if(n[0]*fw[0]+n[1]*fw[1]<0)n=[-n[0],-n[1]];const[wf,wb]=wAt(u);fr.push([c[0]+n[0]*wf,c[1]+n[1]*wf]);bk.push([c[0]-n[0]*wb,c[1]-n[1]*wb])}
  const pts=fr.concat(bk.reverse());let d='M'+P2(pts[0]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];d+='Q'+P2(a)+' '+P2([(a[0]+b[0])/2,(a[1]+b[1])/2])}return{d:d+'Z',fr,bk:bk.reverse(),B}}
function drawAvatar(R,tm){const ex=R.ex,q=solve(poseAt(ex,tm)),p=q.p,F=R.F;
  drawLeg(R.leg1,q.H1,q.l1,F);drawLeg(R.leg2,q.H2,q.l2,F);drawArm(R.arm1,q.S1,q.a1);drawArm(R.arm2,q.S2,q.a2);
  const tp=torsoPath(q,p,F,0,1),sp=torsoPath(q,p,F,0,.36);
  R.torso.setAttribute('d',tp.d);R.shorts.setAttribute('d',sp.d);
  setLine(R.belt,[sp.fr[10],sp.bk[10]]);
  const nk=mv(q.S,p.hd,L.n+4);setLine(R.neckO,[q.S,nk]);setLine(R.neck,[q.S,nk]);
  if(F)R.stripe.style.display='none';else setLine(R.stripe,[lerp2(sp.fr[10],sp.bk[10],.55),lerp2(q.H,q.l1.K,.5)]);
  const C=q.C;R.head.setAttribute('transform',`translate(${C[0].toFixed(1)} ${(C[1]).toFixed(1)}) rotate(${(180-p.hd).toFixed(1)}) scale(1.22) translate(0 -2)`);
  R.sh.setAttribute('cx',((q.l1.A[0]+q.l2.A[0]+q.H[0])/3).toFixed(1));
  if(ex.band){const ls=R.bn.children;ex.band.forEach((b,i)=>{const a=q.J[b[0]],c=Array.isArray(b[1])?b[1]:q.J[b[1]];ls[i].setAttribute('x1',a[0]);ls[i].setAttribute('y1',a[1]);ls[i].setAttribute('x2',c[0]);ls[i].setAttribute('y2',c[1])})}}
