(function(){
'use strict';
/* ===== Mesin hitung: ditulis sendiri, tanpa library ===== */
// Pecahan eksak [pembilang, penyebut] memakai BigInt, sehingga tidak ada galat pembulatan.
function gcd(a,b){ a=a<0n?-a:a; b=b<0n?-b:b; while(b){ [a,b]=[b,a%b]; } return a; }
function F(p,q=1n){ if(q<0n){p=-p;q=-q;} const g=gcd(p,q)||1n; return [p/g,q/g]; }
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const isZero=a=>a[0]===0n;
const ZERO=F(0n), ONE=F(1n);

// Mengubah teks "3", "-2,5", atau "3/4" menjadi pecahan. null jika tidak valid.
function parseNum(text){
  const s=text.trim().replace(/,/g,'.').replace(/\u2212/g,'-');
  if(s==='') return ZERO;
  if(s.length>20) return null;
  const parts=s.split('/');
  if(parts.length>2) return null;
  const dec=t=>{
    const x=t.trim().match(/^([+-]?)(\d*)(?:\.(\d*))?$/);
    if(!x || (x[2]==='' && !x[3])) return null;
    const frac=x[3]||'';
    const num=BigInt((x[2]||'0')+frac);
    return F(x[1]==='-'?-num:num, 10n**BigInt(frac.length));
  };
  const a=dec(parts[0]); if(!a) return null;
  if(parts.length===1) return a;
  const b=dec(parts[1]); if(!b || isZero(b)) return null;
  return div(a,b);
}

const copy=M=>M.map(r=>r.slice());
const sub_=i=>String(i+1).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
const R=i=>'R'+sub_(i);
const neg=a=>[-a[0],a[1]];
// Koefisien di depan nama baris: 1 -> "", -1 -> "−", 2 -> "2", 1/2 -> "(1/2)".
function koef(a){
  if(a[1]!==1n) return a[0]<0n?`(−${str(neg(a))})`:`(${str(a)})`;
  if(a[0]===1n) return '';
  if(a[0]===-1n) return '−';
  return str(a).replace('-','−');
}
/* Setiap langkah: { type, row, from, k, op, M, pv }
   type 'swap'  : baris row bertukar dengan baris from
   type 'scale' : baris row dikali k
   type 'add'   : baris row ditambah k kali baris from
   op = teks siap tampil, M = matriks sesudah langkah, pv = [baris, kolom] pivot.
   Indeks dimulai dari 0. */
const langkahTukar=(i,j,M,pv)=>({type:'swap',row:i,from:j,k:null,op:`${R(i)} ↔ ${R(j)}`,M:copy(M),pv});
const langkahKali=(i,k,M,pv)=>({type:'scale',row:i,from:null,k,op:`${R(i)} ← ${koef(k)}${R(i)}`,M:copy(M),pv});
function langkahTambah(i,k,j,M,pv){
  const minus=k[0]<0n;
  return {type:'add',row:i,from:j,k,op:`${R(i)} ← ${R(i)} ${minus?'−':'+'} ${koef(minus?neg(k):k)}${R(j)}`,M:copy(M),pv};
}

// Eliminasi Gauss-Jordan. cols = banyaknya kolom yang boleh menjadi pivot.
function rref(input, cols=input[0].length){
  const M=copy(input), steps=[], pivots=[];
  let r=0;
  for(let c=0;c<cols && r<M.length;c++){
    let p=r; while(p<M.length && isZero(M[p][c])) p++;
    if(p===M.length) continue;                       // kolom tanpa pivot
    if(p!==r){ [M[p],M[r]]=[M[r],M[p]]; steps.push(langkahTukar(r,p,M,[r,c])); }
    if(!(M[r][c][0]===1n && M[r][c][1]===1n)){
      const k=div(ONE,M[r][c]);
      M[r]=M[r].map(v=>mul(v,k));
      steps.push(langkahKali(r,k,M,[r,c]));
    }
    for(let i=0;i<M.length;i++){
      if(i===r || isZero(M[i][c])) continue;
      const f=M[i][c];
      M[i]=M[i].map((v,j)=>sub(v,mul(f,M[r][j])));
      steps.push(langkahTambah(i,neg(f),r,M,[r,c]));
    }
    pivots.push([r,c]); r++;
  }
  return {M,steps,pivots,rank:pivots.length};
}

// Determinan lewat reduksi ke segitiga atas.
function determinant(input){
  const M=copy(input), n=M.length, steps=[];
  let sign=1n;
  for(let c=0;c<n;c++){
    let p=c; while(p<n && isZero(M[p][c])) p++;
    if(p===n) return {det:ZERO,steps,M,sign,zeroCol:c};
    if(p!==c){ [M[p],M[c]]=[M[c],M[p]]; sign=-sign; steps.push(langkahTukar(c,p,M,[c,c])); }
    for(let i=c+1;i<n;i++){
      if(isZero(M[i][c])) continue;
      const f=div(M[i][c],M[c][c]);
      M[i]=M[i].map((v,j)=>sub(v,mul(f,M[c][j])));
      steps.push(langkahTambah(i,neg(f),c,M,[c,c]));
    }
  }
  let det=F(sign);
  for(let i=0;i<n;i++) det=mul(det,M[i][i]);
  return {det,steps,M,sign,zeroCol:-1};
}

function inverse(A){
  const n=A.length;
  const aug=A.map((row,i)=>row.concat(row.map((_,j)=>i===j?ONE:ZERO)));
  const res=rref(aug,n);
  return {...res, inv: res.rank===n ? res.M.map(r=>r.slice(n)) : null};
}

// SPL A x = b
function solve(A,b){
  const n=A[0].length;
  const res=rref(A.map((r,i)=>r.concat([b[i]])),n);
  const bad=res.M.findIndex((row,i)=>i>=res.rank && !isZero(row[n]));
  if(bad>=0) return {...res,type:'none',bad};
  const pivotCols=res.pivots.map(p=>p[1]);
  const free=[...Array(n).keys()].filter(j=>!pivotCols.includes(j));
  const particular=Array(n).fill(ZERO);
  res.pivots.forEach(([r,c])=>particular[c]=res.M[r][n]);
  return {...res,type:free.length?'many':'one',free,particular};
}

const str=a=>a[1]===1n?String(a[0]):a[0]+'/'+a[1];

/* Dipakai js/app.js lewat window.Mesin, dan tests/ lewat require(). */
const Mesin={F,add,sub,mul,div,isZero,ZERO,ONE,parseNum,str,rref,determinant,inverse,solve};
if(typeof module!=='undefined') module.exports=Mesin; else window.Mesin=Mesin;
})();
