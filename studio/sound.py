"""Original synthesized music and sound effects. Nothing sampled, so nothing to license."""
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100
f=lambda m:440*2**((m-69)/12)
def bp(x,lo,hi,o=2):return sosfilt(butter(o,[lo,hi],'bandpass',fs=SR,output='sos'),x)
def lp(x,c,o=2):return sosfilt(butter(o,c,'low',fs=SR,output='sos'),x)
class R:
    r=np.random.default_rng(1)
noise=lambda n:R.r.normal(size=int(n))
T_=lambda d:np.arange(int(d*SR))/SR
def pluck(m,d=1.6,bright=5200,damp=1.1):
    p=max(2,int(SR/f(m)));n=int(d*SR);y=np.zeros(n+p);y[:p]=lp(R.r.uniform(-1,1,p),bright)
    for i in range(p,n,p-1):
        k=min(p-1,n-i);a=y[i-p:i-p+k+1];y[i:i+k]=.498*(a[:-1]+a[1:])
    return y[:n]*np.exp(-T_(d)*damp)
def drum(fr=62,d=.6):
    t=T_(d);return np.sin(2*np.pi*(fr*t+fr*.045*(1-np.exp(-t/.05))))*np.exp(-t*8)+.22*lp(noise(len(t)),900)*np.exp(-t*45)
def snare(d=.18):
    t=T_(d);return (bp(noise(len(t)),900,5200)*.7+np.sin(2*np.pi*190*t)*.3)*np.exp(-t*26)
def shaker(d=.07):
    t=T_(d);return bp(noise(len(t)),5000,11000)*np.exp(-t*60)*.6
def bow(m,d,dark=2200):
    t=T_(d);v=1+.004*np.sin(2*np.pi*5.2*t)*np.minimum(1,t);ph=np.cumsum(f(m)*v)/SR
    return lp(sum(np.sin(2*np.pi*k*ph)/k**1.25 for k in range(1,11)),dark)*np.minimum(1,t/.25)*np.minimum(1,(d-t)/.4)
def brass(m,d):
    t=T_(d);ph=f(m)*t;x=sum(np.sin(2*np.pi*k*ph)/k for k in range(1,9));return lp(x,1100)*np.minimum(1,t/.03)*np.exp(-t*2.2)
def bell(m,d=2.5):
    t=T_(d);return sum(a*np.sin(2*np.pi*f(m)*r*t)*np.exp(-t*q) for r,a,q in((1,1,1.6),(2.76,.5,2.6),(5.4,.25,4)))
# ---------- sound effects ----------
def boom():
    t=T_(1.5);return np.sin(2*np.pi*(42*t+3*(1-np.exp(-t*14))))*np.exp(-t*4)+.6*lp(noise(len(t)),700)*np.exp(-t*9)
def whoosh(d=.7):
    t=T_(d);x=noise(len(t));e=np.sin(np.pi*t/d)**2;return (bp(x,400,1500)*(1-t/d)+bp(x,1200,4200)*(t/d))*e*1.4
def wind(d=3):
    t=T_(d);x=noise(len(t));return (bp(x,300,800)*.6+bp(x,700,1500)*.5*np.sin(np.pi*t/d))*np.sin(np.pi*t/d)*1.2
def water(d=2.5):
    t=T_(d);return bp(noise(len(t)),180,1400)*np.sin(np.pi*t/d)*1.1
def splash():
    t=T_(1.6);return bp(noise(len(t)),500,5000)*np.exp(-t*2.6)*.7
def creak(d=.9,fr=42):
    t=T_(d);r=np.cumsum(fr*(1+.35*np.sin(2*np.pi*1.1*t)))/SR;x=(np.diff(np.floor(r),prepend=0)>0).astype(float);return (bp(x,380,1100)*5+bp(x,1300,1900)*2)*np.sin(np.pi*t/d)
def shot():
    t=T_(.5);return (bp(noise(len(t)),300,6000)*np.exp(-t*30)+.7*np.sin(2*np.pi*70*t)*np.exp(-t*16))
def gunfire(d=1.1,rate=8.5):
    o=np.zeros(int((d+.5)*SR));s=shot()
    for a in np.arange(0,d,1/rate):i=int(a*SR);o[i:i+len(s)]+=s[:len(o)-i]*R.r.uniform(.7,1)
    return o*.6
def clunk():
    t=T_(.35);return (sum(np.sin(2*np.pi*q*t)*np.exp(-t*k) for q,k in((310,22),(740,30),(1290,42)))*.5+bp(noise(len(t)),1500,5000)*np.exp(-t*70))
def steps(d=2,rate=7):
    o=np.zeros(int((d+.2)*SR))
    for a in np.arange(0,d,1/rate):
        i=int((a+R.r.uniform(0,.02))*SR);x=bp(noise(1800),250,900)*np.exp(-np.arange(1800)/350);o[i:i+1800]+=x[:len(o)-i]
    return o*1.3
def engine(d=3):
    t=T_(d);fr=31+4*np.sin(2*np.pi*.6*t);x=np.sin(2*np.pi*np.cumsum(fr)/SR);return lp(np.sign(x)*.4+noise(len(t))*.25*(x>0),420)*np.minimum(1,t/.3)*np.minimum(1,(d-t)/.5)*1.3
def crowd(d=3):
    t=T_(d);x=noise(len(t));m=1+.4*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*.7*t);return (bp(x,300,900)+.5*bp(x,900,2200))*m*np.sin(np.pi*t/d)*.8
def thunder():
    t=T_(3);return lp(noise(len(t)),160,3)*np.exp(-t*1.1)*(1+.8*np.sin(2*np.pi*2.3*t))*3
def tick():
    t=T_(.05);return bp(noise(len(t)),2000,6000)*np.exp(-t*120)
def pop():
    t=T_(.12);return np.sin(2*np.pi*(300*t+2200*t*t))*np.exp(-t*30)
def fire(d=3):
    t=T_(d);x=lp(noise(len(t)),500)*.7;c=(R.r.random(len(t))>.9994).astype(float)*4;return (x+bp(c,900,5000))*np.sin(np.pi*t/d)
def drumbeep():return bell(81,1.2)*.5
def emu():
    o=np.zeros(int(.9*SR))
    for a in(0,.22,.44):
        t=T_(.17);x=np.sin(2*np.pi*78*t+1.5*np.sin(2*np.pi*39*t))*np.sin(np.pi*t/.17);i=int(a*SR);o[i:i+len(x)]+=x
    return o*1.6
SFX=dict(boom=boom,whoosh=whoosh,wind=wind,water=water,splash=splash,creak=creak,shot=shot,gunfire=gunfire,clunk=clunk,steps=steps,engine=engine,crowd=crowd,thunder=thunder,tick=tick,pop=pop,fire=fire,bell=lambda:bell(74),emu=emu,snare=snare,drum=drum)
# ---------- music ----------
MOODS={ # beat seconds, scale, root, progression (scale degrees), lead brightness, feel
'epic':(.55,[0,2,3,5,7,9,10],50,[0,3,0,4],5200,'march'),
'playful':(.43,[0,2,4,5,7,9,11],48,[0,4,0,3],6500,'oompah'),
'tense':(.46,[0,2,3,5,7,8,10],45,[0,0,5,4],3200,'pulse'),
'mystery':(.62,[0,2,3,5,7,8,11],47,[0,5,3,4],3000,'sparse'),
'solemn':(.75,[0,2,3,5,7,8,10],45,[0,5,2,4],2600,'slow'),
'wonder':(.55,[0,2,4,6,7,9,11],50,[0,1,4,0],5600,'flow')}
def compose(mood,total,cuts,quiet=(),seed=1):
    """cuts = scene start times. quiet = [(a,b)] spans without drums."""
    R.r=np.random.default_rng(seed);B,sc,root,prog,br,feel=MOODS[mood]
    n=int((total+4)*SR);dry=np.zeros(n);wet=np.zeros(n)
    def add(b,x,t,k=1.):
        i=int(t*SR)
        if 0<=i<n:x=x[:n-i];b[i:i+len(x)]+=x*k
    note=lambda deg,o=0:root+12*o+12*(deg//7)+sc[deg%7]
    hush=lambda t:any(a<=t<b for a,b in quiet)
    motif=[int(x) for x in R.r.integers(0,3,8)];cont=[0,2,4,2,1,2,4,7]
    end=total-2.6;k=0;t=0.
    while t<end:
        bar=k//4;b=k%4;ch=prog[(bar//2)%4];q=hush(t);step=cont[(k+motif[bar%8])%8]
        lead=note(ch+step+(7 if feel!='slow' else 0))
        if feel=='oompah':
            if b%2==0:add(wet,brass(note(ch if b==0 else ch+4,-1),.4),t,.2)
            else:
                for x in(0,2,4):add(wet,pluck(note(ch+x,1),.5,br,5),t,.15)
            add(wet,pluck(lead,1.,br,3),t,.24)
            if (k*7+bar)%5<2:add(wet,pluck(note(ch+step+8),.8,br,3),t+B/2,.2)
            if not q:
                if b%2==0:add(dry,drum(70,.35),t,.4)
                else:add(dry,snare(),t,.16)
        elif feel=='march':
            add(wet,pluck(lead,1.8,br),t,.36);
            if b%2==1:add(wet,pluck(note(ch+step+1+7),1.4,br),t+B/2,.26)
            if b==0:add(wet,pluck(note(ch),2.4,br),t,.3)
            if not q:add(dry,drum(62 if b==0 else 88,.6 if b==0 else .3),t,[.6,0,.3,.22][b])
        elif feel=='pulse':
            add(wet,pluck(note(ch),.5,br,5),t,.34);add(wet,pluck(note(ch),.5,br,5),t+B/2,.24)
            if b==0:add(wet,pluck(lead,2.2,br),t,.28)
            if not q:add(dry,drum(54,.5),t,.5 if b==0 else .22);add(dry,shaker(),t+B/2,.2)
        elif feel=='sparse':
            if b in(0,3):add(wet,bell(lead,2.6),t,.09)
            if b==1:add(wet,pluck(note(ch+4),2.2,br),t,.26)
            if b==0 and not q:add(dry,drum(48,.9),t,.42)
        elif feel=='slow':
            if b%2==0:add(wet,pluck(lead+12,2.6,br,.8),t,.34)
            if b==0 and not q:add(dry,drum(50,.9),t,.4)
        else:
            for x in(0,.5):add(wet,pluck(note(ch+[0,2,4,7][(k*2+int(x*2))%4]+7),1.8,br),t+x*B,.24)
            if b==0:add(wet,bell(note(ch+4,1),2),t,.05)
            if b==0 and not q:add(dry,drum(58,.6),t,.35)
        if b==0 and bar%2==0 and feel!='oompah':
            L=min(8*B+.4,total-t);
            if L>1:add(wet,bow(note(ch,-1)+12,L),t,.1);add(wet,bow(note(ch+4,-1)+12,L),t,.055)
        k+=1;t+=B
    for c in cuts[1:]:add(wet,whoosh(.5),c-.3,.16)
    for x,kk in((0,.13),(4,.09),(7,.08),(9 if sc[2]==4 else 11,.05)):add(wet,bow(note(x),2.6),end,kk)
    for i,x in enumerate((0,2,4,7)):add(wet,pluck(note(x+7),2.4,br),end+i*.12,.36)
    add(dry,drum(55,.9),end,.6);return dry,wet
def room(x,seed):
    r=np.random.default_rng(seed);t=T_(1.9);h=lp(r.normal(size=len(t)),4200)*np.exp(-t*3.6);return fftconvolve(x,h/np.sqrt((h**2).sum()))[:len(x)]
def master(dry,wet,total):
    m=np.stack([(dry+wet*.8+.3*room(wet+dry*.25,i)) for i in(1,2)],1)[:int(total*SR)];m-=m.mean(0);m=np.tanh(m/np.percentile(abs(m),99.7)*.85)
    k=int(.35*SR);m[-k:]*=np.linspace(1,0,k)[:,None];return (m*.9).astype(np.float32)
