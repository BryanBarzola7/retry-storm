const test=require('node:test'),assert=require('node:assert/strict');
const {simulate}=require('./model');
test('no service until recovery and buffer stays bounded',()=>{
  const r=simulate({clients:120,capacity:8,buffer:24,timeout:12});
  assert.equal(r.samples[29].completed,0);
  assert.ok(r.samples.every(s=>s.queued<=24));
  assert.ok(r.completed<=120);
});
test('deterministic jitter and no double-counting',()=>{
  const input={clients:120,capacity:8,buffer:24,timeout:12,jitter:true};
  const r=simulate(input);assert.deepEqual(r,simulate(input));assert.ok(r.completed<=120);
});
test('one client completes without retries if timeout exceeds incident',()=>{
  const r=simulate({clients:1,capacity:1,buffer:1,timeout:80});
  assert.equal(r.completed,1);assert.equal(r.retries,0);
});
