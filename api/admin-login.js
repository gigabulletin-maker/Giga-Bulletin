const {initializeApp,cert,getApps}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {GoogleAuth}=require('google-auth-library');
const UID='hBPon9HnHAO7wXt3guKXDej74kU2';
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','no-store');
if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
const {email,password}=req.body||{};
if(typeof email!=='string'||email.trim().toLowerCase()!=='gigabulletin@gmail.com'||typeof password!=='string'||password.length>4096)return res.status(401).json({error:'Denied'});
try{
const credentials=JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
const app=getApps()[0]||initializeApp({credential:cert(credentials),databaseURL:process.env.FIREBASE_DATABASE_URL});
const auth=new GoogleAuth({credentials,scopes:['https://www.googleapis.com/auth/cloud-platform']});
const client=await auth.getClient();
const access=await client.getAccessToken();
const upstream=await fetch('https://identitytoolkit.googleapis.com/v1/projects/'+encodeURIComponent(credentials.project_id)+'/accounts:signInWithPassword',{method:'POST',headers:{Authorization:'Bearer '+access.token,'Content-Type':'application/json'},body:JSON.stringify({email:email.trim(),password,returnSecureToken:true})});
if(!upstream.ok)return res.status(upstream.status===429?429:401).json({error:'Denied'});
const data=await upstream.json();
const decoded=await getAuth(app).verifyIdToken(data.idToken,true);
if(decoded.uid!==UID||decoded.email!=='gigabulletin@gmail.com')return res.status(403).json({error:'Denied'});
return res.status(200).json({token:data.idToken});
}catch(e){return res.status(503).json({error:'Authentication unavailable'});}
};