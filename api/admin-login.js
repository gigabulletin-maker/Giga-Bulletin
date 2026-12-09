const {initializeApp,cert,getApps}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const UID='hBPon9HnHAO7wXt3guKXDej74kU2';
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','no-store');
if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
const {email,password}=req.body||{};
if(typeof email!=='string'||email.trim().toLowerCase()!=='gigabulletin@gmail.com'||typeof password!=='string'||password.length>4096)return res.status(401).json({error:'Denied'});
try{
const credentials=JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
const app=getApps()[0]||initializeApp({credential:cert(credentials),databaseURL:process.env.FIREBASE_DATABASE_URL});
const upstream=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyBCK-9TK8a7cZbL32lz_TjCgQQQBye63N8',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email.trim(),password,returnSecureToken:true})});
if(!upstream.ok){const result=await upstream.json().catch(()=>({}));const code=String(result.error?.message||'UNKNOWN').split(' : ')[0];console.warn('Firebase sign-in rejected',code.replace(/[^A-Z0-9_]/g,'').slice(0,80));return res.status(upstream.status===429?429:401).json({error:'Denied'});}
const data=await upstream.json();
const decoded=await getAuth(app).verifyIdToken(data.idToken,true);
if(decoded.uid!==UID||decoded.email!=='gigabulletin@gmail.com')return res.status(403).json({error:'Denied'});
return res.status(200).json({token:data.idToken});
}catch(e){console.error('Admin authentication failure',String(e.code||e.name||'UNKNOWN'));return res.status(503).json({error:'Authentication unavailable'});}
};