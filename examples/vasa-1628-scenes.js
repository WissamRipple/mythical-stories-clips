// Reference only: ship drawings and scenes from the first short (older format with fixed times). Reuse the drawing functions.
/* ---- side view, bow right, origin = waterline amidships ---- */
const sheer=x=>{const u=x/430;return -178-(u<0?165*Math.pow(-u,2.1):42*u*u)};
function hullPath(c){c.beginPath();c.moveTo(-438,sheer(-430)-6);for(let x=-430;x<=400;x+=20)c.lineTo(x,sheer(x));c.lineTo(420,-222);c.bezierCurveTo(432,-120,418,-30,340,96);c.lineTo(-370,96);c.bezierCurveTo(-400,30,-402,-60,-418,-140);c.closePath()}
function flag(c,x,y,w,h,t){const n=14;const pt=(u,v)=>[x-u*w,y+v*h+Math.sin(u*5-t*7)*10*u];const strip=(u0,u1,v0,v1,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=n;i++){const p=pt(mix(u0,u1,i/n),v0);i?c.lineTo(...p):c.moveTo(...p)}for(let i=n;i>=0;i--)c.lineTo(...pt(mix(u0,u1,i/n),v1));c.fill()};strip(0,1,0,1,'#27578a');strip(0,1,.4,.6,P.gold);strip(.28,.42,0,1,P.gold)}
function sail(c,x,y,wt,wb,h,b){ // three-quarter billowing square sail
 c.fillStyle=P.sail;c.beginPath();c.moveTo(x-wt/2,y);c.lineTo(x+wt/2,y);c.quadraticCurveTo(x+wt/2+b*1.25,y+h*.55,x+wb/2+b*.3,y+h);c.quadraticCurveTo(x+b*.6,y+h-24,x-wb/2,y+h);c.quadraticCurveTo(x-wt/2+b*.75,y+h*.5,x-wt/2,y);c.fill();
 c.save();c.clip();c.strokeStyle=P.sailS;c.lineWidth=5;for(let i=1;i<6;i++){const u=i/6;c.beginPath();c.moveTo(x-wt/2+wt*u,y);c.quadraticCurveTo(x-wt/2+wt*u+b,y+h*.5,x-wb/2+wb*u+b*.15,y+h);c.stroke()}
 c.fillStyle=P.sailS;c.beginPath();c.moveTo(x-wt/2,y);c.quadraticCurveTo(x-wt/2+b*.75,y+h*.5,x-wb/2,y+h);c.lineTo(x-wb/2+34,y+h);c.quadraticCurveTo(x-wt/2+b*.75+26,y+h*.5,x-wt/2+18,y);c.fill();c.restore();
 c.strokeStyle=P.ink;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(x-wt/2-14,y);c.lineTo(x+wt/2+14,y);c.stroke()}
function furled(c,x,y,w){c.strokeStyle=P.sail;c.lineWidth=17;c.lineCap='round';c.beginPath();c.moveTo(x-w/2,y+8);c.lineTo(x+w/2,y+8);c.stroke();c.strokeStyle=P.sailS;c.lineWidth=3;for(let i=-4;i<5;i++){c.beginPath();c.moveTo(x+i*w/9,y);c.lineTo(x+i*w/9+5,y+17);c.stroke()}c.strokeStyle=P.ink;c.lineWidth=8;c.beginPath();c.moveTo(x-w/2-12,y-3);c.lineTo(x+w/2+12,y-3);c.stroke()}
function shipSide(c,t,o={}){const sails=o.sails??1,open=o.open??1,b=(o.b??38)+Math.sin(t*1.7)*5;
 const M=[[-275,-300,-640],[-30,-180,-900],[245,-190,-810]];
 c.lineCap='round';c.strokeStyle=P.ink;
 // bowsprit
 c.lineWidth=15;c.beginPath();c.moveTo(395,-205);c.lineTo(665,-365);c.stroke();
 const masts=o.masts??1;
 if(masts>0)M.forEach(m=>{const top=mix(m[1]-40,m[2],masts);c.lineWidth=17;c.beginPath();c.moveTo(m[0],m[1]+30);c.lineTo(m[0],mix(m[1],top,.55));c.stroke();c.lineWidth=11;c.beginPath();c.moveTo(m[0],mix(m[1],top,.5));c.lineTo(m[0],top);c.stroke();
  if(masts>.9){c.lineWidth=2.5;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(m[0]+i*17-18,sheer(m[0]));c.lineTo(m[0],mix(m[1],top,.52));c.stroke()}c.fillStyle=P.ink;c.fillRect(m[0]-24,mix(m[1],top,.52)-6,48,16)}});
 if(masts>.9){c.lineWidth=3;[[660,-362,245,-800],[640,-350,245,-590],[245,-790,-30,-880],[245,-560,-30,-600],[-30,-880,-275,-620],[-275,-620,-430,-350]].forEach(l=>{c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3]);c.stroke()})}
 if(sails){furled(c,-30,-535,250);sail(c,-30,-815,130,220,235,b);sail(c,245,-520,205,225,215,b);sail(c,245,-740,115,185,190,b);
  c.fillStyle=P.sail;c.beginPath();c.moveTo(-395,-400);c.lineTo(-175,-640);c.quadraticCurveTo(-190+b*.6,-480,-235,-345);c.quadraticCurveTo(-310,-350,-395,-400);c.fill();c.strokeStyle=P.ink;c.lineWidth=8;c.beginPath();c.moveTo(-410,-385);c.lineTo(-165,-652);c.stroke();}
 if(masts>.9){flag(c,-30,-905,95,46,t);flag(c,245,-815,70,34,t+1);
  c.strokeStyle=P.ink;c.lineWidth=8;c.beginPath();c.moveTo(-432,-330);c.lineTo(-470,-520);c.stroke();flag(c,-470,-520,170,92,t+.5)}
 // beakhead
 c.fillStyle=P.wood2;c.beginPath();c.moveTo(405,-150);c.lineTo(545,-196);c.lineTo(556,-168);c.quadraticCurveTo(480,-105,408,-88);c.fill();c.strokeStyle=P.gold;c.lineWidth=5;c.beginPath();c.moveTo(410,-140);c.lineTo(540,-182);c.stroke();
 // lion figurehead
 c.fillStyle=P.gold;c.beginPath();c.ellipse(566,-196,26,15,-.5,0,TAU);c.fill();c.beginPath();c.arc(588,-216,15,0,TAU);c.fill();c.beginPath();c.moveTo(585,-205);c.lineTo(612,-196);c.lineTo(580,-190);c.fill();
 // hull
 hullPath(c);c.fillStyle=o.hull??P.wood;c.fill();c.save();c.clip();
 c.fillStyle=P.wood2;c.fillRect(-460,-22,950,140);
 c.lineWidth=3;c.strokeStyle='rgba(30,14,8,.42)';for(let k=0;k<17;k++){c.beginPath();for(let x=-440;x<=430;x+=20){const y=sheer(x)*(1-k*.075)+k*7;x>-440?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
 c.strokeStyle=P.wood3;c.lineWidth=2;for(let i=0;i<120;i++){const x=-430+rnd(i)*840,l=20+rnd(i+7)*50,k=rnd(i+50)*12;c.beginPath();c.moveTo(x,sheer(x)*(1-k*.075)+k*7+3);c.lineTo(x+l,sheer(x+l)*(1-k*.075)+k*7+3);c.stroke()}
 // wales
 [[.16,8],[.52,11],[.83,11]].forEach(([k,w])=>{c.strokeStyle=P.ink;c.lineWidth=w;c.beginPath();for(let x=-440;x<=430;x+=20){const y=sheer(x)*(1-k)-8*k;x>-440?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()});
 // red & gold upperworks aft
 c.fillStyle=P.red;c.beginPath();for(let x=-440;x<=-150;x+=10){const y=sheer(x);x>-440?c.lineTo(x,y):c.moveTo(x,y)}for(let x=-150;x>=-440;x-=10)c.lineTo(x,sheer(x)*.86-6);c.fill();
 c.fillStyle=P.gold;for(let i=0;i<15;i++){const x=-425+i*19;c.beginPath();c.arc(x,sheer(x)*.925-3,5,0,TAU);c.fill()}
 c.restore();
 c.strokeStyle=P.gold;c.lineWidth=7;c.beginPath();for(let x=-436;x<=405;x+=20){x>-436?c.lineTo(x,sheer(x)):c.moveTo(x,sheer(x))}c.stroke();
 // quarter gallery
 c.fillStyle=P.wood2;c.beginPath();c.moveTo(-446,-262);c.lineTo(-352,-248);c.lineTo(-352,-170);c.lineTo(-436,-150);c.closePath();c.fill();c.fillStyle=P.gold;for(let i=0;i<4;i++){c.fillRect(-436+i*21,-244+i*2,13,34)}c.fillRect(-444,-268,98,8);c.fillRect(-438,-196,88,6);c.beginPath();c.moveTo(-452,-268);c.lineTo(-400,-306);c.lineTo(-344,-262);c.fill();
 // gunports
 const op=typeof open==='function'?open:()=>open;let n=0;
 [[.3,-300,350,11],[.66,-330,350,12]].forEach(([k,x0,x1,N],r)=>{for(let i=0;i<N;i++){const x=mix(x0,x1,i/(N-1)),y=sheer(x)*(1-k)-14*k-(r?14:0),q=cl(op(n++));
  c.fillStyle=P.ink;c.fillRect(x-15,y-14,30,29);
  if(q>.02){c.fillStyle=P.red;c.fillRect(x-15,y-14-26*q,30,26*q);c.fillStyle=P.gold;c.beginPath();c.arc(x,y-14-13*q,6*q,0,TAU);c.fill();const m=cl(q*1.6-.6);c.fillStyle=P.gold;c.beginPath();c.arc(x,y+1,12*m,0,TAU);c.fill();c.fillStyle='#1a1008';c.beginPath();c.arc(x,y+1,6*m,0,TAU);c.fill()}
  else{c.strokeStyle=P.wood3;c.lineWidth=2;c.strokeRect(x-13,y-12,26,25)}}})}
/* ---- stern view, origin = waterline centre ---- */
function sternHull(c){c.beginPath();c.moveTo(-88,-352);c.bezierCurveTo(-96,-240,-146,-150,-148,-60);c.bezierCurveTo(-150,20,-120,72,-22,112);c.lineTo(22,112);c.bezierCurveTo(120,72,150,20,148,-60);c.bezierCurveTo(146,-150,96,-240,88,-352);c.closePath()}
const halfW=y=>y>-60?mix(148,150,1):y>-150?mix(148,137,(-60-y)/90):mix(137,88,Math.pow((-150-y)/202,.75));
function sideGuns(c,k=1){[[-46,1],[-128,.9]].forEach(([y,s])=>[-1,1].forEach(d=>{const x=d*halfW(y);c.save();c.translate(x,y);c.scale(d,1);c.fillStyle=P.red;c.save();c.rotate(-.5);c.fillRect(-2,-26,36*s,8);c.restore();c.fillStyle='#1a1008';c.fillRect(-8,-14,9,26);c.fillStyle=P.gold;c.fillRect(-4,-8,44*s*k,15);c.fillRect(34*s*k,-11,9,21);c.restore()}))}
function shipStern(c,t,o={}){const b=Math.sin(t*2)*4;c.lineCap='round';
 c.strokeStyle=P.ink;c.lineWidth=17;c.beginPath();c.moveTo(0,-330);c.lineTo(0,-905);c.stroke();
 c.lineWidth=2.5;for(let i=0;i<4;i++)[-1,1].forEach(d=>{c.beginPath();c.moveTo(d*(136-i*9),-180);c.lineTo(d*5,-640);c.stroke()});
 const sq=(y,wt,wb,h)=>{c.fillStyle=P.sail;c.beginPath();c.moveTo(-wt,y);c.lineTo(wt,y);c.quadraticCurveTo(wt+18+b,y+h*.5,wb,y+h);c.quadraticCurveTo(0,y+h-46,-wb,y+h);c.quadraticCurveTo(-wt-18+b,y+h*.5,-wt,y);c.fill();c.save();c.clip();c.strokeStyle=P.sailS;c.lineWidth=5;for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(i*wt/4.5,y);c.quadraticCurveTo(i*wt/4.2+8,y+h*.5,i*wb/4.5,y+h);c.stroke()}c.restore();c.strokeStyle=P.ink;c.lineWidth=10;c.beginPath();c.moveTo(-wt-18,y);c.lineTo(wt+18,y);c.stroke()};
 sq(-610,176,190,235);sq(-860,96,164,215);flag(c,0,-930,100,48,t);
 sideGuns(c);sternHull(c);c.fillStyle=P.wood;c.fill();c.save();c.clip();
 c.fillStyle=P.wood2;c.fillRect(-160,-34,320,160);c.strokeStyle='rgba(30,14,8,.45)';c.lineWidth=3;for(let y=-350;y<120;y+=15){c.beginPath();c.moveTo(-160,y);c.quadraticCurveTo(0,y+9,160,y);c.stroke()}
 c.fillStyle=P.red;c.fillRect(-150,-352,300,112);c.fillStyle=P.ink;[-240,-176,-100].forEach(y=>c.fillRect(-160,y,320,8));
 c.fillStyle=P.gold;[-236,-172].forEach(y=>c.fillRect(-160,y-10,320,6));
 for(let i=-3;i<=3;i++){c.fillStyle=P.gold;c.fillRect(i*32-11,-226,22,38);c.fillStyle='#3a2414';c.fillRect(i*32-1.5,-226,3,38);c.fillRect(i*32-11,-208,22,3)}
 for(let i=-3;i<=3;i++){c.fillStyle=P.gold;c.beginPath();c.arc(i*36,-140,9,0,TAU);c.fill();c.fillRect(i*36-6,-134,12,24)}
 c.restore();
 // arms: two lions & crowned shield
 c.fillStyle=P.gold;[-1,1].forEach(d=>{c.save();c.scale(d,1);c.beginPath();c.ellipse(46,-284,12,27,.35,0,TAU);c.fill();c.beginPath();c.arc(37,-315,11,0,TAU);c.fill();c.lineWidth=7;c.strokeStyle=P.gold;c.beginPath();c.moveTo(40,-296);c.lineTo(22,-300);c.moveTo(48,-268);c.lineTo(34,-250);c.moveTo(56,-275);c.quadraticCurveTo(80,-285,70,-312);c.stroke();c.restore()});
 c.fillStyle='#27578a';c.strokeStyle=P.gold;c.lineWidth=5;c.beginPath();c.moveTo(-19,-306);c.lineTo(19,-306);c.lineTo(19,-275);c.quadraticCurveTo(14,-258,0,-252);c.quadraticCurveTo(-14,-258,-19,-275);c.closePath();c.fill();c.stroke();
 c.fillStyle=P.gold;poly(c,[[-17,-311],[-21,-332],[-9,-321],[0,-338],[9,-321],[21,-332],[17,-311]]);c.fill();
 c.beginPath();c.moveTo(-98,-350);c.quadraticCurveTo(0,-398,98,-350);c.lineTo(92,-338);c.quadraticCurveTo(0,-374,-92,-338);c.fill();
 c.strokeStyle=P.wood2;c.lineWidth=14;c.beginPath();c.moveTo(0,-90);c.lineTo(0,112);c.stroke();
 [-60,0,60].forEach(x=>{c.fillStyle=P.ink;c.fillRect(x-7,-378,4,20);c.fillStyle=P.gold;c.fillRect(x-13,-398+(x?6:-6),17,22)})}
/* cutaway */
function man(c,x,y,run,d,col){c.save();c.translate(x,y);c.scale(d,1);c.rotate(.16);c.strokeStyle=col;c.fillStyle=col;c.lineCap='round';c.lineWidth=5;const s=Math.sin(run)*10;c.beginPath();c.moveTo(0,-19);c.lineTo(s,-1);c.moveTo(0,-19);c.lineTo(-s,-2);c.stroke();c.lineWidth=9;c.beginPath();c.moveTo(0,-20);c.lineTo(1,-32);c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(0,-31);c.lineTo(s*.8+5,-23);c.stroke();c.beginPath();c.arc(3,-42,6,0,TAU);c.fill();c.fillRect(-5,-49,16,4);c.restore()}
function section(c,t,o={}){
 c.strokeStyle=P.ink;c.lineCap='butt';c.lineWidth=20;c.beginPath();c.moveTo(0,100);c.lineTo(0,-376);c.stroke();
 sideGuns(c);sternHull(c);c.fillStyle='#d9b27c';c.fill();c.save();c.clip();
 c.fillStyle='#c79a62';c.fillRect(-160,-88,320,82);c.fillStyle='#b98850';c.fillRect(-160,-6,320,140);
 c.fillStyle='#e4c391';c.fillRect(-160,-360,320,128);
 // ballast
 c.fillStyle='#6d7276';for(let r=0;r<4;r++)for(let i=-6;i<7;i++){c.beginPath();c.ellipse(i*22+(r%2)*11,106-r*13,12,8,rnd(r*9+i)*1,0,TAU);c.fillStyle=rnd(r*13+i)>.5?'#6d7276':'#53595e';c.fill()}
 c.fillStyle=P.wood2;[56,-6,-88,-172].forEach(y=>{c.fillRect(-160,y,320,10);for(let i=-5;i<6;i++)c.fillRect(i*28-5,y+10,10,7)});
 // cannons indoors
 [-6,-88].forEach(y=>[-1,1].forEach(d=>{c.save();c.translate(d*92,y);c.scale(d,1);c.fillStyle=P.red;c.fillRect(-26,-22,46,14);c.fillStyle=P.ink;c.beginPath();c.arc(-16,-6,7,0,TAU);c.arc(12,-6,7,0,TAU);c.fill();c.fillStyle=P.gold;c.beginPath();c.moveTo(-34,-47);c.lineTo(60,-46);c.lineTo(60,-33);c.lineTo(-34,-28);c.fill();c.beginPath();c.arc(-38,-37,6,0,TAU);c.fill();c.restore()}));
 c.fillStyle=P.wood2;c.fillRect(-9,-360,18,480);
 // barrels in hold
 [-70,-40,42,74].forEach(x=>{c.fillStyle=P.wood;c.beginPath();c.ellipse(x,38,14,18,0,0,TAU);c.fill();c.fillStyle=P.ink;c.fillRect(x-14,30,28,3);c.fillRect(x-14,43,28,3)});
 c.restore();
 // open waist: cut top above weather deck
 sternHull(c);c.strokeStyle=P.wood;c.lineWidth=20;c.stroke();c.strokeStyle=P.wood2;c.lineWidth=5;c.stroke();
 if(o.men!=null){for(let i=0;i<30;i++){const lag=(i%15)/15*.5;const u=o.men(t-lag*.5),d=o.dir(t-lag*.5);const row=2-Math.floor(i/10);c.save();c.translate(cl(u*44+((i%10)-4.5)*9.4+row*3.5,-98,98),-173-row*13);c.scale(.8,.8);man(c,0,0,t*22+i*1.7,d,['#15202a',P.red,'#27578a',P.wood2][(i*7+row)%4]);c.restore()}}
}
/* ===== scenes (local time) ===== */
function s1(t){ // 4.2
 sky('#f0dcb0','#e6b873','rgba(255,248,225,.55)',t);town(1290,t,-t*14);gulls(t);
 sea(1330,7,420,-t*1.2,P.sea,'rgba(246,235,208,.4)',3,1);
 g.save();const x=mix(430,600,t/4.2);g.translate(x,1452+Math.sin(t*1.8)*7);g.rotate(Math.sin(t*1.5)*.018);g.scale(.86,.86);shipSide(g,t,{open:1});g.restore();
 sea(1450,11,360,-t*2.2,P.sea2,'rgba(246,235,208,.45)',5,2);sea(1620,14,460,-t*3,P.sea3,'rgba(246,235,208,.28)',6,3);
 cap(t,-1,2.15,[{t:"THE BALTIC'S"},{t:'*MIGHTIEST* WARSHIP'}],{y:230,col:P.ink,hl:P.red,s:150});
 cap(t,2.15,9,[{t:'SANK ON ITS'},{t:'*FIRST* *VOYAGE*'}],{y:230,col:P.ink,hl:P.red,s:150,hold:1});
 small(t,-1,9,'Stockholm, 10 August 1628',210,P.ink,60)}
function s2(t){ // 4.8
 sky('#7e2b1f','#c9562f','rgba(240,190,120,.16)',t);
 const z=mix(1.55,1.72,es(t/4.8));sea(1400,8,460,-t*1.1,P.sea,'rgba(246,235,208,.35)',2,4);
 g.save();g.translate(mix(700,360,es(t/4.8)),1470+Math.sin(t*1.8)*6);g.rotate(Math.sin(t*1.5)*.012);g.scale(z,z);
 shipSide(g,t,{sails:0,masts:.0,open:n=>back(pr(t,.45+(n%12)*.13+(n>10?.1:0),.75+(n%12)*.13+(n>10?.1:0)))});g.restore();
 sea(1490,11,380,-t*2,P.sea2,'rgba(246,235,208,.4)',5,5);sea(1660,14,480,-t*2.8,P.sea3,'rgba(246,235,208,.25)',6,6);
 const n=Math.round(64*eo(pr(t,.4,2.1)));cap(t,.05,9,[{t:'VASA CARRIED'}],{y:195,s:104,hold:1});big(t,.3,9,String(n),760,390,P.gold);cap(t,1.5,9,[{t:'BRONZE CANNONS'}],{y:800,s:124,hold:1})}
function s3(t){ // 5.5
 sky('#efe0be','#e0c594','rgba(255,250,232,.6)',t*.3);
 const wl=1370,k=es(pr(t,0,.5));const bob=Math.sin(t*1.4)*.02+(t>3.4?Math.sin((t-3.4)*3)*.05*pr(t,3.4,4):0);
 g.fillStyle=P.sea;g.globalAlpha=.22;g.fillRect(0,wl,W,H);g.globalAlpha=1;
 g.save();g.translate(415,wl);g.rotate(bob);const s=mix(2.0,2.12,k);g.scale(s,s);section(g,t);g.restore();
 // water overlay
 g.save();g.globalAlpha=.55;sea(wl,6,430,-t*1.3,P.sea,'rgba(246,235,208,.7)',3,7);g.restore();
 // brackets
 const br=(y0,y1,q,col)=>{if(q<=0)return;g.strokeStyle=col;g.lineWidth=12;g.lineCap='butt';const x=822,m=y0,yy=mix(y0,y1,q);g.beginPath();g.moveTo(x-28,m);g.lineTo(x,m);g.lineTo(x,yy);g.lineTo(x-28,yy);g.stroke()};
 br(wl-10,wl-352*2.12,eo(pr(t,1.5,2.1)),P.red);br(wl+12,wl+116*2.12,eo(pr(t,2.6,3)),P.deep);
 g.font='78px Anton';const lab=(s,x,y,col,q)=>{if(q<=0)return;g.save();g.translate(x,y);g.rotate(-Math.PI/2);g.globalAlpha=q;g.fillStyle=col;g.textAlign='center';g.fillText(s,0,0);g.restore();g.globalAlpha=1};
 lab('TOO MUCH',918,wl-376,P.red,pr(t,1.7,2));lab('TOO LITTLE',918,wl+175,P.deep,pr(t,2.8,3.1));
 cap(t,.05,1.5,[{t:'ONE BIG PROBLEM'}],{y:270,s:150,col:P.ink,hl:P.red});
 cap(t,1.5,9,[{t:'SHE WAS'},{t:'*TOP-HEAVY*'}],{y:170,s:150,col:P.ink,hl:P.red,hold:1})}
const T4=.0;
function s4(t){ // 6.2
 sky('#e9cf9c','#d9a765','rgba(255,244,214,.45)',t*.3);town(1255,t,-60);
 const wl=1400;sea(1300,5,430,-t*.9,P.sea,'rgba(246,235,208,.35)',3,8);
 const stop=3.25,per=1.15;const men=u=>{const v=Math.min(Math.max(u,0),stop);const am=mix(.6,1,pr(v,0,1.2));return -Math.cos(v/per*Math.PI)*am*(u>stop?1-es(pr(u,stop,stop+.6)):1)};
 const dir=u=>Math.sin(Math.min(Math.max(u,0),stop)/per*Math.PI)>=0?1:-1;
 const amp=mix(.03,.27,pr(t,0,3.1))*(1-.72*es(pr(t,stop+.1,stop+1.6)));const roll=-Math.cos((t-.22)/per*Math.PI)*amp;
 g.save();g.translate(W/2,wl);g.rotate(roll);g.scale(1.95,1.95);section(g,t>stop+.6?stop+.6:t,{men,dir});g.restore();
 g.save();g.globalAlpha=.8;sea(wl+8,9+Math.abs(roll)*40,400,-t*1.5,P.sea2,'rgba(246,235,208,.5)',4,9);g.restore();sea(1660,12,470,-t*2,P.sea3,'rgba(246,235,208,.28)',6,10);
 cap(t,.05,2.9,[{t:'THE TEST: *30* *MEN*'},{t:'RUN SIDE TO SIDE'}],{y:215,s:134,col:P.ink,hl:P.red});
 cap(t,2.9,4.75,[{t:'*STOP!* SHE MIGHT SINK'},{t:'AT THE QUAY'}],{y:215,s:134,col:P.ink,hl:P.red});
 cap(t,4.75,9,[{t:'THEY SAILED'},{t:'*ANYWAY*'}],{y:215,s:150,col:P.ink,hl:P.red,hold:1})}
function s5(t){ // 9
 const st=es(pr(t,1.8,3.6));sky(hex('#d9b57c','#2c3f49',st),hex('#c98a4c','#6a7a74',st),`rgba(246,235,208,${mix(.4,.16,st)})`,t*mix(1,14,st),-1);
 const wl=1400,A=mix(1,2.1,st);
 sea(1290,8*A,460,t*1.6,hex(P.sea,'#1b4f5a',st),'rgba(246,235,208,.35)',4,11);
 // roll: first gust recovers, second does not (negative = to port, left seen from astern)
 let r=Math.sin(t*1.6)*.02;r-= .2*es(pr(t,2.0,2.7))*(1-es(pr(t,2.8,3.7)));r-= .42*es(pr(t,3.9,4.9));r-=.95*ei(pr(t,5.0,7.0));
 const sink=ei(pr(t,5.3,8.2))*760;
 g.save();g.translate(mix(520,570,t/9)+Math.sin(t)*6,wl+Math.sin(t*1.9)*7+sink);g.rotate(r);g.scale(.88,.88);shipStern(g,t);g.restore();
 // wind streaks from right
 const ws=(q)=>{if(q<=0||q>=1)return;g.strokeStyle='rgba(246,235,208,.8)';g.lineCap='round';for(let i=0;i<15;i++){const y=640+i*48+rnd(i)*30,x=W+300-q*(1900+rnd(i+3)*700)+rnd(i+6)*300,l=170+rnd(i+1)*220;g.lineWidth=4+rnd(i)*6;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.3,y-22,x+l*.6,y+20,x+l,y);g.stroke()}};
 ws(pr(t,1.9,3.0));ws(pr(t,3.7,4.7));ws(pr(t,4.3,5.4));
 // front sea
 sea(wl+16,12*A,390,t*2.3,hex(P.sea2,'#143f4b',st),'rgba(246,235,208,.5)',5,12);
 // water pouring at port gunports
 const po=pr(t,4.7,5.2)*(1-pr(t,6.6,7.2));if(po>0){for(let i=0;i<46;i++){const u=(rnd(i)+t*1.6)%1,a=-Math.PI*(.25+rnd(i+20)*.6),v=70+rnd(i+30)*150;g.fillStyle=i%3?P.cream:'#9cc7c4';g.globalAlpha=po*(1-u);g.beginPath();g.arc(mix(400,330,pr(t,5,6.6))+Math.cos(a)*v*u,wl+20+Math.sin(a)*v*u*1.5+190*u*u,4+rnd(i+9)*10,0,TAU);g.fill()}g.globalAlpha=1}
 const bu=pr(t,6.6,7.4);if(bu>0)for(let i=0;i<40;i++){const u=(rnd(i)+t*.7)%1;g.strokeStyle='rgba(246,235,208,.75)';g.globalAlpha=bu*(1-u);g.lineWidth=4;g.beginPath();g.ellipse(560+(rnd(i+5)-.5)*430,wl+70+(rnd(i+8)-.5)*90,10+u*46,4+u*14,0,0,TAU);g.stroke()}g.globalAlpha=1;
 sea(1660,18*A,480,t*3,hex(P.sea3,'#0c2e3a',st),'rgba(246,235,208,.28)',6,13);
 const d=Math.round(1300*es(pr(t,.1,1.55))/10)*10;
 if(t<1.95){cap(t,0,1.95,[{t:'SHE MADE IT ABOUT'}],{y:160,s:110,col:P.ink});big(t,.0,1.95,d.toLocaleString('en-US')+' m',500,205,P.red)}
 cap(t,1.95,3.75,[{t:'A GUST. SHE LEANS'},{t:'AND RECOVERS'}],{y:210,s:134});
 cap(t,3.75,4.95,[{t:'THEN A *STRONGER*'},{t:'*ONE*'}],{y:210,s:140});
 cap(t,4.95,7.0,[{t:'WATER POURS IN THROUGH'},{t:'THE *OPEN* *GUNPORTS*'}],{y:215,s:140});
 cap(t,7.0,9.5,[{t:'ABOUT *30* *PEOPLE*'},{t:'DIED'}],{y:225,s:150,hold:1})}
function s6(t){ // 9
 const up=es(pr(t,4.9,6.8));const surf=mix(-260,1260,up); // surface y
 // underwater bg
 const gr=g.createLinearGradient(0,surf,0,surf+2300);gr.addColorStop(0,'#2b7f85');gr.addColorStop(.45,'#124653');gr.addColorStop(1,'#061a24');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x=80+i*190+Math.sin(t*.5+i)*40;g.fillStyle='rgba(120,200,190,.055)';poly(g,[[x,surf],[x+90,surf],[x+470,surf+2900],[x+70,surf+2900]]);g.fill()}g.restore();
 // seabed
 const bed=mix(1510,2600,up);g.fillStyle='#0b2a33';g.beginPath();g.moveTo(0,H+10);g.lineTo(0,bed);for(let x=0;x<=W;x+=30)g.lineTo(x,bed+Math.sin(x/140)*18+Math.sin(x/47)*6);g.lineTo(W,H+10);g.fill();
 g.strokeStyle='rgba(130,190,180,.22)';g.lineWidth=4;for(let i=0;i<40;i++){const x=rnd(i)*W,y=bed+40+rnd(i+3)*380;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+40,y-8,x+80,y);g.stroke()}
 if(up>.15){ // sky above surface
  const sy=surf;g.save();g.beginPath();g.rect(0,0,W,sy+4);g.clip();sky('#f0dcb0','#e6b873','rgba(255,248,225,.55)',t);town(sy-40,t,-120);g.restore()}
 const lift=es(pr(t,4.4,6.8));const sx=505,shy=mix(1470,surf+150-70*es(pr(t,6.5,7.5)),lift);
 // cables
 const cb=pr(t,3.9,4.3);if(cb>0&&t<9.5){{const q=g.createLinearGradient(0,480,0,760);q.addColorStop(0,`rgba(246,235,208,${.75*cb*pr(up,.2,.45)})`);q.addColorStop(1,`rgba(246,235,208,${.75*cb})`);g.strokeStyle=q}g.lineWidth=5;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(sx+i*78,Math.max(-10,surf-10));g.lineTo(sx+i*78,shy+40);g.stroke()}}
 g.save();g.translate(sx,shy);g.rotate(mix(-.035,0,lift)+Math.sin(t*1.3)*.006*lift);g.scale(.8,.8);shipSide(g,t,{sails:0,masts:.28,open:.001,hull:'#5e3a26'});
 const dark=mix(.62,0,es(pr(t,5.2,7.0)));if(dark>0){hullPath(g);g.fillStyle=`rgba(8,34,44,${dark})`;g.fill()}
 g.restore();
 if(lift<.05){g.fillStyle='#0b2a33';g.beginPath();g.moveTo(60,1650);for(let x=60;x<=1020;x+=30)g.lineTo(x,1525-26*Math.sin((x-60)/960*Math.PI)+Math.sin(x/60)*8);g.lineTo(1020,1650);g.fill()}
 else if(lift<.6){for(let i=0;i<34;i++){const x=60+rnd(i)*900,y=1500+up*1090+rnd(i+3)*110-lift*60,R=70+rnd(i+6)*110+lift*160,q=g.createRadialGradient(x,y,0,x,y,R),a=.22*(1-lift/.6)*pr(lift,.05,.12);q.addColorStop(0,`rgba(140,160,140,${a})`);q.addColorStop(1,'rgba(140,160,140,0)');g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R)}}
 // fish & motes
 g.fillStyle='rgba(200,230,215,.4)';for(let i=0;i<50;i++){const y=((rnd(i)*2000+t*(-14-rnd(i)*20)+up*1500)%2000+2000)%2000;if(y>surf+20){g.beginPath();g.arc(rnd(i+3)*W+Math.sin(t+i)*12,y,2+rnd(i+8)*3,0,TAU);g.fill()}}
 if(up<.9){g.fillStyle='rgba(6,26,36,.75)';for(let i=0;i<6;i++){const x=(rnd(i+2)*1200+t*70)%1300-100,y=960+rnd(i+7)*230+up*1200;g.beginPath();g.ellipse(x,y,24,8,0,0,TAU);g.fill();poly(g,[[x-20,y],[x-38,y-10],[x-38,y+10]]);g.fill()}}
 if(up>.35){const a=pr(up,.8,.98);g.save();g.globalAlpha=a;const y=surf;g.beginPath();g.rect(0,y-30,W,H);g.clip();g.globalAlpha=.86*a;sea(y+mix(0,130,es(pr(t,6.5,7.5))),9,400,-t*1.8,P.sea2,'rgba(246,235,208,.45)',7,14);g.globalAlpha=a;sea(y+330,14,470,-t*2.6,P.sea3,'rgba(246,235,208,.28)',7,15);g.restore();
  const q=pr(t,6.4,8.2);if(q>0&&q<1)for(let i=0;i<46;i++){const u=(rnd(i)+t*1.3)%1;g.fillStyle=P.cream;g.globalAlpha=(1-q)*(1-u);g.beginPath();g.arc(150+rnd(i+4)*780,shy-80+u*190,3+rnd(i)*6,0,TAU);g.fill()}g.globalAlpha=1}
 const yr=Math.round(mix(1628,1961,es(pr(t,.5,3.5))));
 cap(t,.05,4.0,[{t:'*333* *YEARS*'},{t:'ON THE SEABED'}],{y:215,s:140});big(t,.3,4.0,String(yr),800,250,'#8fc7c2');
 cap(t,4.05,5.45,[{t:'THEN, IN *1961*'}],{y:270,s:150});
 cap(t,6.6,99,[{t:'SHE CAME BACK UP'},{t:"*AND* *SHE'S* *STILL* *HERE*"}],{y:215,s:140,col:P.ink,hl:P.red,hold:1});
 small(t,7.5,99,'Vasa Museum, Stockholm',645,P.ink,64)}
