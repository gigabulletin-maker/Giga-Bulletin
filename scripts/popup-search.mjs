// Extract published literal content without executing browser scripts.
const literal="(?:\"(?:\\\\[\\s\\S]|[^\"\\\\])*\"|'(?:\\\\[\\s\\S]|[^'\\\\])*'|`(?:\\\\[\\s\\S]|[^`\\\\])*`)";
function decode(s){if(s[0]==='"')return JSON.parse(s);if(s[0]==='`'&&/(^|[^\\])\$\{/.test(s.slice(1,-1)))throw Error('Interpolated content');return s.slice(1,-1).replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|\r?\n|[\s\S])/g,(_,v)=>{if(v.startsWith('u{'))return String.fromCodePoint(parseInt(v.slice(2,-1),16));if(/^u[0-9a-fA-F]{4}$|^x[0-9a-fA-F]{2}$/.test(v))return String.fromCharCode(parseInt(v.slice(1),16));return ({n:'\n',r:'\r',t:'\t',b:'\b',f:'\f',v:'\v','\n':'','\r\n':''})[v]??v;});}
function workKey(author,title){let h=2166136261;const s=JSON.stringify([author,title]);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16);}
function arrayBody(source,name){const m=source.match(new RegExp('\\b(?:const|let|var)\\s+'+name+'\\s*=\\s*\\[([\\s\\S]*?)\\n\\];'));if(!m)throw Error('Missing literal array '+name);return m[1];}
function parseList(body,pattern){const rows=[];let pos=0;while(pos<body.length){pos+=body.slice(pos).match(/^[\s,]*/)[0].length;if(pos===body.length)break;pattern.lastIndex=pos;const m=pattern.exec(body);if(!m)throw Error('Unsupported content syntax at '+pos+' '+body.slice(pos,pos+70));rows.push(m);pos=pattern.lastIndex;}return rows;}
function journalRows(source,route,issue){
 const arr=String.raw`\[\s*(?:${literal}\s*,?\s*)*\]`,expr=String.raw`${literal}(?:\s*\+\s*${literal})*`;
 const pat=new RegExp(String.raw`I\(\s*(${literal})\s*,\s*(${literal})\s*,\s*(B\s*\+\s*${literal}|${expr}|${arr})(?:\s*,\s*(${literal}))?\s*\)`,'y');
 const entries=parseList(arrayBody(source,'items'),pat),rows=[],keys=new Set();
 for(const m of entries){if(m[3].startsWith('[')||/^B\s*\+/.test(m[3]))continue;const title=decode(m[1]),author=decode(m[2]),text=[...m[3].matchAll(new RegExp(literal,'g'))].map(x=>decode(x[0])).join('');if(/^(?:https?:|\/(?!\/))/.test(text))continue;const category=route==='/pab-giga/'&&m[4]?decode(m[4]):title==='চিঠি'?'চিঠি':'কবিতা';const key=workKey(author,title);if(keys.has(key))throw Error('Duplicate work key: '+author+' / '+title);keys.add(key);rows.push({url:route+'#giga-work='+key,title:title+' — '+author,description:author+' · '+category+' · '+issue,headings:author+' '+title,author,kind:'popup',text:text.replace(/§[brt]§/g,'')});}return rows;
}
function ashisRows(source){
 const collections=[['street','poems'],['rehab','rehab'],['chew','chew']],rows=[],author='আশীষ সাহা';
 for(const [key,name] of collections){const titleMatch=source.match(new RegExp('\\b'+key+'\\s*:\\s*\\{\\s*t\\s*:\\s*('+literal+')'));if(!titleMatch)throw Error('Missing collection '+key);const title=decode(titleMatch[1]);const poems=parseList(arrayBody(source,name),new RegExp('('+literal+')','y')).map(m=>decode(m[1]));const numbersMatch=source.match(new RegExp('\\b'+key+'\\s*:\\s*\\{[^\\n]*?\\bn\\s*:\\s*\\[([^\\]]*)\\]'));const numbers=numbersMatch?parseList(numbersMatch[1],new RegExp('('+literal+')','y')).map(m=>decode(m[1])):null;if(numbers&&numbers.length!==poems.length)throw Error('Poem numbering mismatch: '+key);const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[Number(d)]);poems.forEach((text,i)=>{const number=numbers?numbers[i]:bn(i+1);rows.push({url:'/the-works-of-ashis-saha/#giga-poem='+key+'-'+(i+1),title:title+' — কবিতা '+number+' — '+author,description:author+' · Ashis Saha · '+title,headings:author+' Ashis Saha '+title+' '+number,author,kind:'popup',text});});}return rows;
}
function flowKey(e){
 if(e.id)return e.id;
 const s=JSON.stringify([e.category,e.author,e.title,e.content,e.imageId,e.beforeImage,e.afterImage]);
 let h=2166136261,g=5381;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),16777619);g=Math.imul(g,33)^s.charCodeAt(i)}
 return 'flow-'+(h>>>0).toString(16)+'-'+(g>>>0).toString(16);
}
export {journalRows,ashisRows,workKey,flowKey};
