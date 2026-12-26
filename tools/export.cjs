// Writes every page the app can read aloud as a list of parts, taken from the app itself.
const {chromium}=require('playwright');const {spawn}=require('child_process');const fs=require('fs');
(async()=>{const s=spawn('python3',['-m','http.server','8160','-d',require('path').dirname(__dirname)],{stdio:'ignore'});await new Promise(r=>setTimeout(r,700));const b=await chromium.launch(),p=await b.newPage();
await p.addInitScript(()=>{Math.random=()=>0.999999;if(!self.SpeechSynthesisUtterance)self.SpeechSynthesisUtterance=class{}});await p.goto('http://localhost:8160/');await p.waitForSelector('.hero');
const o=await p.evaluate(()=>{state=clean({});const out={};const ids=[...[...GUIDE.keys()].map(i=>['guide',i]),...[...LESSON.keys()].map(i=>['lesson',i])];for(const [k,i] of ids){delete asked.lesson;route=[k,i];render();out[k+'-'+i]=lines().map(textOf)}return out});
fs.writeFileSync(__dirname+'/parts.json',JSON.stringify(o));const w=Object.values(o).flat().join(' ').split(/\s+/).length;console.log(Object.keys(o).length,'pages',Object.values(o).flat().length,'parts',w,'words',(w/165/60).toFixed(1),'hours');await b.close();s.kill()})()
