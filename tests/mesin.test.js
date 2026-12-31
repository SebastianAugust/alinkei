// Jalankan: node --test        (tidak perlu npm install)
const test=require('node:test'), assert=require('node:assert');
const E=require('../js/mesin.js');
const f=x=>E.F(BigInt(x)), mat=A=>A.map(r=>r.map(f)), teks=M=>M.map(r=>r.map(E.str).join(' '));
const sama=(a,b)=>a[0]===b[0]&&a[1]===b[1];

test('SPL solusi tunggal',()=>{
  const s=E.solve(mat([[2,1,-1],[-3,-1,2],[-2,1,2]]),[8,-11,-3].map(f));
  assert.equal(s.type,'one'); assert.deepEqual(s.particular.map(E.str),['2','3','-1']);
  assert.equal(s.steps.length,9); assert.equal(s.steps[3].op,'R₂ ← 2R₂'); assert.equal(s.steps[3].type,'scale');
});
test('SPL 4 persamaan 5 variabel, tak hingga solusi',()=>{
  const s=E.solve(mat([[1,2,0,1,1],[0,1,1,0,2],[1,0,1,1,0],[2,1,0,0,1]]),[6,5,4,3].map(f));
  assert.equal(s.type,'many'); assert.deepEqual(s.free,[4]);
  assert.deepEqual(teks(s.M),['1 0 0 0 0 1/3','0 1 0 0 1 7/3','0 0 1 0 1 8/3','0 0 0 1 -1 1']);
});
test('SPL tanpa solusi menunjuk baris yang mustahil',()=>{
  const s=E.solve(mat([[1,1,1],[2,2,2],[1,-1,0]]),[3,7,1].map(f));
  assert.equal(s.type,'none'); assert.equal(s.bad,2);
});
test('Determinan dan invers',()=>{
  const A=mat([[2,1,-1],[-3,-1,2],[-2,1,2]]);
  assert.equal(E.str(E.determinant(A).det),'-1');
  assert.deepEqual(teks(E.inverse(A).inv),['4 3 -1','-2 -2 1','5 4 -1']);
  const S=mat([[1,2,3],[4,5,6],[7,8,9]]);
  assert.equal(E.str(E.determinant(S).det),'0'); assert.equal(E.inverse(S).inv,null);
});
test('Membaca input',()=>{
  const p=s=>{const v=E.parseNum(s);return v&&E.str(v)};
  assert.deepEqual(['3/4','-2,5','.5','','2/-4','1/0','abc'].map(p),['3/4','-5/2','1/2','0','-1/2',null,null]);
});
test('3000 matriks acak: hasil dan setiap langkah benar',()=>{
  const acak=()=>f(Math.floor(Math.random()*7)-3);
  const perm=n=>n===0?[[[],1]]:perm(n-1).flatMap(([p,s])=>Array.from({length:n},(_,k)=>[[...p.slice(0,k),n-1,...p.slice(k)],(p.length-k)%2?-s:s]));
  const ulang=(M,s)=>{ M=M.map(r=>r.slice());
    if(s.type==='swap') [M[s.row],M[s.from]]=[M[s.from],M[s.row]];
    if(s.type==='scale') M[s.row]=M[s.row].map(v=>E.mul(v,s.k));
    if(s.type==='add') M[s.row]=M[s.row].map((v,j)=>E.add(v,E.mul(s.k,M[s.from][j])));
    return M; };
  const cekLangkah=(M,steps)=>steps.forEach(s=>{ M=ulang(M,s); assert.deepEqual(teks(M),teks(s.M)); });
  for(let t=0;t<3000;t++){
    const m=1+t%4,n=1+(t>>2)%5, A=Array.from({length:m},()=>Array.from({length:n},acak)), b=Array.from({length:m},acak);
    const s=E.solve(A,b); cekLangkah(A.map((r,i)=>[...r,b[i]]),s.steps);
    if(s.type!=='none') A.forEach((r,i)=>assert.ok(sama(r.reduce((q,a,j)=>E.add(q,E.mul(a,s.particular[j])),E.ZERO),b[i])));
    if(m!==n) continue;
    const d=E.determinant(A); cekLangkah(A,d.steps);
    let L=E.ZERO; for(const [p,g] of perm(n)){ let q=f(g); p.forEach((c,i)=>q=E.mul(q,A[i][c])); L=E.add(L,q); }
    assert.ok(sama(d.det,L));
    const inv=E.inverse(A).inv; assert.equal(inv===null,E.isZero(L));
    if(inv) for(let i=0;i<n;i++) for(let j=0;j<n;j++) assert.ok(sama(A[i].reduce((q,a,k)=>E.add(q,E.mul(a,inv[k][j])),E.ZERO),f(i===j?1:0)));
  }
});
