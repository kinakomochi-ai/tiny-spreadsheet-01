import{mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as W}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,E={},er=c=>E[c]??={e:c},isE=v=>v?.e!==undefined,isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean',TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,co=s=>[s.charCodeAt(0)-64,+s.slice(1)],fl=Math.floor,mn=Math.min,mx=Math.max;let SG,RC;
function parse(src){SG=[];RC=[];TK.lastIndex=0;let cur=TK.exec(src);const nx=()=>cur=TK.exec(src),op=v=>cur?.[5]===v,bin=(f,os)=>()=>{let a=f();while(cur&&os.includes(cur[5])){const o=cur[5];nx();a=[7,o,a,f()]}return a},prim=()=>{const t=cur;nx();
if(t[1])return[0,+t[1]];
if(t[2])return[0,t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':'),a=co(p);
if(!q){const n=[1,...a];SG.push(n);return n}
const b=co(q),n=[2,mn(a[0],b[0]),mn(a[1],b[1]),mx(a[0],b[0]),mx(a[1],b[1])];RC.push(n);return n}
if(t[4]){const w=t[4].toUpperCase();
if(op('(')){nx();const as=[];if(!op(')')){as.push(cmp());while(op(',')){nx();as.push(cmp())}}nx();return[4,w,as]}
return w=='TRUE'?[0,!0]:w=='FALSE'?[0,!1]:[3,w]}
const e=cmp();nx();return e},un=()=>{if(op('-')||op('+')){const o=cur[5];nx();return[5,o,un()]}return prim()},pct=()=>{let a=un();while(op('%')){nx();a=[5,'%',a]}return a},cmp=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+-'),'&'),'=<=>>=<>');
return cmp()}
const civil=z=>{z+=719468;const e=fl(z/146097),d=z-e*146097,o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),y=d-(365*o+fl(o/4)-fl(o/100)),p=fl((5*y+2)/153),m=p+(p<10?3:-9);return[o+e*400+(m<=2),m,y-fl((153*p+2)/5)+1]},EP=-25569;
function book(text){const DV=er('#DIV/0!'),VL=er('#VALUE!'),RF=er('#REF!'),NM=er('#NAME?'),NA=er('#N/A'),NU=er('#NUM!'),A=new Map,Q=[];
for(const line of text.split('\n'))if(line){const[ref,s]=line.split('\t'),[c,r]=co(ref),x={c,r,ref};
if(s[0]=='='){x.ast=parse(s.slice(1));x.sg=SG;x.rc=RC;Q.push(x)}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
A.set(r*32+c,x)}
for(const f of Q){const out=new Set;for(const s of f.sg){const g=A.get(s[2]*32+s[1]);if(g&&g.ast)out.add(g)}
for(const q of f.rc)for(const g of Q)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])out.add(g);f.deps=out}
const ci=new Set;
for(const f of Q){const seen=new Set,st=[...f.deps];while(st.length){const x=st.pop();if(x===f){ci.add(f);break}if(seen.has(x))continue;seen.add(x);st.push(...x.deps)}}
const cv=(c,r)=>{const x=A.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(ci.has(x))return er('#CIRC!');if(x.v===undefined)x.v=ev(x.ast)??0;return x.v},NRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
N=v=>isN(v)?v:v===null?0:isE(v)?v:isB(v)?+v:(()=>{const m=NRE.exec(v);return m?+m[1]/(m[2]?100:1):VL})(),
X=v=>isS(v)?v:v===null?'':isE(v)?v:isB(v)?v?'TRUE':'FALSE':v===0?'0':String(+v.toPrecision(15)),
B=v=>isB(v)?v:isE(v)?v:v===null?!1:isN(v)?v!==0:/^TRUE$/i.test(v)?!0:/^FALSE$/i.test(v)?!1:VL,
rk=v=>isN(v)?0:isS(v)?1:2,df=(v,o)=>v===null?(isN(o)?0:isS(o)?'':!1):v,
od=(a,b)=>{a=df(a,b);b=df(b,a);const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0},
rt=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null,
cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o},
vs=a=>a.flatMap(a=>{const q=rt(a);return q?cs(q).map(v=>[v,1]):[[ev(a),0]]}),
ns=a=>{const o=[];for(const[v,r]of vs(a)){const w=r?v:N(v);if(isE(w))return w;if(isN(w))o.push(w)}return o},
ag=(a,f)=>{const x=ns(a);return isE(x)?x:f(x)},
lk=a=>{const v=ev(a[0]),q=rt(a[1]);return isE(v)?v:v===null?NA:q?[v,q]:VL},
lu=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0?o===0:t===1?o<=0:o>=0){if(t===0)return k;f=k}else if(t!==0)break}return f},
W=n=>{const v=N(ev(n));return isE(v)?v:Math.trunc(v)},
fn=x=>isFinite(x)?x:NU,
sd=(a,l)=>{const t=X(ev(a[0])),n=a.length==2?W(a[1]):1;return isE(t)?t:isE(n)?n:n<0?VL:l?t.slice(0,n):n==0?'':t.slice(-n)},
pt=(a,k)=>{let n=N(ev(a[0]));return isE(n)?n:(n=fl(n))<61||n>2958465?NU:civil(n+EP)[k]},
AR={IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',LEFT:'12',RIGHT:'12',LEN:'11',DATE:'33',YEAR:'11',MONTH:'11',DAY:'11'},
G={SUM:a=>ag(a,x=>fn(x.reduce((p,c)=>p+c,0))),AVERAGE:a=>ag(a,x=>x.length?fn(x.reduce((p,c)=>p+c,0)/x.length):DV),MIN:a=>ag(a,x=>x.length?mn(...x):0),MAX:a=>ag(a,x=>x.length?mx(...x):0),COUNT:a=>{let n=0;for(const[v,r]of vs(a))if(r)isN(v)&&n++;else if(isN(v)||isB(v)||(isS(v)&&!isE(N(v))))n++;return n},IF:a=>{const c=B(ev(a[0]));return isE(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):!1},VLOOKUP:a=>{const g=lk(a);if(isE(g))return g;const[v,q]=g,col=W(a[2]),ap=a.length==4?B(ev(a[3])):!0,k=lu(v,cs([2,q[1],q[2],q[1],q[4]]),ap?1:0);return isE(col)?col:isE(ap)?ap:col<1?VL:col>q[3]-q[1]+1?RF:k<0?NA:cv(q[1]+col-1,q[2]+k)},INDEX:a=>{const q=rt(a[0]);if(!q)return VL;let row=W(a[1]),col=a.length==3?W(a[2]):1;if(isE(row))return row;if(isE(col))return col;if(a.length!=3&&q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return VL;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return RF;return cv(q[1]+col-1,q[2]+row-1)},MATCH:a=>{const g=lk(a);if(isE(g))return g;const[v,q]=g;let t=a.length==3?W(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return NA;const k=lu(v,cs(q),t);return k<0?NA:k+1},CONCAT:a=>vs(a).reduce((s,[v])=>{const t=X(v);return isE(s)?s:isE(t)?t:s+t},''),LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{const t=X(ev(a[0]));return isE(t)?t:t.length},DATE:a=>{const p=a.map(g=>W(g));for(const x of p)if(isE(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return NU;const ms=y*12+m-1,yy0=fl(ms/12),mm=ms-yy0*12+1,yy=yy0-(mm<=2),e=fl(yy/400),o=yy-e*400,s=e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(mm>2?mm-3:mm+9)+2)/5)+d-1-719468-EP;return s<61||s>2958465?NU:s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k<4)return k==0?n[1]:k==1?cv(n[1],n[2]):k==2?VL:NM;
if(k==5){const v=ev(n[2]),x=N(v);return n[1]=='+'?v:isE(x)?x:n[1]=='%'?x/100:x===0?0:-x}
if(k==4){if(!Object.hasOwn(G,n[1]))return NM;const g=AR[n[1]];return g&&(n[2].length<g[0]||n[2].length>g[1])?VL:G[n[1]](n[2])}
const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op=='&'){const s=X(a),t=X(b);return isE(s)?s:isE(t)?t:s+t}
if('=<=>>=<>'.includes(op)){if(isE(a))return a;if(isE(b))return b;const o=od(a,b);return op=='='?o===0:op=='<>'?o!==0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;
return op=='+'?fn(x+y):op=='-'?fn(x-y):op=='*'?fn(x*y):op=='/'?(y===0?DV:fn(x/y)):x===0&&y===0?NU:x===0&&y<0?DV:isNaN(x**y)?NU:fn(x**y)}
return Q.map(f=>{const v=cv(f.c,f.r);return f.ref+'\t'+(isE(v)?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):v===null?'0':String(v))+'\n'}).join('')}
for(const id of D(I))M(O+'/'+id,{recursive:!0}),W(O+'/'+id+'/values.txt',book(R(I+'/'+id+'/workbook.txt','utf8')))
