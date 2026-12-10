const {initializeApp,cert,getApps}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {getDatabase}=require('firebase-admin/database');
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','private, no-store');
if(!['GET','POST'].includes(req.method))return res.status(405).json({error:'Method not allowed'});
const match=/^Bearer (\S+)$/.exec(req.headers.authorization||'');
if(!match)return res.status(401).json({error:'Authentication required'});
let app,decoded;
try{app=getApps()[0]||initializeApp({credential:cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)),databaseURL:process.env.FIREBASE_DATABASE_URL});}catch{return res.status(503).json({error:'Service unavailable'});}
try{decoded=await getAuth(app).verifyIdToken(match[1],true);}catch{return res.status(401).json({error:'Invalid session'});}
if(decoded.uid!=='hBPon9HnHAO7wXt3guKXDej74kU2'||decoded.email!=='gigabulletin@gmail.com')return res.status(403).json({error:'Denied'});
try{const db=getDatabase(app);if(req.method==='POST'){const {id,mode}=req.body||{};if(typeof id!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(id)||!['admin','both'].includes(mode))return res.status(400).json({error:'Invalid request'});const chats=(await db.ref('labChats').orderByChild('userId').equalTo(id).once('value')).val()||{};const entries=Object.entries(chats);if(!entries.length)return res.status(404).json({error:'Record not found'});if(mode==='both'&&entries.some(([,chat])=>chat.syncDelete!==true))return res.status(409).json({error:'Legacy browser history cannot be remotely deleted'});const updates={};for(const [chatId,chat] of entries){updates['labChats/'+chatId]=null;if(mode==='both')updates['labDeleted/'+chatId]={expiresAt:chat.expiresAt};}await db.ref().update(updates);return res.status(200).json({ok:true});}const keys=['analytics','apiPerformance','visitors','labUsers','labChats','usage','usagePages'];const values=await Promise.all(keys.map(k=>(k==='visitors'?db.ref(k):db.ref(k).limitToLast(100)).once('value')));const data=Object.fromEntries(keys.map((k,i)=>[k,values[i].val()]));if(data.labChats)data.labChats=Object.fromEntries(Object.entries(data.labChats).filter(([,v])=>Number(v.expiresAt)>Date.now()));return res.status(200).json(data);}catch{return res.status(503).json({error:'Database unavailable'});}
};