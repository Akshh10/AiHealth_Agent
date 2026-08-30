import { spawn } from 'node:child_process';
import process from 'node:process';

const port = 4174;
const child = spawn(process.execPath, ['scripts/serve-web.mjs'], {env:{...process.env,PORT:String(port)},stdio:'ignore'});
const sleep = ms => new Promise(r=>setTimeout(r,ms));
try {
  let ok=false;
  for(let i=0;i<20;i++){
    try { const r=await fetch(`http://127.0.0.1:${port}/api/status`); if(r.ok){ok=true;break;} } catch {}
    await sleep(100);
  }
  if(!ok) throw new Error('Web server did not become ready');
  for(const path of ['/', '/case-study.html', '/case-studies.html', '/styles.css', '/app.js']){
    const r=await fetch(`http://127.0.0.1:${port}${path}`);
    if(!r.ok) throw new Error(`${path} returned ${r.status}`);
  }
  console.log('Web smoke test passed.');
} finally { child.kill(); }
