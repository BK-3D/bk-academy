"""Records the lessons. python tools/record.py VOICE OUTDIR [shard/shards] [page ...]
Reads tools/parts.json (made by tools/export.cjs). Needs k.onnx and voices.bin
(Kokoro, github.com/thewh1teagle/kokoro-onnx) in the current folder. An order.json list there sets what is recorded first."""
import json,os,subprocess,sys,tempfile
import numpy as np,onnxruntime as ort,soundfile as sf
from kokoro_onnx import Kokoro
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import say
def h(t):
    x=0x811c9dc5
    b=t.encode('utf-16-le')
    for i in range(0,len(b),2): x=((x^(b[i]|b[i+1]<<8))*0x01000193)&0xffffffff
    s=''
    while x: x,d=divmod(x,36);s='0123456789abcdefghijklmnopqrstuvwxyz'[d]+s
    return s or '0'
def main():
    voice,out=sys.argv[1:3];rest=sys.argv[3:];i,n=0,1
    if rest and '/' in rest[0]: i,n=map(int,rest.pop(0).split('/'))
    parts=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'parts.json')))
    pages=rest or (json.load(open('order.json')) if os.path.exists('order.json') else list(parts))[i::n]
    o=ort.SessionOptions();o.intra_op_num_threads=int(os.environ.get('THREADS','0'))
    k=Kokoro.from_session(ort.InferenceSession('k.onnx',o,providers=['CPUExecutionProvider']),'voices.bin')
    os.makedirs(out,exist_ok=True)
    made={}
    for p in pages:
        spoken=[say.phon(t,voice[0]=='b') for t in parts[p]];tag=h('1'+voice+'|'.join(spoken));f=f'{p}.{tag}.mp3'
        if os.path.exists(os.path.join(out,p+'.json')) and json.load(open(os.path.join(out,p+'.json')))['f']=='audio/'+f: continue
        audio=[];cues=[];at=0
        for t,ph in zip(parts[p],spoken):
            x,sr=made.get(ph) or k.create(ph,voice=voice,speed=1.0,is_phonemes=True)
            if len(ph)<60: made[ph]=x,sr
            cues.append([round(at/sr,2),h(t)])
            gap=np.zeros(int(sr*(.55 if t[-1:] in '.?!' else .4)),'float32');audio+=[x,gap];at+=len(x)+len(gap)
        x=np.concatenate(audio);loud=np.sqrt(np.mean(x[np.abs(x)>.01]**2));x=np.clip(x*(.1/loud),-.97,.97)
        with tempfile.NamedTemporaryFile(suffix='.wav') as w:
            sf.write(w.name,x,sr);subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w.name,'-ac','1','-b:a','32k',os.path.join(out,f)],check=True)
        json.dump({'f':'audio/'+f,'b':os.path.getsize(os.path.join(out,f)),'d':round(at/sr,1),'c':cues},open(os.path.join(out,p+'.json'),'w'),separators=(',',':'));print(p,round(at/sr),flush=True)
main()
