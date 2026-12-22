// Emu War, 1932. Outback palette.
const O={sky1:'#f3dcae',sky2:'#e8a868',line:'rgba(255,248,225,.5)',far:'#c9824a',soil:'#b5562f',soil2:'#8e3d24',dash:'rgba(246,222,180,.45)',khaki:'#8a7a4a',khaki2:'#6b5e38'};
function outback(t,shift=0,y=1230){sky(O.sky1,O.sky2,O.line,t);hills(y-10,70,O.far,2,shift*.12);ground(y,O.soil,O.dash,shift)}
/* emu: (x,y)=feet, s=1 is about 330 px tall, d=facing, run=leg phase|null, eat 0..1 */
function emu(x,y,s,d=1,run=null,eat=0,t=0){g.save();g.translate(x,y);g.scale(s*d,s);g.lineCap='round';g.lineJoin='round';
 const w=run==null?0:Math.sin(run)*46,b=run==null?0:Math.abs(Math.cos(run))*12;g.translate(0,-b);
 const leg=(k,c)=>{const lift=Math.max(0,k*.45);g.strokeStyle=c;g.lineWidth=11;g.beginPath();g.moveTo(-6,-120);g.lineTo(-22+k*.35,-66-lift);g.lineTo(k,-6-lift);g.stroke();g.lineWidth=7;g.beginPath();g.moveTo(k-4,-5-lift);g.lineTo(k+24,-2-lift);g.moveTo(k,-6-lift);g.lineTo(k+18,-12-lift);g.stroke()};
 leg(-w,'#4a3a2e');
 const nx=mix(62,118,eat),ny=mix(-300,-34,eat);
 g.strokeStyle='#4c6a72';g.lineWidth=24;g.beginPath();g.moveTo(48,-168);g.bezierCurveTo(mix(92,120,eat),mix(-200,-170,eat),mix(48,130,eat),mix(-250,-110,eat),nx,ny);g.stroke();
 g.strokeStyle='#33474e';g.lineWidth=5;for(let i=0;i<5;i++){const u=.2+i*.16;g.beginPath();g.moveTo(mix(52,nx,u)+4,mix(-172,ny,u));g.lineTo(mix(52,nx,u)+14,mix(-172,ny,u)+10);g.stroke()}
 g.save();g.translate(nx,ny);g.rotate(eat*.9);g.fillStyle='#33474e';g.beginPath();g.ellipse(6,-4,22,17,.1,0,TAU);g.fill();g.fillStyle='#1d262b';g.beginPath();g.moveTo(20,-12);g.quadraticCurveTo(48,-8,56,2);g.quadraticCurveTo(40,6,20,6);g.fill();
 g.strokeStyle='#1d262b';g.lineWidth=4;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-6+i*5,-18);g.lineTo(-14+i*5,-32);g.stroke()}
 g.fillStyle=P.gold;g.beginPath();g.arc(12,-8,7,0,TAU);g.fill();g.fillStyle='#14100c';g.beginPath();g.arc(13,-8,3.4,0,TAU);g.fill();if((t%2.6)<.12){g.fillStyle='#33474e';g.beginPath();g.arc(12,-8,8,0,TAU);g.fill()}g.restore();
 g.fillStyle='#5f4a37';g.beginPath();g.moveTo(64,-176);g.bezierCurveTo(40,-222,-50,-222,-92,-168);g.quadraticCurveTo(-126,-120,-112,-84);g.quadraticCurveTo(-60,-88,-20,-92);g.quadraticCurveTo(52,-98,64,-176);g.fill();
 g.save();g.clip();for(let i=0;i<46;i++){const u=rnd(i)*180-116,v=-212+rnd(i+60)*112;g.strokeStyle=['#7d6448','#463526','#8f7655'][i%3];g.lineWidth=4;g.beginPath();g.moveTo(u,v);g.quadraticCurveTo(u-18,v+16,u-26,v+44);g.stroke()}g.restore();
 g.strokeStyle='#5f4a37';g.lineWidth=6;for(let i=0;i<8;i++){g.beginPath();g.moveTo(-100+i*5,-96);g.lineTo(-122+i*6,-62-(i%2)*8);g.stroke()}
 leg(w,'#5c4838');g.restore()}
/* Lewis gun on bipod, muzzle at (x,y), pointing d */
function lewis(x,y,s,d=1,a=0){g.save();g.translate(x,y);g.scale(s*d,s);g.rotate(a);g.strokeStyle=P.ink;g.lineCap='round';g.lineWidth=7;g.beginPath();g.moveTo(-50,4);g.lineTo(-74,64);g.moveTo(-50,4);g.lineTo(-30,64);g.stroke();
 g.fillStyle='#2c3238';g.fillRect(-150,-13,138,26);g.fillStyle='#434b52';for(let i=0;i<6;i++)g.fillRect(-142+i*21,-13,5,26);g.fillStyle='#15202a';g.fillRect(-12,-6,16,12);g.fillStyle='#2c3238';g.fillRect(-222,-11,74,22);g.fillStyle=P.wood3;poly(g,[[-222,-10],[-296,-2],[-300,34],[-222,12]]);g.fill();g.fillStyle='#15202a';g.fillRect(-228,-32,82,18);g.fillStyle='#434b52';g.fillRect(-220,-36,66,5);g.fillStyle='#15202a';g.fillRect(-206,10,12,26);g.restore()}
function flash(x,y,s,d,on){if(!on)return;g.save();g.translate(x,y);g.scale(s*d,s);for(const [k,c] of [[1,P.gold],[.55,P.cream]]){g.fillStyle=c;poly(g,[[0,-10*k],[46*k,-34*k],[38*k,-10*k],[96*k,0],[38*k,10*k],[46*k,34*k],[0,10*k]]);g.fill()}g.restore()}
const digger=(x,y,h,d=1,o={})=>person(x,y,h,d,{coat:O.khaki,legs:O.khaki2,hat:'slouch',hatCol:'#6b5a32',belt:P.wood2,...o});
function truck(x,y,s,a){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#3f5a4a';g.fillRect(-250,-150,250,66);g.strokeStyle='#2c4236';g.lineWidth=5;for(let i=1;i<5;i++){g.beginPath();g.moveTo(-250+i*50,-150);g.lineTo(-250+i*50,-84);g.stroke()}
 g.fillStyle='#4a6a57';poly(g,[[0,-84],[0,-236],[92,-236],[110,-150],[212,-142],[222,-84]]);g.fill();g.fillStyle='#f0ddb0';poly(g,[[22,-216],[80,-216],[94,-156],[22,-156]]);g.fill();g.fillStyle=P.ink;g.fillRect(-256,-92,482,16);g.fillStyle=P.gold;g.beginPath();g.arc(218,-122,12,0,TAU);g.fill();g.strokeStyle=P.ink;g.lineWidth=5;for(let i=0;i<4;i++){g.beginPath();g.moveTo(140+i*16,-138);g.lineTo(140+i*16,-98);g.stroke()}
 wheel(-180,-46,46,a);wheel(150,-46,46,a);g.restore()}
episode([
 (t,L)=>{ // hook
  sky(O.sky1,O.sky2,O.line,t);sun(800,900,92,'#f6d58a',true,t);hills(1290,70,O.far,2);ground(1300,O.soil,O.dash,0,1);
  for(let i=0;i<5;i++)emu(610+i*105,1330+i%2*26,.55,-1,null,0,t+i*.7);
  emu(840,1530,1.32,-1,null,.05+.05*Math.sin(t*2),t+.8);
  digger(150,1500,330,1,{arm:1.25,arm2:1.0,lean:.05});digger(60,1420,280,1);lewis(425,1392,1.05,1,0);
  g.strokeStyle=P.ink;g.lineWidth=0;
  cap(t,-1,L[0].e*.62,[{t:'AUSTRALIA SENT'},{t:'*MACHINE* *GUNS*'}],{y:262,s:150,col:P.ink,hl:P.red});
  cap(t,L[0].e*.62,99,[{t:'TO FIGHT'},{t:'*BIRDS*'}],{y:258,s:170,col:P.ink,hl:P.red,hold:1});small(t,-1,99,'Western Australia, 1932',205,P.ink,60)},
 (t,L,T)=>{ // invasion
  const sh=-t*70;sky(O.sky1,O.sky2,O.line,t);hills(1130,60,O.far,1);
  g.fillStyle='#d9a03a';g.fillRect(0,1130,W,H);wheat(1200,t,0,'#b97f28','#e8bb58',90,60,3);
  for(let i=0;i<9;i++)emu(((i*170+t*150)%1500)-200,1290+rnd(i)*30,.5,1,t*9+i*1.3,0,t);
  wheat(1400,t,0,'#c98f2c','#f0c869',130,54,8);
  for(let i=0;i<6;i++)emu(((i*290+t*210)%1700)-260,1560+rnd(i+4)*40,.98,1,t*9.5+i*2.1,i==2?.0:0,t);
  wheat(1720,t,0,'#a9701f','#dba845',190,44,5);wheat(1930,t,0,'#8c5a18','#c48f35',230,40,6);
  big(t,.05,99,count(20000,pr(t,.1,1.7)),470,250,P.red);cap(t,L[0].e*.3,99,[{t:'EMUS IN THE WHEAT'}],{y:505,s:128,col:P.ink,hold:1})},
 (t,L)=>{ // the force
  g.fillStyle='#7a2f1e';g.fillRect(0,0,W,H);sky('#7e3320','#b8512d','rgba(246,222,180,.18)',t*.4);
  const a=L[0].e,q=[a*.2,a*.42,a*.7];
  const row=(k,y,n,s,f)=>{const p=pr(t,q[k],q[k]+.25);if(p<=0)return;g.save();g.globalAlpha=p;g.translate((1-back(p))*-120,0);f();g.font=(n.length>3?172:230)+'px Anton';g.fillStyle=P.gold;g.fillText(n,535,y);g.font='80px Anton';g.fillStyle=P.cream;g.fillText(s,540,y+108);g.restore()};
  row(0,560,'3','MEN',()=>{for(let i=0;i<3;i++)digger(150+i*125,690,330,1,{arm:.15})});
  row(1,1010,'2','MACHINE GUNS',()=>{lewis(490,870,1.35);lewis(490,1040,1.35)});
  row(2,1460,count(10000,pr(t,q[2],q[2]+.7)),'BULLETS',()=>{for(let i=0;i<28;i++){const x=120+(i%7)*56,y=1400+Math.floor(i/7)*52;g.fillStyle=P.gold;g.fillRect(x,y,17,34);g.fillStyle='#c9743a';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+8.5,y-24,x+17,y);g.fill()}});
  cap(t,.05,99,[{t:'THE ARMY SENT'}],{y:150,s:130,hold:1})},
 (t,L,T)=>{ // ambush at the dam
  const f0=L[1].s+.2,f1=f0+.95,jam=L[1].s+(L[1].e-L[1].s)*.76,run=pr(t,f0+.25,f0+2.6);
  sky(O.sky1,O.sky2,O.line,t);hills(1130,60,O.far,4);ground(1140,O.soil,O.dash,0,3);
  g.fillStyle='#3f8088';g.beginPath();g.ellipse(690,1270,470,74,0,0,TAU);g.fill();g.strokeStyle='rgba(246,235,208,.55)';g.lineWidth=5;for(let i=0;i<9;i++){const x=330+rnd(i)*620,y=1230+rnd(i+3)*76;g.beginPath();g.moveTo(x,y);g.lineTo(x+60+Math.sin(t*2+i)*14,y);g.stroke()}
  for(let i=0;i<13;i++){const sd=rnd(i+2)>.35?1:-1,go=run*run*(1100+rnd(i)*700)*sd,x0=360+i*56,y0=(i%3==0?1190:i%3==1?1345:1400)+rnd(i)*16;emu(mix(x0+240*(1-pr(t,0,L[0].e)),x0,1)+go,y0,.5+(i%3)*.08,run>0?sd:-1,run>0||t<L[0].e*.8?t*(run>0?15:7)+i:null,run>0?0:(i%4==1?.9*pr(t,L[0].e*.7,L[0].e):0),t+i)}
  puffs(640,1400,run,16,900,120,'235,190,140',4,110);
  const on=t>f0&&t<f1,rec=on?Math.sin(t*55)*7:0;
  ground(1560,O.soil2,O.dash,0,6,5);digger(215,1660,360,1,{arm:1.35,arm2:1.15,lean:.12});lewis(520+rec,1486,1.25,1,0);flash(530,1486,1.15,1,on&&Math.sin(t*55)>-.2);
  bush(120,1700,2.6,'#66703a');bush(420,1730,2.2,'#59643a');bush(20,1760,2.4,'#4b5732');
  if(t>jam)puffs(330,1460,pr(t,jam,jam+2),9,60,260,'80,80,80',2,70);
  cap(t,.05,L[1].s-.05,[{t:'WAIT FOR'},{t:'*1,000* EMUS...'}],{y:230,s:150,col:P.ink,hl:P.red});
  cap(t,L[1].s,jam-.02,[{t:'*FIRE!*'}],{y:270,s:240,col:P.ink,hl:P.red});
  stamp('GUN JAMMED',540,470,150,P.red,pr(t,jam,jam+.22),-.07)},
 (t,L,T)=>{ // truck chase
  const sh=t*620;outback(t,sh,1180);for(let i=0;i<4;i++)bush(((i*420-sh*.6)%1700+1700)%1700-250,1250,1.4,'#7d7a3e');
  const lead=es(pr(t,L[0].e*.45,L[0].e+.1));
  for(let i=0;i<4;i++)emu(mix(560+i*120,1010+i*260,lead)+Math.sin(t*3+i)*12,1400+(i%2)*60,.72+(i%2)*.1,1,t*17+i*1.7,0,t);
  const by=Math.abs(Math.sin(t*11))*14,x=mix(330,250,lead);puffs(x-260,1690,(t*1.4)%1,9,160,120,'235,190,140',1,120);puffs(x-300,1690,(t*1.4+.5)%1,9,160,120,'235,190,140',7,120);
  g.save();g.translate(0,-by);g.rotate(Math.sin(t*9)*.012);digger(x-150,1540,300,1,{arm:1.4,arm2:1.2});lewis(x+80,1398,.95,1,-.06+Math.sin(t*13)*.07);truck(x,1690,1.15,t*14);g.restore();
  cap(t,.05,L[0].e*.55,[{t:'NEW PLAN:'},{t:'GUN ON A *TRUCK*'}],{y:240,s:150,col:P.ink,hl:P.red});
  cap(t,L[0].e*.55,99,[{t:'THE EMUS'},{t:'WERE *FASTER*'}],{y:240,s:150,col:P.ink,hl:P.red,hold:1})},
 (t,L,T)=>{ // retreat
  sky('#8a3a2a','#eaa35e','rgba(255,220,170,.3)',t);sun(540,1130,210,'#f6cf7a',false);hills(1240,50,'#6d2f22',5);ground(1250,'#4f241b','rgba(246,200,150,.28)',0,4);
  for(let i=0;i<3;i++){const x=700+i*120+t*46,h=250-i*8;person(x,1330,h,1,{coat:'#2a1a16',coat2:'#2a1a16',legs:'#2a1a16',skin:'#2a1a16',hat:'slouch',hatCol:'#2a1a16',walk:t*6+i,lean:.09})}
  for(let i=0;i<4;i++)emu(110+i*105,1420+i%2*34,.62,1,null,0,t+i*.6);emu(300,1740,1.5,1,null,.03+.03*Math.sin(t*2),t+1.6);
  cap(t,.05,99,[{t:'IN ABOUT A WEEK,'},{t:'THE ARMY *LEFT*'}],{y:250,s:150,hold:1})},
 (t,L)=>{ // second try
  sky('#efe0be','#e0c594','rgba(255,250,232,.6)',t*.3);const e=L[0].e,q=pr(t,.1,e*.5);
  cap(t,.05,99,[{t:'SECOND TRY'}],{y:170,s:130,col:P.ink,hold:1});big(t,.1,99,count(986,q),640,300,P.red);cap(t,.3,99,[{t:'EMUS CLAIMED'}],{y:670,s:104,col:P.ink,hold:1});
  const p=pr(t,e*.62,e*.62+.2);if(p>0){g.globalAlpha=p;for(let i=0;i<10;i++){const z=pr(t,e*.62+i*.06,e*.62+i*.06+.15);if(z<=0)continue;const x=140+i*62,y=1230-(1-back(z))*60;g.fillStyle=P.gold;g.fillRect(x,y,34,96);g.fillStyle='#b5562f';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+17,y-66,x+34,y);g.fill();g.fillStyle='rgba(21,32,42,.3)';g.fillRect(x,y+80,34,6)}g.font='110px Anton';g.fillStyle=P.ink;g.fillText('=',778,1290);emu(885,1350,.62,-1,null,0,t);g.globalAlpha=1}
  cap(t,e*.7,99,[{t:'*10* BULLETS PER BIRD'}],{y:1430,s:112,col:P.ink,hl:P.red,hold:1})},
 (t,L,T)=>{ // the winner
  sky(O.sky1,O.sky2,O.line,t);sun(540,1130,300,'#f6d58a',true,t);hills(1420,50,O.far,3);ground(1430,O.soil,O.dash,0,2);
  for(let i=0;i<6;i++)emu(90+i*180,1500+i%2*24,.5,i%2?1:-1,null,i%3==0?.8:0,t+i*.8);
  emu(480,1810,2.45,1,null,.02*Math.sin(t*2.2),t+.5);
  const w=L[0].s+(L[0].e-L[0].s)*.52;cap(t,.05,w-.05,[{t:'OUT OF'},{t:'*20,000*'}],{y:240,s:170,col:P.ink,hl:P.red});
  cap(t,w,99,[{t:'THE EMUS'},{t:'*WON*'}],{y:200,s:200,col:P.ink,hl:P.red,hold:1})}
]);
