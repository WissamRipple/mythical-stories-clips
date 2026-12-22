/* MythicalStories drawing engine: linocut / poster look on a 1080x1920 canvas.
   Every function draws in the global context g (or a context c you pass). Time t is in seconds. */
const cv=document.getElementById('c'),g=cv.getContext('2d',{willReadFrequently:true});
const W=1080,H=1920,TAU=Math.PI*2;
const P={paper:'#efdfbd',paper2:'#e2c898',ink:'#15202a',sea:'#1f626b',sea2:'#174c57',sea3:'#103845',deep:'#0a2733',cream:'#f6ebd0',red:'#c23f2a',gold:'#e8a530',wood:'#7a4527',wood2:'#5b3120',wood3:'#9a5d33',sail:'#f3e6c6',sailS:'#d5bd8d'};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const pr=(t,a,b)=>cl((t-a)/(b-a));
const es=x=>x*x*(3-2*x), eo=x=>1-Math.pow(1-x,3), ei=x=>x*x*x;
const back=x=>{const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const mix=(a,b,k)=>a+(b-a)*k;
function rnd(s){let x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function hex(a,b,k){const f=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));const A=f(a),B=f(b);return 'rgb('+A.map((v,i)=>Math.round(mix(v,B[i],k))).join(',')+')'}
// paper grain
const grain=document.createElement('canvas');grain.width=W;grain.height=H;{const x=grain.getContext('2d'),d=x.createImageData(W,H);let s=7;for(let i=0;i<d.data.length;i+=4){s=(s*1103515245+12345)&0x7fffffff;const r=(s>>8)%256;const v=r>243?70:r<10?0:0;d.data[i]=d.data[i+1]=d.data[i+2]=r>128?255:0;d.data[i+3]=r>240?26:r<14?26:(r%7)}x.putImageData(d,0,0)}
function poly(c,p,close=true){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));if(close)c.closePath()}
function sky(a,b,line,t,dir=1){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.strokeStyle=line;g.lineCap='round';for(let i=0;i<70;i++){const y=60+i*22+rnd(i)*10,l=80+rnd(i+9)*380,x=((rnd(i+40)*1500+dir*t*(12+rnd(i)*22))%1600+1600)%1600-300;g.lineWidth=2+rnd(i+3)*4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y-7,x+l,y);g.stroke()}}
function wy(x,y,A,L,ph){return y+A*Math.sin(x/L*TAU+ph)+A*.45*Math.sin(x/L*4.1+ph*1.6)}
function sea(y,A,L,ph,col,hi,rows=5,seed=0){g.fillStyle=col;g.beginPath();g.moveTo(-10,H);for(let x=-10;x<=W+20;x+=12)g.lineTo(x,wy(x,y,A,L,ph));g.lineTo(W+20,H);g.fill();
 g.strokeStyle=hi;g.lineCap='round';for(let r=0;r<rows;r++)for(let i=0;i<9;i++){const k=r*20+i+seed*100,sp=ph*(L/TAU),len=40+rnd(k)*110;let x=((rnd(k+5)*1300-sp)%1350+1350)%1350-150;const yo=16+r*34+rnd(k+2)*18;g.lineWidth=cl(5-r*.6,1.5,5);g.beginPath();for(let q=0;q<=len;q+=12){const yy=wy(x+q,y,A,L,ph)+yo;q?g.lineTo(x+q,yy):g.moveTo(x+q,yy)}g.stroke()}}
/* captions */
function cap(t,a,b,lines,o={}){if(t<a||t>b)return;const col=o.col??P.cream,hl=o.hl??P.gold,out=o.hold?1:1-pr(t,b-.16,b);let y=o.y??330,n=0;
 for(const L of lines){const sz0=L.s??o.s??124;g.font=sz0+'px Anton';let ws=L.t.split(' '),sp=sz0*.24,tw=ws.reduce((s,w)=>s+g.measureText(w.replace(/\*/g,'')).width,0)+sp*(ws.length-1);const sz=Math.min(sz0,sz0*930/tw);const k=sz/sz0;g.font=sz+'px Anton';sp*=k;tw*=k;let x=W/2-tw/2;y+=sz*1.0;
  for(const w0 of ws){const h=w0.includes('*'),w=w0.replace(/\*/g,''),ww=g.measureText(w).width,q=pr(t,a+n*.075,a+n*.075+.22);n++;if(q>0){g.save();g.globalAlpha=cl(q*2)*out;g.translate(x+ww/2,y-sz*.36);const s=mix(.72,1,back(q));g.scale(s,s);g.fillStyle=h?hl:col;g.textAlign='center';g.textBaseline='middle';g.fillText(w,0,sz*.02);g.restore()}x+=ww+sp}
  y+=sz*.2}
 g.textAlign='left';g.textBaseline='alphabetic'}
function small(t,a,b,s,y,col,sz=58){const q=pr(t,a,a+.3)*(1-pr(t,b-.16,b));if(q<=0)return;g.globalAlpha=q;g.font=sz+'px Crim';g.fillStyle=col;g.textAlign='center';g.fillText(s,W/2,y);g.textAlign='left';g.globalAlpha=1}
function big(t,a,b,s,y,sz,col){const q=pr(t,a,a+.25)*(1-pr(t,b-.16,b));if(q<=0)return;g.globalAlpha=q;g.font=sz+'px Anton';g.fillStyle=col;g.textAlign='center';g.fillText(s,W/2,y);g.textAlign='left';g.globalAlpha=1}
/* skyline */
function town(y,t,off=0){g.save();g.translate(off,0);g.fillStyle='#b98a55';g.beginPath();g.moveTo(-200,y+40);g.lineTo(-200,y-70);g.quadraticCurveTo(200,y-170,560,y-90);g.quadraticCurveTo(900,y-40,1400,y-100);g.lineTo(1400,y+40);g.fill();
 for(let i=0;i<26;i++){const x=-180+i*58,w=50+rnd(i)*22,h=70+rnd(i+4)*80,yy=y-h;g.fillStyle=['#8d4a32','#a86a3c','#70412c','#c08a4a'][Math.floor(rnd(i+12)*4)];poly(g,[[x,y+30],[x,yy],[x+w/2,yy-34],[x+w,yy],[x+w,y+30]]);g.fill();g.fillStyle='#3a2414';for(let r=0;r<Math.floor(h/34);r++)for(let q=0;q<2;q++)g.fillRect(x+11+q*(w-32),yy+12+r*32,9,14)}
 // castle tower & church spires
 g.fillStyle='#5b3626';g.fillRect(250,y-290,92,320);g.fillRect(240,y-300,112,24);g.fillRect(285,y-350,22,56);g.fillStyle=P.gold;poly(g,[[272,y-350],[266,y-382],[282,y-366],[296,y-392],[310,y-366],[326,y-382],[320,y-350]]);g.fill();
 g.fillStyle='#5b3626';[[700,300],[905,240]].forEach(([x,h])=>{g.fillRect(x,y-h*.55,48,h*.6);poly(g,[[x-6,y-h*.55],[x+24,y-h-90],[x+54,y-h*.55]]);g.fill()});
 g.fillStyle='#4a3527';g.fillRect(-250,y+16,1700,26);for(let i=0;i<120;i++){const x=-240+i*14+rnd(i)*8,b=Math.sin(t*6+i*2)*2;g.fillStyle=['#15202a','#c23f2a','#27578a','#f3e6c6'][Math.floor(rnd(i+80)*4)];g.fillRect(x-4,y+b,9,18);g.beginPath();g.arc(x,y-4+b,5,0,TAU);g.fill()}
 g.restore()}
function gulls(t){g.strokeStyle=P.ink;g.lineWidth=5;g.lineCap='round';[[150,900,1],[900,830,.8],[820,1010,.6]].forEach(([x,y,s],i)=>{const f=Math.sin(t*8+i*2)*12*s;x+=t*22;g.beginPath();g.moveTo(x-28*s,y-f);g.quadraticCurveTo(x-10*s,y-14*s,x,y);g.quadraticCurveTo(x+10*s,y-14*s,x+28*s,y-f);g.stroke()})}
function man(c,x,y,run,d,col){c.save();c.translate(x,y);c.scale(d,1);c.rotate(.16);c.strokeStyle=col;c.fillStyle=col;c.lineCap='round';c.lineWidth=5;const s=Math.sin(run)*10;c.beginPath();c.moveTo(0,-19);c.lineTo(s,-1);c.moveTo(0,-19);c.lineTo(-s,-2);c.stroke();c.lineWidth=9;c.beginPath();c.moveTo(0,-20);c.lineTo(1,-32);c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(0,-31);c.lineTo(s*.8+5,-23);c.stroke();c.beginPath();c.arc(3,-42,6,0,TAU);c.fill();c.fillRect(-5,-49,16,4);c.restore()}

/* ---------- general scenery ---------- */
function sun(x,y,r,col=P.gold,rays=true,t=0){g.save();g.translate(x,y);if(rays){g.strokeStyle=col;g.lineCap='round';for(let i=0;i<20;i++){g.save();g.rotate(i*TAU/20+t*.05);g.lineWidth=i%2?5:9;g.globalAlpha*=.75;g.beginPath();g.moveTo(r+24,0);g.lineTo(r+(i%2?52:84),0);g.stroke();g.restore()}}g.fillStyle=col;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.restore()}
function moon(x,y,r,col=P.cream){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.fillStyle='rgba(21,32,42,.12)';[[-.3,-.2,.2],[.25,.1,.28],[-.1,.4,.14]].forEach(a=>{g.beginPath();g.arc(x+a[0]*r,y+a[1]*r,a[2]*r,0,TAU);g.fill()})}
function stars(t,n=90,ymax=1100){for(let i=0;i<n;i++){g.globalAlpha=.35+.5*Math.abs(Math.sin(t*1.3+i));g.fillStyle=P.cream;g.beginPath();g.arc(rnd(i)*W,rnd(i+200)*ymax,1.5+rnd(i+9)*3,0,TAU);g.fill()}g.globalAlpha=1}
function hills(y,amp,col,seed=0,shift=0){g.fillStyle=col;g.beginPath();g.moveTo(-10,H);for(let x=-10;x<=W+20;x+=20){const u=x+shift;g.lineTo(x,y-amp*(.5+.5*Math.sin(u/210+seed))-amp*.4*Math.sin(u/93+seed*2))}g.lineTo(W+20,H);g.fill()}
/* ground with carved dashes; shift scrolls it (pixels) */
function ground(y,col,hi,shift=0,seed=0,rows=9){g.fillStyle=col;g.fillRect(-10,y,W+20,H-y+10);g.strokeStyle=hi;g.lineCap='round';for(let r=0;r<rows;r++){const dep=(r+1)/rows,yy=y+18+Math.pow(dep,1.5)*(H-y-30);for(let i=0;i<7;i++){const k=seed*77+r*13+i,l=30+rnd(k)*130*dep+20,x=(((rnd(k+3)*1500-shift*(.35+dep))%1500)+1500)%1500-200;g.lineWidth=2+4*dep;g.beginPath();g.moveTo(x,yy+rnd(k+6)*24);g.quadraticCurveTo(x+l/2,yy-6+rnd(k+6)*24,x+l,yy+rnd(k+6)*24);g.stroke()}}}
function wheat(y,t,shift=0,col='#c98f2c',hi='#f0c869',h=120,n=70,seed=0){g.lineCap='round';for(let i=0;i<n;i++){const x=(((i*(W+160)/n+rnd(i+seed)*20-shift)%(W+160))+W+160)%(W+160)-80,b=Math.sin(t*1.8+x*.012)*14,hh=h*(.8+rnd(i+seed+5)*.4);g.strokeStyle=col;g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x,y-hh*.6,x+b,y-hh);g.stroke();g.fillStyle=hi;for(let q=0;q<4;q++)[-1,1].forEach(d=>{g.beginPath();g.ellipse(x+b+d*6,y-hh-q*10+4,4.5,8,d*.5,0,TAU);g.fill()})}}
function tree(x,y,s=1,col='#4d6b3c',trunk=P.wood2){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=trunk;g.lineCap='round';g.lineWidth=16;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-8,-70,4,-130);g.moveTo(0,-80);g.lineTo(44,-140);g.moveTo(-2,-95);g.lineTo(-42,-150);g.stroke();g.fillStyle=col;[[0,-190,72,46],[-62,-160,56,34],[62,-155,58,34]].forEach(e=>{g.beginPath();g.ellipse(...e,0,0,TAU);g.fill()});g.strokeStyle='rgba(246,235,208,.3)';g.lineWidth=4;for(let i=0;i<9;i++){const a=-80+rnd(i)*150,b=-205+rnd(i+4)*60;g.beginPath();g.moveTo(a,b);g.lineTo(a+22,b-5);g.stroke()}g.restore()}
function bush(x,y,s=1,col='#5d6f3a'){g.fillStyle=col;[[0,-26,56,34],[-46,-16,38,24],[46,-18,42,26]].forEach(e=>{g.beginPath();g.ellipse(x+e[0]*s,y+e[1]*s,e[2]*s,e[3]*s,0,0,TAU);g.fill()})}
function house(x,y,w,h,wall='#a86a3c',roof=P.ink,win=P.gold){g.fillStyle=wall;g.fillRect(x,y-h,w,h);g.fillStyle=roof;poly(g,[[x-w*.08,y-h],[x+w/2,y-h-w*.42],[x+w*1.08,y-h]]);g.fill();g.fillStyle=win;for(let r=0;r<Math.max(1,Math.floor(h/90));r++)for(let i=0;i<Math.max(1,Math.floor(w/70));i++)g.fillRect(x+22+i*(w-44)/Math.max(1,Math.floor(w/70)-.0),y-h+26+r*80,24,38)}
/* puffs: dust, smoke, steam. p = 0..1 life */
function puffs(x,y,p,n=10,spread=160,rise=120,col='246,235,208',seed=0,size=60){for(let i=0;i<n;i++){const u=cl(p*1.3-rnd(i+seed)*.3);if(u<=0||u>=1)continue;const R=size*(.4+u)*(.6+rnd(i+seed+2)*.8),a=x+(rnd(i+seed+4)-.5)*spread*(.4+u),b=y-rise*u*(.4+rnd(i+seed+6)*.8),q=g.createRadialGradient(a,b,0,a,b,R);q.addColorStop(0,`rgba(${col},${.6*(1-u)})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(a-R,b-R,2*R,2*R)}}
function rain(t,a=.45,n=110,slant=-.18){g.strokeStyle=`rgba(246,235,208,${a})`;g.lineCap='round';g.lineWidth=3;for(let i=0;i<n;i++){const y=((rnd(i)*2100+t*(1500+rnd(i+3)*700))%2100)-100,x=rnd(i+9)*1300-100,l=40+rnd(i+5)*50;g.beginPath();g.moveTo(x,y);g.lineTo(x+l*slant,y+l);g.stroke()}}
function flames(x,y,w,h,t,n=9){for(const [k,col] of [[1,P.red],[.72,P.gold],[.42,P.cream]]){g.fillStyle=col;g.beginPath();g.moveTo(x-w/2*k,y);for(let i=0;i<=n;i++){const u=i/n,xx=x-w/2*k+w*k*u,e=Math.sin(u*Math.PI);g.lineTo(xx-w*k/n*.5,y-h*k*e*.35);g.lineTo(xx,y-h*k*e*(.65+.35*Math.sin(t*9+i*2.3+k*5)))}g.lineTo(x+w/2*k,y);g.fill()}}
/* ---------- people. (x,y) = feet, h = height, d = facing 1/-1 ----------
   o: coat, legs, skin, hat ('slouch','top','helmet','cap','hood','crown','bicorne',null), hatCol, walk (phase, null = still), arm (radians, 0 = down, 1.57 = forward), arm2, lean, skirt */
function person(x,y,h,d=1,o={}){const s=h/200,coat=o.coat??'#27578a',legs=o.legs??P.ink,skin=o.skin??'#e3b48a',w=o.walk;g.save();g.translate(x,y);g.scale(s*d,s);if(o.lean)g.rotate(o.lean);g.lineCap='round';g.lineJoin='round';
 const sw=w==null?0:Math.sin(w)*26,k=w==null?0:Math.abs(Math.cos(w))*5;g.translate(0,-k);
 if(o.skirt){g.fillStyle=coat;poly(g,[[-16,-112],[16,-112],[38+sw*.3,-4],[-38+sw*.3,-4]]);g.fill()}else{g.strokeStyle=legs;g.lineWidth=19;g.beginPath();g.moveTo(-5,-88);g.lineTo(-9-sw*.5,-46);g.lineTo(-9-sw,-8);g.moveTo(5,-88);g.lineTo(9+sw*.6,-46);g.lineTo(9+sw,-8);g.stroke();g.strokeStyle=P.ink;g.lineWidth=14;g.beginPath();g.moveTo(-9-sw,-5);g.lineTo(5-sw,-5);g.moveTo(9+sw,-5);g.lineTo(23+sw,-5);g.stroke()}
 const arm=(a,c)=>{g.strokeStyle=c;g.lineWidth=15;const ax=Math.sin(a)*58,ay=Math.cos(a)*58;g.beginPath();g.moveTo(0,-140);g.lineTo(ax*.5+3,-140+ay*.5);g.lineTo(ax,-140+ay);g.stroke();g.fillStyle=skin;g.beginPath();g.arc(ax*1.08,-140+ay*1.08,8,0,TAU);g.fill()};
 arm(o.arm2??(w==null?-.15:-Math.sin(w)*.6),o.coat2??hex(coat.startsWith('#')?coat:'#444444','#000000',.25));
 g.fillStyle=coat;g.beginPath();g.moveTo(-20,-82);g.lineTo(-24,-142);g.quadraticCurveTo(-20,-156,0,-156);g.quadraticCurveTo(20,-156,24,-142);g.lineTo(20,-82);g.closePath();g.fill();
 if(o.belt){g.fillStyle=o.belt;g.fillRect(-21,-98,42,8)}
 arm(o.arm??(w==null?.15:Math.sin(w)*.6),coat);
 g.fillStyle=skin;g.fillRect(-6,-164,12,14);g.beginPath();g.ellipse(1,-178,17,20,0,0,TAU);g.fill();g.beginPath();g.moveTo(16,-182);g.lineTo(24,-174);g.lineTo(15,-171);g.fill();
 g.fillStyle=P.ink;g.beginPath();g.arc(10,-181,2.6,0,TAU);g.fill();if(o.beard){g.fillStyle=o.beard;g.beginPath();g.ellipse(6,-164,13,12,0,0,TAU);g.fill()}if(o.tash){g.strokeStyle=o.tash;g.lineWidth=5;g.beginPath();g.moveTo(8,-170);g.lineTo(20,-168);g.stroke()}
 const hc=o.hatCol??P.ink;g.fillStyle=hc;const H_={slouch(){g.beginPath();g.ellipse(0,-190,34,7,-.06,0,TAU);g.fill();g.fillRect(-16,-210,32,20);g.fillStyle=P.cream;g.fillRect(-16,-196,32,5)},top(){g.fillRect(-26,-194,52,6);g.fillRect(-17,-232,34,40);g.fillStyle=P.red;g.fillRect(-17,-202,34,6)},helmet(){g.beginPath();g.arc(0,-186,22,Math.PI,0);g.fill();g.fillRect(-28,-188,56,6)},cap(){g.beginPath();g.arc(0,-188,19,Math.PI,0);g.fill();g.fillRect(0,-191,30,5)},hood(){g.beginPath();g.arc(-3,-180,25,Math.PI*.6,Math.PI*1.95);g.lineTo(-6,-150);g.fill()},crown(){g.fillStyle=P.gold;poly(g,[[-17,-190],[-21,-216],[-9,-203],[0,-222],[9,-203],[21,-216],[17,-190]]);g.fill()},bicorne(){g.beginPath();g.moveTo(-36,-188);g.quadraticCurveTo(0,-232,36,-188);g.quadraticCurveTo(0,-198,-36,-188);g.fill()},hair(){g.beginPath();g.arc(-2,-184,19,Math.PI*.75,Math.PI*1.95);g.fill()}};(H_[o.hat===undefined?'hair':o.hat]||(()=>{}))();
 if(o.hold)o.hold();g.restore()}
function crowd(x0,x1,y,t,n=24,h=70,seed=0){for(let i=0;i<n;i++){const x=mix(x0,x1,(i+rnd(i+seed)*.8)/n),b=Math.abs(Math.sin(t*5+i*1.9))*5;g.fillStyle=['#15202a','#c23f2a','#27578a','#f3e6c6','#7a4527'][Math.floor(rnd(i+seed+30)*5)];const hh=h*(.85+rnd(i+seed+8)*.3);g.beginPath();g.moveTo(x-hh*.2,y);g.lineTo(x-hh*.17,y-hh*.62-b);g.quadraticCurveTo(x,y-hh*.8-b,x+hh*.17,y-hh*.62-b);g.lineTo(x+hh*.2,y);g.fill();g.fillStyle='#e3b48a';g.beginPath();g.arc(x,y-hh*.86-b,hh*.13,0,TAU);g.fill()}}
function wheel(x,y,r,a,col=P.ink,spoke=P.gold){g.save();g.translate(x,y);g.rotate(a);g.strokeStyle=col;g.lineWidth=r*.24;g.beginPath();g.arc(0,0,r*.88,0,TAU);g.stroke();g.strokeStyle=spoke;g.lineWidth=r*.1;for(let i=0;i<8;i++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(i*TAU/8)*r*.78,Math.sin(i*TAU/8)*r*.78);g.stroke()}g.fillStyle=col;g.beginPath();g.arc(0,0,r*.2,0,TAU);g.fill();g.restore()}
/* ---------- callouts ---------- */
function bracket(x,y0,y1,q,col,w=12){if(q<=0)return;g.strokeStyle=col;g.lineWidth=w;g.lineCap='butt';const y=mix(y0,y1,q);g.beginPath();g.moveTo(x-28,y0);g.lineTo(x,y0);g.lineTo(x,y);g.lineTo(x-28,y);g.stroke()}
function stamp(s,x,y,sz,col,q,rot=-.1){if(q<=0)return;g.save();g.translate(x,y);g.rotate(rot);const k=mix(1.9,1,eo(cl(q)));g.scale(k,k);g.globalAlpha=cl(q*2.5);g.font=sz+'px Anton';g.textAlign='center';g.textBaseline='middle';const w=g.measureText(s).width;g.strokeStyle=col;g.lineWidth=sz*.08;g.strokeRect(-w/2-sz*.3,-sz*.72,w+sz*.6,sz*1.44);g.fillStyle=col;g.fillText(s,0,sz*.04);g.restore();g.textAlign='left';g.textBaseline='alphabetic';g.globalAlpha=1}
const count=(n,q)=>Math.round(n*eo(cl(q))).toLocaleString('en-US');
/* ---------- driver ---------- */
let SCENES=[];const episode=a=>{SCENES=a};
window.frame=(i,t)=>{const s=window.TL.scenes[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);g.save();SCENES[i](t,s.lines,s.dur);g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(grain,0,0);
 if(i>0&&t<.1){g.fillStyle=`rgba(246,235,208,${.5*(1-t/.1)})`;g.fillRect(0,0,W,H)}return cv.toDataURL('image/jpeg',.92)};
