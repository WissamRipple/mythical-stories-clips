#!/usr/bin/env python3
"""python3 studio/make.py <slug> plan     check the script, voice it, print the timing
   python3 studio/make.py <slug> sheet    contact sheet of stills -> build/<slug>/sheet.jpg  (LOOK AT IT)
   python3 studio/make.py <slug> stills s:t [s:t ...]   full-size stills of scene s at second t
   python3 studio/make.py <slug> render   full video -> build/<slug>/<slug>.mp4. Finished scenes are kept: run it again if it was cut off.
   python3 studio/make.py <slug> thumb    long videos: build/<slug>/thumb.jpg, drawn by thumbnail(() => {...}) in scenes.js
   "format": "long" in script.json gives 1920x1080 at 24 frames, 4-12 minutes, and loads studio/wide.js.
   python3 studio/make.py <slug> desc     prints the description with chapter times and sources"""
import sys,os,json,subprocess,base64,hashlib
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE);sys.path.insert(0,HERE)
import voice,sound
slug,mode=sys.argv[1],sys.argv[2];EP=f'{ROOT}/episodes/{slug}';OUT=f'{ROOT}/build/{slug}';os.makedirs(OUT,exist_ok=True)
S=json.load(open(f'{EP}/script.json'));SR=44100;LONG=S.get('format')=='long';CAST=S.get('look')=='cast';FPS=24 if LONG else 30;SZ=(1920,1080) if LONG else (1080,1920)
def voiced(txt,speed):
    h=hashlib.sha1(f'{txt}|{speed}|{S.get("voice","bm_george")}'.encode()).hexdigest()[:16];p=f'{OUT}/v_{h}.npy'
    if os.path.exists(p):return np.load(p)
    x=resample_poly(voice.speak(txt,speed,S.get('voice','bm_george')),147,80).astype(np.float32);np.save(p,x);return x
def env(x):  # loudness 30 times a second, 0-1: the mouths follow it
    n=SR//30;e=np.array([np.sqrt(np.mean(x[i:i+n]**2)) for i in range(0,len(x),n)]);return [round(float(v),2) for v in np.clip(e/(np.percentile(e,95)+1e-6),0,1)]
def plan():
    bad=[(l['say'],b) for s in S['scenes'] for l in s['lines'] for b in [voice.phonemes(l['say'])[1]] if b]
    if bad:raise SystemExit('Words without a known sound, write them as [word](/ipa/):\n'+'\n'.join(f'  {b}  in  {a}' for a,b in bad))
    T=0;sc=[];clips=[]
    for i,s in enumerate(S['scenes']):
        t=s.get('lead',.12 if i==0 else .3);L=[]
        for j,l in enumerate(s['lines']):
            x=voiced(l['say'],l.get('speed',S.get('speed',1.0)));d=len(x)/SR;L.append({'s':round(t,3),'e':round(t+d,3),**({'a':env(x)} if CAST else {})});clips.append((T+t,x));t+=d+l.get('pause',.25)
        dur=t-s['lines'][-1].get('pause',.25)+s.get('tail',1.2 if i==len(S['scenes'])-1 else .3);dur=max(dur,s.get('min',0));dur=round(dur*FPS)/FPS
        sc.append({'start':round(T,4),'dur':dur,'lines':L});T+=dur
    json.dump({'total':T,'scenes':sc},open(f'{OUT}/timeline.json','w'))
    if LONG and not 240<=T<=720:print(f'WARNING: {T:.0f} s. A long video should be 4-12 minutes.')
    if not LONG and T>58:raise SystemExit(f'Too long: {T:.1f} s. Shorts must stay under 58 s; aim for 35-50. Cut words.')
    return T,sc,clips
T,TL,clips=plan()
def key(i):return hashlib.sha1(b''.join(open(f,'rb').read() for f in(f'{EP}/scenes.js',f'{HERE}/engine.js',f'{HERE}/wide.js',*([f'{HERE}/cast.js'] if CAST else [])))+json.dumps([TL[i],SZ]).encode()).hexdigest()
def done(i):
    k=f'{OUT}/s{i}.key';return os.path.exists(k) and os.path.exists(f'{OUT}/s{i}.mp4') and open(k).read()==key(i)
def page(p):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None,args=['--no-sandbox','--allow-file-access-from-files','--disable-background-networking'])
    g=b.new_page(viewport={'width':SZ[0],'height':SZ[1]});g.add_init_script(f'window.SIZE=[{SZ[0]},{SZ[1]}]');err=[];g.on('pageerror',lambda e:err.append(str(e)))
    g.goto(f'file://{HERE}/stage.html');g.evaluate("Promise.all([document.fonts.load('100px Anton'),document.fonts.load('50px Crim')])")
    g.evaluate('t=>{window.TL=t}',{'total':T,'scenes':TL});LONG and g.add_script_tag(path=f'{HERE}/wide.js');CAST and g.add_script_tag(path=f'{HERE}/cast.js');g.add_script_tag(path=f'{EP}/scenes.js')
    if err:raise SystemExit('scenes.js: '+'; '.join(err))
    if g.evaluate('SCENES.length')!=len(TL):raise SystemExit('scenes.js must give episode([...]) one function for each scene in script.json')
    shot=lambda i,t:base64.b64decode(g.evaluate(f'frame({i},{t})').split(',')[1]);shot.page=g;return b,shot
if mode=='plan':
    for i,s in enumerate(TL):print(f"scene {i}  start {s['start']:.2f}  dur {s['dur']:.2f}  "+'  '.join(f"L{j} {l['s']:.2f}-{l['e']:.2f}" for j,l in enumerate(s['lines'])))
    print(f'total {T:.1f} s')
elif mode in('sheet','stills'):
    import cv2;from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b,shot=page(p)
        if mode=='stills':
            for a in sys.argv[3:]:
                i,t=a.split(':');open(f'{OUT}/still_{i}_{t}.jpg','wb').write(shot(int(i),float(t)));print(f'{OUT}/still_{i}_{t}.jpg')
        else:
            at=[(i,round(t,2)) for i,s in enumerate(TL) for l in s['lines'] for t in ((l['s']*.45+l['e']*.55),min(l['e']+.1,s['dur']-.05))];im=[]
            for i,t in at:
                x=cv2.resize(cv2.imdecode(np.frombuffer(shot(i,t),np.uint8),1),(480,270) if LONG else (324,576),interpolation=cv2.INTER_AREA);h=x.shape[0]-10;cv2.putText(x,f'{i}:{t}',(8,h),0,.6,(255,255,255),3);cv2.putText(x,f'{i}:{t}',(8,h),0,.6,(0,0,0),1);im.append(x)
            c=4 if LONG else 7;per=32 if LONG else 999
            for q in range(0,len(im),per):
                z=im[q:q+per]
                while len(z)%c:z.append(np.zeros_like(z[0]))
                f=f'{OUT}/sheet{q//per+1 if LONG else ""}.jpg';cv2.imwrite(f,np.vstack([np.hstack(z[k:k+c]) for k in range(0,len(z),c)]));print(f)
        b.close()
elif mode=='desc':  # the finished description, with chapter times and sources filled in
    ch='\n'.join(f"{int(TL[int(i)]['start']//60)}:{int(TL[int(i)]['start']%60):02d} {n}" for i,n in S.get('chapters',{}).items())
    print(S['description'].replace('CHAPTERS_HERE',ch).replace('SOURCES_HERE','Sources:\n'+'\n'.join(S['sources'])))
elif mode=='thumb':
    from playwright.sync_api import sync_playwright
    import cv2
    with sync_playwright() as p:
        b,shot=page(p);x=base64.b64decode(shot.page.evaluate("()=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;THUMB();g.drawImage(grain,0,0);return cv.toDataURL('image/jpeg',.95)}").split(',')[1]);cv2.imwrite(f'{OUT}/thumb.jpg',cv2.resize(cv2.imdecode(np.frombuffer(x,np.uint8),1),(1280,720),interpolation=cv2.INTER_AREA),[1,90]);b.close();print(f'{OUT}/thumb.jpg')
elif mode=='_scenes':
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b,shot=page(p)
        for i in map(int,sys.argv[3:]):
            if done(i):print('scene',i,'kept',flush=True);continue
            tmp=f'{OUT}/tmp_{i}.mp4';n=round(TL[i]['dur']*FPS)
            f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',str(FPS),'-i','-','-vf','format=yuv420p','-c:v','libx264','-crf','22' if LONG else '20','-maxrate','1500k' if LONG else '9M','-bufsize','4M' if LONG else '18M','-preset','medium' if LONG else 'fast','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
            for k in range(n):f.stdin.write(shot(i,k/FPS))
            f.stdin.close()
            if f.wait():raise SystemExit(f'scene {i} failed')
            os.replace(tmp,f'{OUT}/s{i}.mp4');open(f'{OUT}/s{i}.key','w').write(key(i));print('scene',i,'done',flush=True)
        b.close()
elif mode=='render':
    order=sorted(range(len(TL)),key=lambda i:-TL[i]['dur']);A,B=[],[]
    for i in order:(A if sum(TL[k]['dur'] for k in A)<=sum(TL[k]['dur'] for k in B) else B).append(i)
    ps=[subprocess.Popen([sys.executable,__file__,slug,'_scenes',*map(str,x)]) for x in(A,B) if x]
    if any([p.wait() for p in ps]):raise SystemExit('rendering failed')
    mu=S.get('music',{});sp=[(TL[i]['start'],TL[i]['start']+TL[i]['dur']) for i in mu.get('quiet_scenes',[])]
    seed=int(hashlib.sha1(slug.encode()).hexdigest()[:6],16);cuts=[s['start'] for s in TL]
    if mu.get('sections'):  # [{"scene": 0, "mood": "tense"}, {"scene": 6, "mood": "mystery"}, ...]
        n=int((T+4)*SR);dry,wet=np.zeros(n),np.zeros(n);q=mu['sections']
        for j,x in enumerate(q):
            a=TL[x['scene']]['start'];b=TL[q[j+1]['scene']]['start'] if j+1<len(q) else T
            d,w=sound.compose(x['mood'],b-a+.6,[0]+[c-a for c in cuts if a<c<b],[(u-a,v-a) for u,v in sp],seed+j);k=int(a*SR)
            for buf,y in((dry,d),(wet,w)):y=y[:n-k];buf[k:k+len(y)]+=y
    else:dry,wet=sound.compose(mu.get('mood','epic'),T,cuts,sp,seed)
    for e in S.get('sfx',[]):
        x=sound.SFX[e['type']](*e.get('args',[]));s=TL[e['scene']];t=s['start']+(s['lines'][e['line']]['s'] if 'line' in e else 0)+e.get('at',0);i=max(0,int(t*SR));x=x[:len(wet)-i];wet[i:i+len(x)]+=x*e.get('gain',.6)
    wavfile.write(f'{OUT}/music.wav',SR,sound.master(dry,wet,T));v=np.zeros(int(T*SR)+SR,np.float32)
    for t,x in clips:i=int(t*SR);v[i:i+len(x)]+=x
    wavfile.write(f'{OUT}/voice.wav',SR,v[:int(T*SR)]);open(f'{OUT}/l.txt','w').writelines(f'file s{i}.mp4\n' for i in range(len(TL)))
    # voice about -15 LUFS, music about 20 dB below it and lower still while someone speaks
    flt="[1:a]highpass=f=70,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=3500:t=q:w=1.2:g=3,acompressor=threshold=-24dB:ratio=3:attack=8:release=140:makeup=2,loudnorm=I=-15:TP=-1.5:LRA=5,aresample=44100,aecho=1:1:29|43:0.035|0.025,aformat=channel_layouts=stereo,asplit[v][k];[2:a]loudnorm=I=-26:TP=-7:LRA=8,aresample=44100,equalizer=f=2500:t=q:w=1:g=-5[m];[m][k]sidechaincompress=threshold=0.02:ratio=6:attack=25:release=550[d];[d][v]amix=inputs=2:normalize=0,volume=0.8dB,alimiter=limit=0.84:level=0[a]"
    o=f'{OUT}/{slug}.mp4';subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-i',f'{OUT}/l.txt','-i',f'{OUT}/voice.wav','-i',f'{OUT}/music.wav','-filter_complex',flt,'-map','0:v','-map','[a]','-c:v','copy','-ar','48000','-c:a','aac','-b:a','160k' if LONG else '192k','-movflags','+faststart','-shortest',o],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o]));z=os.path.getsize(o)/1e6
    assert abs(d-T)<.2 and z<95,(d,T,z);print(f'{o}  {d:.1f} s  {z:.0f} MB')
