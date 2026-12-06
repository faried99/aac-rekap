import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {assemble,calculate,generate} from './engine.mjs';
const cases=JSON.parse(readFileSync(new URL('./synthetic-fixtures.json',import.meta.url),'utf8'));
let passed=0;const failures=[];
for(const c of cases)for(const seed of [1,42,2026,99999,123456]){try{const p=assemble(c,seed);assert.deepEqual(p,assemble(c,seed));assert.deepEqual(p.data,generate(c,p.seed));assert.equal(p.questions.length,10);assert.equal(new Set(p.questions.map(q=>q.id)).size,10);assert.equal(p.questions.reduce((a,q)=>a+q.weight,0),12.5);for(const [d,n] of [['easy',2],['medium',5],['hard',3]])assert.equal(p.questions.filter(q=>q.difficulty===d).length,n);for(const q of p.questions)assert.equal(q.answer,calculate(p.data[q.computation.table],q.computation));passed++}catch(e){failures.push({case:c.id,seed,error:e.message})}}
assert.throws(()=>calculate([{g:'A'},{g:'B'}],{op:'topCount',group:'g'}));
assert.throws(()=>calculate([],{op:'count'}));
console.log(JSON.stringify({passed,failed:failures.length,failures},null,2));if(failures.length)process.exitCode=1;
