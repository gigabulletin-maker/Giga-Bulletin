/* Normal Lab and temporary reading mode never share chat state. */
const source=new URLSearchParams(location.search).get('read');
if(source===null){
 document.getElementById('entry-area').hidden=false;
 import('./script.js?v=11');
}else{
 import('./reading-mode.js?v=10').catch(()=>{document.getElementById('status').textContent='গিগা ভূতের সংযোগে সমস্যা হচ্ছে। আবার চেষ্টা করো।'});
}