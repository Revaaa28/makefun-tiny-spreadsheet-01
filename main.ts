import fs from'node:fs'
const E=t=>({e:t}),I=v=>v?.e!==undefined,mf=Math.floor,V0='#VALUE!',NA='#N/A',NM='#NUM!',DV='#DIV/0!',RF='#REF!',CI='#CIRC!',NP='#NAME?',TU='TRUE',FL='FALSE'
const Tn=v=>typeof v=='number',Ts=v=>typeof v=='string',Tb=v=>typeof v=='boolean'
const F=(y,m,d)=>{let D=new Date(0);D.setUTCFullYear(y,m-1,d);return D.getTime()/864e5}
const G=z=>{let D=new Date(z*864e5);return[D.getUTCFullYear(),D.getUTCMonth()+1,D.getUTCDate()]}
const N=v=>Tn(v)?v:v==null?0:I(v)?v:Tb(v)?v?1:0:(()=>{let m=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?+m[1]/(m[4]?100:1):E(V0)})()
const T=v=>Ts(v)?v:v==null?'':I(v)?v:Tb(v)?v?TU:FL:''+ +v.toPrecision(15)
const O=v=>Tb(v)?v:I(v)?v:v==null?false:Tn(v)?v!==0:(v=v.toUpperCase())==TU?true:v==FL?false:E(V0)
const R=v=>Tn(v)?0:Ts(v)?1:2
const Q=(a,b)=>{if(a==null)a=b==null?0:Tn(b)?0:Ts(b)?'':false;if(b==null)b=Tn(a)?0:Ts(a)?'':false;let c=R(a)-R(b);if(c)return c>0?1:-1;if(Ts(a)){let e=a.toLowerCase(),f=b.toLowerCase();return(e>f)-(e<f)}return(a>b)-(a<b)}
const S=(a,b)=>a!=null&&b!=null&&!I(a)&&!I(b)&&R(a)==R(b)
const Z=x=>Number.isFinite(x)?x:E(NM)
const W=v=>I(v)?v:Math.trunc(v)
let M,s,j,SA,SB
const L=(c,r)=>{let x=M.get(r*32+c);if(!x)return null;if(!x[0])return x[1];if(x[2])return E(CI);if(x[1]!==undefined)return x[1];let v=X(x[0]);return x[1]=v===null?0:v}
const R2=n=>n[0]>0&&n[0]<3?n.slice(1):null
const C2=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(L(c,r));return o}
const V2=(v,l,t)=>{if(t==0)return l.findIndex(x=>S(x,v)&&!Q(x,v));let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(!S(x,v))continue;let o=Q(x,v);if(o*t<=0)f=k;else break}return f}
const A=a=>{let o=a.flatMap(n=>{let q=R2(n);return q?C2(q):[N(X(n))]});let e=o.find(I);return e||o.filter(Tn)}
const AG=(a,f)=>{let x=A(a);return I(x)?x:f(x)}
const J=x=>W(N(X(x)))
const PR=(a,l,h)=>{if(a.length<l||a.length>h)return E(V0);let v=X(a[0]);if(I(v))return v;if(v==null)return E(NA);let q=R2(a[1]);if(!q)return E(V0);return[v,q]}
const LR=(a,l)=>{if(a.length<1||a.length>2)return E(V0);let t=T(X(a[0]));if(I(t))return t;let n=a.length==2?J(a[1]):1;if(I(n))return n;if(n<0)return E(V0);return l?t.slice(0,n):n==0?'':t.slice(-n)}
const PD=(a,k)=>{if(a.length!=1)return E(V0);let n=N(X(a[0]));if(I(n))return n;n=mf(n);return n<61||n>2958465?E(NM):G(n-25569)[k]}
const FN={
SUM:a=>AG(a,x=>{let t=0;for(let v of x)t+=v;return Z(t)}),
AVERAGE:a=>AG(a,x=>{if(!x.length)return E(DV);let t=0;for(let v of x)t+=v;return Z(t/x.length)}),
MIN:a=>AG(a,x=>{let m=x.length?x[0]:0;for(let v of x)if(v<m)m=v;return m}),
MAX:a=>AG(a,x=>{let m=x.length?x[0]:0;for(let v of x)if(v>m)m=v;return m}),
COUNT:a=>a.reduce((n,x)=>{let q=R2(x);if(q)return n+C2(q).filter(Tn).length;let v=X(x);return n+(Tn(v)||Tb(v)||Ts(v)&&!I(N(v))?1:0)},0),
IF:a=>{if(a.length<2||a.length>3)return E(V0);let c=O(X(a[0]));if(I(c))return c;return c?X(a[1]):a.length==3?X(a[2]):false},
VLOOKUP:a=>{let z=PR(a,3,4);if(I(z))return z;let v=z[0],q=z[1],c=J(a[2]);if(I(c))return c;let p=a.length==4?O(X(a[3])):true;if(I(p))return p;if(c<1||c>q[2]-q[0]+1)return E(c<1?V0:RF);let k=V2(v,C2([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E(NA):L(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E(V0);let q=R2(a[0]);if(!q)return E(V0);let r=J(a[1]);if(I(r))return r;let c=1;if(a.length==3){c=J(a[2]);if(I(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(r<1||c<1?V0:RF);return L(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{let z=PR(a,2,3);if(I(z))return z;let v=z[0],q=z[1],t=1;if(a.length==3){t=J(a[2]);if(I(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E(NA);let k=V2(v,C2(q),t);return k<0?E(NA):k+1},
CONCAT:a=>{let s=a.flatMap(x=>{let q=R2(x);return q?C2(q):[X(x)]}).map(T);let e=s.find(I);return e||s.join('')},
LEFT:a=>LR(a,1),
RIGHT:a=>LR(a,0),
LEN:a=>{if(a.length!=1)return E(V0);let t=T(X(a[0]));return I(t)?t:t.length},
DATE:a=>{if(a.length!=3)return E(V0);let p=a.map(J);let e=p.find(I);if(e)return e;if(p[0]<1900||p[0]>9999)return E(NM);let n=p[0]*12+p[1]-1,y=mf(n/12),z=F(y,n-y*12+1,1)+p[2]+25568;return z<61||z>2958465?E(NM):z},
YEAR:a=>PD(a,0),
MONTH:a=>PD(a,1),
DAY:a=>PD(a,2)}
const Y2=(o,a,b)=>{let c=o=='&'?T:o>'/'&&o!='^'?0:N,x=c?c(a):a;if(I(x))return x;let y=c?c(b):b;if(I(y))return y;if(!c){let d=Q(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}if(o=='&')return x+y;if(o=='/')return y==0?E(DV):Z(x/y);if(o=='^'){let p=Math.pow(x,y);return!x&&!y?E(NM):!x&&y<0?E(DV):p!=p?E(NM):Z(p)}return Z(o=='+'?x+y:o=='-'?x-y:x*y)}
const X=n=>{switch(n[0]){case 0:return n[1];case 1:return L(n[1],n[2]);case 2:case 3:return E(n[0]==2?V0:NP);case 6:{let v=X(n[2]);if(n[1]=='+')return v;let x=N(v);return I(x)?x:-x}case 7:{let x=N(X(n[1]));return I(x)?x:x/100}case 4:{let f=FN[n[1]];return typeof f=='function'?f(n[2]):E(NP)}default:return Y2(n[1],X(n[2]),X(n[3]))}}
const K=()=>{while(s[j]<=' ')j++}
const B=(n,o)=>{let a=n();for(;;){K();let q=o.find(z=>s.startsWith(z,j));if(!q)return a;j+=q.length;a=[5,q,a,n()]}}
const Y=()=>B(V,['<=','>=','<>','=','<','>'])
const V=()=>B(D,['&'])
const D=()=>B(U,['+','-'])
const U=()=>B(w,['*','/'])
const w=()=>B(h,['^'])
const h=()=>{let a=g();for(;;){K();if(s[j]!='%')return a;j++;a=[7,a]}}
const g=()=>{K();let c=s[j];if(c=='-'||c=='+'){j++;return[6,c,g()]}return P()}
const TK=/\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![A-Za-z0-9_.(])|(?!\$?[A-Z]\$?[1-9])[A-Za-z_][A-Za-z0-9_.]*/y
const P=()=>{
K();TK.lastIndex=j;let m=TK.exec(s)
if(!m){if(s[j]=='('){j++;let e=Y();K();if(s[j]==')'){j++;return e}}throw 0}
j+=m[0].length
let w=m[0],c=w[0]
if(c>='0'&&c<='9')return[0,+w]
if(c=='"')return[0,w.slice(1,-1).replaceAll('""','"')]
if(/^\$?[A-Z]\$?[1-9]/.test(w)){let[u,v]=w.split(':').map(q=>(q=q.replaceAll('$',''),[q.charCodeAt(0)-64,+q.slice(1)]));if(!v){SA.push(u[1]*32+u[0]);return[1,u[0],u[1],u[0],u[1]]}let a=Math.min(u[0],v[0]),b=Math.min(u[1],v[1]),d=Math.max(u[0],v[0]),e=Math.max(u[1],v[1]);SB.push([a,b,d,e]);return[2,a,b,d,e]}
let w3=w.toUpperCase();K()
if(s[j]=='('){j++;let g2=[];for(;;){K();if(s[j]==')'){j++;return[4,w3,g2]}if(g2.length){if(s[j]!=',')throw 0;j++}g2.push(Y())}}
if(w3==TU||w3==FL)return[0,w3==TU]
return[3,w3]
}
const PS=t=>{s=t;j=0;SA=[];SB=[];return Y()}
const FV=v=>I(v)?v.e:Tb(v)?v?TU:FL:Ts(v)?JSON.stringify(v):''+v
const II=process.env.MAKEFUN_INPUT_DIR||'/input',OO=process.env.MAKEFUN_OUTPUT_DIR||'/output'
for(let d of fs.readdirSync(II).sort()){
M=new Map()
let ord=[]
for(let l of fs.readFileSync(`${II}/${d}/workbook.txt`,'utf8').split('\n')){
let[nm,ct]=l.split('\t')
if(ct==null)continue
let c=nm.charCodeAt(0)-64,r=+nm.slice(1),k=r*32+c
if(ct[0]=='='){
let n
try{n=PS(ct.slice(1))}catch{n=[0,E(V0)];SA=[];SB=[]}
M.set(k,[n,,0,0,SA,SB])
ord.push([nm,k])
}else M.set(k,[null,ct[0]=="'"?ct.slice(1):ct==TU?true:ct==FL?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct])
}
for(let[,k]of ord){
let x=M.get(k),dp=x[4].filter(g=>M.get(g)?.[0])
for(let q of x[5])for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)if(M.get(r*32+c)?.[0])dp.push(r*32+c)
x[3]=dp
}
for(let[,k]of ord){
let x=M.get(k),st=[k],q=[k],cy=0
while(q.length&&!cy){let g=q.pop();for(let h of M.get(g)[3])if(h==k)cy=1;else if(!st.includes(h)){st.push(h);q.push(h)}}
x[2]=cy
}
let o=''
for(let[nm,k]of ord)o+=nm+'\t'+FV(L(k&31,k>>5))+'\n'
fs.mkdirSync(`${OO}/${d}`,{recursive:true})
fs.writeFileSync(`${OO}/${d}/values.txt`,o)
}
