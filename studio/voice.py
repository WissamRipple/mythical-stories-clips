"""Offline narrator: Kokoro-82M (Apache-2.0) with the British dictionary from misaki (Apache-2.0).
speak(text) -> float32 mono at 24 kHz.  phonemes(text) -> (ipa, unknown_words)
Give the sound of a word yourself with  [Vasa](/vˈɑːsə/)  - needed for names the dictionary lacks."""
import re,json,gzip,os
import numpy as np
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'voice','')
SR=24000
_L=json.load(gzip.open(D+'lexicon_gb.json.gz','rt'));V=json.load(open(D+'vocab.json'))
def _grow(d):
    e={}
    for k,v in d.items():
        if len(k)>1:
            if k==k.lower():e[k.capitalize()]=v
            elif k==k.capitalize():e[k.lower()]=v
    return {**e,**d}
G,S=_grow(_L['gold']),_grow(_L['silver'])
VOW='AIOQWYaiuæɑɒɔəɛɜɪʊʌᵻɐ'
ONES='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def num(n):
    if n<20:return ONES[n]
    if n<100:return TENS[n//10]+('-'+ONES[n%10] if n%10 else '')
    if n<1000:return ONES[n//100]+' hundred'+(' and '+num(n%100) if n%100 else '')
    for q,w in((10**9,'billion'),(10**6,'million'),(1000,'thousand')):
        if n>=q:r=n%q;return num(n//q)+' '+w+((' and ' if r<100 else ' ')+num(r) if r else '')
def year(n):
    a,b=divmod(n,100)
    if n<1000 or 2000<=n<2010 or n%1000==0:return num(n)
    return num(a)+(' hundred' if b==0 else ' oh '+num(b) if b<10 else ' '+num(b))
def _norm(t):
    t=t.replace('’',"'").replace('–','—').replace('%',' percent').replace('&',' and ')
    t=re.sub(r'(?<=\d),(?=\d{3})','_',t)
    def f(m):
        s=m.group(0)
        if '_' in s:return num(int(s.replace('_','')))
        n=int(s);return year(n) if 1000<=n<2100 else num(n)
    def dec(m):return num(int(m.group(1)))+' point '+' '.join(ONES[int(c)] for c in m.group(2))
    t=re.sub(r'(\d+)\.(\d+)',dec,t)
    ORD={'1st':'first','2nd':'second','3rd':'third','5th':'fifth','8th':'eighth','9th':'ninth','12th':'twelfth','20th':'twentieth','30th':'thirtieth'}
    def o(m):
        s=m.group(0)
        if s in ORD:return ORD[s]
        n=int(s[:-2])
        if n>20 and n%10:return TENS[n//10]+'-'+ORD.get({1:'1st',2:'2nd',3:'3rd'}.get(n%10,f'{n%10}th'),num(n%10)+'th')
        return num(n)+'th'
    t=re.sub(r'\b\d{1,2}(?:st|nd|rd|th)\b',o,t)
    return re.sub(r'\d[\d_]*',f,t)
def _known(w):return w in G or w in S
def _get(w):
    p=G.get(w);p=S.get(w) if p is None else p
    return p.get('DEFAULT') if isinstance(p,dict) else p
def _stress(p,w):
    if w!=w.lower() and p and 'ˈ' not in p and 'ˌ' not in p and any(c in VOW for c in p):
        i=next(i for i,c in enumerate(p) if c in VOW);return p[:i]+'ˌ'+p[i:]
    return p
def _word(w):
    if _known(w):return _get(w)
    l=w.lower()
    if _known(l):return _get(l)
    if l.endswith("s'") and _known(l[:-1]):return _get(l[:-1])
    for q in((l[:-2],l[:-1]) if l.endswith("'s") else (l[:-1],l[:-2] if l.endswith('es') else '',l[:-3]+'y' if l.endswith('ies') else '')) if l.endswith('s') and not l.endswith('ss') else():
        if len(q)>1 and _known(q):
            p=_get(q);return p+('s' if p[-1] in 'ptkfθ' else 'ɪz' if p[-1] in 'szʃʒʧʤ' else 'z')
    if l.endswith('ed'):
        for q in(l[:-1],l[:-2],l[:-3]):
            if len(q)>2 and _known(q):
                p=_get(q);return p+('t' if p[-1] in 'pkfθʃsʧ' else 'ɪd' if p[-1] in 'td' else 'd')
    if l.endswith('ing'):
        for q in(l[:-3],l[:-3]+'e',l[:-4]):
            if len(q)>2 and _known(q):
                p=_get(q);return p+('ɹ' if p[-1] in 'əː' and q.rstrip('e').endswith('r') else '')+'ɪŋ'
    if l.endswith('ly') and _known(l[:-2]):return _get(l[:-2])+'li'
    return None
def phonemes(text):
    parts=re.split(r'(\[[^\]]+\]\(/[^/]+/\))',text);tok=[]
    for q in parts:
        m=re.match(r'\[([^\]]+)\]\(/([^/]+)/\)',q)
        if m:tok.append(('ipa',m.group(2)));continue
        for x in re.findall(r"[A-Za-zÀ-ÿ]+(?:'[A-Za-z]+)*'?|[;:,.!?—…\"()“”]|-|\s+",_norm(q)):
            tok.append(('w' if x[0].isalpha() else 'sp' if x.isspace() else 'p',x))
    out=[];bad=[]
    for i,(k,x) in enumerate(tok):
        if k=='ipa':out.append(x);continue
        if k=='sp':out.append(' ');continue
        if k=='p':
            if x=='-':continue
            out.append(x);continue
        l=x.lower();nx=next((b for a,b in tok[i+1:] if a in('w','ipa')),'');end=next((b for a,b in tok[i+1:] if a!='sp'),'.') in '.,;:!?—…'
        np_=nx if any(c in 'ˈˌː' for c in nx) else (_word(nx) or '');v=bool(np_) and np_.lstrip('ˈˌ')[:1] in VOW
        hy=i>1 and tok[i-1]==('p','-')
        if l=='a':p='ɐ'
        elif l=='an':p='ɐn'
        elif l=='the':p='ði' if v else 'ðə'
        elif l=='to':p='tˈuː' if end else 'tʊ' if v else 'tə'
        elif l=='in':p='ˈɪn' if end else 'ɪn'
        elif x=='I':p='ˌI'
        elif l=='from' and not end:p='fɹəm'
        elif x.isupper() and len(x)>1 and not _known(l):
            q=[_get(c) for c in x];p=''.join(q).replace('ˈ','ˌ');j=p.rfind('ˌ');p=p[:j]+'ˈ'+p[j+1:]
        else:
            p=_word(x)
            if p is None:bad.append(x);p=''
            else:p=_stress(p,x)
            if hy:p=p.replace('ˈ','ˌ')
        out.append(p)
    return re.sub(r'\s+',' ',''.join(out)).strip(),bad
_s=None
def available():return os.path.exists(D+'kokoro-int8.onnx')
def speak(text,speed=1.0,voice='bm_george'):
    global _s
    import onnxruntime as ort
    if _s is None:
        o=ort.SessionOptions();o.log_severity_level=3;_s=ort.InferenceSession(D+'kokoro-int8.onnx',o,providers=['CPUExecutionProvider'])
    ps,bad=phonemes(text)
    if bad:raise SystemExit(f'Unknown words {bad} in: {text!r}. Write each one as [word](/ipa/) in script.json.')
    ids=[V[c] for c in ps if c in V][:509];st=np.fromfile(D+voice+'.bin',np.float32).reshape(-1,256)
    w=_s.run(None,{'input_ids':np.array([[0]+ids+[0]],np.int64),'style':st[len(ids)][None],'speed':np.array([speed],np.float32)})[0].ravel()
    e=np.abs(w);k=np.where(np.convolve(e,np.ones(240)/240,'same')>max(.003,e.max()*.012))[0]
    w=w[max(0,k[0]-480):k[-1]+1200].copy();f=240;w[:f]*=np.linspace(0,1,f);w[-f:]*=np.linspace(1,0,f);return w
if __name__=='__main__':
    import sys;print(phonemes(' '.join(sys.argv[1:])))
