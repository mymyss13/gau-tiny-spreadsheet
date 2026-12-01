import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',D0=Date.UTC(1899,11,30),NR=/^([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/;
const E=e=>({e}),VE=E('#VALUE!'),DE=E('#DIV/0!'),NE=E('#NUM!'),NA=E('#N/A'),RE=E('#REF!'),NM=E('#NAME?'),CI=E('#CIRC!');
const isE=v=>v&&v.e,cid=(r,c)=>(r-1)*26+c-1,rc=i=>[i/26+1|0,i%26+1],ck=v=>{if(!isFinite(v))throw NE;return v;};
let C,F,V,Y,T,Q,RF;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,df=v=>typeof v=='number'?0:typeof v=='string'?'':false;
function num(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;if(typeof v=='string'){const m=NR.exec(v.trim());if(m)return m[2]?+m[1]/100:+m[1];}throw VE;}
function txt(v){if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='number')return String(Number(v.toPrecision(15)));if(typeof v!='string')throw VE;return v;}
function boo(v){if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;if(typeof v=='string'){const u=v.toUpperCase();if(u=='TRUE'||u=='FALSE')return u=='TRUE';}throw VE;}
function cp(a,b){if(a===null&&b===null)return 0;if(a===null)a=df(b);if(b===null)b=df(a);const x=rk(a),y=rk(b);if(x!=y)return x-y;if(x==0)return a<b?-1:a>b?1:0;if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}return(a?1:0)-(b?1:0);}
function evv(n){const v=ev(n);if(isE(v))throw v;return v;}
const gi=n=>Math.trunc(num(evv(n))),gn=n=>num(evv(n)),gt=n=>txt(evv(n)),gb=n=>boo(evv(n));
function tok(s){const t=[],R=/\s+|(\d+(?:\.\d+)?|\.\d+)|"((?:""|[^"])*)"|(\$?)([A-Za-z])(\$?)(\d+)|([A-Za-z]+)|(<=|>=|<>|[=<>+\-*/^%&(),:])/g;let m;while(m=R.exec(s)){if(m[1]!==undefined)t.push([0,+m[1]]);else if(m[2]!==undefined)t.push([1,m[2].replace(/""/g,'"')]);else if(m[4]!==undefined)t.push([3,(+m[6]-1)*26+(m[4].charCodeAt(0)&31)-1]);else if(m[7]!==undefined)t.push([2,m[7].toUpperCase()]);else if(m[8]!==undefined)t.push([4,m[8]]);}return t;}
const LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},pk=()=>T[Q]||[4,''];
function pr(mn){let l;const k=pk();if(k[0]==4&&(k[1]=='-'||k[1]=='+')){Q++;l=['u',k[1],pr(6)];}else{l=pm();while(pk()[1]=='%'){Q++;l=['u','%',l];}}for(;;){const q=pk(),lv=LV[q[1]];if(lv===undefined||lv<mn)break;Q++;l=['o',q[1],l,pr(lv+1)];}return l;}
function pm(){const k=T[Q++];if(!k)return['e'];if(k[0]<2)return[k[0]==0?'n':'s',k[1]];if(k[0]==3){if(pk()[1]==':'){Q++;const q=T[Q++],a=rc(k[1]),b=rc(q[1]);return['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}return['r',k[1]];}if(k[0]==2){const w=k[1];if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE'];if(pk()[1]=='('){Q++;const a=[];while(pk()[0]!=4||pk()[1]!=')'){a.push(pr(1));if(pk()[1]==',')Q++;}Q++;return['c',w,...a];}return['N'];}if(k[1]=='('){const e=pr(1);if(pk()[1]==')')Q++;return e;}return['e'];}
function val(id){if(id in V)return V[id];if(!F[id])return V[id]=C[id]??null;if(Y.has(id))return V[id]=CI;let v;try{v=ev(F[id]);}catch(e){v=e?.e?e:VE;}if(Array.isArray(v))v=VE;return V[id]=v;}
function ev(n){const k=n[0];if('nsb'.includes(k))return n[1];if(k=='N'||k=='e')throw k=='N'?NM:VE;if(k=='r')return val(n[1]);if(k=='R')return n;if(k=='u'){const v=evv(n[2]);if(Array.isArray(v))throw VE;if(n[1]=='+')return v;return n[1]=='%'?num(v)/100:-num(v);}if(k=='o'){const o=n[1],a=evv(n[2]),b=evv(n[3]);if(Array.isArray(a)||Array.isArray(b))throw VE;if(o=='&')return txt(a)+txt(b);if(LV[o]==1){const c=cp(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}const x=num(a),y=num(b);if(o=='/'&&y===0)throw DE;if(o=='^'&&x===0){if(y===0)throw NE;if(y<0)throw DE;}return ck(o=='/'?x/y:o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:Math.pow(x,y));}return fn(n);}
function*RC(n){if(n[0]=='r'){yield n[1];return;}for(let r=n[1];r<=n[3];r++)for(let c=n[2];c<=n[4];c++)yield cid(r,c);}
function tab(n){if(n[0]=='r')return[...rc(n[1]),1,1];if(n[0]=='R')return[n[1],n[2],n[3]-n[1]+1,n[4]-n[2]+1];return null;}
function IT(x,fr,fv){if(x[0]=='r'||x[0]=='R'){for(const id of RC(x))fr(val(id));}else fv(ev(x));}
function agg(a,mode){if(!a.length)throw VE;let s=0,c=0,mn=Infinity,mx=-Infinity;const ad=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;};for(const x of a)IT(x,v=>{if(isE(v))throw v;if(typeof v=='number')ad(v);},v=>{if(isE(v))throw v;ad(num(v));});if(mode<2){if(mode&&!c)throw DE;return ck(mode?s/c:s);}return c?mode==2?mn:mx:0;}
function cnt(a){if(!a.length)throw VE;let c=0;for(const x of a)IT(x,v=>{typeof v=='number'&&c++;},v=>{if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.test(v.trim()))c++;});return c;}
function cnc(a){if(!a.length)throw VE;let o='';const f=v=>{if(isE(v))throw v;o+=txt(v);};for(const x of a)IT(x,f,f);return o;}
function look(v,t,ty,fc){let last=-1,p=-1;for(let r=t[0];r<t[0]+t[2];r++)for(let c=t[1];c<t[1]+t[3];c++){if(fc&&c>t[1])break;p++;const cv=val(cid(r,c));if(cv==null||isE(cv)||typeof cv!=typeof v)continue;const q=cp(cv,v);if(ty==0){if(q==0)return p;}else{if(ty==1?q>0:q<0)return last;last=p;}}return last;}
function lr(a,dir){if(a.length<1||a.length>2)throw VE;const s=gt(a[0]),n=a.length<2?1:gi(a[1]);if(n<0)throw VE;return dir==0?s.slice(0,n):s.slice(-n||s.length);}
function dat(a){if(a.length!=3)throw VE;const y=gi(a[0]),m=gi(a[1]),d=gi(a[2]);if(y<1900||y>9999)throw NE;const s=(Date.UTC(y,m-1,d)-D0)/864e5;if(!(s>=61&&s<=2958465))throw NE;return s;}
function ymd(a,part){if(a.length!=1)throw VE;const f=Math.floor(gn(a[0]));if(!(f>=61&&f<=2958465))throw NE;const d=new Date(D0+f*864e5);return d['getUTC'+['FullYear','Month','Date'][part]]()+(part==1);}
function vt(a){const v=evv(a[0]);if(Array.isArray(v))throw VE;if(v===null)throw NA;const t=tab(a[1]);if(!t)throw VE;return[v,t];}
function vlk(a){if(a.length<3||a.length>4)throw VE;const w=vt(a),v=w[0],t=w[1],col=gi(a[2]),ap=a.length<4||gb(a[3]);if(col<1)throw VE;if(col>t[3])throw RE;const r=look(v,t,ap?1:0,1);if(r<0)throw NA;return val(cid(t[0]+r,t[1]+col-1));}
function idx(a){if(a.length<2||a.length>3)throw VE;const t=tab(a[0]);if(!t)throw VE;let r=gi(a[1]),c=1;if(a.length==2&&t[2]==1&&t[3]>1){c=r;r=1;}else if(a.length==3)c=gi(a[2]);if(r<1||c<1)throw VE;if(r>t[2]||c>t[3])throw RE;return val(cid(t[0]+r-1,t[1]+c-1));}
function mat(a){if(a.length<2||a.length>3)throw VE;const w=vt(a),v=w[0],t=w[1],ty=a.length<3?1:Math.sign(gi(a[2]));if(t[2]>1&&t[3]>1)throw NA;const r=look(v,t,ty,0);return r<0?NA:r+1;}
function iff(a){if(a.length<2||a.length>3)throw VE;return ev(gb(a[0])?a[1]:a[2]===undefined?['b',false]:a[2]);}
const D={SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>agg(a,2),MAX:a=>agg(a,3),COUNT:cnt,VLOOKUP:vlk,INDEX:idx,MATCH:mat,CONCAT:cnc,LEFT:a=>lr(a,0),RIGHT:a=>lr(a,1),DATE:dat,YEAR:a=>ymd(a,0),MONTH:a=>ymd(a,1),DAY:a=>ymd(a,2),IF:iff,LEN:a=>{if(a.length!=1)throw VE;return gt(a[0]).length;}};
function fn(n){const d=D[n[1]];if(d)return d(n.slice(2));throw NM;}
function CY(s){const seen=new Set([s]),st=[],go=n=>{if(!Array.isArray(n))return;if(n[0]=='r'){F[n[1]]!==undefined&&st.push(n[1]);return;}if(n[0]=='R'){for(const id of RC(n))if(F[id]!==undefined)st.push(id);return;}for(let i=1;i<n.length;i++)go(n[i]);};go(F[s]);while(st.length){const x=st.pop();if(x===s)return true;if(!seen.has(x)){seen.add(x);go(F[x]);}}return false;}
function fmt(v){return v===null?'0':isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='number'?String(v):JSON.stringify(v);}
for(const id of readdirSync(I).sort()){
  C=[];F=[];V=[];Y=new Set();RF=[];
  const lines=readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'),forms=[];
  for(const ln of lines){
    if(!ln)continue;
    const[ref,ct]=ln.split('\t'),q=cid(+ref.slice(1),ref.charCodeAt(0)&31);
    if(ct[0]=='='){T=tok(ct.slice(1));Q=0;F[q]=pr(1);forms.push(q);RF[q]=ref;}
    else if(ct[0]=="'")C[q]=ct.slice(1);
    else if(ct=='TRUE'||ct=='FALSE')C[q]=ct=='TRUE';
    else if(/^-?\d+(\.\d+)?$/.test(ct))C[q]=+ct;
    else C[q]=ct;
  }
  for(const f of forms)if(CY(f))Y.add(f);
  let out='';
  for(const f of forms)out+=RF[f]+'\t'+fmt(val(f))+'\n';
  mkdirSync(O+'/'+id,{recursive:true});
  writeFileSync(O+'/'+id+'/values.txt',out);
}
