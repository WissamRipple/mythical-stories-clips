// Parícutin, 1943. Violet dusk, maize green, molten orange.
const V={night:'#1b1436',plum:'#3b2358',mauve:'#8a4474',rose:'#e07f78',peach:'#f7bd8c',dash:'rgba(255,214,190,.2)',maize:'#6c9b41',maizeD:'#3e6a37',maizeL:'#a9c765',cob:'#f3cb4e',soil:'#3a2338',soilL:'rgba(240,180,160,.26)',lava:'#ff6a22',lavaY:'#ffd35c',rock:'#2b2036',rockL:'#5b4560',ash:'#34264a',ashL:'#6d5480',cot:'#f3e8cf',cotD:'#d8c6a4',hl:'#ffb63d'};
const dusk=(t,a=V.night,b='#c65f74')=>{sky(a,b,V.dash,t)};
/* scoria cone: (x,y) = middle of the foot, h = height, glow 0..1 */
function cone(x,y,h,t,glow=1,o={}){if(h<6)return;const w=h*(o.w??1.5),c=h*.2+6,A=o.col??V.rock,B=o.col2??'#211829',C=o.line??V.rockL;
 const side=d=>{g.quadraticCurveTo(x+d*(c+w*.28),y-h*.5,x+d*w,y)};
 const path=()=>{g.beginPath();g.moveTo(x-w,y+4);g.quadraticCurveTo(x-c-w*.28,y-h*.5,x-c,y-h);g.quadraticCurveTo(x-c*.5,y-h+c*.42,x,y-h+c*.34);g.quadraticCurveTo(x+c*.6,y-h+c*.46,x+c,y-h*.985);side(1);g.lineTo(x+w,y+4);g.closePath()};
 path();g.fillStyle=A;g.fill();g.save();g.clip();
 g.fillStyle=B;g.beginPath();g.moveTo(x+c*.2,y-h);g.quadraticCurveTo(x+w*.12,y-h*.5,x+w*.05,y-h*.3);g.lineTo(x+w*.2,y+5);g.lineTo(x+w+20,y+5);g.lineTo(x+w,y-h-20);g.fill();
 g.strokeStyle=C;g.lineCap='round';for(let i=0;i<34;i++){const u=(i+.5)/17-1,v0=.12+rnd(i+3)*.6,v1=v0+.1+rnd(i+8)*.22,P_=v=>{const k=Math.pow(v,1.35);return[x+u*(c+(w-c)*(k*.75+v*.25)*.96),y-h+h*v]};g.lineWidth=Math.max(1.5,h*(.005+.006*rnd(i)));g.globalAlpha=u>0.1?.45:.95;const a=P_(v0),m=P_((v0+v1)/2),b=P_(Math.min(v1,.98));g.beginPath();g.moveTo(...a);g.quadraticCurveTo(m[0]-u*4,m[1],...b);g.stroke()}
 g.globalAlpha=1;
 if(glow>0){g.globalAlpha=glow;[[-.42,.5,0],[.16,.72,1],[.6,.36,2]].forEach(([u,l,k])=>{for(const [ww,col] of [[.036,V.lava],[.015,V.lavaY]]){g.strokeStyle=col;g.lineWidth=h*ww;g.beginPath();for(let q=0;q<=10;q++){const v=q/10*l*(.88+.12*Math.sin(t*1.5+k)),X=x+u*(c+(w-c)*Math.pow(v,1.2)*.8)+Math.sin(v*19+k*2)*h*.018,Y=y-h+c*.2+h*v;q?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}});g.globalAlpha=1}
 g.restore();
 if(glow>0){g.globalAlpha=glow;g.strokeStyle=V.lava;g.lineWidth=Math.max(4,h*.03);g.beginPath();g.moveTo(x-c,y-h);g.quadraticCurveTo(x-c*.5,y-h+c*.42,x,y-h+c*.34);g.quadraticCurveTo(x+c*.6,y-h+c*.46,x+c,y-h*.985);g.stroke();g.globalAlpha=1}}
/* billowing ash column from (x,y), height h, width w */
function plume(x,y,h,w,t,o={}){const n=o.n??46,sp=o.sp??.13,A=o.a??V.ash,B=o.b??V.ashL,hot=o.hot??V.lava,q=o.q??1,lean=o.lean??.12,L=[];
 for(let i=0;i<n;i++)L.push([i,(((i*.618034)%1)+t*sp)%1]);L.sort((a,b)=>b[1]-a[1]);
 for(const [i,u] of L){const wd=w*(.1+.9*Math.pow(u,.8)),X=x+(rnd(i+11)-.5)*wd+lean*h*u*u,Y=y-h*u,R=(w*.1+w*.26*Math.pow(u,.75))*(.75+rnd(i+5)*.5)*mix(.55,1,q);
  g.globalAlpha=cl((1-u)*6)*cl(u*14)*q;g.fillStyle=u<.2?hex(hot,A,cl(u*5)):hex(A,B,rnd(i+21)*.4);g.beginPath();g.arc(X,Y,R,0,TAU);g.fill();
  g.strokeStyle=u<.14?V.lavaY:B;g.lineCap='round';for(let k=0;k<3;k++){g.lineWidth=Math.max(2,R*(.07-.015*k));g.beginPath();g.arc(X,Y,R*(.82-k*.24),Math.PI*(1.05+.12*k),Math.PI*(1.62-.05*k));g.stroke()}}
 g.globalAlpha=1}
/* glowing stones thrown out of (x,y) */
function bombs(x,y,h,w,t,n=16){g.lineCap='round';for(let i=0;i<n;i++){const per=1.3+rnd(i)*.9,u=((t/per+rnd(i+7))%1),vx=(rnd(i+13)-.5)*2*w,H_=h*(.5+rnd(i+2)*.6),P_=v=>[x+vx*v,y-H_*4*v*(1-v)*.9+h*.9*v*v*v*.4];const a=P_(u),b=P_(Math.max(0,u-.07));g.globalAlpha=cl((1-u)*4);g.strokeStyle=V.lava;g.lineWidth=5+rnd(i+4)*7;g.beginPath();g.moveTo(...b);g.lineTo(...a);g.stroke();g.fillStyle=V.lavaY;g.beginPath();g.arc(a[0],a[1],5+rnd(i+4)*6,0,TAU);g.fill()}g.globalAlpha=1}
function glowAt(x,y,r,a=.6,col='255,120,50'){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
/* one maize plant, foot at (x,y) */
function maize(x,y,h,t,i=0,c=[V.maize,V.maizeD,V.maizeL]){const b=Math.sin(t*1.6+i*1.3+x*.01)*h*.03,X=v=>x+b*v*v,Y=v=>y-h*v;g.lineCap='round';g.strokeStyle=c[1];g.lineWidth=h*.035;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x,y-h*.5,X(1),Y(1));g.stroke();
 for(let k=0;k<7;k++){const v=.12+k*.115,d=(k+i)%2?1:-1,l=h*(.34-.02*k)*(.85+rnd(i*7+k)*.3),x0=X(v),y0=Y(v),dr=h*(.02+rnd(i+k*3)*.08);g.fillStyle=k%3==1?c[2]:c[0];g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x0+d*l*.45,y0-h*.17,x0+d*l,y0+dr);g.quadraticCurveTo(x0+d*l*.42,y0-h*.09,x0,y0+h*.03);g.fill();g.strokeStyle=c[1];g.lineWidth=Math.max(1.5,h*.006);g.beginPath();g.moveTo(x0,y0+h*.01);g.quadraticCurveTo(x0+d*l*.44,y0-h*.13,x0+d*l*.88,y0+dr*.5);g.stroke()}
 if(i%2==0){const x0=X(.5),y0=Y(.5);g.save();g.translate(x0+h*.035,y0);g.rotate(.35);g.fillStyle=V.cob;g.beginPath();g.ellipse(0,-h*.07,h*.03,h*.085,0,0,TAU);g.fill();g.fillStyle=c[2];g.beginPath();g.moveTo(-h*.035,h*.02);g.quadraticCurveTo(-h*.05,-h*.07,-h*.01,-h*.1);g.quadraticCurveTo(0,-h*.02,h*.035,h*.02);g.fill();g.restore()}
 g.strokeStyle=V.cob;g.lineWidth=h*.012;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(X(1),Y(.97));g.quadraticCurveTo(X(1)+k*h*.02,Y(1.06),X(1)+k*h*.045,Y(1.1)+Math.abs(k)*h*.015);g.stroke()}}
const row=(y,h,t,n,seed=0,x0=-20,x1=1100,c)=>{for(let i=0;i<n;i++)maize(mix(x0,x1,(i+.3*rnd(i+seed))/(n-1)),y+rnd(i+seed+4)*h*.06,h*(.88+rnd(i+seed)*.24),t,i+seed,c)};
/* field furrows running to a vanishing point */
function field(y,vx,col=V.soil,hi='#5d3a52'){g.fillStyle=col;g.fillRect(-10,y,W+20,H-y+10);g.save();g.beginPath();g.rect(-10,y,W+20,H-y+10);g.clip();g.fillStyle=hi;for(let i=-14;i<=14;i++){const a=vx+i*34,b=vx+i*250;poly(g,[[a,y],[a+7,y],[b+78,H+10],[b,H+10]]);g.fill()}g.strokeStyle=V.soilL;g.lineCap='round';for(let i=0;i<60;i++){const v=Math.pow(rnd(i),.7),yy=y+v*(H-y);g.lineWidth=2+v*4;const x=rnd(i+30)*W;g.beginPath();g.moveTo(x,yy);g.lineTo(x+20+v*60,yy-3);g.stroke()}g.restore()}
/* farmer in white cotton and a straw sombrero */
const farmer=(x,y,h,d=1,o={})=>person(x,y,h,d,{coat:V.cot,coat2:V.cotD,legs:V.cotD,skin:'#b87a50',belt:'#c93a3a',hat:null,tash:'#241a20',...o,hold(){
 g.strokeStyle='#c93a3a';g.lineWidth=7;g.beginPath();g.moveTo(-14,-94);g.lineTo(-20,-66);g.stroke();
 g.strokeStyle=V.cotD;g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-10+i*9,-148);g.lineTo(-11+i*9,-108);g.stroke()}
 g.save();g.translate(0,-7);g.fillStyle='#d9a441';g.beginPath();g.moveTo(-17,-192);g.quadraticCurveTo(-14,-226,0,-226);g.quadraticCurveTo(14,-226,18,-192);g.fill();g.fillStyle='#8a4a2a';g.fillRect(-17,-200,35,7);
 g.fillStyle='#e8bb58';g.beginPath();g.moveTo(-50,-200);g.quadraticCurveTo(0,-180,52,-200);g.quadraticCurveTo(40,-180,0,-179);g.quadraticCurveTo(-40,-180,-50,-200);g.fill();g.strokeStyle='#b07a28';g.lineWidth=2.5;g.beginPath();g.moveTo(-42,-193);g.quadraticCurveTo(0,-179,44,-193);g.stroke();g.restore();if(o.hold2)o.hold2()}});
/* plough ox, about 230 px tall at s=1 */
function ox(x,y,s,d,t){g.save();g.translate(x,y);g.scale(s*d,s);g.lineCap='round';g.lineJoin='round';const A='#8f5a44',B='#6b3f36',C='#c58d68';
 const leg=(a,c)=>{g.strokeStyle=c;g.lineWidth=25;g.beginPath();g.moveTo(a,-100);g.lineTo(a-3,-50);g.stroke();g.lineWidth=17;g.beginPath();g.moveTo(a-3,-52);g.lineTo(a,-14);g.stroke();g.fillStyle=P.ink;poly(g,[[a-12,-14],[a+10,-14],[a+15,0],[a-13,0]]);g.fill()};
 leg(-88,B);leg(74,B);
 g.strokeStyle=B;g.lineWidth=8;g.beginPath();g.moveTo(-138,-178);g.quadraticCurveTo(-172,-130,-158+Math.sin(t*3)*14,-74);g.stroke();g.fillStyle=P.ink;g.beginPath();g.ellipse(-158+Math.sin(t*3)*14,-66,9,18,0,0,TAU);g.fill();
 g.fillStyle=A;g.beginPath();g.moveTo(-142,-176);g.quadraticCurveTo(-120,-206,-60,-196);g.quadraticCurveTo(20,-190,62,-216);g.quadraticCurveTo(100,-226,122,-196);g.lineTo(150,-150);g.quadraticCurveTo(136,-96,96,-84);g.quadraticCurveTo(0,-62,-100,-86);g.quadraticCurveTo(-150,-110,-142,-176);g.fill();
 g.save();g.clip();g.strokeStyle=C;g.lineWidth=4;for(let i=0;i<20;i++){const a=-130+rnd(i)*250,b=-196+rnd(i+9)*96;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a+14,b+5,a+32,b+1);g.stroke()}g.restore();
 leg(-112,A);leg(98,A);
 const n=Math.sin(t*1.7)*.05;g.save();g.translate(136,-178);g.rotate(n);
 g.fillStyle=A;g.beginPath();g.moveTo(-30,-34);g.quadraticCurveTo(10,-48,40,-30);g.lineTo(74,22);g.quadraticCurveTo(78,42,56,44);g.lineTo(38,42);g.quadraticCurveTo(4,36,-22,56);g.fill();
 g.fillStyle=C;g.beginPath();g.ellipse(62,30,19,15,.6,0,TAU);g.fill();g.fillStyle=P.ink;g.beginPath();g.arc(68,24,3.5,0,TAU);g.fill();
 g.fillStyle=B;g.beginPath();g.ellipse(-4,-22,25,10,.5,0,TAU);g.fill();g.strokeStyle='#f4e4c4';g.lineWidth=11;g.beginPath();g.moveTo(14,-40);g.quadraticCurveTo(22,-72,54,-78);g.stroke();g.lineWidth=6;g.beginPath();g.moveTo(50,-78);g.lineTo(64,-88);g.stroke();
 g.fillStyle=P.cream;g.beginPath();g.arc(32,-12,7,0,TAU);g.fill();g.fillStyle=P.ink;g.beginPath();g.arc(34,-12,4.5,0,TAU);g.fill();g.restore();
 g.fillStyle='#5b3120';g.fillRect(88,-232,30,30);g.strokeStyle='#5b3120';g.lineWidth=8;g.beginPath();g.moveTo(100,-206);g.quadraticCurveTo(122,-150,104,-100);g.stroke();g.restore()}
/* Eiffel tower */
function eiffel(x,y,h,A='#cda36a',B='#8f6440'){const hw=v=>h*(v<.175?mix(.19,.115,v/.175):v<.36?mix(.108,.066,(v-.175)/.185):.058*Math.pow(1-(v-.36)/.64,1.35)+.009);
 g.save();g.translate(x,y);g.lineCap='butt';g.fillStyle=A;
 const inn=v=>v<.36?hw(v)*(v<.175?mix(.58,.5,v/.175):mix(.5,.3,(v-.175)/.185)):0;
 [-1,1].forEach(d=>{[[0,.175],[.175,.36]].forEach(([a,b])=>{poly(g,[[d*hw(a),-h*a],[d*hw(b),-h*b],[d*inn(b),-h*b],[d*inn(a),-h*a]]);g.fillStyle=B;g.fill();g.strokeStyle=A;g.lineWidth=h*.0075;g.stroke();const n=a?5:4;for(let i=0;i<n;i++){const v=mix(a,b,i/n),w=mix(a,b,(i+1)/n);g.lineWidth=h*.0048;g.beginPath();g.moveTo(d*hw(v),-h*v);g.lineTo(d*inn(w),-h*w);g.moveTo(d*inn(v),-h*v);g.lineTo(d*hw(w),-h*w);g.moveTo(d*inn(w),-h*w);g.lineTo(d*hw(w),-h*w);g.stroke()}})});
 g.beginPath();for(let i=0;i<=12;i++){const v=mix(.36,.93,i/12);i?g.lineTo(-hw(v),-h*v):g.moveTo(-hw(v),-h*v)}for(let i=12;i>=0;i--){const v=mix(.36,.93,i/12);g.lineTo(hw(v),-h*v)}g.fillStyle=B;g.fill();g.strokeStyle=A;g.lineWidth=h*.0075;g.stroke();
 for(let i=0;i<15;i++){const v=mix(.36,.9,i/15),w=mix(.36,.9,(i+1)/15);g.lineWidth=h*.004;g.beginPath();g.moveTo(-hw(v),-h*v);g.lineTo(hw(w),-h*w);g.moveTo(hw(v),-h*v);g.lineTo(-hw(w),-h*w);g.stroke()}
 g.strokeStyle=A;g.lineWidth=h*.012;g.beginPath();g.arc(0,-h*.012,h*.108,Math.PI*1.04,Math.PI*1.96);g.stroke();
 g.fillStyle=A;[[.175,.128,.02],[.36,.076,.016],[.9,.022,.014]].forEach(([v,w,k])=>g.fillRect(-h*w,-h*(v+k/2),h*w*2,h*k));g.fillRect(-h*.012,-h*.95,h*.024,h*.045);g.fillRect(-h*.004,-h,h*.008,h*.06);
 [-1,1].forEach(d=>g.fillRect(d*h*.15-h*.055,-h*.016,h*.11,h*.02));g.restore()}
/* plank cabin with a steep shingle roof */
function cabin(x,y,s,lit=1){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#6e4038';g.fillRect(-90,-110,180,112);g.strokeStyle='#4a2830';g.lineWidth=4;for(let i=1;i<7;i++){g.beginPath();g.moveTo(-90,-110+i*16);g.lineTo(90,-110+i*16);g.stroke()}
 g.fillStyle=lit?V.lavaY:'#2a1826';g.fillRect(28,-86,36,34);g.strokeStyle='#4a2830';g.beginPath();g.moveTo(46,-86);g.lineTo(46,-52);g.stroke();g.fillStyle='#2f1a28';g.fillRect(-50,-84,42,86);
 g.fillStyle='#4a5a4e';poly(g,[[-122,-102],[-52,-218],[52,-218],[122,-102]]);g.fill();g.strokeStyle='#7f927c';g.lineWidth=4;for(let r=0;r<5;r++){const yy=-204+r*22,w=58+r*14;for(let i=0;i<8;i++){const a=-w+i*w/4+(r%2)*6;g.beginPath();g.moveTo(a,yy);g.lineTo(a+w/7,yy);g.lineTo(a+w/7,yy+9);g.stroke()}}
 g.fillStyle='#8a5548';g.fillRect(-106,-104,9,106);g.fillRect(97,-104,9,106);g.restore()}
/* blocky lava with its front edge at x, moving left; top surface at y0, base y1 */
function lavaFlow(x,y0,y1,t,seed=0,top=null){const n=26,p=[];p.push([x+40,y1+8]);p.push([x-6,y1-10]);const hh=y1-y0;for(let i=0;i<=5;i++)p.push([x+i*i*7+(rnd(i+seed)-.5)*34,y1-hh*(i+.6)/6.4]);for(let i=0;i<=n;i++){const a=x+200+i*52;p.push([a,y0-rnd(i+seed+9)*46+(i%2)*18]);p.push([a+26,y0-rnd(i+seed+29)*60])}p.push([W+900,y1+8]);
 glowAt(x+60,y1-hh*.35,hh*1.25,.55);poly(g,p);g.fillStyle=V.rock;g.fill();g.save();g.clip();
 for(let i=0;i<46;i++){const a=x+rnd(i+seed+40)*1100,b=y0-20+rnd(i+seed+60)*hh,r=26+rnd(i+3)*44;g.fillStyle=['#4a3659','#33243f','#5d4670'][i%3];poly(g,[[a-r,b],[a-r*.5,b-r*.7],[a+r*.4,b-r*.8],[a+r,b-r*.1],[a+r*.5,b+r*.6],[a-r*.6,b+r*.55]]);g.fill()}
 for(let i=0;i<34;i++){let a=x+20+rnd(i+seed+70)*1000,b=y0+20+rnd(i+seed+80)*hh*.9;const f=.6+.4*Math.sin(t*3+i*1.7);for(const [w,c] of [[15,V.lava],[6,V.lavaY]]){let q=a,r=b;g.globalAlpha=f;g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.beginPath();g.moveTo(q,r);for(let k=0;k<4;k++){q+=(rnd(i*5+k)-.35)*70;r+=16+rnd(i*3+k)*26;g.lineTo(q,r)}g.stroke()}}g.globalAlpha=1;
 g.restore();for(let i=0;i<7;i++){const u=((t*.45+rnd(i+seed))%1),a=x+70-u*110,b=y0+hh*.12+ei(u)*hh*.86,r=12+rnd(i+2)*13;g.fillStyle=i%2?V.lava:'#4a2a3c';g.save();g.translate(a,b);g.rotate(-u*6);poly(g,[[-r,0],[-r*.3,-r],[r*.8,-r*.6],[r,r*.5],[0,r]]);g.fill();g.restore()}}
/* San Juan church: finished tower on the right, unfinished one on the left. y = ground line of the facade */
function church(x,y,s,c=['#b98f8c','#94696f','#dcb8a8']){g.save();g.translate(x,y);g.scale(s,s);const [A,B,C]=c,arch=(a,b,w,h,col='#241a30')=>{g.fillStyle=col;g.beginPath();g.moveTo(a-w,b);g.lineTo(a-w,b-h+w);g.arc(a,b-h+w,w,Math.PI,0);g.lineTo(a+w,b);g.fill()};
 const stone=(x0,y0,w,h,sd)=>{g.strokeStyle=B;g.lineWidth=3;for(let r=0;r<h/24;r++)for(let i=0;i<w/40;i++){if(rnd(sd+r*9+i)<.45)continue;const a=x0+i*40+(r%2)*18+4,b=y0+r*24+12;g.beginPath();g.moveTo(a,b);g.lineTo(Math.min(a+24,x0+w-3),b);g.stroke()}};
 g.fillStyle=A;g.fillRect(-250,-250,130,260);g.fillStyle=B;g.fillRect(-150,-250,30,260);stone(-250,-250,100,250,3);g.fillStyle=A;poly(g,[[-250,-250],[-250,-296],[-222,-286],[-206,-310],[-170,-292],[-150,-300],[-120,-262],[-120,-250]]);g.fill();g.fillStyle=C;g.fillRect(-258,-258,146,12);arch(-186,-120,20,72);
 g.fillStyle='#a67c80';g.fillRect(-120,-300,250,310);stone(-120,-300,250,300,7);g.fillStyle=A;poly(g,[[-120,-300],[-60,-318],[5,-376],[70,-318],[130,-300]]);g.fill();g.fillStyle=C;g.fillRect(-126,-306,262,11);arch(5,10,58,176,C);arch(5,10,46,160);arch(5,-196,28,72,C);arch(5,-200,20,58);
 [-86,96].forEach(a=>{g.fillStyle=C;g.fillRect(a-8,-300,16,310)});
 g.fillStyle=A;g.fillRect(130,-400,150,410);g.fillStyle=B;g.fillRect(246,-400,34,410);stone(130,-400,116,400,13);g.fillStyle=C;g.fillRect(120,-408,170,15);g.fillRect(124,-256,162,11);arch(200,-140,20,74);arch(200,-280,22,76);
 g.fillStyle=A;g.fillRect(140,-548,130,142);g.fillStyle=B;g.fillRect(240,-548,30,142);arch(178,-414,20,96);arch(230,-414,17,96);g.fillStyle=V.cob;[[178,-458],[230,-458]].forEach(([a,b])=>{g.beginPath();g.moveTo(a-13,b+26);g.quadraticCurveTo(a-9,b-10,a,b-12);g.quadraticCurveTo(a+9,b-10,a+13,b+26);g.fill()});g.fillStyle=C;g.fillRect(130,-558,150,14);
 g.fillStyle=A;g.fillRect(156,-622,98,66);g.fillStyle=B;g.fillRect(230,-622,24,66);arch(205,-562,15,48);g.fillStyle=C;g.fillRect(148,-630,114,11);g.fillStyle=A;g.beginPath();g.moveTo(154,-630);g.quadraticCurveTo(160,-690,205,-694);g.quadraticCurveTo(250,-690,256,-630);g.fill();g.fillStyle=B;g.beginPath();g.moveTo(256,-630);g.quadraticCurveTo(250,-690,205,-694);g.quadraticCurveTo(228,-672,230,-630);g.fill();g.strokeStyle=C;g.lineWidth=7;g.beginPath();g.moveTo(205,-692);g.lineTo(205,-742);g.moveTo(190,-724);g.lineTo(220,-724);g.stroke();g.restore()}
/* cold rock field */
function rocks(y,n,s,seed,cols){for(let i=0;i<n;i++){const a=-40+(i+rnd(i+seed))*(W+80)/n,b=y+rnd(i+seed+20)*s*1.1,r=s*(.7+rnd(i+seed+5)*.8);const q=[[-1,.3],[-.7,-.5],[-.1,-.95],[.55,-.7],[1,0],[.8,.8],[-.8,.8]].map(v=>[a+v[0]*r,b+v[1]*r]);g.fillStyle=cols[i%2];poly(g,q);g.fill();g.fillStyle=cols[2];poly(g,[q[1],q[2],q[3],[a+.1*r,b-.25*r]]);g.fill();g.strokeStyle=cols[2];g.lineWidth=3;g.beginPath();g.moveTo(a-.5*r,b+.05*r);g.lineTo(a-.1*r,b+.3*r);g.moveTo(a+.3*r,b+.1*r);g.lineTo(a+.6*r,b+.35*r);g.stroke()}}
function bolt(x0,y0,x1,y1,seed,w=13){const p=[];for(let i=0;i<=11;i++){const u=i/11,k=i&&i<11?1:0;p.push([mix(x0,x1,u)+(rnd(seed+i)-.5)*120*k,mix(y0,y1,u)+(rnd(seed+i+40)-.5)*34*k])}g.lineJoin='miter';for(const [ww,c] of [[w*2.6,'rgba(190,170,255,.35)'],[w,'#fff6d8']]){g.strokeStyle=c;g.lineWidth=ww;poly(g,p,false);g.stroke();[3,6].forEach(k=>{const d=rnd(seed+k)>.5?1:-1,a=p[k];g.lineWidth=ww*.5;poly(g,[a,[a[0]+d*70,a[1]+50],[a[0]+d*92,a[1]+112],[a[0]+d*160,a[1]+170]],false);g.stroke()})}}
episode([
 (t,L,T)=>{ // hook: the hill rises among the maize
  const q=es(pr(t,0,T*.95)),h=mix(170,470,q),by=1300;dusk(t);stars(t,50,620);glowAt(600,by-h,620,.62);
  plume(600,by-h+16,mix(800,980,q),mix(420,640,q),t+3,{sp:.17,lean:.1});bombs(600,by-h,430,340,t,20);hills(by,46,'#4a2b58',2);
  cone(600,by+22,h,t,1);field(by+10,600);
  puffs(600-h*1.2,by+30,(t*.7)%1,8,260,90,'214,170,190',3,90);puffs(600+h*1.1,by+30,(t*.7+.5)%1,8,260,90,'214,170,190',9,90);
  row(1400,170,t,17,0);row(1520,260,t,5,20,-10,150);row(1520,260,t,6,30,800,1120);
  farmer(400,1690,430,1,{arm:mix(.3,1.9,back(pr(t,.5,1.1))),arm2:-.35,lean:-.05+.012*Math.sin(t*3)});
  row(1960,460,t,3,40,-30,190);row(1970,470,t,3,50,850,1110);
  const m=L[0].s+(L[0].e-L[0].s)*.4;
  small(t,-1,99,'Mexico, February 1943',190,P.cream,62);
  cap(t,-1,m,[{t:'HE WATCHED IT'},{t:'BEING *BORN*'}],{y:215,s:150,hl:V.hl});
  cap(t,m,99,[{t:'A *VOLCANO* IN'},{t:'HIS CORNFIELD'}],{y:215,s:150,hl:V.hl,hold:1})},
 (t,L,T)=>{ // cutaway: magma climbs, the ground cracks and swells
  const a=L[0].s+(L[0].e-L[0].s)*.62,b=L[1].s,op=pr(t,a,a+.5),sw=es(pr(t,b,b+1.1)),sh=op>0?Math.sin(t*46)*5*(op-.35*sw):0,gy=1090,cx=610;
  sky('#6b3a72','#f2a583','rgba(255,232,208,.35)',t);sun(200,890,84,'#ffd9a0',false);hills(gy+10,80,'#a45a7c',1);hills(gy+10,40,'#7c4468',5);g.save();g.translate(sh,0);
  row(gy+6,150,t,7,3,-10,130);row(gy+6,150,t,3,12,960,1090);ox(870,gy+6,.78,-1,t);
  const Y=x=>gy-150*sw*Math.exp(-Math.pow((x-cx)/150,2));
  const layer=(d,col,k)=>{g.fillStyle=col;g.beginPath();g.moveTo(-20,H+20);for(let x=-20;x<=W+20;x+=20)g.lineTo(x,mix(gy,Y(x),k)+d+(d?Math.sin(x/90+d)*12:0));g.lineTo(W+20,H+20);g.fill()};
  layer(0,'#5a3346',1);layer(70,'#743f48',.9);layer(210,'#4e2c4a',.75);layer(400,'#38234a',.55);layer(610,'#271a3a',.3);
  g.lineCap='round';for(let i=0;i<90;i++){const x=rnd(i)*W,y=gy+40+rnd(i+50)*760;g.strokeStyle=i%3?'rgba(240,180,160,.22)':'rgba(20,10,30,.35)';g.lineWidth=4+rnd(i+2)*4;g.beginPath();g.moveTo(x,y);g.lineTo(x+20+rnd(i+9)*60,y+Math.sin(x/90)*8);g.stroke()}
  for(let i=0;i<16;i++){const x=rnd(i+100)*W,y=gy+120+rnd(i+130)*620,r=12+rnd(i+3)*20;g.fillStyle='#8d5a62';g.beginPath();g.ellipse(x,y,r*1.4,r,.3,0,TAU);g.fill()}
  // magma pipe
  const top=mix(1640,Y(cx)+(op>0?26:60),es(pr(t,0,a+.15))),wob=(y,k)=>Math.sin(y/70+k)*22+Math.sin(y/31+k*2+t*2)*6;
  glowAt(cx,1800,620,.5);glowAt(cx,top,230,.6);
  for(const [k,c] of [[1,V.lava],[.6,'#ff9c38'],[.28,V.lavaY]]){g.fillStyle=c;g.beginPath();const n=24,R=y=>k*(14+190*Math.pow(cl((y-gy)/(H-gy)),2.1)+26*cl((y-top)/60));for(let i=0;i<=n;i++){const y=mix(H+20,top+(1-k)*46,i/n);const x=cx+wob(y,0)*cl((y-gy)/250)-R(y);i?g.lineTo(x,y):g.moveTo(x,y)}for(let i=n;i>=0;i--){const y=mix(H+20,top+(1-k)*46,i/n);g.lineTo(cx+wob(y,0)*cl((y-gy)/250)+R(y),y)}g.fill()}
  for(let i=0;i<12;i++){const u=((t*.35+rnd(i))%1),y=mix(H,top+50,u);g.fillStyle='rgba(255,240,190,.8)';g.beginPath();g.arc(cx+wob(y,0)*cl((y-gy)/250)+(rnd(i+6)-.5)*150*Math.pow(1-u,2),y,6+rnd(i+3)*9,0,TAU);g.fill()}
  // crack
  if(op>0){const ty=Y(cx),w=mix(0,60,eo(op))+50*sw;g.fillStyle='#1c1026';poly(g,[[cx-w,ty-3+w*.06],[cx-w*.35,ty+36],[cx-w*.5,ty+66],[cx-8,ty+170*op],[cx+w*.3,ty+74],[cx+w*.28,ty+36],[cx+w,ty-3+w*.06]]);g.fill();g.fillStyle=V.lava;poly(g,[[cx-w*.34,ty+30],[cx-w*.28,ty+70],[cx-5,ty+165*op],[cx+w*.18,ty+76],[cx+w*.2,ty+30]]);g.fill();g.fillStyle=V.lavaY;poly(g,[[cx-w*.12,ty+44],[cx-4,ty+140*op],[cx+w*.08,ty+44]]);g.fill();
   for(let k=0;k<3;k++)puffs(cx,ty+6,((t-a)*.8+k/3)%1*(t-a>k*.4?1:0),9,130+120*sw,330+130*sw,'255,240,226',k*11,80+30*sw)}
  // brush fire + farmer
  g.strokeStyle='#4a2a34';g.lineWidth=11;for(let i=0;i<7;i++){g.beginPath();g.moveTo(375+i*12,gy+4);g.lineTo(355+rnd(i)*130,gy-46-rnd(i+4)*34);g.stroke()}flames(414,gy+4,120,150,t,7);puffs(414,gy-120,(t*.5)%1,7,60,240,'90,60,90',2,50);
  const j=pr(t,a,a+.3);farmer(mix(272,232,eo(j)),gy+8,290,1,{arm:mix(1.15,2.3,j),arm2:mix(.3,-.9,j),lean:mix(.05,-.13,j),hold2(){if(j>=1)return;g.strokeStyle='#4a2a34';g.lineWidth=7;g.beginPath();g.moveTo(54,-118);g.lineTo(100,-104);g.stroke()}});g.restore();
  cap(t,.1,b-.05,[{t:'THE GROUND'},{t:'*CRACKED* OPEN'}],{y:230,s:150,hl:V.lavaY});
  cap(t,b,99,[{t:'IT SWELLED'},{t:'AND *HISSED*'}],{y:230,s:150,hl:V.lavaY,hold:1})},
 (t,L,T)=>{ // next day, fifty metres
  const e=L[0].e,q=es(pr(t,.1,e*.8)),h=mix(150,500,q),by=1430;sky('#4a3a7c','#ffc79a','rgba(255,236,214,.35)',t);hills(by,90,'#8a5f92',3);
  glowAt(500,by-h,430,.5);plume(500,by-h+14,900,470,t+5,{sp:.16,a:'#4b3766',b:'#8b6f9c',lean:.22});bombs(500,by-h,330,300,t,14);cone(500,by+14,h,t,1,{w:1.12,col:'#3a2a48',col2:'#291d36',line:'#76597c'});field(by,480,'#4f3048','#6d4459');
  bracket(905,by,by-h,1,P.cream,11);g.save();g.fillStyle='rgba(27,20,54,.0)';g.restore();
  row(1480,120,t,5,8,-20,170);farmer(400,1640,190,1,{arm:1.9,arm2:-.3,lean:-.06});row(1720,300,t,4,60,-40,230);row(1900,380,t,8,70,-40,1130);
  cap(t,.05,99,[{t:'THE NEXT DAY'}],{y:180,s:120,hold:1});
  const k=pr(t,.1,e*.8),s=Math.round(50*es(k))+' METRES';big(t,.05,99,s,535,190,V.hl)},
 (t,L,T)=>{ // Eiffel tower
  const e=L[0].e,by=1500,th=610,q=es(pr(t,.05,e*.85)),h=mix(300,th*1.09,q);sky('#141033','#6b3a80',V.dash,t);stars(t,90,900);glowAt(690,by-h,600,.6);
  plume(690,by-h+14,1000,640,t+2,{sp:.15,lean:.06});bombs(690,by-h,360,360,t,20);cone(690,by+20,h,t,1);
  ground(by+8,'#2a1a3c','rgba(230,170,200,.25)',0,3);
  const p=back(pr(t,.1,.5));g.save();g.beginPath();g.rect(0,0,W,by+40);g.clip();eiffel(225,by+34+(1-p)*700,th,'#f3cf8a','#8a5a58');g.restore();
  g.setLineDash([26,18]);g.strokeStyle=P.cream;g.lineWidth=6;g.globalAlpha=pr(t,.5,.8);g.beginPath();g.moveTo(225,by+34-th);g.lineTo(930,by+34-th);g.stroke();g.setLineDash([]);g.globalAlpha=1;
  for(let i=0;i<11;i++)maize(-10+i*110,1900,210+rnd(i)*50,t,i,['#3f5f42','#263f34','#5f8250']);
  cap(t,.05,e*.42,[{t:'WITHIN'},{t:'*A YEAR*'}],{y:215,s:160,hl:V.hl});cap(t,e*.42,99,[{t:'TALLER THAN THE'},{t:'*EIFFEL TOWER*'}],{y:215,s:150,hl:V.hl,hold:1})},
 (t,L,T)=>{ // lava takes the villages, families walk away
  const e=L[0].e,by=1400,x=mix(860,560,t/T);sky('#3b2358','#f08a62','rgba(255,220,190,.25)',t);hills(by-60,70,'#6d3a66',4);
  glowAt(860,by-430,330,.6);plume(860,by-400,800,420,t+4,{sp:.13,lean:-.1});cone(860,by-20,390,t,1);
  ground(by,'#4c2c44','rgba(250,190,160,.28)',0,2);cabin(170,by+6,.85);cabin(430,by+16,1.05);
  g.save();const tip=pr(t,T*.45,T);g.translate(700,by+30);g.rotate(-.12*tip);cabin(0,0,1.15,0);g.restore();
  flames(700,by-150,190,mix(60,230,tip),t,7);lavaFlow(x+60,by-300,by+140,t,2);puffs(x+60,by-280,(t*.6)%1,9,160,280,'60,40,70',4,80);
  const go=t*62;const fam=[[560,250,'#c93a3a',1],[430,180,'#4f8a5b',1],[330,265,null,0],[180,240,'#7a55a8',1]];
  fam.forEach(([X,h,c,sk],i)=>{const o={walk:t*6.5+i*1.4,lean:.05};if(!sk)farmer(X-go,1640+i%2*26,h*1.25,-1,{...o,hold2(){g.fillStyle='#b98a55';g.beginPath();g.ellipse(-30,-136,26,34,.2,0,TAU);g.fill();g.strokeStyle='#5b3120';g.lineWidth=5;g.beginPath();g.moveTo(-50,-140);g.lineTo(-10,-130);g.stroke()}});
   else person(X-go,1640+i%2*26,h*1.25,-1,{...o,coat:c,skirt:1,skin:'#b87a50',hold(){g.fillStyle='#2f2348';g.beginPath();g.moveTo(-22,-190);g.quadraticCurveTo(0,-208,16,-190);g.quadraticCurveTo(-2,-186,-4,-160);g.lineTo(18,-126);g.lineTo(-26,-104);g.closePath();g.fill();g.strokeStyle='#8f7fc0';g.lineWidth=3;g.beginPath();g.moveTo(-20,-116);g.lineTo(10,-130);g.stroke()}})});
  ox(790-go,1700,.95,-1,t);row(1960,300,t,8,30);
  const m=L[0].s+(e-L[0].s)*.46;cap(t,.05,m,[{t:'LAVA BURIED'},{t:'*TWO VILLAGES*'}],{y:220,s:150,hl:V.lavaY});cap(t,m,99,[{t:'SLOW ENOUGH'},{t:'TO *WALK AWAY*'}],{y:220,s:150,hl:V.lavaY,hold:1})},
 (t,L,T)=>{ // lightning in the ash
  const e=L[0].e,m=L[0].s+(e-L[0].s)*.36,by=1560;const f=[m+.02,m+.55,m+1.25,m+2.1],on=f.map(a=>t>=a&&t<a+.34?1-pr(t,a,a+.34):0),F=Math.max(0,...on);
  sky('#120d2b','#4a2a63',V.dash,t);glowAt(540,by-430,700,.5);
  plume(540,by-400,1300,1000,t+6,{sp:.1,n:64,lean:.02,a:F>.3?'#4d3d74':'#2c2145',b:F>.3?'#b7a2e0':'#5d4a7c'});
  const B=[[430,820,250,1330],[650,760,860,1300],[560,900,420,1180],[700,900,820,1420]];
  B.forEach((b,i)=>{if(on[i]>0){g.globalAlpha=cl(on[i]*1.6);glowAt(b[0],b[1],420,.55,'190,170,255');bolt(...b,i*17+3);g.globalAlpha=1}});
  if(t>=m+.36){const k=.25+.12*Math.sin(t*11);g.globalAlpha=k;bolt(610,860,470,1130,71,6);g.globalAlpha=1}
  bombs(540,by-430,300,300,t,14);cone(540,by+10,430,t,1,{col:F>.4?'#4b3b66':V.rock,line:F>.4?'#a792c8':V.rockL});ground(by,F>.4?'#3b2b56':'#21163a','rgba(200,170,230,.25)',0,6);
  for(let i=0;i<7;i++){const x=40+i*170,y=1760+rnd(i)*40,h=250+rnd(i+3)*90;g.fillStyle='#140d26';g.fillRect(x-7,y-40,14,220);for(let k=0;k<4;k++){poly(g,[[x-h*(.13+k*.075),y-h*.9+k*h*.24+h*.2],[x,y-h*1.15+k*h*.24],[x+h*(.13+k*.075),y-h*.9+k*h*.24+h*.2]]);g.fill()}}
  g.fillStyle='#140d26';g.beginPath();g.moveTo(-10,H+10);for(let x=-10;x<=W+20;x+=30)g.lineTo(x,1770+14*Math.sin(x/70)+rnd(x)*10);g.lineTo(W+20,H+10);g.fill();
  if(F>.75){g.fillStyle=`rgba(235,225,255,${(F-.75)*.7})`;g.fillRect(0,0,W,H)}
  cap(t,.05,m,[{t:'THE LAVA'},{t:'KILLED *NO ONE*'}],{y:220,s:150,hl:V.hl});cap(t,m,99,[{t:'*LIGHTNING*'},{t:'KILLED THREE'}],{y:220,s:155,hl:V.lavaY,hold:1})},
 (t,L,T)=>{ // it stops, 1952
  const e=L[0].e,z=pr(t,e*.55,e*.8),live=1-z,by=1390;sky('#5c4b94','#ffd2ac','rgba(255,244,226,.4)',t);if(z>0){g.globalAlpha=z;sun(250,900,80,'#fff0c4',true,t);g.globalAlpha=1}hills(by,80,'#9a78ad',2);
  if(live>0){glowAt(600,by-520,380,.5*live);plume(600,by-505,800,430,t+3,{q:live,sp:.15,a:'#4b3766',b:'#8b6f9c'});g.globalAlpha=live;bombs(600,by-520,260,260,t,12);g.globalAlpha=1}
  else puffs(600,by-500,((t-e*.8)*.5)%1,5,60,200,'255,245,235',3,46);
  cone(600,by+16,520,t,live,{w:1.35,col:'#4a3860',col2:'#372848',line:'#8d73a0'});ground(by+4,'#5d3c5c','rgba(255,205,190,.3)',0,8);row(1450,110,t,5,5,860,1100);
  // two watchers with a plate camera on a tripod
  g.strokeStyle='#2f1c30';g.lineCap='round';g.lineWidth=11;[[-66,0],[4,10],[70,0]].forEach(([a,b])=>{g.beginPath();g.moveTo(470,1470);g.lineTo(470+a,1700+b);g.stroke()});g.fillStyle='#7a3d3a';g.fillRect(425,1395,74,78);g.fillStyle='#2f1c30';poly(g,[[499,1402],[540,1412],[540,1458],[499,1468]]);g.fill();for(let i=0;i<4;i++){g.fillStyle='#8f7090';g.fillRect(503+i*9,1410,3,50)}g.fillStyle=V.cob;g.fillRect(540,1416,14,38);g.fillStyle='#2f1c30';g.fillRect(418,1388,86,10);
  person(330,1700,370,1,{coat:'#4f7f6b',legs:'#6b4a3c',hat:'slouch',hatCol:'#7a5a3c',arm:1.5,arm2:1.1,lean:.07,skin:'#d9a57c'});
  person(165,1720,370,1,{coat:'#c96a4a',legs:'#3b2a48',hat:'cap',hatCol:'#3b2a48',skin:'#c98f64',arm:1.2+.05*Math.sin(t*14)*live,arm2:.95,hold(){g.save();g.translate(56,-124);g.rotate(-.25);g.fillStyle=P.cream;g.fillRect(-24,-22,46,34);g.strokeStyle='#8a6a5a';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-17,-14+i*9);g.lineTo(14,-14+i*9);g.stroke()}g.restore()}});row(1960,260,t,8,44);
  big(t,-1,99,String(Math.round(mix(1943,1952,pr(t,.1,e*.55)))),420,230,P.cream);if(t>e*.6)stamp('IT STOPPED',540,560,120,'#fff0b8',pr(t,e*.6,e*.6+.22),-.05);else cap(t,.05,e*.6,[{t:'NINE YEARS'}],{y:440,s:120,hl:V.hl,col:V.lavaY})},
 (t,L,T)=>{ // the church in the rock
  const e=L[0].e,k=mix(1,1.06,t/T),R1=['#4b3a5c','#3d2e4e','#77608a'],R2=['#3a2b4c','#2e2140','#644e78'];sky('#4a86a0','#f6d9b4','rgba(255,250,235,.5)',t);hills(1160,60,'#8a8fb0',4);cone(190,1175,230,t,0,{col:'#6f6590',col2:'#5d5480',line:'#978cb4'});gulls(t);
  g.save();g.translate(540,1400);g.scale(k,k);g.translate(-540,-1400);g.fillStyle='#4a3b5c';g.fillRect(-100,1190,W+200,900);rocks(1150,16,44,3,['#6a5a80','#5e4e74','#8f7fa4']);
  church(500,1420,1.06);[[300,-265],[640,-300]].forEach(([a,b],i)=>{g.save();g.translate(a,1420+b);g.fillStyle=V.maizeD;for(let j=0;j<5;j++){g.save();g.rotate(-1+j*.5+Math.sin(t*2+j)*.05);g.beginPath();g.ellipse(0,-22,6,24,0,0,TAU);g.fill();g.restore()}g.restore()});
  rocks(1330,11,72,31,R1);rocks(1450,9,100,51,R2);g.restore();
  [[120,1500],[880,1545],[450,1610]].forEach(([a,b],i)=>{for(let j=0;j<7;j++){g.save();g.translate(a,b);g.rotate(-1.2+j*.4+Math.sin(t*1.8+j+i)*.06);g.fillStyle=j%2?V.maize:V.maizeD;g.beginPath();g.ellipse(0,-42,9,44,0,0,TAU);g.fill();g.restore()}});
  g.fillStyle='#2a1f3a';g.fillRect(0,1660,W,300);rocks(1620,8,125,71,['#2f2340','#251b34','#574469']);rocks(1810,7,150,91,['#241a33','#1d1429','#473759']);
  // a small visitor on the rocks for scale
  farmer(850,1478,150,-1,{arm:.2,arm2:-.2});
  cap(t,.05,99,[{t:'ONLY THE *CHURCH*'},{t:'STILL STANDS'}],{y:200,s:150,col:P.ink,hl:'#a8243c',hold:1})},
 (t,L,T)=>{ // the owner
  const e=L[0].e,m=L[0].s+(e-L[0].s)*.6,hit=[L[0].s+(e-L[0].s)*.36,L[0].s+(e-L[0].s)*.46,L[0].s+(e-L[0].s)*.56];sky('#4b2b6b','#ffb07c','rgba(255,226,196,.35)',t);sun(760,890,170,'#ffe2a0',true,t);hills(1290,60,'#a4577a',6);
  puffs(560,870,(t*.32)%1,8,80,260,'255,236,220',3,70);puffs(560,870,(t*.32+.5)%1,8,80,260,'255,236,220',8,70);cone(560,1310,430,t,.55+.2*Math.sin(t*2),{w:1.3,col:'#3f2c52',col2:'#2e2040',line:'#80648f'});field(1300,560,'#4a2b46','#6b4058');row(1390,150,t,14,5);
  const near=hit.filter(a=>t>=a).pop(),k=near==null?1:pr(t,near,near+.22),dn=near!=null||t>hit[0]-.2,off=near==null?-40:(1-k)*-8-(2-hit.filter(a=>t>=a).length+1)*10,done=t>hit[2]+.35;
  g.save();g.translate(640,1500+off);g.fillStyle='#5b3120';g.fillRect(-20,-10,40,330);g.fillStyle='#8a5236';g.fillRect(-20,-10,12,330);
  g.fillStyle='#a8683f';poly(g,[[-292,-250],[288,-262],[296,-12],[-286,0]]);g.fill();g.strokeStyle='#6d3d28';g.lineWidth=5;[-188,-126,-62].forEach((y,i)=>{g.beginPath();g.moveTo(-288,y);g.lineTo(292,y-9+i*2);g.stroke()});for(let i=0;i<16;i++){const a=-270+rnd(i)*480,b=-240+rnd(i+5)*215;g.lineWidth=3;g.strokeStyle='#c98a58';g.beginPath();g.moveTo(a,b);g.lineTo(a+30+rnd(i+2)*50,b-1);g.stroke()}
  g.rotate(-.018);g.textAlign='center';g.fillStyle=P.cream;g.font='72px Anton';g.fillText('PROPIETARIO',4,-160);g.font='84px Anton';g.fillStyle=V.lavaY;g.fillText('DIONISIO PULIDO',4,-54);g.textAlign='left';g.fillStyle=P.ink;[[-262,-230],[262,-230],[-262,-22],[262,-22]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,7,0,TAU);g.fill()});g.restore();
  const sw=done?0:near==null?.5+.5*Math.sin(t*5):Math.cos(k*Math.PI/2)*0+Math.sin(k*Math.PI)*.9;
  farmer(215,1790,620,1,done?{arm:.75+.06*Math.sin(t*3),arm2:-.45,lean:-.03}:{arm:mix(1.55,2.35,sw),arm2:.5,lean:.04,hold2(){const a=mix(1.55,2.35,sw),x=Math.sin(a)*62,y=-140+Math.cos(a)*62;g.save();g.translate(x,y);g.rotate(1.9-a);g.fillStyle='#5b3120';g.fillRect(-4,-58,8,66);g.fillStyle='#3a3446';g.fillRect(-14,-74,40,20);g.restore()}});
  row(1990,330,t,9,90);
  cap(t,.05,m,[{t:'AND THE'},{t:'*FARMER?*'}],{y:210,s:165,hl:V.lavaY});cap(t,m,99,[{t:'*VOLCANO*'},{t:'*OWNER*'}],{y:190,s:180,hl:V.lavaY,hold:1});small(t,m+.9,99,'or so they say',680,P.cream,70)}
]);
