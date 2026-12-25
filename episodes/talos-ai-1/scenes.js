// Talos, the bronze giant of Crete. Wine-dark sea, rose sky, chalk cliffs, olive green.
const K={sky1:'#f7e4d8',sky2:'#e39a92',line:'rgba(255,250,240,.55)',ink:'#2b0d1c',wine:'#7a2342',wine2:'#5a1630',wine3:'#3a0d20',foam:'rgba(247,228,216,.5)',chalk:'#f2e0cb',chalk2:'#d9b9a2',chalk3:'#b98d7c',olive:'#79813f',olive2:'#565e2c',b:'#b9762c',bD:'#7b4519',bDD:'#532c12',bL:'#efbf68',eye:'#fff0b8',lead:'#dfe3e6',red:'#b3203c',mantle:'#8a2f6b',skin:'#dba57e'};
function plate(path,col,hatch,lw=5){g.fillStyle=col;path();g.fill();g.save();path();g.clip();hatch&&hatch();g.restore();g.strokeStyle=K.bDD;g.lineWidth=lw;g.lineJoin='round';path();g.stroke()}
function rivet(x,y,r=5){g.fillStyle=K.bDD;g.beginPath();g.arc(x+1,y+1.5,r+1.5,0,TAU);g.fill();g.fillStyle=K.bL;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function spiral(x,y,r,col,w=5,d=1,turns=2.4){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();for(let i=0;i<=50;i++){const u=i/50,a=u*turns*TAU*d,q=r*u;const X=x+Math.cos(a)*q,Y=y+Math.sin(a)*q;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}
/* one hammered limb from (x0,y0) to (x1,y1); k = bulge of calf / muscle */
function limb(x0,y0,x1,y1,w0,w1,k,seed,dark){const l=Math.hypot(x1-x0,y1-y0);g.save();g.translate(x0,y0);g.rotate(Math.atan2(y1-y0,x1-x0)-Math.PI/2);
 plate(()=>{g.beginPath();g.moveTo(-w0,0);g.bezierCurveTo(-w0-k,l*.35,-w1-k*.4,l*.6,-w1,l);g.lineTo(w1,l);g.bezierCurveTo(w1+k*.3,l*.6,w0+k*.4,l*.35,w0,0);g.closePath()},dark?K.bD:K.b,()=>{g.lineCap='round';for(let i=0;i<15;i++){const v=l*(i+.5)/15;g.strokeStyle=dark?K.bDD:K.bD;g.lineWidth=4;g.beginPath();g.moveTo(-w0-k,v);g.quadraticCurveTo(-w0*.5,v+7,-w0*.1+rnd(i+seed)*w0*.35-6,v+3);g.stroke()}g.strokeStyle=dark?K.b:K.bL;g.lineWidth=6;g.beginPath();g.moveTo(w0*.55,l*.1);g.quadraticCurveTo(w0*.62+k*.2,l*.45,w1*.5,l*.86);g.stroke();for(let i=0;i<4;i++){g.lineWidth=3;g.beginPath();g.moveTo(w0*.2,l*(.2+i*.17));g.lineTo(w0*.42,l*(.2+i*.17)+2);g.stroke()}});
 g.restore()}
function joint(x,y,r,dark){plate(()=>{g.beginPath();g.arc(x,y,r,0,TAU)},dark?K.bD:K.bL,()=>{},5);spiral(x,y,r*.66,dark?K.bDD:K.bD,3.6,1,1.8)}
function rock(x,y,r,seed=0,a=0){g.save();g.translate(x,y);g.rotate(a);const p=[];for(let i=0;i<9;i++){const q=i/9*TAU,R=r*(.8+rnd(i+seed)*.32);p.push([Math.cos(q)*R,Math.sin(q)*R])}plate(()=>poly(g,p),K.chalk2,()=>{g.fillStyle=K.chalk3;poly(g,[[-r*1.2,r*.2],[r*.1,r*.35],[r*1.2,-r*.1],[r*1.2,r*1.2],[-r*1.2,r*1.2]]);g.fill();g.strokeStyle=K.chalk;g.lineWidth=Math.max(3,r*.06);for(let i=0;i<6;i++){const u=-r*.6+rnd(i+seed)*r,v=-r*.6+rnd(i+seed+7)*r*.8;g.beginPath();g.moveTo(u,v);g.lineTo(u+r*.32,v-r*.08);g.stroke()}},Math.max(4,r*.07));g.restore()}
/* head in profile, origin at the base of the neck, about 175 units tall, looks to +x. eye 0..1 = glow, lid 0..1 = closed */
function talosHead(o={}){const e=o.eye??1,lk=o.look??0;
 // braids
 for(let r=0;r<3;r++)for(let i=0;i<8;i++){const x=-52-r*13+Math.sin(i*.5+r)*3+i*1.5,y=-104+r*7+i*16;g.fillStyle=(i+r)%2?K.bD:'#94591f';g.beginPath();g.ellipse(x,y,11,9.5,.5,0,TAU);g.fill();g.strokeStyle=K.bDD;g.lineWidth=2.4;g.stroke()}
 plate(()=>poly(g,[[-34,8],[-32,-60],[26,-60],[30,8]]),K.bD,()=>{g.strokeStyle=K.bDD;g.lineWidth=4;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-40,-34+i*13);g.lineTo(36,-30+i*13);g.stroke()}},4);
 plate(()=>{g.beginPath();g.moveTo(-34,-46);g.bezierCurveTo(-66,-74,-68,-150,-20,-168);g.bezierCurveTo(16,-180,46,-164,50,-134);g.lineTo(54,-116);g.lineTo(77,-88);g.quadraticCurveTo(74,-79,58,-79);g.lineTo(64,-70);g.lineTo(56,-65);g.lineTo(62,-56);g.quadraticCurveTo(82,-26,70,14);g.quadraticCurveTo(30,-4,6,-34);g.quadraticCurveTo(-14,-34,-34,-46);g.closePath()},K.b,()=>{
  g.fillStyle=K.bD;g.beginPath();g.moveTo(-70,-40);g.lineTo(-70,-170);g.quadraticCurveTo(-34,-150,-30,-104);g.quadraticCurveTo(-28,-70,-6,-40);g.fill();
  // beard
  g.fillStyle='#94591f';g.beginPath();g.moveTo(-10,-60);g.quadraticCurveTo(18,-54,30,-68);g.quadraticCurveTo(42,-52,62,-56);g.lineTo(100,20);g.lineTo(0,20);g.fill();g.strokeStyle=K.bDD;g.lineWidth=2.8;for(let i=0;i<9;i++){g.beginPath();g.moveTo(-4+i*7.5,-58+(i>4?2:0));g.bezierCurveTo(4+i*8,-38,14+i*7,-24,34+i*5,12);g.stroke()}g.strokeStyle=K.bL;g.lineWidth=2;for(let i=0;i<8;i++){g.beginPath();g.moveTo(2+i*7.5,-54);g.bezierCurveTo(10+i*8,-36,18+i*7,-24,34+i*5,2);g.stroke()}
  // cap with carved rays
  g.fillStyle=K.bL;g.beginPath();g.moveTo(-80,-136);g.quadraticCurveTo(0,-126,70,-140);g.lineTo(70,-190);g.lineTo(-80,-190);g.fill();g.strokeStyle=K.bD;g.lineWidth=3;for(let i=0;i<11;i++){g.beginPath();g.moveTo(-58+i*11,-134);g.quadraticCurveTo(-30+i*6,-158,-8+i*.8,-176);g.stroke()}
  g.fillStyle=K.bDD;g.beginPath();g.moveTo(-80,-141);g.quadraticCurveTo(0,-131,70,-145);g.lineTo(70,-128);g.quadraticCurveTo(0,-114,-80,-124);g.fill();for(let i=0;i<8;i++){const x=-50+i*13.5;g.fillStyle=K.bL;g.beginPath();g.arc(x,-129.5-Math.abs(i-3.4)*.9+1.6,3.6,0,TAU);g.fill()}
  g.strokeStyle=K.bL;g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(53,-112);g.lineTo(70,-90);g.stroke();for(let i=0;i<12;i++){g.lineWidth=1.8;g.strokeStyle=i%2?K.bD:K.bL;const u=-20+rnd(i)*56,v=-98+rnd(i+20)*26;g.beginPath();g.moveTo(u,v);g.lineTo(u+7,v-1.5);g.stroke()}},4);
 g.strokeStyle=K.bDD;g.lineWidth=3;g.beginPath();g.moveTo(40,-66);g.lineTo(60,-66);g.stroke();g.beginPath();g.moveTo(58,-84);g.quadraticCurveTo(52,-92,58,-96);g.stroke();
 spiral(-22,-90,11,K.bL,3.4,1,2);
 // archaic almond eye
 const lid=o.lid??0;if(e>0){const q=g.createRadialGradient(31,-101,2,31,-101,46);q.addColorStop(0,`rgba(255,240,184,${.65*e})`);q.addColorStop(1,'rgba(255,240,184,0)');g.fillStyle=q;g.fillRect(-20,-150,104,100)}
 const al=()=>{g.beginPath();g.moveTo(10,-100);g.quadraticCurveTo(30,-118,51,-103);g.quadraticCurveTo(32,-88,10,-100);g.closePath()};g.fillStyle=e>0?hex(K.bDD,K.eye,e):K.bDD;al();g.fill();g.save();al();g.clip();g.fillStyle=e>.2?K.red:'#3f210e';g.beginPath();g.arc(33+lk*7,-102,7.6,0,TAU);g.fill();g.fillStyle=K.ink;g.beginPath();g.arc(33+lk*7,-102,3.6,0,TAU);g.fill();if(lid>0){g.fillStyle=K.bD;g.fillRect(4,-120,54,34*lid)}g.restore();g.strokeStyle=K.bDD;g.lineWidth=3.4;al();g.stroke();
 g.lineWidth=5;g.beginPath();g.moveTo(4,-111);g.quadraticCurveTo(28,-126,53,-114);g.stroke();rivet(-34,-66,3);rivet(-18,-58,3);rivet(-44,-80,3)}
/* whole giant. (x,y) = the ground under him, s=1 is about 700 px. legs/arms = [angle, bend] near and far */
function talos(x,y,s,o={}){const LT=150;let l1=o.l1??[.16,.1],l2=o.l2??[-.14,.06];if(o.run!=null){const f=p=>[.72*Math.sin(p)+.12,.18+1.15*Math.max(0,Math.cos(p))];l1=f(o.run);l2=f(o.run+Math.PI)}
 const J=(h,ox)=>{const kx=ox+Math.sin(h[0])*LT,ky=Math.cos(h[0])*LT,a=h[0]-h[1];return{hx:ox,kx,ky,ax:kx+Math.sin(a)*LT,ay:ky+Math.cos(a)*LT,a}};const A=J(l1,16),B=J(l2,-20),base=Math.max(A.ay,B.ay)+30;
 g.save();g.translate(x,y);g.scale(s*(o.d??1),s);if(o.rot)g.rotate(o.rot);g.translate(0,-base);
 const leg=(q,sd,dk)=>{limb(q.hx,0,q.kx,q.ky,40,28,10,sd,dk);limb(q.kx,q.ky,q.ax,q.ay,29,17,17,sd+5,dk);const rf=cl(q.a,-1.2,.25);
  g.save();g.translate(q.ax,q.ay);g.rotate(-rf*.9);plate(()=>{g.beginPath();g.moveTo(-22,-8);g.quadraticCurveTo(-36,20,-28,30);g.lineTo(70,30);g.quadraticCurveTo(74,12,46,6);g.quadraticCurveTo(24,0,18,-10);g.closePath()},dk?K.bD:K.b,()=>{g.strokeStyle=dk?K.bDD:K.bD;g.lineWidth=4;for(let i=0;i<4;i++){g.beginPath();g.moveTo(36+i*9,30);g.lineTo(34+i*9,17);g.stroke()}g.beginPath();g.moveTo(-40,20);g.lineTo(34,20);g.stroke()});g.restore();joint(q.kx,q.ky,27,dk)};
 const sh=o.lean??0,up=[0,-205];
 const arm=(a,ox,sd,dk,hold)=>{const ex=ox+Math.sin(a[0])*108,ey=up[1]+Math.cos(a[0])*108,b=a[0]+a[1],hx=ex+Math.sin(b)*104,hy=ey+Math.cos(b)*104;limb(ox,up[1],ex,ey,30,22,7,sd,dk);limb(ex,ey,hx,hy,23,17,8,sd+3,dk);joint(ex,ey,21,dk);if(hold)hold(hx+Math.sin(b)*20,hy+Math.cos(b)*20);g.save();g.translate(hx,hy);g.rotate(-b);plate(()=>{g.beginPath();g.moveTo(-19,-4);g.lineTo(-23,28);g.quadraticCurveTo(-14,44,8,42);g.quadraticCurveTo(26,36,22,4);g.closePath()},dk?K.bD:K.b,()=>{g.strokeStyle=dk?K.bDD:K.bD;g.lineWidth=3.5;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-10+i*11,44);g.lineTo(-9+i*11,22);g.stroke()}},4);g.restore()};
 leg(B,3,true);
 g.save();g.rotate(sh);arm(o.a2??[-.3,.25],-14,21,true,o.hold2);g.restore();
 leg(A,9,false);
 g.save();g.rotate(sh);
 if(o.head!==false){g.save();g.translate(10+(o.hx??0),-226+(o.hy??0));g.rotate(o.nod??0);g.scale(.92,.92);talosHead(o);g.restore()}
 // kilt
 for(let i=0;i<7;i++){const u=-64+i*21;plate(()=>poly(g,[[u,-26],[u+22,-26],[u*1.22+26,48+(i%2)*5],[u*1.22,48+(i%2)*5]]),i%2?K.bD:'#94591f',()=>{g.fillStyle=K.bL;g.fillRect(u*1.2-4,34,40,5)},4);rivet(u*1.1+12,8,4)}
 // cuirass
 plate(()=>{g.beginPath();g.moveTo(-40,-238);g.quadraticCurveTo(-92,-232,-98,-190);g.bezierCurveTo(-94,-130,-66,-90,-70,-52);g.lineTo(-86,-18);g.lineTo(86,-18);g.lineTo(70,-52);g.bezierCurveTo(68,-92,98,-128,98,-190);g.quadraticCurveTo(92,-232,40,-238);g.quadraticCurveTo(0,-222,-40,-238);g.closePath()},K.b,()=>{
  g.lineCap='round';for(let i=0;i<22;i++){const v=-226+i*9.6;g.strokeStyle=K.bD;g.lineWidth=4.5;g.beginPath();g.moveTo(-104,v);g.quadraticCurveTo(-74,v+8,-62+rnd(i+3)*26,v+3);g.stroke()}
  g.strokeStyle=K.bD;g.lineWidth=5;g.beginPath();g.moveTo(-62,-150);g.quadraticCurveTo(-28,-122,2,-146);g.quadraticCurveTo(36,-122,72,-152);g.moveTo(2,-146);g.lineTo(2,-70);g.stroke();spiral(-30,-172,19,K.bD,4.5,-1);spiral(42,-172,19,K.bD,4.5,1);
  g.strokeStyle=K.bL;g.lineWidth=5;g.beginPath();g.moveTo(84,-206);g.bezierCurveTo(86,-150,62,-110,60,-62);g.stroke();for(let i=0;i<3;i++){g.strokeStyle=K.bD;g.lineWidth=4;g.beginPath();g.moveTo(-34,-112+i*18);g.quadraticCurveTo(-18,-106+i*18,-4,-112+i*18);g.moveTo(8,-112+i*18);g.quadraticCurveTo(24,-106+i*18,42,-112+i*18);g.stroke()}
  g.fillStyle=K.bDD;g.fillRect(-100,-50,200,20);g.fillStyle=K.bL;for(let i=0;i<9;i++){g.beginPath();g.arc(-70+i*17.5,-40,4.6,0,TAU);g.fill()}});
 [[-50,-222],[52,-222],[-82,-196],[84,-196]].forEach(p=>rivet(p[0],p[1],5));
 g.restore();
 // the vein, neck to ankle
 const px=[[6,-262],[10,-215],[-6,-160],[14,-100],[6,-40],[A.hx,10],[mix(A.hx,A.kx,.5)+8,A.ky*.5],[A.kx,A.ky],[mix(A.kx,A.ax,.5)-8,mix(A.ky,A.ay,.5)],[A.ax-4,A.ay-2]];
 if(o.vein>0){const n=px.length-1,q=o.vein*n;for(const [w,c] of [[22,'rgba(255,240,184,.28)'],[11,K.red],[4.5,K.eye]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(...px[0]);for(let i=1;i<=n;i++){if(i-1>=q)break;const u=Math.min(1,q-(i-1)),a=px[i-1],b=px[i];g.quadraticCurveTo(a[0]+(i%2?9:-9)*u,mix(a[1],b[1],u*.5),mix(a[0],b[0],u),mix(a[1],b[1],u))}g.stroke()}}
 g.save();g.rotate(sh);if(!o.under)arm(o.a1??[.35,.35],20,31,false,o.hold1);joint(20,-205,34,false);g.restore();
 if(o.nail!==false&&!o.noNail)nail(A.ax-6,A.ay-4,.34,Math.PI*.5);
 if(o.after)o.after(A,B);
 g.restore()}
/* the nail: head at origin, shaft towards +x when a=0 ... drawn along the angle */
function nail(x,y,s,a=0,shaft=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);if(shaft){plate(()=>poly(g,[[-13,0],[13,0],[9,shaft*.8],[0,shaft],[-9,shaft*.8]]),K.b,()=>{g.fillStyle=K.bD;g.fillRect(-14,0,9,shaft);g.fillStyle=K.bL;g.fillRect(3,6,4,shaft*.72)},4)}plate(()=>{g.beginPath();g.ellipse(0,0,36,shaft?15:33,0,0,TAU)},K.bL,()=>{g.strokeStyle=K.bD;g.lineWidth=4;g.beginPath();g.ellipse(0,0,22,shaft?8:20,0,0,TAU);g.stroke()},6);g.restore()}
/* the Argo. s=1 is about 620 px long, bow at +x */
function argo(x,y,s,t,o={}){g.save();g.translate(x,y+Math.sin(t*1.6)*8*s);g.scale(s*(o.d??1),s);g.rotate((o.tilt??0)+Math.sin(t*1.2)*.025);
 g.fillStyle=K.bDD;g.fillRect(-14,-330,14,300);g.strokeStyle=K.ink;g.lineWidth=3;g.beginPath();g.moveTo(-8,-328);g.lineTo(-250,-90);g.moveTo(-8,-328);g.lineTo(270,-80);g.stroke();
 const bl=Math.sin(t*1.8)*10;const sl=()=>{g.beginPath();g.moveTo(-140,-306);g.quadraticCurveTo(0,-318,132,-306);g.bezierCurveTo(176+bl,-240,170+bl,-170,126,-116);g.quadraticCurveTo(0,-96+bl*.5,-134,-116);g.bezierCurveTo(-96+bl,-180,-96+bl,-240,-140,-306);g.closePath()};g.fillStyle=K.chalk;sl();g.fill();g.save();sl();g.clip();g.fillStyle=K.olive;g.fillRect(-180,-290,400,20);g.fillRect(-180,-150,400,20);g.strokeStyle=K.chalk2;g.lineWidth=5;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-90+i*48,-310);g.quadraticCurveTo(-54+i*48+bl,-210,-88+i*48,-100);g.stroke()}
 g.fillStyle=K.olive2;g.strokeStyle=K.olive2;g.lineWidth=8;g.beginPath();g.arc(28,-212,32,Math.PI*.15,Math.PI*1.75);g.stroke();spiral(56,-238,14,K.olive2,7);g.restore();g.fillStyle=K.bDD;g.fillRect(-152,-314,296,11);
 (o.crew??[0,1,2,3,4,5]).forEach(i=>{const a=-168+i*62,c=[K.red,K.olive,'#d98a55',K.wine,K.olive2,'#c9a13a'][i],b=Math.sin(t*3+i)*3;g.fillStyle=c;g.beginPath();g.moveTo(a-20,-18);g.quadraticCurveTo(a-20,-62+b,a,-64+b);g.quadraticCurveTo(a+20,-62+b,a+20,-18);g.fill();g.fillStyle=K.skin;g.beginPath();g.ellipse(a+1,-78+b,14,17,0,0,TAU);g.fill();g.beginPath();g.moveTo(a+13,-82+b);g.lineTo(a+21,-75+b);g.lineTo(a+12,-72+b);g.fill();g.fillStyle=i%2?K.bL:'#4a2416';g.beginPath();g.arc(a-1,-84+b,16,Math.PI*.8,Math.PI*1.98);g.fill();if(i%2){g.fillStyle=c;g.beginPath();g.ellipse(a-3,-103+b,17,6,-.2,0,TAU);g.fill()}g.fillStyle=K.ink;g.beginPath();g.arc(a+8,-81+b,2.2,0,TAU);g.fill()});
 g.strokeStyle='#8a4a30';g.lineWidth=8;g.lineCap='round';for(let i=0;i<9;i++){const a=-190+i*42,b=Math.sin(t*3.4+i*.12)*24;g.beginPath();g.moveTo(a,2);g.lineTo(a-34+b,74);g.stroke();g.lineWidth=15;g.beginPath();g.moveTo(a-30+b*.9,62);g.lineTo(a-38+b*1.05,84);g.stroke();g.lineWidth=8}
 const hull=()=>{g.beginPath();g.moveTo(-262,-150);g.quadraticCurveTo(-318,-120,-286,-44);g.quadraticCurveTo(-258,44,-176,52);g.lineTo(206,52);g.lineTo(330,34);g.lineTo(262,12);g.quadraticCurveTo(300,-40,288,-112);g.quadraticCurveTo(262,-40,204,-26);g.lineTo(-206,-26);g.quadraticCurveTo(-268,-50,-256,-110);g.quadraticCurveTo(-246,-132,-262,-150);g.closePath()};plate(hull,K.wine3,()=>{g.fillStyle=K.red;g.fillRect(-330,-14,660,12);g.fillStyle=K.chalk;g.fillRect(-330,2,660,5);g.strokeStyle='#7d3548';g.lineWidth=3;for(let r=0;r<3;r++)for(let i=0;i<9;i++){const u=-270+i*62+r*22;g.beginPath();g.moveTo(u,18+r*12);g.lineTo(u+40,18+r*12);g.stroke()}});
 g.fillStyle=K.chalk;g.beginPath();g.ellipse(238,-8,20,12,-.1,0,TAU);g.fill();g.fillStyle=K.ink;g.beginPath();g.arc(243,-8,7,0,TAU);g.fill();if(o.on)o.on();g.restore()}
/* Medea: feet at (x,y), h tall, purple mantle. arm = raised arm angle */
function medea(x,y,h,d=1,o={}){const s=h/400,t=o.t??0,sw=Math.sin(t*1.7)*8;g.save();g.translate(x,y);g.scale(s*d,s);if(o.lean)g.rotate(o.lean);g.lineCap='round';g.lineJoin='round';
 const li=(p,c,w=4)=>{g.fillStyle=c;p();g.fill();g.strokeStyle=K.ink;g.lineWidth=w;p();g.stroke()};
 // mantle behind
 li(()=>{g.beginPath();g.moveTo(-6,-322);g.bezierCurveTo(-70,-310,-78,-180,-104+sw,-8);g.lineTo(-30+sw*.4,-2);g.lineTo(20,-250);g.closePath()},'#61204b');g.strokeStyle=K.bL;g.lineWidth=5;g.beginPath();g.moveTo(-100+sw,-20);g.lineTo(-34+sw*.4,-14);g.stroke();
 // peplos
 li(()=>{g.beginPath();g.moveTo(-26,-290);g.quadraticCurveTo(-40,-200,-38,-190);g.quadraticCurveTo(-62,-60,-66+sw*.4,0);g.quadraticCurveTo(0,10,62+sw*.3,0);g.quadraticCurveTo(48,-90,34,-190);g.quadraticCurveTo(42,-230,30,-290);g.closePath()},K.chalk);g.strokeStyle=K.chalk3;g.lineWidth=3.5;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-26+i*9,-184);g.quadraticCurveTo(-34+i*12,-90,-50+i*17+sw*.35,-14);g.stroke()}
 g.fillStyle=K.olive;g.beginPath();g.moveTo(-64+sw*.4,-22);g.quadraticCurveTo(0,-12,60+sw*.3,-22);g.lineTo(62+sw*.3,-6);g.quadraticCurveTo(0,4,-66+sw*.4,-6);g.fill();g.fillStyle=K.red;g.fillRect(-38,-200,74,13);g.fillStyle=K.bL;g.beginPath();g.arc(8,-193,8,0,TAU);g.fill();g.strokeStyle=K.chalk3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-20+i*14,-278);g.quadraticCurveTo(-8+i*8,-240,-22+i*18,-206);g.stroke()}
 const arm=a=>{const ex=8+Math.sin(a)*58,ey=-276+Math.cos(a)*58,b=a+(o.bend??.25),hx=ex+Math.sin(b)*62,hy=ey+Math.cos(b)*62;g.strokeStyle=K.ink;g.lineWidth=25;g.beginPath();g.moveTo(8,-276);g.lineTo(ex,ey);g.lineTo(hx,hy);g.stroke();g.strokeStyle=K.skin;g.lineWidth=18;g.stroke();g.strokeStyle=K.mantle;g.lineWidth=28;g.beginPath();g.moveTo(6,-278);g.lineTo(mix(8,ex,.7),mix(-276,ey,.7));g.stroke();g.strokeStyle=K.bL;g.lineWidth=7;const cx=mix(ex,hx,.72),cy=mix(ey,hy,.72);g.beginPath();g.moveTo(cx-Math.cos(b)*9,cy+Math.sin(b)*9);g.lineTo(cx+Math.cos(b)*9,cy-Math.sin(b)*9);g.stroke();
  g.fillStyle=K.skin;g.strokeStyle=K.ink;g.lineWidth=3;g.beginPath();g.ellipse(hx+Math.sin(b)*9,hy+Math.cos(b)*9,10,14,-b,0,TAU);g.fill();g.stroke();g.strokeStyle=K.skin;g.lineWidth=6;for(let i=-1;i<2;i++){g.beginPath();g.moveTo(hx+Math.sin(b)*14,hy+Math.cos(b)*14);g.lineTo(hx+Math.sin(b+i*.35)*30,hy+Math.cos(b+i*.35)*30);g.stroke()}if(o.hold)o.hold(hx+Math.sin(b)*24,hy+Math.cos(b)*24)};
 // neck, hair, face in profile
 g.save();g.translate(4,-300);g.rotate(o.nod??0);g.fillStyle=K.skin;g.fillRect(-11,-24,22,34);
 li(()=>{g.beginPath();g.moveTo(-6,-96);g.bezierCurveTo(-52,-92,-54,-40,-38,-8);g.bezierCurveTo(-46,20,-40,50,-22,66);g.quadraticCurveTo(-4,20,-8,-20);g.closePath()},'#2f1018');
 li(()=>{g.beginPath();g.moveTo(-14,-22);g.lineTo(-18,-74);g.quadraticCurveTo(4,-96,24,-76);g.lineTo(26,-62);g.lineTo(38,-46);g.lineTo(28,-41);g.lineTo(31,-34);g.lineTo(27,-31);g.lineTo(29,-25);g.quadraticCurveTo(24,-12,8,-14);g.closePath()},K.skin,3);
 g.fillStyle='#2f1018';g.beginPath();g.moveTo(28,-74);g.quadraticCurveTo(10,-108,-20,-94);g.lineTo(-24,-30);g.quadraticCurveTo(-6,-40,-4,-62);g.quadraticCurveTo(8,-76,28,-74);g.fill();g.strokeStyle='#6d3346';g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-16-i*5,-80+i*8);g.quadraticCurveTo(-34-i*2,-40,-30,20+i*8);g.stroke()}
 g.strokeStyle=K.bL;g.lineWidth=6;g.beginPath();g.moveTo(24,-80);g.quadraticCurveTo(0,-88,-28,-64);g.stroke();
 g.fillStyle=K.chalk;g.beginPath();g.moveTo(7,-54);g.quadraticCurveTo(16,-63,26,-55);g.quadraticCurveTo(16,-48,7,-54);g.fill();g.fillStyle=K.olive2;g.beginPath();g.arc(19,-55,4,0,TAU);g.fill();g.fillStyle=K.ink;g.beginPath();g.arc(19,-55,2,0,TAU);g.fill();g.strokeStyle=K.ink;g.lineWidth=3;g.beginPath();g.moveTo(5,-55);g.quadraticCurveTo(16,-64,27,-56);g.moveTo(6,-68);g.quadraticCurveTo(16,-75,27,-67);g.stroke();g.strokeStyle=K.red;g.lineWidth=4;g.beginPath();g.moveTo(20,-33);g.lineTo(29,-33.5);g.stroke();g.fillStyle=K.bL;g.beginPath();g.arc(-3,-34,5,0,TAU);g.fill();g.restore();
 g.fillStyle=K.mantle;g.strokeStyle=K.ink;g.lineWidth=4;g.beginPath();g.moveTo(-30,-296);g.quadraticCurveTo(0,-306,34,-292);g.quadraticCurveTo(20,-262,-34,-214);g.quadraticCurveTo(-44,-260,-30,-296);g.fill();g.stroke();
 arm(o.arm??1.5);g.restore()}
/* chalk cliff: top edge at y from x0 to x1 */
function cliff(pts,seed=0,top=K.olive){g.fillStyle=K.chalk2;poly(g,pts);g.fill();g.save();poly(g,pts);g.clip();const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);for(let i=0;i<70;i++){const x=mix(x0,x1,rnd(i+seed)),y=mix(y0,y1,rnd(i+seed+50)),l=50+rnd(i+seed+9)*120;g.strokeStyle=[K.chalk3,K.chalk,'#c7a08c'][i%3];g.lineWidth=5+rnd(i)*7;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd(i+3)-.5)*24,y+l);g.stroke()}g.restore();
 g.strokeStyle=top;g.lineWidth=34;g.lineJoin='round';g.lineCap='round';g.beginPath();const n=Math.floor(pts.length)-2;for(let i=0;i<n;i++)i?g.lineTo(pts[i][0],pts[i][1]):g.moveTo(pts[i][0],pts[i][1]);g.stroke()}
function cypress(x,y,s){g.fillStyle=K.olive2;g.beginPath();g.moveTo(x,y-190*s);g.quadraticCurveTo(x+34*s,y-70*s,x+18*s,y);g.lineTo(x-18*s,y);g.quadraticCurveTo(x-34*s,y-70*s,x,y-190*s);g.fill();g.strokeStyle=K.olive;g.lineWidth=3*s;for(let i=0;i<5;i++){g.beginPath();g.moveTo(x+4*s,y-(30+i*28)*s);g.lineTo(x-8*s,y-(12+i*28)*s);g.stroke()}}
function spl(x,y,p,s=1){if(p<=0||p>=1)return;g.strokeStyle=K.chalk;g.lineCap='round';for(let i=0;i<15;i++){const a=-Math.PI*(.12+.76*i/14),r=(70+rnd(i)*130)*s*eo(p),q=p*p*170*s;g.globalAlpha=1-p;g.lineWidth=(15-9*p)*s;g.beginPath();g.moveTo(x+Math.cos(a)*r*.7,y+Math.sin(a)*r*1.3+q);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*1.75+q);g.stroke()}g.globalAlpha=1}
const day=t=>sky(K.sky1,K.sky2,K.line,t);
const wine=(y,t,o={})=>sea(y,o.A??16,o.L??420,t*(o.v??1.5),o.c??K.wine,o.h??'rgba(247,214,204,.42)',o.r??6,o.s??0);
episode([
 (t,L,T)=>{ // hook: the giant over the bay
  const z=1+.05*es(t/T);g.save();g.translate(540,1500);g.scale(z,z);g.translate(-540,-1500);
  day(t);sun(210,860,95,'#fbeedd',true,t);hills(1230,60,'#c9786f',2);wine(1240,t,{A:9});
  const p=L[1].s,k=pr(t,p,p+.5);
  cliff([[540,1440],[740,1405],[1200,1410],[1200,1980],[600,1980]],3);
  const r=.05*Math.sin(t*1.6);
  talos(800,1425,.95,{d:-1,lean:.05+.03*Math.sin(t*1.6),l1:[.32,.12],l2:[-.26,.06],a1:[1.95+r,.75],a2:[1.75+r,.95],look:.4,nod:.18,eye:1,hold1:(x,y)=>rock(x-4,y-46,80,4,t*.05)});
  wine(1560,t,{A:18,s:2,c:K.wine2});argo(285,1570,.76,t);wine(1640,t,{A:22,L:360,s:4,c:K.wine2,v:2});g.restore();
  cap(t,-1,p-.05,[{t:'THE FIRST'},{t:'*KILLER* *ROBOT?*'}],{y:215,s:160,col:K.ink,hl:K.red});small(t,-1,p-.05,'Greece, over 2,000 years ago',195,K.ink,56);
  cap(t,p,99,[{t:'BEATEN BY'},{t:'A *PROMISE*'}],{y:200,s:165,col:K.ink,hl:K.red,hold:1})},
 (t,L,T)=>{ // the forge
  const e=L[0].e,c=e*.3,on=pr(t,c+.35,c+.75);g.fillStyle=K.wine3;g.fillRect(0,0,W,H);sky('#3a0d20','#7a2342','rgba(247,214,204,.12)',t*.3);
  const q=g.createRadialGradient(130,1320,20,130,1320,820);q.addColorStop(0,'rgba(240,120,80,.75)');q.addColorStop(1,'rgba(240,120,80,0)');g.fillStyle=q;g.fillRect(0,400,W,1300);
  // hearth
  g.save();g.translate(0,60);  g.fillStyle='#5b2a2c';poly(g,[[-20,1500],[-20,1150],[40,1040],[200,1040],[250,1150],[250,1500]]);g.fill();g.strokeStyle='#854447';g.lineWidth=5;for(let r=0;r<7;r++)for(let i=0;i<4;i++){g.strokeRect(-40+i*76+(r%2)*38,1085+r*60,76,60)}g.fillStyle='#250713';g.beginPath();g.arc(115,1390,88,Math.PI,0);g.lineTo(203,1500);g.lineTo(27,1500);g.fill();flames(115,1500,150,150,t);g.restore();
  g.fillStyle='#250713';g.fillRect(0,1560,W,440);g.strokeStyle='rgba(247,214,204,.2)';g.lineWidth=5;for(let i=0;i<30;i++){const x=rnd(i)*W,y=1590+rnd(i+4)*320;g.beginPath();g.moveTo(x,y);g.lineTo(x+60+rnd(i+8)*90,y);g.stroke()}
  // the head arrives on a crane
  const hx=440*(1-es(pr(t,.05,c*.72))),hy=-84*(1-es(pr(t,c*.72,c))),jolt=t>c&&t<c+.25?Math.sin(t*60)*4:0,G=1560,Z=1.05,up=es(pr(t,c+.35,c+1));
  g.fillStyle='#5b2a2c';g.fillRect(430,628,700,26);g.strokeStyle='#854447';g.lineWidth=4;for(let i=0;i<9;i++){g.beginPath();g.moveTo(450+i*76,636);g.lineTo(500+i*76,640);g.stroke()}
  const tx=604+hx*Z,ty=G-717*Z+hy*Z+4-up*70;wheel(tx,654,24,-hx*.03,K.bDD,K.bL);g.strokeStyle=K.bL;g.lineWidth=5;for(let y=678;y<ty;y+=24){g.beginPath();g.ellipse(tx,y+8,(y/24|0)%2?5:9,14,0,0,TAU);g.stroke()}
  talos(600,G+jolt,Z,{l1:[.12,.05],l2:[-.12,.05],a1:[mix(.12,.5,es(on)),mix(.1,.7,es(on))],a2:[-.18,.12],hx,hy,eye:on,look:.3,nod:.12*on});
  // the smith on his bench
  g.save();g.translate(14,60);  const st=t%.9,hit=st<.18?st/.18:1-(st-.18)/.72;g.fillStyle='#4a1f22';g.fillRect(290,1240,150,16);g.fillRect(304,1250,16,250);g.fillRect(410,1250,16,250);g.strokeStyle='#4a1f22';g.lineWidth=9;g.beginPath();g.moveTo(312,1490);g.lineTo(418,1262);g.stroke();
  person(360,1240,300,1,{coat:'#8c4a35',legs:'#4a2416',skin:'#c98a64',hat:null,beard:'#2f1018',belt:K.bDD,arm:mix(2.5,1.35,hit),arm2:.7,hold:()=>{g.fillStyle=K.olive;g.beginPath();g.moveTo(-22,-190);g.quadraticCurveTo(-6,-222,4,-232);g.quadraticCurveTo(16,-212,20,-190);g.fill();const a=mix(2.5,1.35,hit),x=Math.sin(a)*64,y=-140+Math.cos(a)*64;g.save();g.translate(x,y);g.rotate(-a+1.57);g.fillStyle='#4a2416';g.fillRect(-4,-44,9,58);g.fillStyle=K.chalk2;g.fillRect(-20,-62,42,24);g.restore()}});
  if(st>.16&&st<.42)for(let i=0;i<12;i++){const a=rnd(i+Math.floor(t/.9)*9)*TAU,r=(st-.16)*420*(.4+rnd(i));g.fillStyle=i%2?K.eye:K.bL;g.beginPath();g.arc(478+Math.cos(a)*r,1040+Math.sin(a)*r+(st-.16)*(st-.16)*900,5,0,TAU);g.fill()}
  g.restore();// the king
  const kin=es(pr(t,e*.62,e*.8));person(mix(1250,890,kin),1560,290,-1,{coat:K.olive,skirt:true,hat:'crown',beard:'#e6d6c6',belt:K.bL,arm:kin>.9?2.2:null,walk:kin<1&&kin>0?t*8:null,lean:-.05});
  cap(t,.2,e*.55,[{t:'*TALOS*'},{t:'MADE OF BRONZE'}],{y:200,s:150});
  cap(t,e*.58,99,[{t:'A GIFT TO THE'},{t:'*KING* *OF* *CRETE*'}],{y:200,s:150,hold:1})},
 (t,L,T)=>{ // map, three laps
  g.fillStyle=K.wine;g.fillRect(0,0,W,H);g.strokeStyle='rgba(247,214,204,.2)';g.lineCap='round';g.lineWidth=5;for(let r=0;r<32;r++)for(let i=0;i<9;i++){const x=i*140+(r%2)*70-60+Math.sin(t+r)*9,y=40+r*62;g.beginPath();g.arc(x,y,26,Math.PI*1.15,Math.PI*1.85);g.stroke()}
  g.save();g.translate(540,1120);g.scale(.9,1.12);g.translate(-540,-1120);const C=[[92,1090],[112,1040],[104,985],[128,985],[140,1036],[172,1030],[190,975],[212,1000],[208,1052],[270,1060],[330,1040],[392,1066],[470,1058],[520,1030],[580,1048],[660,1040],[712,1068],[742,1110],[800,1108],[836,1070],[880,1082],[930,1060],[972,1078],[950,1130],[952,1180],[900,1196],[830,1180],[770,1200],[690,1196],[610,1222],[540,1214],[470,1240],[400,1226],[372,1188],[300,1176],[230,1180],[160,1168],[106,1150]];
  const sm=()=>{g.beginPath();C.forEach((p,i)=>{const n=C[(i+1)%C.length],m=[(p[0]+n[0])/2,(p[1]+n[1])/2];i?g.quadraticCurveTo(p[0],p[1],m[0],m[1]):g.moveTo(m[0],m[1])});g.closePath()};
  for(const [w,a] of [[70,.14],[38,.2]]){g.strokeStyle=`rgba(247,214,204,${a})`;g.lineWidth=w;g.lineJoin='round';sm();g.stroke()}g.save();g.translate(0,14);g.fillStyle=K.wine3;sm();g.fill();g.restore();g.fillStyle=K.chalk;sm();g.fill();g.save();sm();g.clip();g.fillStyle=K.olive;[[210,1130,90,30],[398,1152,92,32],[700,1130,84,30],[880,1140,70,26]].forEach(q=>{g.beginPath();g.ellipse(...q,0,0,TAU);g.fill()});g.restore();
  [[210,1140,48],[262,1138,34],[398,1160,58],[700,1140,48],[880,1146,36]].forEach(([x,y,h])=>{g.fillStyle=K.chalk3;poly(g,[[x-h*.8,y],[x,y-h*1.3],[x+h*.8,y]]);g.fill();g.fillStyle=K.chalk;poly(g,[[x-h*.22,y-h*.94],[x,y-h*1.3],[x+h*.22,y-h*.94],[x+h*.06,y-h*.8]]);g.fill()});
  g.font='italic 60px Crim';g.fillStyle=K.ink;g.textAlign='center';g.fillText('Crete',548,1142);g.textAlign='left';
  g.restore();g.save();// a dolphin and a compass
  g.save();g.translate(250,1560+Math.sin(t*2)*12);g.rotate(-.15+Math.sin(t*2)*.08);g.fillStyle=K.wine3;g.beginPath();g.moveTo(-120,20);g.quadraticCurveTo(-20,-90,110,-10);g.lineTo(150,4);g.quadraticCurveTo(60,30,-20,14);g.quadraticCurveTo(-80,16,-120,20);g.fill();poly(g,[[-10,-46],[-40,-92],[36,-46]]);g.fill();poly(g,[[-106,20],[-170,-18],[-150,22],[-176,58]]);g.fill();g.fillStyle=K.chalk;g.beginPath();g.arc(84,-14,5,0,TAU);g.fill();g.restore();
  g.save();g.translate(800,1610);g.rotate(Math.sin(t*1.5)*.05);for(let i=0;i<8;i++){g.save();g.rotate(i*TAU/8);g.fillStyle=i%2?K.wine3:K.bL;poly(g,[[0,-(i%2?60:100)],[15,0],[-15,0]]);g.fill();g.restore()}g.restore();
  g.restore();// the run: 3 laps
  const u=pr(t,.12,L[0].e+.12)*3,F=a=>{const w=a*TAU+Math.PI;return[540+Math.cos(w)*440,1140+Math.sin(w)*270]};
  g.strokeStyle=K.bL;g.lineWidth=9;g.setLineDash([26,20]);g.beginPath();for(let i=0;i<=80;i++){const a=u-Math.min(u,.8)*(1-i/80),p=F(a);i?g.lineTo(...p):g.moveTo(...p)}g.stroke();g.setLineDash([]);
  const pt=F(u),dx=Math.sin((u%1)*TAU)>=0?1:-1;const draw=()=>{puffs(pt[0]-dx*60,pt[1]+6,(t*2)%1,6,70,50,'247,228,216',2,40);talos(pt[0],pt[1]+20,.42,{d:dx,run:u*TAU*4.2,lean:.12,a1:[Math.sin(u*TAU*4.2)*-.9,1.2],a2:[Math.sin(u*TAU*4.2)*.9,1.2]})};draw();
  const n=Math.min(3,Math.floor(u)+1);cap(t,.02,99,[{t:n>1?'LAPS A DAY':'LAP A DAY'}],{y:470,s:120,hold:1});g.save();g.translate(540,350);const b=1+.25*(1-pr(u%1,0,.18))*(u<3?1:0);g.scale(b,b);g.font='300px Anton';g.fillStyle=K.bL;g.textAlign='center';g.fillText(String(n),0,100);g.restore();g.textAlign='left'},
 (t,L,T)=>{ // rocks on the Argo
  const e=L[0].e,h=L[0].s+(e-L[0].s)*.56;day(t);hills(1130,40,'#c9786f',5);
  cliff([[640,880],[800,850],[1200,860],[1200,1300],[700,1300]],8);cypress(1010,870,.8);
  const cyc=.85,ph=t<h?0:((t-h)%cyc)/cyc,k=t<h?0:ph<.25?1-ph/.25:pr(ph,.4,1);
  talos(840,866,.48,{d:-1,lean:t<h?0:.12-.22*k,l1:[.32,.1],l2:[-.25,.05],a1:t<h?[.3+.05*Math.sin(t*2),.5]:[mix(1.3,2.8,k),.3],a2:t<h?[-.2,.2]:[mix(1,2.2,k),.4],look:.5,nod:.2,hold1:(x,y)=>{if(t>h&&ph>.5)rock(x,y-20,56,3)}});
  wine(1120,t,{A:12});wine(1290,t,{A:18,s:3,c:K.wine2});
  const hits=t>h?Math.sin((t-h)*9)*.05:0;argo(430,1470,1.2,t,{tilt:hits});
  for(let i=0;i<5;i++){const a=h-.15+i*.52,u=(t-a)/.75;if(u>0&&u<1){const tx=[130,850,560,60,900][i],ty=[1600,1580,1720,1590,1640][i],x=mix(735,tx,u),y=mix(620,ty,u)-Math.sin(u*Math.PI)*260;rock(x,y,mix(28,74,u),i*3,t*5+i)}}
  wine(1560,t,{A:24,L:360,s:5,v:2.2,c:K.wine2});for(let i=0;i<5;i++){const a=h+.6+i*.52;spl([130,850,560,60,900][i],[1610,1590,1730,1600,1650][i],pr(t,a,a+.8),1.05)}wine(1740,t,{A:26,L:420,s:6,v:2.4,c:K.wine3});
  cap(t,.1,h-.05,[{t:'THE ARGO CAME'},{t:'FOR *WATER*'}],{y:160,s:140,col:K.ink,hl:K.red});
  cap(t,h,99,[{t:'HE SENT *ROCKS*'}],{y:260,s:170,col:K.ink,hl:K.red,hold:1})},
 (t,L,T)=>{ // cutaway: one vein, one nail
  const e=L[0].e,m=e*.62;sky('#5a1630','#3a0d20','rgba(247,214,204,.1)',t*.2);
  g.strokeStyle='rgba(247,214,204,.13)';g.lineWidth=3;for(let i=0;i<12;i++){g.beginPath();g.moveTo(0,560+i*100);g.lineTo(W,560+i*100);g.moveTo(40+i*100,520);g.lineTo(40+i*100,1700);g.stroke()}
  const v=es(pr(t,L[0].s+.2,m));talos(330,1640,1.42,{l1:[.1,.05],l2:[-.16,.05],a1:[-.5,.25],a2:[.6,.45],vein:v,eye:.9,look:.2,nail:true});
  // drops of light moving down the vein
  const z=pr(t,m,m+.35);if(z>0){const cx=790,cy=1290,R=215*back(z),ax=330+1.42*30,ay=1590;g.strokeStyle=K.chalk;g.lineWidth=6;g.beginPath();g.moveTo(ax+16,ay-10);g.lineTo(cx-R*.72,cy+R*.7);g.stroke();g.beginPath();g.arc(ax-8,ay-4,40,0,TAU);g.stroke();
   g.save();g.beginPath();g.arc(cx,cy,R,0,TAU);g.fillStyle=K.sky2;g.fill();g.clip();g.translate(cx,cy);limb(-10,-330,0,60,130,78,30,5);plate(()=>{g.beginPath();g.moveTo(-94,40);g.quadraticCurveTo(-150,160,-120,240);g.lineTo(320,240);g.quadraticCurveTo(260,110,140,90);g.quadraticCurveTo(96,70,84,30);g.closePath()},K.b,()=>{g.strokeStyle=K.bD;g.lineWidth=9;for(let i=0;i<6;i++){g.beginPath();g.moveTo(-150,90+i*22);g.lineTo(-70+i*8,96+i*22);g.stroke()}},8);
   for(const [w,c] of [[44,'rgba(255,240,184,.35)'],[22,K.red],[9,K.eye]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(-6,-260);g.quadraticCurveTo(28,-120,-4,18);g.stroke()}
   nail(-4,30,1.35+.07*Math.sin(t*7),0);g.restore();g.strokeStyle=K.chalk;g.lineWidth=12;g.beginPath();g.arc(cx,cy,R,0,TAU);g.stroke()}
  cap(t,.15,m-.05,[{t:'*ONE* *VEIN*'},{t:'NECK TO ANKLE'}],{y:200,s:150});cap(t,m,99,[{t:'CLOSED BY'},{t:'*ONE* *NAIL*'}],{y:200,s:160,hold:1})},
 (t,L,T)=>{ // the offer
  const a=L[1].s,of=L[0].s+(L[0].e-L[0].s)*.52;day(t*.6);sun(300,900,150,'#fbeedd',false);hills(1310,40,'#c9786f',7);wine(1330,t,{A:10});
  const k=es(pr(t,of-.3,a+.3));cliff([[-40,1500],[250,1470],[640,1490],[720,1560],[760,1980],[-40,1980]],5);
  // the huge face leaning in
  g.save();g.translate(mix(1130,1010,k),mix(1500,1560,k)+Math.sin(t*1.3)*6);g.scale(-4.4,4.4);g.rotate(mix(-.1,.14,k));
  plate(()=>{g.beginPath();g.moveTo(-160,200);g.quadraticCurveTo(-150,20,-44,-6);g.lineTo(40,-2);g.quadraticCurveTo(110,30,120,200);g.closePath()},K.bD,()=>{g.strokeStyle=K.bDD;g.lineWidth=4;for(let i=0;i<9;i++){g.beginPath();g.moveTo(-160,20+i*14);g.quadraticCurveTo(-40,34+i*14,120,18+i*14);g.stroke()}},3);
  const bl=(t%2.9)<.14?1:0;talosHead({eye:.75+.25*k,look:.75,lid:bl});g.restore();
  medea(245,1500,470,1,{t,arm:mix(.5,1.75,k),bend:mix(.4,.3,k),nod:-.12*k});
  const gl=pr(t,a-.1,a+.4);if(gl>0){const x=440,y=1130;const q=g.createRadialGradient(x,y,4,x,y,120);q.addColorStop(0,`rgba(255,248,214,${.95*gl})`);q.addColorStop(1,'rgba(255,240,184,0)');g.fillStyle=q;g.fillRect(x-130,y-130,260,260);for(let i=0;i<8;i++){const w=i*TAU/8+t;g.fillStyle=K.bL;g.beginPath();g.arc(x+Math.cos(w)*(70+8*Math.sin(t*5+i)),y+Math.sin(w)*(70+8*Math.sin(t*5+i)),6*gl,0,TAU);g.fill()}}
  cap(t,.15,of-.05,[{t:'*MEDEA*'},{t:'DID NOT FIGHT'}],{y:190,s:150,col:K.ink,hl:K.red});cap(t,of,a-.05,[{t:'SHE MADE'},{t:'AN *OFFER*'}],{y:190,s:160,col:K.ink,hl:K.red});
  cap(t,a,99,[{t:'“I CAN MAKE YOU'},{t:'*IMMORTAL”*'}],{y:190,s:150,col:K.ink,hl:K.red,hold:1})},
 (t,L,T)=>{ // the nail comes out
  const e=L[0].e,p=L[0].s+(e-L[0].s)*.62,u=es(pr(t,p,p+.55));day(t*.6);hills(1200,50,'#c9786f',9);wine(1230,t,{A:10});ground(1500,K.chalk2,'rgba(185,141,124,.7)',0,3);g.fillStyle=K.olive;g.fillRect(0,1490,W,22);
  // giant foot and shin
  const sh=t>p&&t<p+.4?Math.sin(t*70)*5:0;g.save();g.translate(872+sh,1290);limb(20,-1400,0,40,250,116,60,12);plate(()=>{g.beginPath();g.moveTo(-134,10);g.quadraticCurveTo(-210,130,-170,232);g.lineTo(440,232);g.quadraticCurveTo(430,120,250,90);g.quadraticCurveTo(130,60,118,0);g.closePath()},K.b,()=>{g.strokeStyle=K.bD;g.lineWidth=11;g.lineCap='round';for(let i=0;i<9;i++){g.beginPath();g.moveTo(-210,30+i*24);g.quadraticCurveTo(-120,44+i*24,-80+rnd(i)*50,36+i*24);g.stroke()}for(let i=0;i<4;i++){g.beginPath();g.moveTo(250+i*48,232);g.lineTo(244+i*46,160);g.stroke()}},9);
  plate(()=>poly(g,[[-134,-70],[128,-70],[124,-10],[-138,-10]]),K.bL,()=>{g.strokeStyle=K.bD;g.lineWidth=7;for(let i=0;i<6;i++)spiral(-108+i*44,-40,17,K.bD,5,i%2?1:-1,1.8)},7);
  // hole
  g.fillStyle=K.bDD;g.beginPath();g.ellipse(-122,62,15,24,0,0,TAU);g.fill();if(u>0){const q=g.createRadialGradient(-122,62,3,-122,62,170);q.addColorStop(0,`rgba(255,248,224,${.95*u})`);q.addColorStop(1,'rgba(255,240,184,0)');g.fillStyle=q;g.fillRect(-300,-110,360,350);g.fillStyle=K.eye;g.beginPath();g.ellipse(-122,62,11,19,0,0,TAU);g.fill();
   g.strokeStyle=K.lead;g.lineCap='round';g.lineWidth=20*u;const w=pr(t,p+.3,p+.8);if(w>0){g.beginPath();g.moveTo(-126,72);g.quadraticCurveTo(-190,100,mix(-126,-196,w),mix(72,225,w));g.stroke()}}g.restore();
  const nx=mix(738,585,u)+(u<=0?Math.sin(t*22)*2*pr(t,.8,p):0);
  medea(mix(388,315,u),1530,540,1,{t,arm:1.12,bend:.32,lean:-.12*u+.05,nod:.1});
  nail(nx,1352,1.15,Math.PI*1.5,150*(u>0?Math.min(1,u*1.4):.18));
  cap(t,.15,p-.05,[{t:'HE *BELIEVED*'},{t:'HER PROMISE'}],{x:325,w:540,y:250,s:165,col:K.ink,hl:K.red});cap(t,p,99,[{t:'SHE PULLED'},{t:'*THE* *NAIL*'}],{x:325,w:540,y:250,s:165,col:K.ink,hl:K.red,hold:1})},
 (t,L,T)=>{ // the fall
  const e=L[0].e,f=L[0].s+(e-L[0].s)*.62,u=ei(pr(t,f,f+1));sky('#f0c4b4','#b04a55','rgba(255,240,228,.35)',t);sun(250,1010,170,'#fbe3cf',false);wine(1230,t,{A:12});
  cliff([[420,1350],[640,1320],[1200,1330],[1200,1980],[470,1980]],3);cypress(1010,1340,1);
  const dim=1-pr(t,.3,f);
  {const q=pr(t,.2,f);g.fillStyle=K.lead;g.beginPath();g.ellipse(700,1350,120*q,15,0,0,TAU);g.fill();g.strokeStyle=K.lead;g.lineWidth=18;g.beginPath();g.moveTo(690,1354);g.lineTo(702,mix(1354,1500,q));g.moveTo(620,1356);g.lineTo(626,mix(1356,1440,q));g.stroke();g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(650,1346);g.lineTo(650+80*q,1346);g.stroke()}
  talos(700-90*u,1342+470*u,.98,{d:-1,rot:1.7*u,l1:[.2+.25*pr(t,.5,f),.1+.35*pr(t,.5,f)],l2:[-.14,.06+.2*pr(t,.5,f)],lean:.16*pr(t,.4,f),a1:[mix(.3,.9,u),.4],a2:[mix(-.2,.7,u),.4],eye:dim,lid:.6*(1-dim),nod:.3*pr(t,.4,f),noNail:true,vein:0,after:A=>{if(u<.4){g.strokeStyle=K.lead;g.lineCap='round';g.lineWidth=17;const q=pr(t,.05,.5);g.beginPath();g.moveTo(A.ax-8,A.ay);g.quadraticCurveTo(A.ax-50,A.ay+4,A.ax-56,mix(A.ay,A.ay+34,q));g.stroke()}}});
  wine(1580,t,{A:20,s:4,c:K.wine2});const s0=pr(t,f+.85,f+2);spl(200,1640,s0,2);spl(430,1650,pr(t,f+.95,f+2),1.4);wine(1720,t,{A:26,s:5,c:K.wine3,v:2.2});
  cap(t,.15,f-.02,[{t:'LIKE MOLTEN'},{t:'*LEAD*'}],{y:200,s:160,col:K.ink,hl:K.red});cap(t,f,99,[{t:'THE GIANT'},{t:'*FELL*'}],{y:200,s:180,col:K.ink,hl:K.red,hold:1})},
 (t,L,T)=>{ // what he wanted
  const a=L[0].s+(L[0].e-L[0].s)*.33,b=L[1].s,o=es(pr(t,a+.1,a+1.1));sky('#3a0d20','#8a2f4a','rgba(247,214,204,.12)',t*.3);stars(t,70,1000);
  if(t<a+.3){g.globalAlpha=1-pr(t,a,a+.3);sun(540,1060,250,'#a83a52',true,t);nail(540,840+Math.sin(t*2)*10,2.6,.12*Math.sin(t*1.4),190);g.globalAlpha=1}
  if(o>0){g.save();g.globalAlpha=o;g.translate(430,1830-Math.sin(t*1.1)*6);g.scale(5.3,5.3);g.rotate(-.05-.05*pr(t,b,T));
   plate(()=>{g.beginPath();g.moveTo(-130,60);g.quadraticCurveTo(-120,10,-44,-6);g.lineTo(40,-2);g.quadraticCurveTo(110,14,130,60);g.closePath()},K.bD,()=>{},3);
   const bl=t>b+.9&&t<b+1.08?1:0;talosHead({eye:pr(t,a+.7,a+1.7),look:.2,lid:bl});g.restore();g.globalAlpha=1}
  cap(t,.15,a-.03,[{t:'EVERYONE'},{t:'REMEMBERS *THE* *NAIL*'}],{y:200,s:150});cap(t,a+.1,b-.05,[{t:'BUT HE'},{t:'*WANTED* *TO* *LIVE*'}],{y:200,s:150});
  cap(t,b,99,[{t:'SO WAS HE'},{t:'JUST A *MACHINE?*'}],{y:200,s:160,hold:1})}
]);
