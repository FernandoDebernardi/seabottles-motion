import numpy as np, re, sys, wave
from scipy.signal import lfilter
SR=48000; DUR=18.0; rng=np.random.default_rng(5); mix=np.zeros((2,int((DUR+2)*SR)))
cu=dict(land=.5,fold=.9,fish1=3.4,write1=8.05,write2=8.8,roll=9.5,flyIn=9.7,inside=10.12,splash=10.75,travel=12.6,arrive=14.0,fish2=16.0)
def biq(x,typ,f,q):
    w=2*np.pi*f/SR; al=np.sin(w)/(2*(10**(q/20) if typ=='lowpass' else q)); c=np.cos(w)
    b=[(1-c)/2,1-c,(1-c)/2] if typ=='lowpass' else [al,0,-al]; return lfilter(np.array(b)/(1+al),[1,-2*c/(1+al),(1-al)/(1+al)],x)
def place(x,t,pan):
    a=(pan+1)*np.pi/4; i=int(t*SR); mix[0,i:i+len(x)]+=x*np.cos(a); mix[1,i:i+len(x)]+=x*np.sin(a)
def noiseHit(t,d,typ,f,q,v,pan=0):
    n=int((d+.05)*SR); tt=np.arange(n)/SR; at=min(.004,d*.3); e=np.where(tt<at,1e-4*(v/1e-4)**(tt/at),v*(1e-4/v)**np.clip((tt-at)/d,0,1)); place(biq(rng.uniform(-1,1,n),typ,f,q)*e,t,pan)
def sweep(a,b,v,f0,f1,pan=0):
    n=int((b-a)*SR); x=rng.uniform(-1,1,n); out=np.zeros(n); B=480
    for k in range(0,n,B): out[k:k+B]=biq(x[max(0,k-B):k+B],'bandpass',f0*(f1/f0)**(k/n),1.1)[-len(x[k:k+B]):]
    place(out*1e-4*(v/1e-4)**(np.arange(n)/n)*np.minimum(1,(n-np.arange(n))/1500),a,pan)
noiseHit(0,.35,'bandpass',900,.9,.14,.3); noiseHit(.2,.18,'bandpass',1100,.9,.12,.3); noiseHit(cu['land'],.12,'lowpass',500,1,.25,.3)
for t in (cu['fish1'],cu['fish1']+.8,cu['fish2'],cu['fish2']+.8): noiseHit(t,.3,'lowpass',1600,.8,.12,-.2)
for i in range(4): noiseHit(cu['write1']+i*.17,.06,'bandpass',4200,2,.12,.2); noiseHit(cu['write2']+i*.16,.06,'bandpass',4200,2,.12,.2)
noiseHit(cu['roll'],.15,'bandpass',2600,3,.12); noiseHit(cu['inside']+.05,.08,'bandpass',700,3,.25); noiseHit(cu['splash'],.45,'lowpass',1400,.8,.22,.1); sweep(cu['travel'],cu['arrive'],.012,400,1800,-.2)
N=int(DUR*SR); m=mix[:,:N]*.8; k=min(10**(-17/20)/np.sqrt((m**2).mean()), .89/np.abs(m).max()); m*=k; print('pico',np.abs(m).max())
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m.T*32767).astype('<i2').tobytes())
