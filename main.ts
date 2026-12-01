// GAU tiny spreadsheet: complete evaluator for make.fun's formula subset (SPEC.md).
// Local run: MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',ER='#VALUE!',NR=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/;
const E=e=>({e}),isE=v=>v&&v.e,cid=(r,c)=>(r-1)*26+c-1,rc=i=>[i/26+1|0,i%26+1],ck=v=>isFinite(v)?v:E('#NUM!');
let C,F,V,P,Y,S,T,Q;
function num(v){if(isE(v))return v;if(typeof v=='number')return v;if(v===true)return 1;if(v===false)return 0;if(v===null)return 0;if(typeof v=='string'){const m=NR.exec(v.trim());if(m){let x=+m[1];if(m[2])x/=100;return x;}}return E(ER);}
function txt(v){if(isE(v))return v;if(Array.isArray(v))return E(ER);if(v===null)return'';if(v===true)return'TRUE';if(v===false)return'FALSE';if(typeof v=='number')return String(Number(v.toPrecision(15)));return v;}
function boo(v){if(isE(v))return v;if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;if(typeof v=='string'){const u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;}return E(ER);}
function itr(v){const n=num(v);return isE(n)?n:Math.trunc(n);}
function gi(n){const v=ev(n);if(isE(v))return v;if(Array.isArray(v))return E(ER);return itr(v);}
function cp(a,b){if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=typeof a=='number'?0:typeof a=='string'?1:2,y=typeof b=='number'?0:typeof b=='string'?1:2;if(x!=y)return x-y;if(x==0)return a<b?-1:a>b?1:0;if(x==1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0;}return(a?1:0)-(b?1:0);}
function tok(s){const t=[],R=/\s+|(\d+(?:\.\d*)?|\.\d+)|"((?:""|[^"])*)"|(\$?[A-Za-z]\$?\d+)|([A-Za-z]+)|(<=|>=|<>|[=<>+\-*/^%&(),:])/g;let m;while(m=R.exec(s)){if(m[1]!==undefined)t.push([0,+m[1]]);else if(m[2]!==undefined)t.push([1,m[2].replace(/""/g,'"')]);else if(m[3]!==undefined){const q=m[3].replace(/\$/g,'');t.push([3,(+q.slice(1)-1)*26+q.toUpperCase().charCodeAt(0)-65]);}else if(m[4]!==undefined)t.push([2,m[4].toUpperCase()]);else if(m[5]!==undefined)t.push([4,m[5]]);}return t;}
const LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},pk=()=>T[Q];
function pr(mn){let l=un();for(;;){const k=pk();if(!k||k[0]!=4)break;const lv=LV[k[1]];if(lv===undefined||lv<mn)break;Q++;l=['o',k[1],l,pr(lv+1)];}return l;}
function un(){const k=pk();if(k&&k[0]==4&&(k[1]=='-'||k[1]=='+')){Q++;return['u',k[1],un()];}let e=pm();while(pk()&&pk()[0]==4&&pk()[1]=='%'){Q++;e=['u','%',e];}return e;}
function pm(){const k=T[Q++];if(!k)return['e'];if(k[0]<2)return[k[0]==0?'n':'s',k[1]];if(k[0]==3){if(pk()&&pk()[1]==':'){Q++;const q=T[Q++];if(q&&q[0]==3){const a=rc(k[1]),b=rc(q[1]);return['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}}return['r',k[1]];}if(k[0]==2){const w=k[1];if(w=='TRUE')return['b',true];if(w=='FALSE')return['b',false];if(pk()&&pk()[1]=='('){Q++;const a=[];if(!(pk()&&pk()[1]==')'))for(;;){a.push(pr(1));if(pk()&&pk()[1]==','){Q++;continue;}break;}if(pk()&&pk()[1]==')')Q++;return['c',w,...a];}return['N'];}if(k[1]=='('){const e=pr(1);if(pk()&&pk()[1]==')')Q++;return e;}return['e'];}
function val(id){if(id in V)return V[id];if(F[id]===undefined)return V[id]=C[id]===undefined?null:C[id];if(Y[id])return V[id]=E('#CIRC!');if(P[id])return E('#CIRC!');P[id]=1;let v=ev(F[id]);P[id]=0;if(Array.isArray(v))v=E(ER);return V[id]=v;}
function ev(n){const k=n[0];if(k=='n'||k=='s'||k=='b')return n[1];if(k=='N')return E('#NAME?');if(k=='e')return E(ER);if(k=='r')return val(n[1]);if(k=='R')return n;if(k=='u'){const v=ev(n[2]);if(isE(v))return v;if(Array.isArray(v))return E(ER);if(n[1]=='+')return v;const x=num(v);if(isE(x))return x;return n[1]=='%'?x/100:-x;}if(k=='o'){const o=n[1],a=ev(n[2]);if(isE(a))return a;const b=ev(n[3]);if(isE(b))return b;if(Array.isArray(a)||Array.isArray(b))return E(ER);if(o=='&')return txt(a)+txt(b);if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){const c=cp(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}const x=num(a);if(isE(x))return x;const y=num(b);if(isE(y))return y;if(o=='+')return ck(x+y);if(o=='-')return ck(x-y);if(o=='*')return ck(x*y);if(o=='/'){if(y===0)return E('#DIV/0!');return ck(x/y);}if(x===0&&y===0)return E('#NUM!');if(x===0&&y<0)return E('#DIV/0!');return ck(Math.pow(x,y));}return fn(n);}
function refCells(n){if(n[0]=='r')return[n[1]];if(n[0]=='R'){const o=[];for(let r=n[1];r<=n[3];r++)for(let c=n[2];c<=n[4];c++)o.push(cid(r,c));return o;}return null;}
function tab(n){if(n[0]=='r'){const a=rc(n[1]);return[a[0],a[1],1,1];}if(n[0]=='R')return[n[1],n[2],n[3]-n[1]+1,n[4]-n[2]+1];return null;}
function agg(a,mode){if(!a.length)return E(ER);let s=0,c=0,mn=Infinity,mx=-Infinity;for(const x of a){const r=refCells(x);if(r){for(const id of r){const v=val(id);if(isE(v))return v;if(typeof v=='number'){s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;}}}else{const v=ev(x);if(isE(v))return v;if(Array.isArray(v))return E(ER);const q=num(v);if(isE(q))return q;s+=q;c++;if(q<mn)mn=q;if(q>mx)mx=q;}}if(mode==0)return ck(s);if(mode==1){if(!c)return E('#DIV/0!');return ck(s/c);}return c?mode==2?mn:mx:0;}
function cnt(a){if(!a.length)return E(ER);let c=0;for(const x of a){const r=refCells(x);if(r){for(const id of r)if(typeof val(id)=='number')c++;}else{const v=ev(x);if(isE(v)||Array.isArray(v))continue;if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'&&!isE(num(v)))c++;}}return c;}
function look(v,ids,ty){let last=-1;for(let i=0;i<ids.length;i++){const cv=val(ids[i]);if(cv===null||isE(cv))continue;if(typeof cv!=typeof v)continue;const q=cp(cv,v);if(ty==0){if(q==0)return i;}else if(ty==1){if(q>0)return last;last=i;}else{if(q<0)return last;last=i;}}return last;}
function cnc(a){if(!a.length)return E(ER);let o='';for(const x of a){const r=refCells(x);if(r){for(const id of r){const v=val(id);if(isE(v))return v;o+=txt(v);}}else{const v=ev(x);if(isE(v))return v;if(Array.isArray(v))return E(ER);o+=txt(v);}}return o;}
function lr(a,dir){if(a.length<1||a.length>2)return E(ER);const v=ev(a[0]);if(isE(v))return v;if(Array.isArray(v))return E(ER);const s=txt(v);let n=1;if(a.length==2){n=gi(a[1]);if(isE(n))return n;}if(n<0)return E(ER);return dir==0?s.slice(0,n):n>=s.length?s:s.slice(s.length-n);}
function dat(a){if(a.length!=3)return E(ER);const y=gi(a[0]);if(isE(y))return y;const m=gi(a[1]);if(isE(m))return m;const d=gi(a[2]);if(isE(d))return d;if(y<1900||y>9999)return E('#NUM!');const s=(Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5;if(!(s>=61&&s<=2958465))return E('#NUM!');return s;}
function ymd(a,part){if(a.length!=1)return E(ER);const v=ev(a[0]);if(isE(v))return v;if(Array.isArray(v))return E(ER);const n=num(v);if(isE(n))return n;const f=Math.floor(n);if(!(f>=61&&f<=2958465))return E('#NUM!');const dt=new Date(Date.UTC(1899,11,30)+f*864e5);return part==0?dt.getUTCFullYear():part==1?dt.getUTCMonth()+1:dt.getUTCDate();}
function vlk(a){if(a.length<3||a.length>4)return E(ER);const v=ev(a[0]);if(isE(v))return v;if(Array.isArray(v))return E(ER);if(v===null)return E('#N/A');const t=tab(a[1]);if(!t)return E(ER);const col=gi(a[2]);if(isE(col))return col;let ap=true;if(a.length==4){const av=ev(a[3]);if(isE(av))return av;if(Array.isArray(av))return E(ER);ap=boo(av);if(isE(ap))return ap;}if(col<1)return E(ER);if(col>t[3])return E('#REF!');const ids=[];for(let r=0;r<t[2];r++)ids.push(cid(t[0]+r,t[1]));const r=look(v,ids,ap?1:0);if(r<0)return E('#N/A');return val(cid(t[0]+r,t[1]+col-1));}
function idx(a){if(a.length<2||a.length>3)return E(ER);const t=tab(a[0]);if(!t)return E(ER);let r=1,c=1;if(a.length==2){if(t[2]==1&&t[3]>1){c=gi(a[1]);if(isE(c))return c;}else{r=gi(a[1]);if(isE(r))return r;}}else{r=gi(a[1]);if(isE(r))return r;c=gi(a[2]);if(isE(c))return c;}if(r<1||c<1)return E(ER);if(r>t[2]||c>t[3])return E('#REF!');return val(cid(t[0]+r-1,t[1]+c-1));}
function mat(a){if(a.length<2||a.length>3)return E(ER);const v=ev(a[0]);if(isE(v))return v;if(Array.isArray(v))return E(ER);if(v===null)return E('#N/A');const t=tab(a[1]);if(!t)return E(ER);let ty=1;if(a.length==3){const n=gi(a[2]);if(isE(n))return n;ty=n>0?1:n<0?-1:0;}if(t[2]>1&&t[3]>1)return E('#N/A');const ids=[];for(let r=t[0];r<t[0]+t[2];r++)for(let c=t[1];c<t[1]+t[3];c++)ids.push(cid(r,c));const r=look(v,ids,ty);return r<0?E('#N/A'):r+1;}
function fn(n){const f=n[1],a=n.slice(2);switch(f){case 'SUM':return agg(a,0);case 'AVERAGE':return agg(a,1);case 'MIN':return agg(a,2);case 'MAX':return agg(a,3);case 'COUNT':return cnt(a);case 'IF':{if(a.length<2||a.length>3)return E(ER);const c=ev(a[0]);if(isE(c))return c;if(Array.isArray(c))return E(ER);const b=boo(c);if(isE(b))return b;return ev(b?a[1]:a[2]===undefined?['b',false]:a[2]);}case 'VLOOKUP':return vlk(a);case 'INDEX':return idx(a);case 'MATCH':return mat(a);case 'CONCAT':return cnc(a);case 'LEFT':return lr(a,0);case 'RIGHT':return lr(a,1);case 'LEN':{if(a.length!=1)return E(ER);const v=ev(a[0]);if(isE(v))return v;if(Array.isArray(v))return E(ER);return txt(v).length;}case 'DATE':return dat(a);case 'YEAR':return ymd(a,0);case 'MONTH':return ymd(a,1);case 'DAY':return ymd(a,2);}return E('#NAME?');}
function collect(n,out){if(!Array.isArray(n))return;if(n[0]=='r'){if(F[n[1]]!==undefined)out.push(n[1]);return;}if(n[0]=='R'){for(let r=n[1];r<=n[3];r++)for(let c=n[2];c<=n[4];c++){const id=cid(r,c);if(F[id]!==undefined)out.push(id);}return;}for(let i=1;i<n.length;i++)collect(n[i],out);}
function onCyc(s){const seen=new Set([s]),st=[...(S[s]||[])];while(st.length){const x=st.pop();if(x===s)return true;if(!seen.has(x)){seen.add(x);for(const y of S[x]||[])st.push(y);}}return false;}
function fmt(v){if(v===null)return'0';if(isE(v))return v.e;if(v===true)return'TRUE';if(v===false)return'FALSE';if(typeof v=='number')return String(v);return JSON.stringify(v);}
for(const id of readdirSync(I).sort()){
  C=[];F=[];V=[];P=[];Y=[];S=[];
  const lines=readFileSync(join(I,id,'workbook.txt'),'utf8').split('\n'),forms=[];
  for(const ln of lines){
    if(!ln)continue;
    const tb=ln.indexOf('\t'),ref=ln.slice(0,tb),ct=ln.slice(tb+1);
    let row=0;for(let i=1;i<ref.length;i++)row=row*10+(ref.charCodeAt(i)-48);
    const q=cid(row,ref.charCodeAt(0)-64);
    if(ct[0]=='='){T=tok(ct.slice(1));Q=0;F[q]=pr(1);forms.push(q);}
    else if(ct[0]=="'")C[q]=ct.slice(1);
    else if(ct=='TRUE')C[q]=true;
    else if(ct=='FALSE')C[q]=false;
    else if(/^-?\d+(\.\d+)?$/.test(ct))C[q]=+ct;
    else C[q]=ct;
  }
  for(const f of forms){const s=[];collect(F[f],s);S[f]=s;}
  for(const f of forms)Y[f]=onCyc(f);
  let out='';
  for(const f of forms)out+=String.fromCharCode(65+f%26)+(Math.floor(f/26)+1)+'\t'+fmt(val(f))+'\n';
  mkdirSync(join(O,id),{recursive:true});
  writeFileSync(join(O,id,'values.txt'),out);
}
