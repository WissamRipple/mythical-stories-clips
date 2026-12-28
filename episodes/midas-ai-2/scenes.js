// King Midas. Lilac, rose and aubergine; metal gold is kept for ONE thing: what the wish has touched.
const K={sky1:'#efe6f2',sky2:'#b9a5d2',line:'rgba(255,255,255,.5)',ink:'#2a1533',cob:'#6d4a9c',cob2:'#4b2f74',cob3:'#331c52',lime:'#f8efe6',lime2:'#dccfd8',lime3:'#a28fa8',ter:'#cf3f68',ter2:'#9a2350',ter3:'#5f1236',bronze:'#b7a3c4',skin:'#cc8a5e',skinD:'#9c5c3a',skinL:'#ecbb93',leaf:'#7c8f4e',leafD:'#4a5a30',au:'#f0b323',au2:'#ffe28a',night1:'#2c1748',night2:'#7a55a0'};
/* gild(f): draws f() again in gold. Every colour is swapped for the gold of the same lightness. */
const AU=['#3b1d06','#8c530c','#d8950f','#f8c93c','#fff4c4'],auC={};
function auOf(c){if(typeof c!=='string')return c;if(auC[c])return auC[c];let r,a=1;if(c[0]==='#')r=[1,3,5].map(i=>parseInt(c.length<7?c[(i+1)/2]+c[(i+1)/2]:c.substr(i,2),16));else{const m=c.match(/[\d.]+/g).map(Number);r=m;a=m[3]??1}const l=cl((r[0]*.35+r[1]*.5+r[2]*.15)/255*1.12)*3.999,i=Math.floor(l),A=hex(AU[i],AU[i+1],l-i).match(/\d+/g);return auC[c]=`rgba(${A.join(',')},${a})`}
let gilt=0;function gild(f){if(gilt)return f();gilt=1;for(const k of['fillStyle','strokeStyle']){const d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,k);Object.defineProperty(g,k,{configurable:true,get(){return d.get.call(g)},set(v){d.set.call(g,auOf(v))}})}try{f()}finally{delete g.fillStyle;delete g.strokeStyle;gilt=0}}
/* turn(f,x,y,r): f() in life colours, and gold inside a creeping edge of radius r round (x,y) */
function turn(f,x,y,r){if(r<9000)f();if(r<=0)return;g.save();g.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,q=r*(1+.07*Math.sin(a*5+1)+.05*Math.sin(a*9));g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.clip();gild(f);g.restore()}
function glint(x,y,s,t,k=0){const q=Math.pow(Math.abs(Math.sin(t*2.6+k*1.7)),2)*s;if(q<2)return;g.fillStyle='#fffbe6';g.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8,r=i%2?q*.16:q;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.fill()}
function burst(x,y,p,s=1,n=18){if(p<=0||p>=1)return;for(let i=0;i<n;i++){const a=i*TAU/n+rnd(i),d=s*(60+rnd(i+4)*170)*eo(p);g.globalAlpha=1-p;g.fillStyle=i%2?K.au:'#fff4c4';g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d+90*p*p*s,s*(5+rnd(i+7)*9),0,TAU);g.fill()}g.globalAlpha=1}
const at=(x,y,s,a,f)=>{g.save();g.translate(x,y);g.rotate(a||0);g.scale(s,s);f();g.restore()};
const rays=(x,y,col,a,t,n=16)=>{g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(t*.06);g.fillStyle=col;for(let i=0;i<n;i++){g.rotate(TAU/n);poly(g,[[0,0],[2200,-160],[2200,160]]);g.fill()}g.restore()};
function ivy(x,y,s,a=0,col=K.leaf){at(x,y,s,a,()=>{blob(()=>{g.beginPath();g.moveTo(0,12);g.quadraticCurveTo(-16,16,-20,3);g.lineTo(-11,-2);g.quadraticCurveTo(-16,-14,-6,-12);g.lineTo(0,-26);g.lineTo(6,-12);g.quadraticCurveTo(16,-14,11,-2);g.lineTo(20,3);g.quadraticCurveTo(16,16,0,12)},col,2.4);ln(K.leafD,1.6,[0,11],[0,-18]);ln(K.leafD,1.3,[0,5],[-11,1]);ln(K.leafD,1.3,[0,5],[11,1])})}
const blob=(pts,col,lw=5,oc=K.ink)=>{pts();g.lineJoin='round';if(lw){g.strokeStyle=oc;g.lineWidth=lw*2;g.stroke()}g.fillStyle=col;g.fill()};
const pt=(x,y,a,l)=>[x+Math.sin(a)*l,y+Math.cos(a)*l];
const ln=(col,w,...p)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();p.forEach((q,i)=>i?(q.length>2?g.quadraticCurveTo(...q):g.lineTo(...q)):g.moveTo(...q));g.stroke()};
/* tapered chain: joints with radius; ink outline first, then fill, then carved light and shade */
function chain(J,col,o=3.2,dark=K.skinD,light=K.skinL){const run=(e,c)=>{g.fillStyle=c;for(let i=0;i<J.length;i++){const [x,y,r]=J[i];g.beginPath();g.arc(x,y,r+e,0,TAU);g.fill();if(i){const [X,Y,R]=J[i-1],a=Math.atan2(y-Y,x-X)+Math.PI/2,c=Math.cos(a),s=Math.sin(a);poly(g,[[X+c*(R+e),Y+s*(R+e)],[x+c*(r+e),y+s*(r+e)],[x-c*(r+e),y-s*(r+e)],[X-c*(R+e),Y-s*(R+e)]]);g.fill()}}};
 run(o,K.ink);run(0,col);if(!dark)return;for(let i=1;i<J.length;i++){const [X,Y,R]=J[i-1],[x,y,r]=J[i],a=Math.atan2(y-Y,x-X)+Math.PI/2,c=Math.cos(a),s=Math.sin(a);for(let k=1;k<6;k++){const u=k/6,q=mix(R,r,u),px=mix(X,x,u),py=mix(Y,y,u);ln(dark,1.8,[px+c*q*.95,py+s*q*.95],[px+c*q*.35,py+s*q*.35+2])}ln(light,2,[mix(X,x,.2)-c*R*.55,mix(Y,y,.2)-s*R*.55],[mix(X,x,.75)-c*r*.5,mix(Y,y,.75)-s*r*.5])}}
function hand(x,y,a,col,open){g.save();g.translate(x,y);g.rotate(-a);if(open){[-9,-3,3,9].forEach((q,i)=>{ln(K.ink,8.5,[q*.7,4],[q*1.25,24-Math.abs(q)*.5])});ln(K.ink,9,[8,0],[17,9]);[-9,-3,3,9].forEach((q,i)=>{ln(col,5,[q*.7,4],[q*1.25,24-Math.abs(q)*.5])});ln(col,5.5,[8,0],[17,9])}
 g.fillStyle=K.ink;g.beginPath();g.arc(0,3,open?12.5:14,0,TAU);g.fill();g.fillStyle=col;g.beginPath();g.arc(0,3,open?9.7:11,0,TAU);g.fill();if(!open){[-5,0,5].forEach(q=>ln(K.skinD,1.8,[q,6],[q,12]))}g.restore()}
/* head in profile, facing right, origin at the neck. about 110 high */
function head(o={}){const sk=o.skin??K.skin,h=o.hair??K.ink,hd=o.hairD??K.cob,lw=o.lw??3.4,mad=o.mad??0;
 const face=()=>{g.beginPath();g.moveTo(-22,14);g.lineTo(-24,-14);g.bezierCurveTo(-50,-30,-52,-106,0,-109);g.bezierCurveTo(22,-110,34,-98,35,-84);if(o.hook)g.bezierCurveTo(44,-80,58,-66,57,-47);else if(o.snub)g.bezierCurveTo(37,-70,47,-70,54,-62);else g.lineTo(54,-52);g.quadraticCurveTo(o.snub?62:53,-46,42,-45);g.lineTo(40,-41);g.quadraticCurveTo(49,-38,43,-33);const m=(o.open??0)*9;g.lineTo(37,-31);g.lineTo(37,-30+m);g.quadraticCurveTo(47,-27+m,41,-21+m);g.quadraticCurveTo(37,-17+m,40,-10+m);g.quadraticCurveTo(36,m,22,-2+m);g.quadraticCurveTo(15,-2,16,14);g.closePath()};
 blob(face,sk,lw);g.save();face();g.clip();
 for(let i=0;i<7;i++)ln(K.skinD,1.4,[2+i*3,-44+i*3.2],[14+i*2.4,-40+i*3.4]);for(let i=0;i<5;i++)ln(K.skinL,1.3,[33+i*3,-79+i*6.4],[29+i*3.4,-77+i*6.4]);
 if(o.old)for(let i=0;i<3;i++)ln(K.skinD,1.5,[14,-97+i*5],[25,-99+i*5,33,-94+i*5]);
 g.fillStyle=K.skinD;for(let i=0;i<8;i++)ln(K.skinD,1.6,[-24,-6+i*3],[-4+i*2,-4+i*3]);g.restore();
 // hair
 if(!o.bald){const hr=()=>{g.beginPath();g.moveTo(34,-90);g.bezierCurveTo(20,-88,2,-86,-3,-76);g.lineTo(-4,-46);g.bezierCurveTo(-8,-34,-16,-22,-18,o.long?20:-2);g.lineTo(o.long?-44:-28,o.long?26:0);g.bezierCurveTo(-62,-30,-60,-119,0,-119);g.bezierCurveTo(26,-120,38,-106,34,-90)};blob(hr,h,lw);g.save();hr();g.clip();
  if(o.curls)for(let i=0;i<34;i++){const x=-52+rnd(i)*88,y=-116+rnd(i+50)*(x<-4?110:28);g.strokeStyle=hd;g.lineWidth=1.8;g.beginPath();g.arc(x,y,5.5,rnd(i)*6,rnd(i)*6+4.6);g.stroke()}else for(let i=0;i<11;i++)ln(hd,1.8,[30-i*3.2,-92-i*2.3],[-16-i*3,-100+i*3,-14-i*3.2,-44+i*4],[-22-i*2,8]);g.restore();
  if(o.curls){g.fillStyle=h;for(let i=0;i<9;i++){const a=-2.95+i*.33,x=-6+Math.cos(a)*45,y=-72+Math.sin(a)*46;g.beginPath();g.arc(x,y,9,0,TAU);g.fill()}}}
 // eye
 const by=mad*5;if(o.shut){ln(K.ink,3,[7,-69],[20,-60,33,-70]);[0,1,2].forEach(i=>ln(K.ink,1.8,[14+i*7,-65],[13+i*8,-59]))}else{g.fillStyle=K.ink;g.beginPath();g.moveTo(7,-69);g.quadraticCurveTo(18,-81,33,-71);g.quadraticCurveTo(20,-61,7,-69);g.fill()}if(!o.shut){g.fillStyle='#fbf3df';g.beginPath();g.moveTo(10,-69.5);g.quadraticCurveTo(19,-77.5,30,-70.5);g.quadraticCurveTo(20,-64,10,-69.5);g.fill();const lx=(o.look??0)*4;g.fillStyle=o.iris??K.cob;g.beginPath();g.arc(21+lx,-70.5,4.6,0,TAU);g.fill();g.fillStyle=K.ink;g.beginPath();g.arc(21+lx,-70.5,2.3,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(22.4+lx,-72,1,0,TAU);g.fill()}
 ln(o.brow??h,o.beard?5:3.6,[3,-80-by*.6],[16,-90+by*.4,34,-80+by]);ln(K.skinD,2,[44,-49],[48,-53,52,-50]);
 // beard
 if(o.beard){const B=o.beard,z=B==='long'?1:B==='full'?.55:.25,m=(o.open??0)*9;const bd=()=>{g.beginPath();g.moveTo(-8,-58);g.bezierCurveTo(-2,-36,10,-42,22,-43);g.quadraticCurveTo(32,-51,46,-43);g.quadraticCurveTo(53,-38,50,-31);g.quadraticCurveTo(44,-38,30,-35);g.quadraticCurveTo(29,-29,37,-27+m);g.quadraticCurveTo(49,-30+m,50,-16+m);g.bezierCurveTo(60,4+m,52,mix(12,42,z)+m,36+z*10,mix(14,62,z)+m);g.bezierCurveTo(12,mix(14,40,z),-10,0,-8,-58)};blob(bd,o.bc??h,lw*.9);g.save();bd();g.clip();const c=o.bd??hd;if(B==='long'){for(let r=0;r<9;r++)for(let i=0;i<6;i++){g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.arc(-2+i*10.5+(r%2)*5,-30+r*11,5,.2,4.6);g.stroke()}}else for(let i=0;i<10;i++)ln(c,1.8,[-4+i*5,-50+i*2],[4+i*5,-16,16+i*4,30]);g.restore();if(m>1){g.fillStyle=K.ter3;g.beginPath();g.ellipse(39,-31+m*.35,7,m*.55,0,0,TAU);g.fill()}}
 else if(!(o.open>.1))ln(K.ter3,2.4,[32,-31],[37,-32+(o.smile?-0:1),43,-33+(o.smile?-3:0)]);
 // ear
 const ear=()=>{g.beginPath();g.ellipse(-11,-62,8.5,13,.15,0,TAU)};if(o.hat!=='lion'&&o.hat!=='veil'){g.save();g.translate(-11,-52);g.rotate(o.ear??0);g.translate(11,52);blob(ear,sk,2.4);g.strokeStyle=K.skinD;g.lineWidth=2.2;g.beginPath();g.arc(-11,-65,4.8,2.4,6.8);g.stroke();ln(K.skinD,2,[-9,-62],[-13,-56,-9,-52]);g.restore();if(o.ring){g.strokeStyle=K.bronze;g.lineWidth=3;g.beginPath();g.arc(-11,-42,6,0,TAU);g.stroke()}}
 if(o.band){ln(K.ink,11,[36,-93],[0,-100,-47,-78]);ln(o.band,6.5,[36,-93],[0,-100,-47,-78])}
 if(o.bald){for(let i=0;i<7;i++){const x=-34-Math.sin(i*.6)*14,y=-84+i*11;g.fillStyle=K.ink;g.beginPath();g.arc(x,y,11.5,0,TAU);g.fill()}for(let i=0;i<7;i++){const x=-34-Math.sin(i*.6)*14,y=-84+i*11;g.fillStyle=h;g.beginPath();g.arc(x,y,8.6,0,TAU);g.fill();g.strokeStyle=hd;g.lineWidth=1.6;g.beginPath();g.arc(x,y,4.6,0,4);g.stroke()}ln(K.skinL,3,[-14,-102],[4,-108,16,-102])}
 if(o.hat==='phryg'){ // soft Phrygian cap, peak falling forward, long cheek flap
  const f=()=>{g.beginPath();g.moveTo(-20,-86);g.quadraticCurveTo(-22,-50,-14,-26);g.quadraticCurveTo(-10,-8,-20,4);g.quadraticCurveTo(-34,2,-36,-14);g.quadraticCurveTo(-52,-46,-50,-80);g.closePath()};blob(f,K.ter2,lw*.8);ln(K.lime,2,[-42,-74],[-42,-44,-28,-10]);
  const c=()=>{g.beginPath();g.moveTo(41,-90);g.bezierCurveTo(40,-104,36,-112,30,-118);g.bezierCurveTo(48,-116,74,-112,80,-134);g.bezierCurveTo(84,-158,54,-172,22,-170);g.bezierCurveTo(-24,-168,-62,-132,-52,-72);g.quadraticCurveTo(-8,-104,41,-90)};blob(c,K.ter,lw);g.save();c();g.clip();for(let i=0;i<8;i++)ln('#ee8aa4',2,[-46+i*6,-84-i*2],[-46+i*9,-134-i*2,14+i*8,-164+i*3]);for(let i=0;i<9;i++){g.fillStyle=K.lime;const a=i*.9;g.beginPath();g.arc(-34+i*12,-112-Math.sin(i*.42)*30,3.4,0,TAU);g.fill()}ln(K.ter3,2.4,[32,-118],[52,-128,66,-122]);g.restore();
  const b=()=>poly(g,[[43,-87],[42,-103],[-4,-113],[-54,-88],[-50,-68],[-4,-94]]);blob(b,o.goldBand?K.au:K.lime,lw*.8);for(let i=0;i<8;i++){const u=i/7,x=mix(36,-46,u),y=-94-Math.sin(u*Math.PI)*8+u*16;g.fillStyle=i%2?K.ter2:K.cob;poly(g,[[x-4,y],[x,y-5],[x+4,y],[x,y+5]]);g.fill()}}
 if(o.hat==='ivy'){[[34,-96,-.2],[20,-104,.5],[4,-108,-.3],[-12,-107,.6],[-28,-101,-.5],[-42,-90,.3],[-50,-75,-.7]].forEach((p,i)=>ivy(p[0],p[1],.78,p[2]-i*.14,i%2?K.leaf:'#96a862'));for(let i=0;i<8;i++){const x=-24+(i%3)*8-(i>5?-4:0),y=-80+Math.floor(i/3)*8;g.fillStyle=K.ink;g.beginPath();g.arc(x,y,6,0,TAU);g.fill();g.fillStyle=i%2?K.cob:'#8d68bd';g.beginPath();g.arc(x,y,4.4,0,TAU);g.fill()}}}
/* whole figure, about 420 high. feet at (x,y) */
function fig(x,y,s,d=1,o={}){g.save();g.translate(x,y);g.scale(s*d,s);if(o.lean)g.rotate(o.lean);const sk=o.skin??K.skin,tc=o.tunic??K.lime,td=o.tunicD??K.lime3,tr=o.trim??K.ter,w=o.walk==null?null:Math.sin(o.walk);
 const arm=a=>{if(!a)return;const p=[a.s??0,-292],e=pt(p[0],p[1],a.u,66),h=pt(e[0],e[1],a.f,60);chain([[...p,18*(o.big??1)],[...e,13*(o.big??1)],[...h,9]],sk);hand(h[0],h[1],a.f,sk,a.open);if(a.cuff){const q=pt(e[0],e[1],a.f,44);ln(K.ink,17,[q[0]-1,q[1]],[q[0]+1,q[1]+1]);}a.hold&&(g.save(),g.translate(...h),a.hold(),g.restore())};
 if(o.back)o.back();arm(o.arm2);
 if(!o.robe){const L=w==null?[[.16,.02],[-.2,-.26]]:[[w*.55,w*.55-.25-Math.max(0,-w)*.5],[-w*.55,-w*.55-.25-Math.max(0,w)*.5]];L.forEach(([a,b],i)=>{const p=[i?-14:14,-168],k=pt(p[0],p[1],a,78),f=pt(k[0],k[1],b,80);chain([[...p,24],[...k,15],[mix(k[0],f[0],.35)-3,mix(k[1],f[1],.35),15],[...f,8.5]],sk);const ft=()=>{g.beginPath();g.moveTo(f[0]-11,f[1]-4);g.lineTo(f[0]-13,f[1]+12);g.lineTo(f[0]+34,f[1]+12);g.quadraticCurveTo(f[0]+32,f[1]+1,f[0]+9,f[1]-6);g.closePath()};blob(ft,sk,3);ln(K.ter3,4,[f[0]-12,f[1]+11],[f[0]+33,f[1]+11]);ln(K.ter3,3,[f[0]-8,f[1]-8],[f[0]+9,f[1]-6]);ln(K.ter3,3,[f[0]+10,f[1]-4],[f[0]+4,f[1]+9])})}
 const hy=o.robe?-6:-134,hw=o.robe?66:56,sw=(w??0)*8+(o.sway??0);const body=()=>{g.beginPath();g.moveTo(-36,-304);g.quadraticCurveTo(0,-322,34,-306);g.quadraticCurveTo(48,-270,34,-214);g.quadraticCurveTo(42,-170,hw+sw,hy);g.quadraticCurveTo(0,hy+12,-hw+sw,hy);g.quadraticCurveTo(-42,-170,-34,-214);g.quadraticCurveTo(-48,-270,-36,-304)};
 blob(body,tc,4);g.save();body();g.clip();if(o.exomis){g.fillStyle=sk;poly(g,[[60,-330],[60,-236],[-40,-330]]);g.fill();ln(K.ink,4,[52,-240],[4,-276,-34,-318]);ln(K.skinD,2.4,[8,-284],[26,-262,38,-270]);[0,1,2,3].forEach(i=>ln(K.skinD,1.8,[22+i*4,-294+i*7],[30+i*4,-290+i*7]))}
 for(let i=0;i<9;i++){const u=(i+.5)/9;ln(td,2.6,[mix(-28,28,u),-206],[mix(-34,34,u),-170,mix(-hw,hw,u)+sw,hy+4])}for(let i=0;i<6;i++)if(!o.exomis||i<3)ln(td,2.2,[-30+i*11,-296+i%2*6],[-28+i*10,-256,-22+i*9,-220]);
 const bn=(yy,c,h)=>{g.fillStyle=c;g.fillRect(-120,yy,240,h)};bn(hy-(o.robe?34:22),tr,o.robe?24:14);if(o.robe)for(let i=0;i<14;i++){g.fillStyle=o.trim2??K.lime;poly(g,[[-70+i*11,hy-13],[-64.5+i*11,hy-29],[-59+i*11,hy-13]]);g.fill()}
 if(o.panel){g.fillStyle=tr;g.fillRect(16,-206,15,210);g.fillStyle=o.trim2??K.lime;for(let i=0;i<12;i++){g.beginPath();g.arc(23.5,-196+i*15,3.6,0,TAU);g.fill()}}g.restore();
 ln(K.ink,17,[-34,-212],[0,-206,34,-212]);ln(o.belt??K.ter2,11,[-34,-212],[0,-206,34,-212]);if(o.mid)o.mid();
 g.save();g.translate(0,-306);g.rotate(o.nod??0);g.scale(.84,.84);head(o);g.restore();
 if(o.front)o.front();arm(o.arm);if(o.over)o.over();g.restore()}
/* cast */
const MID=(o={})=>({hat:'phryg',beard:'full',hair:'#5b2a22',hairD:'#a8603f',robe:1,tunic:K.ter,tunicD:K.ter3,trim:K.cob2,trim2:K.lime,panel:1,skin:'#d2946a',ring:1,...o});
const pelt=()=>{const v=()=>{g.beginPath();g.moveTo(-40,-302);g.quadraticCurveTo(-4,-290,40,-214);g.lineTo(48,-150);g.lineTo(26,-168);g.lineTo(14,-138);g.lineTo(-4,-172);g.quadraticCurveTo(-26,-236,-52,-262);g.closePath()};blob(v,'#e8c79a',4);g.save();v();g.clip();for(let i=0;i<26;i++){g.strokeStyle=K.ter3;g.lineWidth=3;g.beginPath();g.arc(-44+rnd(i)*88,-296+rnd(i+40)*150,4.5,rnd(i)*6,rnd(i)*6+4.4);g.stroke()}g.restore()};
const BAC=(o={})=>({hat:'ivy',long:1,hair:'#33184a',hairD:'#8d68bd',skin:'#e6b596',iris:K.ter2,robe:1,tunic:'#8d68bd',tunicD:K.cob3,trim:K.ter,trim2:K.lime,belt:K.leafD,mid:pelt,...o});
const SIL=(o={})=>({hat:'ivy',bald:1,snub:1,old:1,beard:'long',bc:'#f3ebe6',bd:'#b7a3b4',hair:'#f3ebe6',hairD:'#b7a3b4',brow:'#f3ebe6',skin:'#dc9a78',...o});
/* things, each about its own middle */
function grapes(s=1,seed=0){ln(K.ink,9,[0,-46],[6,-78]);ln(K.leafD,5,[0,-46],[6,-78]);const R=[4,5,4,3,2,1];let n=0;for(let r=0;r<6;r++)for(let i=0;i<R[r];i++){const x=(i-(R[r]-1)/2)*25,y=-34+r*21;g.fillStyle=K.ink;g.beginPath();g.arc(x,y,17,0,TAU);g.fill();g.fillStyle=(n++%3)?K.cob:'#8d68bd';g.beginPath();g.arc(x,y,13.5,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(x-4,y-5,3.4,0,TAU);g.fill()}ivy(18,-66,1.5,.9)}
function apple(col=K.ter,D=K.ter3){blob(()=>{g.beginPath();g.moveTo(0,-40);g.bezierCurveTo(26,-66,78,-48,72,4);g.bezierCurveTo(68,54,30,76,0,62);g.bezierCurveTo(-30,76,-68,54,-72,4);g.bezierCurveTo(-78,-48,-26,-66,0,-40)},col,5);for(let i=0;i<7;i++)ln(D,3,[64-i*5,-6+i*9],[56-i*7,18+i*7,36-i*8,38+i*4]);ln('#f59ab0',6,[-50,-22],[-58,-4,-52,16]);ln(K.ink,11,[0,-36],[4,-62,16,-80]);ln('#7a4a3a',6,[0,-36],[4,-62,16,-80]);blob(()=>{g.beginPath();g.moveTo(8,-60);g.quadraticCurveTo(36,-96,78,-80);g.quadraticCurveTo(50,-48,8,-60)},K.leaf,4);ln(K.leafD,2.4,[14,-62],[40,-74,66,-78])}
function loaf(){blob(()=>{g.beginPath();g.moveTo(-112,18);g.bezierCurveTo(-118,-46,-60,-72,0,-72);g.bezierCurveTo(62,-72,120,-46,112,18);g.bezierCurveTo(108,66,56,72,0,72);g.bezierCurveTo(-56,72,-108,66,-112,18)},'#c98550',6);for(let i=0;i<4;i++){const x=-66+i*42;blob(()=>{g.beginPath();g.moveTo(x-12,26);g.quadraticCurveTo(x-10,-20,x+20,-50);g.quadraticCurveTo(x+24,-8,x-12,26)},'#f6dcb2',3,'#8a4d2c')}for(let i=0;i<9;i++)ln('#8a4d2c',4,[-88+i*21,58-Math.abs(i-4)*3],[-76+i*21,46-Math.abs(i-4)*3]);ln('#ecc08c',5,[-92,-20],[-74,-50,-36,-58])}
function fish(){blob(()=>{g.beginPath();g.moveTo(-128,0);g.quadraticCurveTo(-60,-66,40,-34);g.quadraticCurveTo(70,-24,92,-10);g.lineTo(140,-46);g.quadraticCurveTo(126,0,142,46);g.lineTo(92,12);g.quadraticCurveTo(-40,72,-128,0)},'#9db0d8',5);poly(g,[[-30,-46],[20,-74],[34,-36]]);g.fillStyle=K.ink;g.fill();for(let r=0;r<5;r++)for(let i=0;i<3;i++){g.strokeStyle=K.cob2;g.lineWidth=3;g.beginPath();g.arc(-44+r*25,-16+i*16,8,-1.3,1.3);g.stroke()}ln(K.cob2,4,[-72,-36],[-58,0,-74,32]);g.fillStyle='#fff';g.beginPath();g.arc(-96,-7,8,0,TAU);g.fill();g.fillStyle=K.ink;g.beginPath();g.arc(-96,-7,4,0,TAU);g.fill();[0,1,2].forEach(i=>ln(K.cob2,3,[98,-4+i*4],[128,-26+i*26]))}
function plate(r,col=K.lime){g.fillStyle='rgba(42,21,51,.28)';g.beginPath();g.ellipse(8,16,r+6,r+4,0,0,TAU);g.fill();blob(()=>{g.beginPath();g.arc(0,0,r,0,TAU)},col,5);g.strokeStyle=K.cob;g.lineWidth=5;g.beginPath();g.arc(0,0,r*.88,0,TAU);g.stroke();for(let i=0;i<24;i++){const a=i*TAU/24;g.fillStyle=K.ter;g.beginPath();g.arc(Math.cos(a)*r*.945,Math.sin(a)*r*.945,r*.02+1,0,TAU);g.fill()}}
/* roast leg, meat to the left, bone to the right. about 560 long */
function roast(){blob(()=>{g.beginPath();g.moveTo(120,-26);g.lineTo(330,-24);g.bezierCurveTo(338,-64,392,-58,382,-20);g.bezierCurveTo(414,-2,392,44,356,30);g.bezierCurveTo(340,38,330,30,326,20);g.lineTo(120,30);g.closePath()},K.lime,6);ln(K.lime3,4,[170,14],[310,12]);
 blob(()=>{g.beginPath();g.moveTo(180,-40);g.quadraticCurveTo(196,0,176,44);g.bezierCurveTo(90,120,-90,150,-190,92);g.quadraticCurveTo(-176,64,-196,44);g.quadraticCurveTo(-176,18,-200,-8);g.quadraticCurveTo(-180,-34,-194,-66);g.bezierCurveTo(-90,-150,90,-120,180,-40)},'#b5583c',7);
 for(let i=0;i<9;i++)ln('#7a2f22',6,[-140+i*36,104-Math.abs(i-3)*6],[-120+i*34,60,-134+i*34,24]);for(let i=0;i<8;i++)ln('#e79a6e',6,[-130+i*34,-92+Math.abs(i-3)*7],[-112+i*34,-66,-120+i*34,-46]);ln('#f1c39c',7,[-60,-88],[20,-96,90,-64])}
/* two-handled wine cup, side view */
function kylix(col=K.cob2,tilt=0){g.save();g.rotate(tilt);for(const d of[-1,1]){ln(K.ink,20,[d*84,-34],[d*138,-60,d*128,-22],[d*112,6,d*62,8]);ln(col,10,[d*84,-34],[d*138,-60,d*128,-22],[d*112,6,d*62,8])}blob(()=>{g.beginPath();g.moveTo(-98,-46);g.lineTo(98,-46);g.quadraticCurveTo(90,28,20,34);g.lineTo(16,66);g.lineTo(52,82);g.lineTo(-52,82);g.lineTo(-16,66);g.lineTo(-20,34);g.quadraticCurveTo(-90,28,-98,-46)},col,5);ln(K.lime,5,[-82,-26],[82,-26]);for(let i=0;i<9;i++)ln(K.lime,3.4,[-64+i*16,-14],[-56+i*16,-4],[-48+i*16,-14]);g.restore()}
function jug(col=K.ter2){ln(K.ink,18,[34,-88],[92,-96,70,-20]);ln(col,9,[34,-88],[92,-96,70,-20]);blob(()=>{g.beginPath();g.moveTo(-44,-112);g.quadraticCurveTo(-10,-96,36,-108);g.lineTo(26,-70);g.bezierCurveTo(90,-40,82,70,30,96);g.lineTo(-30,96);g.bezierCurveTo(-82,70,-90,-40,-24,-70);g.closePath()},col,5);ln(K.lime,5,[-66,-6],[0,8,68,-6]);ln(K.lime,5,[-64,40],[0,54,62,40]);for(let i=0;i<7;i++)ln(K.lime,3.4,[-54+i*16,14],[-46+i*16,32],[-38+i*16,14])}
function rose(s=1,col=K.ter){for(let r=0;r<3;r++)for(let i=0;i<6-r;i++){const a=i*TAU/(6-r)+r*.6,d=(30-r*12)*s;blob(()=>{g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d,(20-r*3)*s,0,TAU)},r==1?'#e86a8b':col,2.4)}g.strokeStyle=K.ter3;g.lineWidth=3*s;g.beginPath();g.arc(0,0,6*s,0,5);g.stroke()}
function twig(){ln(K.ink,24,[-250,60],[-40,30,230,-70]);ln('#8a5a44',14,[-250,60],[-40,30,230,-70]);[[-150,30,-.9,1],[-60,18,.5,1.1],[20,2,-.7,1.15],[110,-24,.6,1.1],[190,-52,-.4,1],[240,-76,1.2,1]].forEach(([x,y,a,s],i)=>at(x,y,s*1.25,a,()=>{blob(()=>{g.beginPath();g.moveTo(0,0);for(const d of[1,-1]){const e=d>0?[0,1,2]:[2,1,0];e.forEach(j=>{const y0=-14-j*26;d>0?g.quadraticCurveTo(34-j*4,y0-2,14,y0-20):g.quadraticCurveTo(-34+j*4,y0-20,d>0?0:-10+j*2,y0+4)});d>0&&g.quadraticCurveTo(14,-104,0,-108)}g.closePath()},i%2?K.leaf:'#96a862',4);ln(K.leafD,3,[0,-4],[0,-92]);[0,1,2].forEach(j=>{ln(K.leafD,2.2,[0,-20-j*24],[13,-32-j*24]);ln(K.leafD,2.2,[0,-20-j*24],[-13,-32-j*24])})}));[[-20,44],[150,6]].forEach(([x,y])=>{blob(()=>{g.beginPath();g.ellipse(x,y+18,17,24,0,0,TAU)},'#c08a50',4);blob(()=>{g.beginPath();g.arc(x,y+4,20,Math.PI,0);g.closePath()},'#8a5a44',4)})}
function stone(){blob(()=>poly(g,[[-170,70],[-150,-20],[-80,-86],[30,-104],[120,-60],[172,10],[160,76],[40,92],[-90,90]]),'#a99bb5',6);g.fillStyle='#cfc4d8';poly(g,[[-140,-18],[-76,-78],[28,-96],[60,-40],[-40,-14]]);g.fill();g.fillStyle='#7f7090';poly(g,[[60,-40],[118,-54],[166,12],[156,70],[90,50]]);g.fill();for(let i=0;i<14;i++)ln(K.cob2,4,[-120+rnd(i)*180,4+rnd(i+5)*66],[-108+rnd(i)*180,18+rnd(i+5)*66])}
/* a hand reaching to the right, one finger out. fingertip at (0,0) */
function reach(s=1,skin='#d2946a',cuff=K.ter,trim=K.lime){g.save();g.scale(s,s);
 chain([[-520,66,52],[-300,44,42],[-228,34,38]],skin,6);chain([[-196,60,20],[-150,84,17],[-108,86,14]],skin,5);
 chain([[-170,20,19],[-104,58,17],[-140,82,15]],skin,5);chain([[-170,10,20],[-88,36,18],[-122,66,15]],skin,5);chain([[-176,-2,21],[-80,10,18],[-104,48,16]],skin,5);chain([[-184,-14,22],[-98,-22,18],[-52,-10,15],[-14,0,12]],skin,5);
 blob(()=>{g.beginPath();g.moveTo(-250,2);g.quadraticCurveTo(-206,-40,-160,-30);g.quadraticCurveTo(-140,20,-172,66);g.quadraticCurveTo(-214,84,-250,68);g.closePath()},skin,0);ln(K.skinD,4,[-176,-22],[-160,10,-170,44]);ln(K.skinL,5,[-90,-28],[-56,-18]);ln('#f7d9c4',7,[-20,-5],[-8,-2]);
 blob(()=>{g.beginPath();g.moveTo(-340,-34);g.quadraticCurveTo(-324,44,-346,124);g.lineTo(-900,170);g.lineTo(-900,-90);g.closePath()},cuff,6);g.fillStyle=trim;poly(g,[[-352,-28],[-338,44],[-358,118],[-398,122],[-380,44],[-394,-32]]);g.fill();for(let i=0;i<5;i++){g.fillStyle=K.cob2;at(-369-Math.abs(i-2)*3,-10+i*27,1,0,()=>{poly(g,[[-9,0],[0,-11],[9,0],[0,11]]);g.fill()})}for(let i=0;i<6;i++)ln(K.ter3,5,[-430,-10+i*26],[-620,-24+i*32]);g.restore()}
/* open hand, palm to us, wrist at (0,0), about 560 high */
function palm(s,t){g.save();g.scale(s,s);const S='#d2946a',w=Math.sin(t*2)*.02;const F=[[-92,-262,-.2,150,26],[-34,-290,-.06,176,28],[28,-288,.06,166,27],[84,-258,.2,128,23]];chain([[72,-110,40],[142,-190,32],[176,-262,24]],S,6);F.forEach(([x,y,a,l,r],i)=>{const b=a+w*(i-1.5)*3,e=[x+Math.sin(b)*l,y-Math.cos(b)*l];chain([[x,y+30,r+3],[mix(x,e[0],.5),mix(y,e[1],.5),r],[e[0],e[1],r-6]],S,6);ln(K.skinD,4,[mix(x,e[0],.42)-r*.7,mix(y,e[1],.42)],[mix(x,e[0],.42),mix(y,e[1],.42)+6,mix(x,e[0],.42)+r*.7,mix(y,e[1],.42)])});
 const p=()=>{g.beginPath();g.moveTo(-66,20);g.bezierCurveTo(-76,-60,-140,-150,-122,-262);g.quadraticCurveTo(0,-330,112,-250);g.bezierCurveTo(124,-180,116,-60,70,20);g.closePath()};blob(p,S,6);g.save();p();g.clip();F.forEach(([x,y,a,l,r])=>{g.fillStyle=S;g.beginPath();g.arc(x,y+16,r+2,0,TAU);g.fill()});ln(K.skinD,6,[106,-214],[20,-190,-86,-236]);ln(K.skinD,6,[104,-190],[10,-170,-108,-160]);ln(K.skinD,6,[70,-216],[6,-150,18,-20]);for(let i=0;i<8;i++)ln(K.skinD,3,[-100+i*3,-130+i*16],[-76+i*3,-136+i*16]);for(let i=0;i<5;i++)ln(K.skinL,4,[60+i*7,-150+i*18],[80+i*5,-160+i*18]);g.restore();
 blob(()=>{g.beginPath();g.moveTo(-96,-10);g.quadraticCurveTo(0,16,96,-10);g.lineTo(150,520);g.lineTo(-150,520);g.closePath()},K.ter,6);g.fillStyle=K.lime;poly(g,[[-100,20],[0,44],[100,20],[108,74],[0,98],[-108,74]]);g.fill();for(let i=0;i<7;i++){g.fillStyle=i%2?K.ter2:K.cob2;at(-84+i*28,58-Math.pow((i-3)/3,2)*22,1,0,()=>{poly(g,[[-11,0],[0,-16],[11,0],[0,16]]);g.fill()})}for(let i=0;i<7;i++)ln(K.ter3,5,[-84+i*28,116],[-120+i*40,500]);g.restore()}
function thyrsus(l=420){ln(K.ink,16,[0,60],[0,-l]);ln('#8a5a44',9,[0,60],[0,-l]);blob(()=>{g.beginPath();g.ellipse(0,-l-34,26,42,0,0,TAU)},'#a8754a',4);for(let r=0;r<5;r++)for(let i=0;i<3;i++){g.strokeStyle=K.ter3;g.lineWidth=3;g.beginPath();g.arc(-15+i*15+(r%2)*5,-l-62+r*14,6,0,3.1);g.stroke()}[-1,1,-1,1].forEach((d,i)=>ivy(d*14,-l+14+i*20,.9,d*1.2+3));}
function column(x,y0,y1,w=46,c=K.lime2,cd=K.lime3){blob(()=>poly(g,[[x-w,y1],[x-w*.84,y0],[x+w*.84,y0],[x+w,y1]]),c,5);for(let i=0;i<4;i++)ln(cd,5,[x-w*.58+i*w*.38,y0+14],[x-w*.68+i*w*.45,y1-8]);blob(()=>poly(g,[[x-w*1.45,y0-42],[x+w*1.45,y0-42],[x+w*.9,y0],[x-w*.9,y0]]),K.lime,5);blob(()=>poly(g,[[x-w*1.3,y1],[x+w*1.3,y1],[x+w*1.3,y1+26],[x-w*1.3,y1+26]]),K.lime,5)}
/* donkey's head and neck, looking right */
function donkey(t){const ch=Math.sin(t*9)*5;for(const d of[0,1])at(-14+d*30,-150,1,-.35+d*.35+Math.sin(t*2.4+d)*.08,()=>{blob(()=>{g.beginPath();g.moveTo(-17,10);g.quadraticCurveTo(-34,-70,0,-142);g.quadraticCurveTo(30,-70,17,10);g.closePath()},'#8f8298',5);blob(()=>{g.beginPath();g.moveTo(-7,0);g.quadraticCurveTo(-14,-60,0,-112);g.quadraticCurveTo(14,-60,8,0);g.closePath()},'#e8b7b9',0)});
 blob(()=>{g.beginPath();g.moveTo(-260,300);g.quadraticCurveTo(-170,-20,-50,-150);g.quadraticCurveTo(20,-180,66,-130);g.lineTo(152,20);g.quadraticCurveTo(176,66,136,86);g.quadraticCurveTo(100,104,70,70);g.quadraticCurveTo(24,40,0,30);g.quadraticCurveTo(-40,140,-20,300);g.closePath()},'#8f8298',6);at(0,ch,1,0,()=>blob(()=>{g.beginPath();g.moveTo(60,58);g.quadraticCurveTo(90,110,128,100);g.quadraticCurveTo(160,96,150,66);g.quadraticCurveTo(110,84,60,58)},'#6f6280',4));
 blob(()=>{g.beginPath();g.moveTo(112,-22);g.lineTo(152,20);g.quadraticCurveTo(178,66,136,86);g.quadraticCurveTo(98,98,84,60);g.quadraticCurveTo(84,10,112,-22)},'#efe4e6',4);g.fillStyle=K.ink;g.beginPath();g.ellipse(140,42,6,9,.4,0,TAU);g.fill();g.beginPath();g.ellipse(44,-66,14,12,.3,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(48,-70,4,0,TAU);g.fill();ln(K.ink,5,[24,-80],[42,-90,62,-76]);for(let i=0;i<9;i++)ln('#5c5069',9,[-70-i*18,-128+i*28],[-92-i*18,-136+i*28]);for(let i=0;i<10;i++)ln('#6f6280',4,[-60-i*8,-40+i*28],[-40-i*8,-54+i*28]);
 rose(.0);at(150,96+ch,.62,.4,()=>{ln(K.leafD,9,[-20,-10],[60,30]);at(80,44,1,0,()=>rose(1))})}

const night=t=>{sky(K.night1,K.night2,'rgba(240,220,255,.12)',t*.6)};
const face=(x,y,s,d,o,a=0)=>at(x,y,1,0,()=>{g.scale(s*d,s);g.rotate(a);head({...o,lw:1.7})});
/* seated king, looking right, about 640 high from the seat's foot */
function seated(t,o={}){const cl_=()=>{g.beginPath();g.moveTo(-70,-420);g.quadraticCurveTo(-10,-446,44,-410);g.quadraticCurveTo(66,-330,50,-262);g.lineTo(190,-250);g.quadraticCurveTo(232,-236,226,-190);g.lineTo(232,-14);g.lineTo(96,-14);g.lineTo(92,-128);g.lineTo(-84,-120);g.quadraticCurveTo(-112,-280,-70,-420)};blob(cl_,K.ter,6);g.save();cl_();g.clip();for(let i=0;i<8;i++)ln(K.ter3,4,[-70+i*15,-250],[-10+i*24,-210,112+i*17,-20]);for(let i=0;i<6;i++)ln(K.ter3,4,[-58+i*18,-404],[-66+i*18,-340,-60+i*18,-270]);g.fillStyle=K.cob2;g.fillRect(80,-54,170,34);for(let i=0;i<8;i++){g.fillStyle=K.lime;poly(g,[[90+i*18,-24],[99+i*18,-50],[108+i*18,-24]]);g.fill()}g.restore();ln(K.ink,24,[-84,-262],[-20,-244,52,-262]);ln(K.cob2,15,[-84,-262],[-20,-244,52,-262]);
 blob(()=>{g.beginPath();g.moveTo(120,-14);g.lineTo(216,-14);g.quadraticCurveTo(268,-10,270,8);g.lineTo(118,8);g.closePath()},K.ter2,5)}
const TB=(x0,x1,y,c='#9a6a58',D='#6b3f38')=>{blob(()=>poly(g,[[x0,y],[x1,y],[x1,y+44],[x0,y+44]]),c,6);for(let i=0;i<12;i++)ln(D,4,[x0+20+rnd(i)*(x1-x0-160),y+12+rnd(i+5)*22],[x0+110+rnd(i)*(x1-x0-160),y+12+rnd(i+5)*22])};

episode([
 (t,L)=>{ // hook: the bite
  const e=L[0].e,b=e*.3,q=e*.52,G=pr(t,q,q+.75),au=t>=q,bite=es(pr(t,b-.25,b)),c=K.sky1;
  if(au){night(t);rays(690,1440,K.au,.16+.05*Math.sin(t*3),t)}else{sky('#e9b7c6','#c96f92','rgba(255,255,255,.35)',t)}
  const sh=t>q&&t<q+.35?Math.sin(t*80)*9:0,ap=mix(260,0,bite);
  g.save();g.translate(sh,Math.sin(t*1.6)*6);
  at(330,1716,6.45,-.03,()=>{blob(()=>{g.beginPath();g.moveTo(-80,60);g.quadraticCurveTo(-60,10,-24,6);g.lineTo(22,6);g.quadraticCurveTo(56,20,66,60);g.closePath()},K.ter2,2);head({...MID(),lw:1.6,open:au?1:mix(2.2,1.0,bite),look:.9,mad:au?-1.7:0});
   g.fillStyle='#fffaf0';for(let i=0;i<3;i++){g.strokeStyle=K.ink;g.lineWidth=.7;g.beginPath();g.roundRect(32.6+i*3.6,-32,3.4,4.6,1);g.fill();g.stroke()}});
  const mx=590+ap,my=1540;const M=()=>at(mx+215,my+24,1.15,.05,roast);turn(M,mx+20,my,G>0?G*760:0);
  // fist round the bone
  at(mx+505,my+34,1,0,()=>{chain([[330,330,78],[130,130,64],[30,40,52]],'#d2946a',7);for(let i=0;i<4;i++)chain([[-52+i*30,-46,21],[-46+i*30,34,19]],'#d2946a',5);chain([[60,-20,22],[-10,-62,20]],'#d2946a',5)});
  if(au){burst(mx+30,my-20,pr(t,q,q+.9),1.7,26);[[mx+90,my-80,70],[mx+260,my-60,54],[mx+180,my+110,60],[mx+380,my+10,44]].forEach((p,i)=>G>.6&&glint(...p,t,i))}g.restore();
  cap(t,-1,q-.05,[{t:'HE BIT INTO'},{t:'HIS *DINNER*'}],{y:185,s:158,col:K.ink,hl:K.ter3});cap(t,q-.02,99,[{t:'IT TURNED'},{t:'TO *GOLD*'}],{y:185,s:160,hl:K.au,hold:1})},
 (t,L,T)=>{ // ten days of hospitality
  const e=L[0].e,q=e*.52,u=cl(t/(e+.1)),day=Math.min(10,1+Math.floor(u*10)),ph=(u*10)%1,dn=.5+.5*Math.sin(u*10*TAU-.6);
  g.fillStyle=hex('#cdbbe0','#e9d3df',dn);g.fillRect(0,0,W,H);for(let i=0;i<60;i++)ln('rgba(255,255,255,.35)',3,[rnd(i)*1000,640+rnd(i+70)*860],[rnd(i)*1000+50+rnd(i)*60,642+rnd(i+70)*860]);
  // window
  g.save();g.beginPath();g.rect(330,690,440,330);g.clip();g.fillStyle=hex('#2c1748','#f6cdd8',dn);g.fillRect(330,690,440,330);const a=u*10*TAU-.6;const wx=550,wy=1010;sun(wx+Math.cos(a+Math.PI)*210,wy+30-Math.sin(a+Math.PI*0+0)*230,40,'#ffe9c9',true,t);moon(wx+Math.cos(a)*210,wy+30+Math.sin(a)*230,34);hills(1000,40,'#8a6fae',2);g.restore();
  g.strokeStyle=K.ink;g.lineWidth=30;g.strokeRect(330,690,440,330);g.strokeStyle=K.lime;g.lineWidth=18;g.strokeRect(330,690,440,330);ln(K.ink,12,[550,700],[550,1010]);ln(K.lime,5,[550,700],[550,1010]);
  column(70,740,1560,44);column(1010,740,1560,44);
  // garland
  for(let i=0;i<12;i++){const v=i/11,x=mix(110,970,v),y=690+Math.sin(v*Math.PI)*-10+Math.abs(Math.sin(v*Math.PI*2))*60-20;ivy(x,y,1.5,rnd(i)*6);if(i%3==1)at(x,y+10,.7,0,()=>rose(1))}
  ground(1585,'#9a7fb8','rgba(255,240,255,.3)',0,3,6);
  // couch
  for(const x of[120,820]){blob(()=>poly(g,[[x-24,1440],[x+24,1440],[x+15,1650],[x-15,1650]]),K.cob2,5);ln(K.au2,0.1,[0,0],[1,1])}
  blob(()=>{g.beginPath();g.roundRect(60,1420,810,62,20)},K.cob2,6);for(let i=0;i<11;i++){g.fillStyle=K.lime;at(110+i*71,1451,1,0,()=>{poly(g,[[-15,0],[0,-15],[15,0],[0,15]]);g.fill()})}
  blob(()=>{g.beginPath();g.roundRect(76,1368,760,60,28)},'#e9a9bb',6);blob(()=>{g.beginPath();g.ellipse(150,1310,96,62,-.15,0,TAU)},K.lime,6);for(let i=0;i<4;i++)ln(K.ter,6,[90+i*34,1275-i*3],[84+i*34,1310,96+i*34,1345]);
  // Silenus, reclining
  const br=Math.sin(t*3.4)*5,lift=es(.5+.5*Math.sin(t*4.2));
  blob(()=>{g.beginPath();g.moveTo(400,1290);g.quadraticCurveTo(560,1220,680,1300);g.quadraticCurveTo(790,1330,812,1366);g.lineTo(812,1392);g.lineTo(330,1392);g.closePath()},'#8d68bd',6);for(let i=0;i<7;i++)ln(K.cob3,4,[420+i*48,1300-Math.sin(i*.6)*20],[440+i*50,1340,430+i*56,1384]);chain([[800,1376,18],[836,1352,15]],'#dc9a78',5);
  chain([[250,1220,30],[186,1290,24],[250,1352,17]],'#dc9a78',5);
  blob(()=>{g.beginPath();g.moveTo(214,1190);g.bezierCurveTo(300,1140,380,1180,440,1230);g.bezierCurveTo(520,1262+br,510,1400,400,1398);g.lineTo(270,1396);g.bezierCurveTo(200,1340,190,1250,214,1190)},'#dc9a78',6);g.strokeStyle=K.skinD;g.lineWidth=5;g.beginPath();g.arc(442,1330,7,0,TAU);g.stroke();for(let i=0;i<9;i++)ln(K.skinD,4,[300+i*17,1384],[312+i*17,1366-rnd(i)*12]);ln(K.skinL,7,[352,1200],[420,1220,462,1270]);
  at(262,1196,1,-.12+Math.sin(t*4.2)*.06,()=>{g.scale(1.62,1.62);head(SIL({open:.35*lift,shut:0,look:.5}))});
  const hx=470+lift*10,hy=1178-lift*44;at(hx+16,hy-44,.72,-.12*lift,()=>kylix(K.ter));chain([[300,1226,30],[392,1250,23],[hx,hy+8,17]],'#dc9a78',5);hand(hx,hy,2.6,'#dc9a78');
  // the king, serving
  fig(810,1680,1.5,-1,MID({smile:1,nod:.06,arm2:{u:.7,f:1.4},arm:{u:1.15,f:1.65+Math.sin(t*4.2)*.1,hold(){g.scale(1,1);at(34,-20,.62,.9+Math.sin(t*4.2)*.15,()=>{g.scale(-1,1);jug()})}}}));
  // table with one more empty cup a day
  TB(250,560,1560);blob(()=>poly(g,[[300,1604],[330,1604],[312,1740],[288,1740]]),'#9a6a58',5);blob(()=>poly(g,[[480,1604],[510,1604],[522,1740],[498,1740]]),'#9a6a58',5);
  for(let i=0;i<day;i++){const r=i<4?0:i<7?1:i<9?2:3,n=[0,4,7,9][r],x=[296,328,362,392][r]+(i-n)*66;at(x,1534-r*48,.4,0,()=>kylix([K.ter,K.cob,K.ter2,K.leafD][i%4]))}
  at(150,1700,1.05,0,()=>donkey(t));
  cap(t,.05,q-.04,[{t:'KING MIDAS FED'},{t:'A LOST *OLD* *MAN*'}],{y:200,s:150,col:K.ink,hl:K.ter2});cap(t,q,99,[{t:'A GOD\'S'},{t:'*FOSTER* *FATHER*'}],{y:200,s:156,col:K.ink,hl:K.ter2,hold:1});
  small(t,.2,99,'day',815,K.ink,66,228);big(t,.2,99,''+day,935,112,K.ter2,228)},
 (t,L)=>{ // any reward / the wish
  const c=L[1].s-.12;
  if(t<c){sky('#5c3a86','#e58fa6','rgba(255,235,245,.25)',t);stars(t,40,900);rays(400,1000,'#ffd9e4',.1,t);hills(1330,70,'#8c5a9c',2);
   const r=eo(pr(t,0,.9));at(0,(1-r)*300,1,0,()=>{at(90,1890,1,-.06,()=>thyrsus(1060));fig(400,2420,3.75,1,BAC({nod:.14+Math.sin(t*1.5)*.02,look:.6,smile:1,arm:{u:1.25+.05*Math.sin(t*2),f:1.75,open:1}}))});
   hills(1640,60,'#5b3a78',5);ground(1700,K.cob3,'rgba(240,210,255,.2)',0,3,4);
   for(let i=0;i<16;i++){const p=pr(t,.1+rnd(i)*.8,.9+rnd(i)*.9),x=(i*73+30)%1080,h=(70+rnd(i+6)*(x>560?70:230))*p;if(p<=0)continue;ln(K.leafD,8,[x,1720],[x+Math.sin(i)*50,1720-h*.6,x+Math.sin(i+1)*36,1720-h]);for(let k=0;k<4;k++)ivy(mix(x,x+Math.sin(i+1)*36,k/3)+(k%2?14:-14),1700-h*k/3,1.5*p,(k%2?1:-1)*.9,k%2?K.leaf:'#96a862')}
   fig(800,1800,.74,-1,MID({nod:-.3,look:.6,arm2:{u:.3,f:.6},arm:{u:.9,f:2.0,open:1}}));
   cap(t,.05,99,[{t:'“ASK FOR'},{t:'*ANYTHING*”'}],{y:205,s:172,hl:'#ffc9d6'})}
  else{const u=t-c,q=.95,s1=eo(pr(u,0,.35)),w=L[1].e-c,g1=pr(u,w-.55,w+.1);sky('#f4d5de','#cdb4dd','rgba(255,255,255,.5)',t);rays(520,1170,'#fff',.28,t,14);
   const O=[loaf,()=>apple(),()=>at(0,0,1,0,grapes),fish,()=>at(0,0,1.3,0,()=>rose(1.3)),()=>kylix()];
   const P1=i=>{const a=i*TAU/6+t*.55-.4;return[520+Math.cos(a)*400,1130+Math.sin(a)*400,.92+.18*Math.sin(a)]};
   const all=()=>O.forEach((f,i)=>{const[x,y,s]=P1(i);at(x,y,s*back(pr(u,.1+i*.07,.5+i*.07)),Math.sin(t*2+i)*.12,f)});
   at(500,1500+(1-s1)*700,1.12,Math.sin(t*2)*.03,()=>palm(1,t));all();
   if(g1>0){for(let i=0;i<6;i++){const[x,y]=P1(i);ln('rgba(240,179,35,.75)',5,[mix(500,x,.3),mix(1080,y,.3)],[mix(500,x,mix(.3,.82,g1)),mix(1080,y,mix(.3,.82,g1))])}}
   cap(t,c,99,[{t:'“LET *EVERYTHING*'},{t:'I TOUCH TURN TO GOLD”',s:112}],{y:200,s:158,col:K.ink,hl:K.ter2,hold:1})}},
 (t,L)=>{ // the god grieves, and grants it
  const e=L[0].e,q=e*.6;
  if(t<q){night(t);moon(830,820,96,'#efe2f6');stars(t,60,1200);
   for(let i=0;i<9;i++){const p=(t*.16+rnd(i))%1;ivy(rnd(i+3)*1080+Math.sin(t+i)*50,730+p*1250,2.2+rnd(i),t*.8+i,i%2?'#5f6f78':'#74678e')}
   at(430,1790,1,0,()=>{g.scale(6.5,6.5);blob(()=>{g.beginPath();g.moveTo(-90,60);g.quadraticCurveTo(-60,14,-26,6);g.lineTo(18,6);g.quadraticCurveTo(66,20,80,60);g.closePath()},'#8d68bd',2);g.rotate(.13+.05*es(pr(t,.4,2)));head({...BAC(),lw:1.6,look:.7,mad:-2.2,shut:t%2.6>1.5&&t%2.6<1.64});
    const p=pr(t,.8,2.4);if(p>0){const y=mix(-60,-30,ei(p)*.9+p*.1);g.fillStyle='#d9f0ff';g.strokeStyle=K.ink;g.lineWidth=1;g.beginPath();g.moveTo(26,y-6);g.quadraticCurveTo(31,y+3,26,y+4);g.quadraticCurveTo(21,y+3,26,y-6);g.stroke();g.fill()}});
   cap(t,.05,q-.05,[{t:'OVID SAYS THE'},{t:'GOD *GRIEVED*'}],{y:200,s:160,hl:'#ffb3c6'});small(t,.1,q,'Metamorphoses, about 2,000 years ago',645,K.cream,58)}
  else{const u=t-q,k=pr(u,.35,.5),z=es(pr(u,0,.4));sky('#4b2f74','#c8577f','rgba(255,220,235,.2)',t);rays(560,1150,K.au,.12+.2*k,t);
   const d=(1-z)*260;at(1005+d-430,985-d*.5,1.05,0,()=>{g.rotate(Math.PI-.42);g.scale(1,-1);reach(1.05,'#e6b596','#8d68bd',K.leaf)});at(505-d,1235+d*.4,1.05,-.32,()=>reach(1.05));
   if(k>0){const r=60+30*Math.sin(t*20);for(let i=0;i<12;i++){const a=i*TAU/12+t;ln(i%2?K.au2:K.au,8,[540+Math.cos(a)*40,1110+Math.sin(a)*40],[540+Math.cos(a)*(90+r*(i%2)),1110+Math.sin(a)*(90+r*(i%2))])}g.fillStyle='#fffbe6';g.beginPath();g.arc(540,1110,34,0,TAU);g.fill();burst(540,1110,pr(u,.35,1.3),2,30)}
   cap(t,q,99,[{t:'AND GRANTED'},{t:'IT *ANYWAY*'}],{y:200,s:172,hl:K.au,hold:1})}},
 (t,L)=>{ // three touches, then dinner
  const c=L[1].s-.12;
  if(t<c){const d=L[0].e-L[0].s,w=[.14,.36,.6].map(x=>L[0].s+x*d);g.fillStyle=K.ink;g.fillRect(0,0,W,H);sky('#efe0ee','#d3bfe2','rgba(255,255,255,.5)',t);
   [[twig,'#cdb9e2',1.0,-190,30],[stone,'#efb6c4',1.1,-160,-20],[()=>apple(),'#a78bc6',1.75,-110,-10]].forEach(([f,bg,s,ox,oy],i)=>{const y0=640+i*400,k=w[i],q=pr(t,k,k+.45),dir=i%2?-1:1,X=i%2?430:650,a=eo(pr(t,k-.35,k)),bk=es(pr(t,k+.35,k+.8));g.save();g.beginPath();g.rect(0,y0,W,i==2?520:382);g.clip();g.fillStyle=q>0?hex(bg,'#3a2060',q):bg;g.fillRect(0,y0,W,i==2?520:382);for(let j=0;j<24;j++)ln('rgba(255,255,255,.22)',4,[rnd(j+i*9)*1000,y0+20+j*20],[rnd(j+i*9)*1000+90,y0+20+j*20]);if(q>0)rays(X,y0+200,K.au,.2*q,t,12);
    if(i==2){at(X+16,y0+70,1,0,()=>{turn(()=>{ln(K.ink,30,[-60,-110],[40,-70],[500,-60]);ln('#8a5a44',18,[-60,-110],[40,-70],[500,-60]);for(let j=0;j<4;j++)ivy(140+j*90,-60+(j%2?30:-18),2.4,j%2?3:0)},0,0,q*600)})}
    turn(()=>at(X,y0+(i==2?255:205),s,0,f),X+dir*ox,y0+200+oy,q*620);
    at(X+dir*(ox-mix(520,-14,a)-bk*30),y0+200+oy,1,0,()=>{g.scale(dir,1);g.rotate(.06);reach(.86)});
    burst(X+dir*ox,y0+200+oy,pr(t,k,k+.7),1.1);if(q>=.9)[0,1,2].forEach(j=>glint(X-120+j*130,y0+130+(j%2)*120,46,t,i*3+j));g.restore();ln(K.ink,12,[0,y0],[W,y0])});
   cap(t,.05,99,[{t:'EVERYTHING HE'},{t:'TOUCHED: *GOLD*'}],{y:200,s:154,col:K.ink,hl:'#a86a00'})}
  else{const u=t-c;g.fillStyle='#4b2f74';g.fillRect(0,0,W,H);for(let i=0;i<50;i++)ln('rgba(230,200,255,.13)',5,[rnd(i)*1080,rnd(i+60)*1920],[rnd(i)*1080+80,rnd(i+60)*1920]);
   // round table from above
   blob(()=>{g.beginPath();g.arc(520,1180,540,0,TAU)},'#a8705c',10);g.save();g.beginPath();g.arc(520,1180,536,0,TAU);g.clip();for(let i=0;i<9;i++)ln('#7d4a40',6,[0,700+i*122],[1080,700+i*122]);for(let i=0;i<50;i++)ln('#8d5648',4,[rnd(i)*1000,660+rnd(i+20)*1040],[rnd(i)*1000+90,664+rnd(i+20)*1040]);g.restore();
   const D=[[330,1010,150,()=>at(0,0,1.12,.2,loaf),.55],[720,1060,160,()=>at(-4,0,1,-.3,fish),1.05],[500,1330,138,()=>at(0,4,1.05,0,grapes),1.5],[170,1290,96,()=>at(0,0,.85,0,apple),9],[850,1330,100,()=>at(0,0,.9,.2,()=>rose(1.4)),9],[520,840,96,()=>at(0,0,.8,0,apple),9]];
   D.forEach(([x,y,r,f,k])=>{turn(()=>at(x,y,1,0,()=>{plate(r);f()}),x,y+60,u>k?pr(u,k,k+.3)*330:0)});
   D.slice(0,3).forEach(([x,y,r,f,k],i)=>{burst(x,y,pr(u,k,k+.7),1.4);if(u>k+.2)for(let j=0;j<2;j++)glint(x-50+j*100,y-50+j*70,60,t,i*2+j)});
   // hands: left goes to bread then grapes, right to fish
   const kf=(A)=>{let i=0;while(i<A.length-2&&u>A[i+1][0])i++;const a=A[i],b=A[i+1],p=es(pr(u,a[0],b[0]));return[mix(a[1],b[1],p),mix(a[2],b[2],p)]};const h1=kf([[0,200,1700],[.5,300,1080],[.85,290,1130],[1.45,440,1390],[3,430,1410]]),h2=kf([[0,900,1700],[.5,860,1500],[1.0,740,1120],[1.4,770,1190],[3,790,1210]]);
   at(h1[0],h1[1],1,0,()=>{g.rotate(-Math.PI/2+.28);reach(1)});at(h2[0],h2[1],1,0,()=>{g.scale(-1,1);g.rotate(-Math.PI/2+.28);reach(1)});
   cap(t,c,99,[{t:'THEN HE'},{t:'GOT *HUNGRY*'}],{y:200,s:172,hl:K.au,hold:1})}},
 (t,L)=>{ // the wine, seen from inside; then the throne
  const c=L[1].s-.12;
  if(t<c){sky('#e7a7ba','#b86a94','rgba(255,255,255,.3)',t);const p=pr(t,.45,1.5),fill=es(pr(t,1.0,c+.2));
   blob(()=>{g.beginPath();g.moveTo(90,1960);g.bezierCurveTo(80,1500,110,1330,300,1270);g.lineTo(470,1270);g.bezierCurveTo(690,1330,740,1500,730,1960);g.closePath()},K.ter,9);
   at(384,1290,4.15,-.2,()=>head({...MID(),lw:2,open:1.5,look:.5,mad:-.6}));
   // cutaway window
   const win=()=>{g.beginPath();g.moveTo(332,1300);g.quadraticCurveTo(400,1270,470,1300);g.bezierCurveTo(480,1400,640,1420,640,1600);g.bezierCurveTo(640,1800,480,1850,400,1850);g.bezierCurveTo(250,1850,180,1730,190,1590);g.bezierCurveTo(200,1440,320,1420,332,1300)};blob(win,K.cob3,8);g.save();win();g.clip();for(let i=0;i<8;i++){ln('rgba(248,239,230,.35)',16,[190,1480+i*46],[270,1450+i*46,350,1500+i*46]);ln('rgba(248,239,230,.35)',16,[640,1480+i*46],[560,1450+i*46,480,1500+i*46])}
   const st=()=>{g.beginPath();g.moveTo(376,1280);g.lineTo(376,1520);g.bezierCurveTo(280,1540,260,1650,300,1720);g.bezierCurveTo(350,1800,500,1800,560,1700);g.bezierCurveTo(600,1620,540,1540,480,1560);g.quadraticCurveTo(430,1570,424,1520);g.lineTo(424,1280);g.closePath()};blob(st,'#e58a9c',6);g.save();st();g.clip();const y=mix(1790,1600,fill);g.fillStyle=K.au;g.beginPath();g.moveTo(200,1850);for(let x=200;x<=640;x+=20)g.lineTo(x,y+Math.sin(x/50+t*6)*7);g.lineTo(640,1850);g.fill();for(let i=0;i<8;i++)ln(K.au2,6,[270+rnd(i)*250,y+26+rnd(i+4)*120],[310+rnd(i)*250,y+26+rnd(i+4)*120]);
   if(p>0){const Y=mix(1270,1800,es(pr(t,.7,1.15)));if(t>.7){ln(K.au,26,[400,1260],[400+Math.sin(t*9)*6,1500,404,Y]);ln('#fff4c4',7,[394,1260],[394+Math.sin(t*9)*6,1500,398,Y])}}g.restore();for(let i=0;i<5;i++)ln('#b5506c',5,[300+i*8,1590+i*24],[322+i*6,1596+i*24]);g.restore();
   // cup and stream
   const tl=-.95-.12*Math.sin(t*2);const flow=t>.35;if(flow){ln(K.ink,30,[726,1010],[668,1030],[610,1140]);ln(K.ter3,20,[726,1010],[690,1010,668,1040]);ln(K.au,20,[668,1040],[610,1062,538,1166]);ln('#fff4c4',6,[664,1044],[608,1066,542,1158]);burst(620,1080,(t*1.4)%1,.6,9);}
   at(800,950,1.55,tl,()=>kylix());chain([[1130,1330,62],[1010,1170,52],[912,1030,40]],'#d2946a',7);for(let i=0;i<4;i++)chain([[876+i*10,966+i*24,19],[826+i*10,990+i*24,17]],'#d2946a',5);
   cap(t,.05,99,[{t:'EVEN HIS *WINE*'},{t:'TURNED TO *GOLD*'}],{y:195,s:150,col:K.ink,hl:'#fff0b8'})}
  else{const u=t-c,z=mix(1.08,1,eo(pr(u,0,1.6)));sky('#3a2060','#8a5fae','rgba(240,220,255,.14)',t*.5);g.save();g.translate(540,1200);g.scale(z,z);g.translate(-540,-1200);
   gild(()=>{column(70,760,1560,50);column(960,760,1560,50);blob(()=>poly(g,[[-40,640],[1120,640],[1120,716],[-40,716]]),K.lime,6);for(let i=0;i<14;i++)at(20+i*80,678,1,0,()=>{g.fillStyle=K.ter;poly(g,[[-22,0],[0,-22],[22,0],[0,22]]);g.fill()});
    ground(1590,'#b98a9c','rgba(255,255,255,.55)',0,4,5);
    // throne
    blob(()=>{g.beginPath();g.moveTo(230,1690);g.lineTo(230,930);g.quadraticCurveTo(280,850,330,930);g.lineTo(336,1370);g.lineTo(610,1370);g.lineTo(610,1690);g.closePath()},K.cob,7);for(let i=0;i<5;i++)ln(K.lime,5,[256,980+i*70],[310,980+i*70]);for(let i=0;i<4;i++)at(400+i*56,1450,1,0,()=>{g.fillStyle=K.lime;poly(g,[[-20,0],[0,-26],[20,0],[0,26]]);g.fill()});ln(K.ink,8,[360,1510],[590,1510]);g.fillStyle=K.ink;g.fillRect(366,1540,190,150);
    TB(690,1010,1430,'#b98a9c');blob(()=>poly(g,[[830,1474],[870,1474],[890,1690],[810,1690]]),'#a87a8c',6);at(790,1330,.95,.1,loaf);at(920,1330,.95,0,()=>apple());at(745,1660,1.1,0,()=>jug())});
   for(let i=0;i<9;i++)glint([282,800,930,480,70,960,740,600,300][i],[900,1290,1290,1460,900,1100,1610,1380,1200][i],56,t,i);
   // the king, golden robe, living face and hands
   at(400,1690,1,0,()=>{g.scale(1.08,1.08);gild(()=>seated(t));at(6,-414,1.62,.3+.03*Math.sin(t*2),()=>head(MID({mad:-2,look:.3,goldBand:1})));chain([[-20,-380,30],[36,-270,24],[96,-252,17]],'#d2946a',5);gild(()=>blob(()=>{g.beginPath();g.moveTo(-54,-400);g.quadraticCurveTo(0,-420,24,-380);g.lineTo(44,-290);g.lineTo(-14,-270);g.closePath()},K.ter,5));hand(98,-252,1.6,'#d2946a',1);
    const r=pr(u%.9,0,.5);for(let i=0;i<3;i++){g.globalAlpha=1-r;g.strokeStyle='#ffe9f0';g.lineWidth=6;g.beginPath();g.arc(20,-310,70+i*26+r*30,-.6,.35);g.stroke()}g.globalAlpha=1});g.restore();
   cap(t,c,99,[{t:'HE WAS RICH'},{t:'AND *STARVING*'}],{y:200,s:170,hl:'#ffb3c6',hold:1})}},
 (t,L)=>{ // the daughter who is not in the scroll
  const c=L[1].s-.1,m=es(pr(t,c-.05,c+.45)),q=L[0].s+(L[0].e-L[0].s)*.62;g.fillStyle='#7b5aa3';g.fillRect(0,0,W,H);for(let i=0;i<26;i++)for(let j=0;j<16;j++){g.fillStyle='rgba(42,21,51,.16)';at(j*72+(i%2)*36,i*76,1,0,()=>{poly(g,[[-13,0],[0,-13],[13,0],[0,13]]);g.fill()})}
  // scroll
  const op=es(pr(t,0,.5)),sy=mix(0,-60,m);at(520,1110+sy,mix(1.0,.86,m),-.02,()=>{const w=440*op+20;g.fillStyle='rgba(42,21,51,.35)';g.fillRect(-w+14,-270+22,2*w,560);blob(()=>poly(g,[[-w,-270],[w,-270],[w,280],[-w,280]]),'#f1dfc0',6);g.save();g.beginPath();g.rect(-w,-270,2*w,550);g.clip();for(let i=0;i<34;i++)ln('rgba(150,105,70,.25)',4,[-430+rnd(i)*760,-260+i*16],[-330+rnd(i)*760,-260+i*16]);
    g.font='58px Crim';g.fillStyle=K.ink;g.textAlign='center';g.fillText('Ovid · about 8 AD',0,-196);
    const it=[[()=>at(0,30,.31,0,twig),-310,-60],[()=>at(0,30,.42,0,stone),-110,-60],[()=>at(0,30,.8,0,()=>apple()),110,-60],[()=>at(0,30,.68,0,loaf),330,-60],[()=>at(0,20,.36,0,roast),-316,150],[()=>at(0,20,.72,0,()=>kylix()),-110,150]];it.forEach(([f,x,y])=>at(x,y,1,0,()=>gild(f)));
    // two empty places
    const bl=t>q?1:pr(t,q-.4,q);[[110,150],[330,150]].forEach(([x,y],i)=>{if(i)return;g.setLineDash([16,13]);g.strokeStyle=K.ter2;g.lineWidth=6;g.globalAlpha=bl;g.beginPath();g.arc(170+x-60,y-58,30,0,TAU);g.stroke();poly(g,[[220,y-24],[288,y+106],[152,y+106]]);g.stroke();g.setLineDash([]);g.font='72px Anton';g.fillStyle=K.ter2;g.fillText('?',220,y+80);g.globalAlpha=1});g.textAlign='left';g.restore();
    for(const d of[-1,1])blob(()=>{g.beginPath();g.roundRect(d*w-34,-300,68,610,22)},'#d9b98c',6),ln('#a07a52',5,[d*w-12,-280],[d*w-12,290]),blob(()=>{g.beginPath();g.roundRect(d*w-15,-344,30,44,10)},K.ter2,5),blob(()=>{g.beginPath();g.roundRect(d*w-15,310,30,44,10)},K.ter2,5)});
  if(m<1&&t>q)stamp('NOT IN OVID',500,1590+m*600,120,'#ffd0dc',pr(t,q,q+.25),-.05);
  // the children's book
  if(m>0)at(520,1560+(1-m)*900,1,.02,()=>{g.fillStyle='rgba(42,21,51,.4)';g.fillRect(-440,-190,900,440);blob(()=>{g.beginPath();g.roundRect(-450,-220,900,450,18)},K.ter2,7);for(const d of[-1,1])blob(()=>{g.beginPath();g.moveTo(0,-196);g.quadraticCurveTo(d*200,-240,d*430,-200);g.lineTo(d*430,200);g.quadraticCurveTo(d*200,164,0,206);g.closePath()},K.lime,5);for(let i=0;i<9;i++)ln('#a28fa8',6,[-386,-70+i*28],[-200,-84+i*28,-46-(i%3)*30,-64+i*28]);g.font='56px Crim';g.fillStyle=K.ink;g.textAlign='center';g.fillText('the 1850s',-214,-116);g.textAlign='left';
    g.strokeStyle=K.ter2;g.lineWidth=5;g.strokeRect(50,-172,330,330);g.fillStyle='#e6d6f0';g.fillRect(54,-168,322,322);rays2(215,0,t);
    // storybook picture: a small golden statue with a rose
    gild(()=>{blob(()=>{g.beginPath();g.moveTo(196,-62);g.lineTo(236,-62);g.lineTo(290,120);g.quadraticCurveTo(215,140,140,120);g.closePath()},'#e9a9bb',5);for(let i=0;i<5;i++)ln(K.ter3,3,[204+i*6,-30],[170+i*23,116]);chain([[232,-48,9],[266,-10,7],[288,-34,6]],'#e6b596',3,null);chain([[200,-48,9],[176,0,7],[168,36,6]],'#e6b596',3,null);blob(()=>{g.beginPath();g.ellipse(214,-96,36,40,0,0,TAU)},'#a8705c',5);blob(()=>{g.beginPath();g.ellipse(216,-90,24,29,0,0,TAU)},'#e6b596',3);ln(K.ink,3,[205,-94],[211,-92]);ln(K.ink,3,[221,-92],[227,-94]);ln(K.ink,3,[210,-78],[216,-74,222,-78]);at(296,-50,.5,0,()=>rose(1))});glint(190,-120,34,t,1);glint(300,-60,34,t,2);ln(K.ink,5,[0,-196],[0,206])});
  cap(t,.05,c-.06,[{t:'THE GOLDEN'},{t:'*DAUGHTER*?'}],{y:200,s:172,hl:K.au});cap(t,c,99,[{t:'ADDED *1,800*'},{t:'*YEARS* LATER'}],{y:200,s:170,hl:K.au,hold:1})},
 (t,L)=>{ // the river
  const e=L[0].e,q=e*.6,w=es(pr(t,.5,e*.62));sky('#f6e3e6','#c7b2dc','rgba(255,255,255,.55)',t);sun(850,790,70,'#fff6e4',true,t);hills(1010,90,'#a78bc6',1);hills(1090,60,'#8569ab',4);
  // cliff and spring
  blob(()=>poly(g,[[-20,1420],[-20,690],[120,664],[250,700],[340,730],[560,740],[640,860],[700,1010],[820,1090],[880,1420]]),'#8d7a9c',7);for(let i=0;i<46;i++){const x=rnd(i)*760,y=840+rnd(i+30)*520;if(y>820+x*.42)ln('#5f4c72',6,[x,y],[x+10+rnd(i)*20,y+50])}for(let i=0;i<14;i++)ln('#bcaacb',6,[20+rnd(i)*340,820+rnd(i+3)*300],[70+rnd(i)*340,812+rnd(i+3)*300]);
  bush(120,690,1.2,'#6a7d45');bush(270,716,.8,'#7c8f4e');tree(800,1130,.8,'#8fa05c','#6b3f38');
  // water: banks, river towards us
  const riv=()=>{g.beginPath();g.moveTo(250,1400);g.quadraticCurveTo(420,1330,640,1390);g.bezierCurveTo(760,1500,980,1640,1110,1960);g.lineTo(-30,1960);g.bezierCurveTo(60,1700,150,1500,250,1400);g.closePath()};
  ground(1390,'#d9b6b0','rgba(120,70,90,.25)',0,6,8);for(let i=0;i<46;i++){const s=i%2?1:0,y=1430+rnd(i)*480,k=(y-1400)/540,x=s?mix(720,1090,Math.pow(k,.8))+rnd(i+5)*90:mix(200,-10,k)-rnd(i+5)*110;if(t>e*.45+rnd(i+9)*1.4&&w>.2){g.fillStyle=K.au;g.beginPath();g.arc(x,y,6+rnd(i)*8,0,TAU);g.fill();if(i%5==0)glint(x,y,50,t,i)}}
  blob(riv,'#7f95cf',7);g.save();riv();g.clip();for(let i=0;i<60;i++){const v=(rnd(i)+t*.33)%1,y=1390+v*v*560,sp=mix(190,560,v*v),x=mix(440,540,v)+(rnd(i+7)-.5)*2*sp,l=40+v*110,G=v<pr(t,.8,2.2)*1.05&&rnd(i+3)<.72;ln(G?(i%3?K.au:K.au2):(i%3?'#c9d6f4':'#5a6fb0'),4+v*9,[x,y],[x+l/2,y-8,x+l,y])}g.restore();
  // king under the fall
  {const sh=()=>{g.beginPath();g.moveTo(352,742);g.quadraticCurveTo(446,768,546,746);g.quadraticCurveTo(580,1100,570,1500);g.lineTo(316,1500);g.quadraticCurveTo(326,1100,352,742)};blob(sh,'#a9bce8',6);g.save();sh();g.clip();for(let i=0;i<46;i++){const o=(t*1.5+rnd(i+3))%1,x=330+rnd(i)*236,y=700+o*800;ln(i%3?'#eef3ff':'#7f95cf',5+rnd(i)*6,[x,y],[x+(x-446)*.05,y+90+rnd(i+9)*80])}g.restore();puffs(446,1500,(t*.8)%1,8,300,90,'238,243,255',2,60);puffs(446,1500,(t*.8+.5)%1,8,300,90,'238,243,255',9,60)}
  const kx=446,ky=1640,M=()=>fig(kx,ky,1.62,1,MID({nod:-.12,shut:1,arm2:{u:-1.2,f:-1.9+Math.sin(t*3)*.05,open:1},arm:{u:1.2,f:1.9-Math.sin(t*3)*.05,open:1},...(gilt?{skin:'#d2946a'}:{})}));
  M();const top=mix(900,1800,w);g.save();g.beginPath();g.moveTo(0,2000);g.lineTo(0,top);for(let x=0;x<=W;x+=24)g.lineTo(x,top+Math.sin(x/34+t*5)*12);g.lineTo(W,2000);g.clip();gild(M);g.restore();
  for(let i=0;i<15;i++){const x=380+i*9.5,o=(t*2.2+rnd(i))%1,y=740+o*190;ln(i%3?'#eef3ff':'#8fa4da',8,[x,Math.max(752,y-70)],[x,Math.min(y,950)])}
  for(let i=0;i<30;i++){const d=i%2?1:-1,p=(t*1.5+rnd(i))%1,x=kx+d*(20+p*(130+rnd(i+4)*100)),y=950-Math.sin(p*2.2)*60+p*p*520-rnd(i)*20;ln(rnd(i+8)<.5&&w>.05?K.au:'#eef3ff',10-p*4,[x,y],[x-d*6,y-22])}
  g.save();riv();g.clip();for(let i=0;i<5;i++){g.strokeStyle=i%2?K.au2:'#e6eeff';g.lineWidth=7;const p=(t*.6+i/5)%1;g.globalAlpha=1-p;g.beginPath();g.ellipse(kx,1622,120+p*230,24+p*50,0,0,TAU);g.stroke()}g.globalAlpha=1;g.fillStyle='#7f95cf';g.beginPath();g.ellipse(kx,1648,130,28,0,0,TAU);g.fill();ln('#e6eeff',6,[kx-120,1628],[kx,1612,kx+120,1628]);g.restore();
  cap(t,.05,q-.05,[{t:'HE WASHED'},{t:'IT *OFF*'}],{y:200,s:172,col:K.ink,hl:K.ter2});cap(t,q,99,[{t:'THE *RIVER*'},{t:'KEPT THE *GOLD*'}],{y:200,s:160,col:K.ink,hl:'#a86a00',hold:1});small(t,q,99,'the Pactolus, in modern Turkey',640,K.ink,60)},
 (t,L)=>{ // the prompt; then the question
  const c=L[1].s-.12,d0=L[0].e;
  if(t<c){const S='turn everything I touch to gold',n=Math.floor(S.length*pr(t,.15,1.35)),snt=1.6,dn=2.05,G=pr(t,dn,dn+.8);
   night(t);stars(t,50,1900);const card=()=>{blob(()=>{g.beginPath();g.roundRect(70,680,880,860,64)},K.lime,9);g.fillStyle='#e6d6f0';g.beginPath();g.roundRect(70,680,880,120,[64,64,0,0]);g.fill();for(let i=0;i<3;i++){g.fillStyle=[K.ter,K.cob,K.leaf][i];g.beginPath();g.arc(140+i*50,740,15,0,TAU);g.fill()}for(let i=0;i<14;i++)ln('rgba(162,143,168,.35)',4,[110+rnd(i)*640,830+i*48],[200+rnd(i)*640,830+i*48])};
   const lines=['turn everything','I touch to gold'];const bub=()=>{if(t>=snt){const k=back(pr(t,snt,snt+.3));at(530,980,k,0,()=>{blob(()=>{g.beginPath();g.roundRect(-330,-135,680,270,54)},K.ter,6);poly(g,[[270,110],[380,170],[320,60]]);g.fillStyle=K.ter;g.fill();g.font='92px Anton';g.fillStyle=K.lime;g.textAlign='center';g.fillText(lines[0],10,-16);g.fillText(lines[1],10,92);g.textAlign='left'})}
    if(t>=dn){const k=back(pr(t,dn,dn+.3));at(260,1235,k,0,()=>{blob(()=>{g.beginPath();g.roundRect(-130,-85,330,170,50)},K.cob,6);g.font='104px Anton';g.fillStyle=K.lime;g.textAlign='center';g.fillText('Done.',36,40);g.textAlign='left'})}};
   const inp=()=>{blob(()=>{g.beginPath();g.roundRect(110,1370,800,126,60)},'#fff',6);blob(()=>{g.beginPath();g.arc(846,1433,46,0,TAU)},t>snt-.12&&t<snt+.15?K.ter2:K.ter,5);ln(K.lime,11,[846,1456],[846,1412]);ln(K.lime,11,[828,1430],[846,1411],[864,1430]);if(t<snt){g.font='47px Anton';g.fillStyle=K.ink;g.fillText(S.slice(0,n),160,1453);if(Math.sin(t*12)>-.3)g.fillRect(170+g.measureText(S.slice(0,n)).width,1402,7,62)}};
   turn(()=>{card();inp();bub()},220,1235,G*1300);if(G>0){burst(260,1235,pr(t,dn,dn+1),2,26);[[130,720,1],[900,760,2],[850,1200,3],[330,1500,4],[640,860,5]].forEach(p=>glint(p[0],p[1],70,t,p[2]))}
   {const pz=t<snt?1-es(pr(t,snt-.4,snt)):es(pr(t,snt+.1,snt+.6));at(850+pz*60,1462+pz*430,1,0,()=>{g.rotate(-Math.PI/2-.12);reach(.92)})}
   const k=L[0].s+(d0-L[0].s)*.62;cap(t,.05,k-.04,[{t:'MACHINES DO'},{t:'WHAT WE *SAY*'}],{y:200,s:166,hl:'#ffb3c6'});cap(t,k,99,[{t:'NOT ALWAYS WHAT'},{t:'WE *MEAN*'}],{y:200,s:160,hl:K.au})}
  else{const l=L[1],d=l.e-l.s,a=l.s+d*.3,b=l.s+d*.64,f1=pr(t,a-.1,a+.15),f2=pr(t,b-.1,b+.15),A=t<a?1:t<b?1:mix(1,.0,f2),B=t<a-.1?1:t<b?1-f1:f2,ev=t>l.e+.25;const la=ev?1:A,lb=ev?1:B;
   sky('#9486cc','#7d6fb6','rgba(255,255,255,.25)',t);g.fillStyle='#4b2f74';g.fillRect(500,0,600,H);for(let i=0;i<26;i++)ln('rgba(240,220,255,.16)',5,[520+rnd(i)*500,640+rnd(i+30)*900],[600+rnd(i)*500,640+rnd(i+30)*900]);
   g.fillStyle='#6a5a9e';g.fillRect(0,1650,500,300);g.fillStyle='#331c52';g.fillRect(500,1650,600,300);for(let i=0;i<24;i++)ln('rgba(255,240,255,.2)',5,[rnd(i)*1000,1670+rnd(i+3)*240],[rnd(i)*1000+90,1668+rnd(i+3)*240]);
   fig(235,1800,1.98,1,MID({nod:.05,look:.5,mad:-1,arm2:{u:.2,f:.8},arm:{u:.35,f:1.15+Math.sin(t*2)*.05,open:1}}));
   at(955,1720,1,.05,()=>thyrsus(820));fig(800,1820,2.35,-1,BAC({nod:.12,look:.4,mad:-1.4,arm2:{u:.2,f:.5},arm:{u:.45,f:2.5+Math.sin(t*1.7)*.05,open:1}}));
   // dimming
   if(la<1){g.fillStyle=`rgba(42,21,51,${.62*(1-la)})`;g.fillRect(0,0,500,H)}if(lb<1){g.fillStyle=`rgba(42,21,51,${.62*(1-lb)})`;g.fillRect(500,0,600,H)}
   TB(170,850,1560);for(const x of[230,760])blob(()=>poly(g,[[x,1604],[x+40,1604],[x+32,1880],[x+8,1880]]),'#9a6a58',6);
   gild(()=>{blob(()=>{g.beginPath();g.ellipse(510,1548,250,26,0,0,TAU)},K.lime,6);at(500,1450,.86,0,()=>{g.save();g.scale(-1,1);roast();g.restore()});at(290,1500,.5,0,loaf)});
   [[430,1390,1],[610,1440,2],[690,1500,3],[300,1470,4]].forEach(p=>glint(p[0],p[1],66,t,p[2]));
   cap(t,c,a-.04,[{t:'WHO WAS'},{t:'*WRONG*?'}],{y:200,s:180,hl:'#ffc9d6',x:540});
   if(t>=a){cap(t,a,99,[{t:'HE'},{t:'*ASKED*'}],{y:210,s:170,x:250,w:400,hl:'#ffc9d6',hold:1});cap(t,b,99,[{t:'HE'},{t:'*KNEW*'}],{y:210,s:170,x:790,w:400,hl:'#ffb3c6',hold:1});if(ev)big(t,l.e+.25,99,'?',1330,360,K.lime,500)}
  }}
]);
function rays2(x,y,t){g.save();g.beginPath();g.rect(54,-168,322,322);g.clip();rays(x,y,'#fff',.5,t,12);g.restore()}
