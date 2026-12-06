// Server-only Gemini proxy. No Firebase writes or chat persistence.
const buckets=new Map();
function allowed(ip){const now=Date.now();for(const [k,v] of buckets)if(v.until<=now)buckets.delete(k);if(buckets.size>=10000&&!buckets.has(ip))return false;let b=buckets.get(ip);if(!b){b={until:now+60000,count:0};buckets.set(ip,b);}return ++b.count<=6;}
module.exports=async function handler(req,res){
res.setHeader('Cache-Control','no-store');
if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'POST required.'});}
const host=req.headers.host,origin=req.headers.origin;
if(!origin||origin!=='https://'+host)return res.status(403).json({error:'Same-origin requests only.'});
if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'JSON required.'});
const ip=String(req.headers['x-vercel-forwarded-for']||req.socket?.remoteAddress||'unknown').split(',')[0].trim();
if(!allowed(ip))return res.status(429).json({error:'Too many requests. Wait a minute.'});
let body=req.body;try{if(typeof body==='string')body=JSON.parse(body);}catch{return res.status(400).json({error:'Invalid JSON.'});}
if(!body||typeof body.text!=='string'||!body.text.trim()||body.text.length>8000||!Array.isArray(body.context)||body.context.length>10||JSON.stringify(body).length>55000)return res.status(400).json({error:'Invalid message or context.'});
if(body.context.some(m=>!m||!['user','model'].includes(m.role)||typeof m.text!=='string'||m.text.length>4000))return res.status(400).json({error:'Invalid context.'});
const key=process.env.GEMINI_API_KEY;if(!key)return res.status(503).json({error:'AI service is not configured in this environment.'});
const model=process.env.GEMINI_MODEL||'gemini-2.5-flash';
const contents=[];for(const m of [...body.context,{role:'user',text:body.text.trim()}]){if(!m.text.trim())continue;const last=contents.at(-1);if(last?.role===m.role)last.parts.push({text:m.text});else contents.push({role:m.role,parts:[{text:m.text}]});}
while(contents[0]?.role==='model')contents.shift();
try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({systemInstruction:{parts:[{text:'You are Giga Vut (গিগা ভূত), a mysterious but friendly creative collaborator for Giga Open Lab, a Bengali literary and arts space. Respond in the language of the user, including Bengali. Help with poetry, scripts, experimental prose and creative exploration. Be imaginative, concise when appropriate, and preserve the writer’s voice. Do not claim to access other users or external private data.'}]},contents,generationConfig:{maxOutputTokens:2048,temperature:0.9}}),signal:AbortSignal.timeout(35000)});if(!r.ok)return res.status(r.status===429?429:502).json({error:r.status===429?'AI quota reached. Try later.':'Gemini service unavailable. Try again.'});const data=await r.json();const reply=data.candidates?.[0]?.content?.parts?.filter(p=>!p.thought&&typeof p.text==='string').map(p=>p.text).join('\n').trim();if(!reply)return res.status(502).json({error:'No AI reply returned. Try rephrasing.'});return res.status(200).json({reply:reply.slice(0,12000)});}catch{return res.status(502).json({error:'Unable to reach Gemini. Try again.'});}
};
