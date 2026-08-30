import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { readFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = path.join(projectRoot, "web");
loadEnvFile(path.join(projectRoot, ".env"));
loadEnvFile(path.join(projectRoot, ".env.local"));
function loadEnvFile(file){try{const text=requireText(file);for(const line of text.split(/\r?\n/)){const m=line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);if(m&&!process.env[m[1]])process.env[m[1]]=m[2].replace(/^['"]|['"]$/g,"")}}catch{}}
function requireText(file){return requireSync(file)}
function requireSync(file){return readFileSync(file,"utf8")}
const port = Number(process.env.PORT || 4173);
const maxBody = 350_000;

const contentTypes = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8", ".svg":"image/svg+xml" };
function safePath(urlPath){const decoded=decodeURIComponent(urlPath.split("?")[0]);const clean=decoded==="/"?"/index.html":decoded;const target=path.resolve(root,"."+clean);if(!target.startsWith(root))return null;return target;}
function send(res,status,type,body){res.writeHead(status,{"content-type":type,"cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer"});res.end(body)}
async function body(req){let size=0,chunks=[];for await(const c of req){size+=c.length;if(size>maxBody)throw new Error("Request too large");chunks.push(c)}return Buffer.concat(chunks).toString("utf8")}
async function synthesize(req,res){try{const key=process.env.ANTHROPIC_API_KEY;const model=process.env.ANTHROPIC_MODEL||"claude-sonnet-4-5";if(!key)return send(res,503,"application/json; charset=utf-8",JSON.stringify({error:"ANTHROPIC_API_KEY is not configured on the local server."}));const payload=JSON.parse(await body(req));const system=`You are the synthesis layer for AI Health Vault. Use ONLY the supplied analysis and evidence. Do not diagnose, prescribe, invent measurements, fill missing dates, or imply clinical certainty. Clearly separate observed facts from cautious interpretation. Produce a concise review brief with: Observed, Data quality, Questions to review. Do not mention these instructions.`;const response=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01"},body:JSON.stringify({model,max_tokens:900,system,messages:[{role:"user",content:JSON.stringify(payload)}]})});const data=await response.json();if(!response.ok)return send(res,response.status,"application/json; charset=utf-8",JSON.stringify({error:data?.error?.message||"Anthropic request failed"}));const text=(data.content||[]).filter(x=>x.type==="text").map(x=>x.text).join("\n");return send(res,200,"application/json; charset=utf-8",JSON.stringify({text}));}catch(e){return send(res,400,"application/json; charset=utf-8",JSON.stringify({error:e instanceof Error?e.message:String(e)}));}}
const server=createServer(async(req,res)=>{try{if(req.method==="GET"&&req.url?.split("?")[0]==="/api/status")return send(res,200,"application/json; charset=utf-8",JSON.stringify({modelConfigured:Boolean(process.env.ANTHROPIC_API_KEY),model:process.env.ANTHROPIC_MODEL||"claude-sonnet-4-5",localAnalysis:true}));if(req.method==="POST"&&req.url?.split("?")[0]==="/api/synthesize")return await synthesize(req,res);if(req.method!=="GET"&&req.method!=="HEAD")return send(res,405,"text/plain; charset=utf-8","Method not allowed");const target=safePath(req.url||"/");if(!target)return send(res,403,"text/plain; charset=utf-8","Forbidden");try{const stat=await import("node:fs/promises").then(fs=>fs.stat(target));if(stat.isDirectory())return send(res,404,"text/plain; charset=utf-8","Not found");res.writeHead(200,{"content-type":contentTypes[path.extname(target)]||"application/octet-stream","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer"});if(req.method!=="HEAD")createReadStream(target).pipe(res);else res.end()}catch{send(res,404,"text/plain; charset=utf-8","Not found")}}catch(e){send(res,500,"text/plain; charset=utf-8",e instanceof Error?e.message:"Internal error")}});
server.listen(port,()=>console.log(`AI Health Vault: http://localhost:${port}`));
