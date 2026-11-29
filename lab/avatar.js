/* ---------- Hejbánek: kreslený avatar v2 nad stejnou kostrou ----------
   Novinky v2: trup = hrudník + pás + pánev podél ohebné páteře (kubická křivka),
   pánev a hrudník se natáčejí zvlášť (předklon, kočka/kráva, sed),
   končetiny = zúžené tvary se svaly, jednotný obrys bez čar v kloubech. */
const AV={out:'#1d1a33',skin:'#f4c8a6',skin2:'#dda886',shade:'#e3ad8b',shirt:'#3d2b63',shirt2:'#2b1f48',shirtHi:'#4c3878',shorts:'#261b3e',shorts2:'#1b1430',lime:'#c8f23a',lime2:'#a3c92a',sock:'#f3f1f7',sock2:'#cfcbd9',hair:'#3a2b25',hair2:'#6a5c55',grey:'#8f8983',lens:'rgba(170,190,215,.34)'};
const SVGNS='http://www.w3.org/2000/svg';
const lerp2=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];
const P2=v=>v[0].toFixed(1)+' '+v[1].toFixed(1);
const add=(A,d,k)=>[A[0]+d[0]*k,A[1]+d[1]*k];
const nrm=v=>{const l=Math.hypot(v[0],v[1])||1;return[v[0]/l,v[1]/l]};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* hlava z profilu: střed (0,0), obličej míří k +x, temeno k -y */
const HEAD_SIDE=`
<path d="M-9 10C-15 4-16-8-9-13C-3-17 8-16 12-10C13.6-7.4 14-4.6 14-2.6C15.4-1.4 17.4 1.2 17.2 3C17 4.6 15.8 5.2 14.6 5.3C15.4 7 15.3 9 14.2 10.4C13.6 13.8 10 16 5.4 16C1.4 16-3.6 14.4-9 10Z" fill="${AV.skin}" stroke="${AV.out}" stroke-width="2" stroke-linejoin="round"/>
<path d="M13.4 8.6C14.2 12.6 10.6 15.9 5.2 15.9C0.6 15.9-3.4 14.2-7 11.2C-2.6 12.4 2.8 12.2 7.4 10.8C9.6 10.1 11.6 9.3 13.4 8.6Z" fill="${AV.grey}" opacity=".36"/>
<path d="M11.8 11.6C13.4 12 14 13.6 13.2 14.6C12 15.6 10.2 15.2 9.8 14C9.6 12.8 10.6 11.6 11.8 11.6Z" fill="${AV.grey}" opacity=".5"/>
<ellipse cx="7.2" cy="5.4" rx="3" ry="2.4" fill="#f0957f" opacity=".28"/>
<path d="M-11-1C-16-8-12-16-4-17L-2.5-21.4L0.6-17.6L3.4-22.2L5.8-16.8L9.2-20.2L10.2-14C12.4-13 13.4-11.2 12.6-9.2C8.6-12.2 2.4-12.2-1.8-9.2C-4-6.4-5.4-2.8-6.6 1.4Z" fill="${AV.hair}" stroke="${AV.out}" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M-9-9C-6-12-2-13 1-12.5M-10-4C-8-6-5-7.5-3-7.5M-12.4-1.6C-12.8-4-12.6-6-11.6-7.6" stroke="${AV.hair2}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<ellipse cx="-2.2" cy="1.6" rx="3.3" ry="4.8" fill="${AV.skin}" stroke="${AV.out}" stroke-width="1.7"/>
<path d="M-2.6-0.8C-1.2 0.2-1.2 2.8-2.6 3.8" stroke="${AV.skin2}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<path d="M8.2-8.2Q11-9.6 13.6-8.4" stroke="${AV.hair2}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<ellipse cx="11.2" cy="-3.3" rx="1.35" ry="1.75" fill="${AV.out}"/><circle cx="11.6" cy="-3.9" r=".5" fill="#fff"/>
<path d="M8.8 7.1Q12.4 11.6 15.6 6.9Q12 8.5 8.8 7.1Z" fill="#fff" stroke="${AV.out}" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M8.4 6.8Q8.9 7.6 9.6 7.7" stroke="${AV.out}" stroke-width="1" fill="none" stroke-linecap="round"/>
<path d="M7.4-3.8L-1.6-2.6" stroke="#2a2a35" stroke-width="1.3" stroke-linecap="round"/>
<rect x="7.6" y="-6.1" width="8.2" height="5.2" rx="1.8" fill="${AV.lens}" stroke="#2a2a35" stroke-width="1.2"/>
<path d="M9.2-5L10.8-5" stroke="#fff" stroke-width=".9" opacity=".7" stroke-linecap="round"/>`;
/* hlava zepředu */
const HEAD_FRONT=`
<ellipse cx="-12.6" cy="1" rx="3.1" ry="4.6" fill="${AV.skin}" stroke="${AV.out}" stroke-width="1.7"/>
<ellipse cx="12.6" cy="1" rx="3.1" ry="4.6" fill="${AV.skin}" stroke="${AV.out}" stroke-width="1.7"/>
<path d="M-12.2-4C-12.6-12-7-16 0-16S12.6-12 12.2-4C12.4 4 10.8 10.6 6 14.4C3 16.4-3 16.4-6 14.4C-10.8 10.6-12.4 4-12.2-4Z" fill="${AV.skin}" stroke="${AV.out}" stroke-width="2"/>
<path d="M-10.6 4.4C-9.6 10-5.8 15.2 0 15.4S9.6 10 10.6 4.4C7.8 8.4 4 9.2 0 9.2S-7.8 8.4-10.6 4.4Z" fill="${AV.grey}" opacity=".34"/>
<ellipse cx="0" cy="13.6" rx="2.6" ry="1.9" fill="${AV.grey}" opacity=".5"/>
<ellipse cx="-7.6" cy="4.4" rx="2.6" ry="2" fill="#f0957f" opacity=".26"/><ellipse cx="7.6" cy="4.4" rx="2.6" ry="2" fill="#f0957f" opacity=".26"/>
<path d="M-12.6-3C-14.6-11-9-17-3-17L-1.6-21.8L1-17.6L3.4-22.6L5.2-17.2L8.4-20.4L8.8-15.2C12-13.5 14-9 12.8-3C11-8 9-10.4 6-11.3C1-12.3-5-11.4-9-9C-11-7.5-12-5.5-12.6-3Z" fill="${AV.hair}" stroke="${AV.out}" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M-9.4-8.6Q-6.6-9.8-4-8.8M4-8.8Q6.6-9.8 9.4-8.6" stroke="${AV.hair2}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<ellipse cx="-6.4" cy="-3.4" rx="1.3" ry="1.6" fill="${AV.out}"/><ellipse cx="6.4" cy="-3.4" rx="1.3" ry="1.6" fill="${AV.out}"/>
<circle cx="-6" cy="-3.9" r=".45" fill="#fff"/><circle cx="6.8" cy="-3.9" r=".45" fill="#fff"/>
<rect x="-10.8" y="-6.2" width="8.6" height="5.6" rx="2" fill="${AV.lens}" stroke="#2a2a35" stroke-width="1.2"/>
<rect x="2.2" y="-6.2" width="8.6" height="5.6" rx="2" fill="${AV.lens}" stroke="#2a2a35" stroke-width="1.2"/>
<path d="M-2.2-4.4Q0-5.4 2.2-4.4M-10.8-4.8L-12.2-4.2M10.8-4.8L12.2-4.2" stroke="#2a2a35" stroke-width="1.2" fill="none"/>
<path d="M-1.4 0.6Q0 3.2 1.4 0.6" stroke="${AV.skin2}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<path d="M-5 6.6Q0 11 5 6.6Q0 8.2-5 6.6Z" fill="#fff" stroke="${AV.out}" stroke-width="1.2" stroke-linejoin="round"/>`;

/* ---------- geometrie ---------- */
/* zúžený tvar mezi klouby A→B, poloměry rA→rB, svalové vyboulení bf (strana n) a bb (opačná strana) v místě um */
function capsule(A,B,rA,rB,bf=0,bb=0,um=.45,side=1){const d=nrm([B[0]-A[0],B[1]-A[1]]),n=[-d[1]*side,d[0]*side],k=.5523;
  const rm=rA+(rB-rA)*um,M=lerp2(A,B,um);
  const a1=add(A,n,rA),b1=add(B,n,rB),b2=add(B,n,-rB),a2=add(A,n,-rA),tB=add(B,d,rB),tA=add(A,d,-rA);
  const c1=add(M,n,(rm+2*bf)),c2=add(M,n,-(rm+2*bb));
  /* kvadratické boky převedeme na hladké: použijeme Q */
  return 'M'+P2(a1)+'Q'+P2([c1[0]+ (rA-rB)*0,c1[1]])+' '+P2(b1)+
    'C'+P2(add(b1,d,rB*k))+' '+P2(add(tB,n,rB*k))+' '+P2(tB)+'C'+P2(add(tB,n,-rB*k))+' '+P2(add(b2,d,rB*k))+' '+P2(b2)+
    'Q'+P2(c2)+' '+P2(a2)+
    'C'+P2(add(a2,d,-rA*k))+' '+P2(add(tA,n,-rA*k))+' '+P2(tA)+'C'+P2(add(tA,n,rA*k))+' '+P2(add(a1,d,-rA*k))+' '+P2(a1)+'Z'}
/* příčná čára (lem rukávu, nohavice, ponožky) */
function hem(A,B,u,r){const d=nrm([B[0]-A[0],B[1]-A[1]]),n=[-d[1],d[0]],C=lerp2(A,B,u);return'M'+P2(add(C,n,r))+'L'+P2(add(C,n,-r))}
/* hladká uzavřená křivka bodů */
function smooth(pts){let d='M'+P2(lerp2(pts[0],pts[1],.5));for(let i=1;i<=pts.length;i++){const a=pts[i%pts.length],b=pts[(i+1)%pts.length];d+='Q'+P2(a)+' '+P2(lerp2(a,b,.5))}return d+'Z'}

/* ---------- páteř a trup ---------- */
/* vrátí ohnutou páteř: H → S, pánev natočená o +dl, hrudník o −dl (kladné = kulatá záda) */
function spine(q){const p=q.p,H=q.H,S=q.S;
  /* flexe kyčle: úhel mezi trupem a stehny */
  const up=dir(p.t),th=nrm([(q.l1.K[0]+q.l2.K[0])/2-H[0],(q.l1.K[1]+q.l2.K[1])/2-H[1]]);
  const flex=180-Math.acos(clamp(up[0]*th[0]+up[1]*th[1],-1,1))/RD;
  const hipRound=q.F?0:clamp((flex-80)*.22,0,9);        /* v hlubokém sedu/předklonu se bedra lehce zakulatí */
  const dl=(p.ar||0)*1.75+hipRound;
  const tp=p.t+dl,tc=p.t-dl*.9;                         /* pánev / hrudník */
  const P1=mv(H,tp,L.t*.36),P2_=mv(S,tc+180,L.t*.4);
  const B=u=>{const v=1-u;return[v*v*v*H[0]+3*v*v*u*P1[0]+3*v*u*u*P2_[0]+u*u*u*S[0],v*v*v*H[1]+3*v*v*u*P1[1]+3*v*u*u*P2_[1]+u*u*u*S[1]]};
  const Tg=u=>{if(u<=0)return dir(tp);if(u>=1)return dir(tc);const a=B(Math.max(0,u-.01)),b=B(Math.min(1,u+.01));return nrm([b[0]-a[0],b[1]-a[1]])};
  return{B,Tg,dl,tp,tc,flex}}
/* profily šířky [u, vpředu, vzadu] pro bok; zepředu [u, půlšířka] */
const PROF_SIDE=[[-.16,4.4,6.4],[-.08,9.2,11.4],[0,11,13.4],[.12,12.2,12.4],[.26,13.4,10.4],[.4,14.8,10],[.52,14.6,10.6],[.68,15.2,12.6],[.82,14.2,13.8],[.94,12.2,13.2],[1.03,9,10.6],[1.1,5,6.4]];
const PROF_FRONT=[[-.14,9],[-.06,13.4],[0,14.6],[.16,14.8],[.32,14],[.46,14.6],[.62,15.8],[.8,17.2],[.92,18.4],[1.02,16],[1.08,11],[1.12,6]];
function torsoOutline(q,sp,u0,u1,grow=0){const F=q.F,fw=dir(q.p.t-90),dl=sp.dl;
  const prof=F?PROF_FRONT:PROF_SIDE;
  const wAt=u=>{for(let i=1;i<prof.length;i++)if(u<=prof[i][0]){const a=prof[i-1],b=prof[i],k=(u-a[0])/(b[0]-a[0]);return a.slice(1).map((v,j)=>v+(b[j+1]-v)*k)}return prof[prof.length-1].slice(1)};
  const P=u=>{const uu=clamp(u,0,1),c=sp.B(uu),t=sp.Tg(uu),ex=u-uu;return[add(c,t,ex*L.t),t]};
  const fr=[],bk=[],N=16;
  for(let i=0;i<=N;i++){const u=u0+(u1-u0)*i/N,[c,t]=P(u);let n=[-t[1],t[0]];if(n[0]*fw[0]+n[1]*fw[1]<0)n=[-n[0],-n[1]];
    let [wf,wb]=F?[wAt(u)[0],wAt(u)[0]]:wAt(u);
    if(!F){/* bříško: při kulacení se vyboulí, při prohnutí natáhne; hrudník se při prohnutí otevře */
      const belly=Math.exp(-(((u-.42)/.14)**2)),chest=Math.exp(-(((u-.72)/.12)**2)),low=Math.exp(-(((u-.3)/.12)**2));
      wf+=belly*clamp(dl*.09,-1.4,1.8)-chest*clamp(dl*.06,-1.4,1);
      const butt=Math.exp(-(((u-.04)/.1)**2));wb+=low*clamp(dl*.12,-2.6,0)+chest*clamp(dl*.05,0,.9)+butt*clamp(-dl*.08,0,1.8)}
    fr.push(add(c,n,wf+grow));bk.push(add(c,n,-(wb+grow)))}
  return{d:smooth(fr.concat(bk.reverse())),fr,bk:bk.reverse()}}

/* ---------- sestavení ---------- */
function avEl(par,tag,attrs){const e=document.createElementNS(SVGNS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);par.appendChild(e);return e}
function mkAvatar(svg,ex){svg.setAttribute('viewBox','0 0 300 260');svg.setAttribute('preserveAspectRatio','xMidYMid meet');
  svg.innerHTML=`<line class="gr" x1="0" y1="${G}" x2="300" y2="${G}"/><g>${props(ex.props)}</g><ellipse class="sh" cx="150" cy="${G+2}" rx="44" ry="5"/>`;
  const F=!!ex.base.front,R={svg,ex,F};
  const fill=(par,c)=>avEl(par,'path',{fill:c});
  const ol=par=>avEl(par,'path',{fill:AV.out,stroke:AV.out,'stroke-width':4.4,'stroke-linejoin':'round'});
  const ln=(par,c,w)=>avEl(par,'path',{fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round'});
  /* končetina: obrys (sjednocený) + výplně + lemy */
  const mkLeg=(par,far,olPar)=>{const o=olPar||par;const c=far?{sk:AV.skin2,sh:AV.shorts2,so:AV.sock2,sx:AV.lime2}:{sk:AV.skin,sh:AV.shorts,so:AV.sock,sx:AV.lime};
    return{oT:ol(o),oS:ol(o),oF:ol(o),thigh:fill(par,c.sk),shin:fill(par,c.sk),pant:fill(par,c.sh),sock:fill(par,c.so),shoe:fill(par,c.sx),
      sole:ln(par,AV.out,2.6),lace:ln(par,'#fff',1.4),hemP:ln(par,AV.out,1.6),hemS:ln(par,AV.out,1.3),stripe:ln(par,c.sx,2.2),crease:ln(par,AV.out,1.4),knee:ln(par,far?'#c99674':AV.shade,1.3)}};
  const mkArm=(par,far)=>{const c=far?{sk:AV.skin2,sl:AV.shirt2,cf:AV.lime2}:{sk:AV.skin,sl:AV.shirt,cf:AV.lime};
    return{oU:ol(par),oF:ol(par),oH:ol(par),up:fill(par,c.sk),fore:fill(par,c.sk),hand:fill(par,c.sk),
      sleO:avEl(par,'path',{fill:c.sl,stroke:AV.out,'stroke-width':2.2,'stroke-linejoin':'round'}),cuff:ln(par,c.cf,2.4),elb:ln(par,far?'#c99674':AV.shade,1.2)}};
  const gFarA=avEl(svg,'g',{}),gFarL=avEl(svg,'g',{});
  R.arm2=mkArm(gFarA,!F);R.leg2=mkLeg(gFarL,!F);
  /* tělo: obrysová vrstva (trup + krk + bližší noha) pod výplněmi */
  const gO=avEl(svg,'g',{}),gB=avEl(svg,'g',{});
  R.oTor=ol(gO);R.oNeck=ol(gO);
  R.neck=fill(gB,AV.skin);R.neckSh=ln(gB,AV.shade,1.4);
  R.tShorts=fill(gB,AV.shorts);R.tShirt=fill(gB,AV.shirt);R.tHi=ln(gB,AV.shirtHi,3);
  R.belt=ln(gB,AV.lime,3);R.hemShirt=ln(gB,AV.out,1.6);R.collar=ln(gB,AV.lime,2.4);R.navel=ln(gB,AV.shirt2,1.3);
  R.leg1=mkLeg(gB,false,gO);
  if(F){R.leg2=mkLeg(gB,false,gO)}  /* zepředu: obě nohy ve stejné vrstvě */
  R.head=avEl(svg,'g',{});R.head.innerHTML=F?HEAD_FRONT:HEAD_SIDE;
  const gNA=avEl(svg,'g',{});R.arm1=mkArm(gNA,false);
  if(F){R.arm2=mkArm(gNA,false)}
  R.bn=avEl(svg,'g',{});if(ex.band)ex.band.forEach(()=>avEl(R.bn,'line',{class:'bn'}));
  R.sh=svg.querySelector('.sh');
  if(F){gFarA.remove();gFarL.remove()}
  drawAvatar(R,0);return R}
function setD(el,d){el.setAttribute('d',d)}
function drawLeg(G2,Hi,l,F,flex,fw){const K=l.K,A=l.A,T=l.T;
  const fd=nrm([T[0]-A[0],T[1]-A[1]]),heel=add(A,fd,F?-1:-4.5),toe=add(T,fd,F?0:1.5);
  /* strana lýtka = opačně než chodidlo */
  const sd=nrm([K[0]-A[0],K[1]-A[1]]),nS=[-sd[1],sd[0]],calfSide=(nS[0]*fd[0]+nS[1]*fd[1])>0?-1:1;
  const thighP=capsule(Hi,K,9.2,6.4,F?.4:.9,F?.4:.5,.4),shinP=capsule(K,A,6.2,3.6,F?.5:-.2,F?.5:1.6,.32,calfSide),shoeP=capsule(heel,toe,F?4.6:5.2,F?4.4:4.4,F?0:.6,0,.5);
  setD(G2.oT,thighP);setD(G2.oS,shinP);setD(G2.oF,shoeP);
  setD(G2.thigh,thighP);setD(G2.shin,shinP);
  setD(G2.pant,capsule(Hi,lerp2(Hi,K,.6),10,8.4,F?.4:.9,F?.4:.5,.5));
  setD(G2.sock,capsule(lerp2(K,A,.74),A,4.5,4.1,0,0,.5,calfSide));
  setD(G2.shoe,shoeP);
  setD(G2.hemP,hem(Hi,K,.6,8.6));setD(G2.hemS,hem(K,A,.74,4.6));
  /* podrážka na straně od kolena */
  let ns=[-fd[1],fd[0]];const kv=[K[0]-A[0],K[1]-A[1]];if(ns[0]*kv[0]+ns[1]*kv[1]>0)ns=[-ns[0],-ns[1]];
  setD(G2.sole,'M'+P2(add(add(heel,fd,-2),ns,4))+'L'+P2(add(add(toe,fd,1),ns,3.4)));
  setD(G2.lace,F?'':'M'+P2(add(lerp2(heel,toe,.5),ns,-3.6))+'L'+P2(add(lerp2(heel,toe,.8),ns,-3)));
  setD(G2.stripe,F?'':'M'+P2(lerp2(Hi,K,.08))+'L'+P2(lerp2(Hi,K,.56)));
  /* záhyb v kyčli při ohnutí (stehno × bříško) */
  if(!F&&flex>40){const td=nrm([K[0]-Hi[0],K[1]-Hi[1]]);let n=[-td[1],td[0]];if(n[0]*fw[0]+n[1]*fw[1]<0)n=[-n[0],-n[1]];
    setD(G2.crease,'M'+P2(add(Hi,n,9.4))+'Q'+P2(add(lerp2(Hi,K,.16),n,10.6))+' '+P2(add(lerp2(Hi,K,.34),n,9.8)))}else setD(G2.crease,'');
  setD(G2.knee,F?'M'+P2(add(K,[0,-1],1))+'q2 2 0 4':'')}
function drawArm(A2,S,a,F){const E=a.E,W=a.W,fd=nrm([W[0]-E[0],W[1]-E[1]]),Wt=add(W,fd,4.6);
  const upP=capsule(S,E,6.4,4.8,.9,.6,.4),foP=capsule(E,W,4.9,3.3,.8,.3,.3),haP=capsule(add(W,fd,-.6),Wt,3.9,3.4,.4,.4,.5);
  setD(A2.oU,upP);setD(A2.oF,foP);setD(A2.oH,haP);setD(A2.up,upP);setD(A2.fore,foP);setD(A2.hand,haP);
  const sE=lerp2(S,E,.46);setD(A2.sleO,capsule(add(S,nrm([E[0]-S[0],E[1]-S[1]]),-1.5),sE,F?8:7.8,6.9,.4,.4,.5));
  setD(A2.cuff,hem(S,E,.42,7.1));setD(A2.elb,'')}
function drawAvatar(R,tm){const ex=R.ex,q=solve(poseAt(ex,tm)),p=q.p,F=R.F;q.F=F;
  const sp=spine(q),fw=dir(p.t-90);
  drawLeg(R.leg1,q.H1,q.l1,F,sp.flex,fw);drawLeg(R.leg2,q.H2,q.l2,F,sp.flex,fw);
  drawArm(R.arm1,q.S1,q.a1,F);drawArm(R.arm2,q.S2,q.a2,F);
  /* trup */
  const all=torsoOutline(q,sp,-.16,1.1),sh=torsoOutline(q,sp,-.16,.3,.2),st=torsoOutline(q,sp,.28,1.1,.1);
  setD(R.oTor,all.d);setD(R.tShorts,sh.d);setD(R.tShirt,st.d);
  const N=16,iB=0;setD(R.belt,'M'+P2(st.fr[0])+'L'+P2(st.bk[0]));
  setD(R.hemShirt,'');
  /* světlo na hrudníku (bok) / středová linka (zepředu) */
  if(F){const a=sp.B(.36),b=sp.B(.98);setD(R.tHi,'');setD(R.navel,'M'+P2(a)+'L'+P2(lerp2(a,b,.06)))}
  else{const k=[9,10,11,12,13].map(i=>lerp2(st.fr[i],st.bk[i],.28));setD(R.tHi,'M'+k.map(P2).join('L'));setD(R.navel,'')}
  /* krk + límec */
  const nk=mv(q.S,p.hd,L.n+5),nb=mv(q.S,p.hd,-2),nP=capsule(nb,nk,F?5.6:5.2,4.8,0,0,.5);setD(R.oNeck,nP);setD(R.neck,nP);
  setD(R.neckSh,'');
  const cd=dir(p.hd),cn=[-cd[1],cd[0]],cb=mv(q.S,p.hd,1);
  setD(R.collar,'M'+P2(add(cb,cn,F?7:6.4))+'Q'+P2(add(cb,cd,-3.4))+' '+P2(add(cb,cn,F?-7:-6.4)));
  const C=q.C;R.head.setAttribute('transform',`translate(${C[0].toFixed(1)} ${C[1].toFixed(1)}) rotate(${(180-p.hd).toFixed(1)}) scale(1.06) translate(0 -1)`);
  R.sh.setAttribute('cx',((q.l1.A[0]+q.l2.A[0]+q.H[0])/3).toFixed(1));
  if(ex.band){const ls=R.bn.children;ex.band.forEach((b,i)=>{const a=q.J[b[0]],c=Array.isArray(b[1])?b[1]:q.J[b[1]];ls[i].setAttribute('x1',a[0]);ls[i].setAttribute('y1',a[1]);ls[i].setAttribute('x2',c[0]);ls[i].setAttribute('y2',c[1])})}}
