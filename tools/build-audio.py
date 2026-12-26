"""Puts finished recordings into the app: python tools/build-audio.py RECORDINGS "Voice name"
Copies the mp3 files to audio/, writes audio/index.json and removes recordings nothing uses."""
import glob,json,os,shutil,sys
src,name=sys.argv[1:3];root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));out=os.path.join(root,'audio');os.makedirs(out,exist_ok=True)
parts=json.load(open(os.path.join(root,'tools/parts.json')));pages={}
for p in parts:
    f=os.path.join(src,p+'.json')
    if os.path.exists(f): pages[p]=json.load(open(f))
keep={os.path.basename(c['f']) for c in pages.values()}|{'index.json','sample.mp3'}
for c in pages.values():
    b=os.path.basename(c['f'])
    if not os.path.exists(os.path.join(out,b)): shutil.copyfile(os.path.join(src,b),os.path.join(out,b))
for f in os.listdir(out):
    if f not in keep: os.remove(os.path.join(out,f))
json.dump({'voice':name,'sample':'audio/sample.mp3','pages':pages},open(os.path.join(out,'index.json'),'w'),separators=(',',':'))
print(len(pages),'of',len(parts),'pages,',round(sum(c['b'] for c in pages.values())/1e6),'MB,',round(sum(c['d'] for c in pages.values())/3600,2),'hours. Missing:',[p for p in parts if p not in pages][:8])
