const {test}=require('node:test');const assert=require('node:assert/strict');const {calculate}=require('../src/budget');
const base={days:3,nights:2,people:2,budget:15000,travel:1800,stay:2200,food:500,activities:700,extra:500};
test('example calculation and category scaling',()=>{const r=calculate(base);assert.deepEqual(r.costs,{Travel:3600,Stay:4400,Food:3000,Activities:1400,Other:500});assert.equal(r.total,12900);assert.equal(r.balance,2100);assert.equal(r.perPerson,6450);});
test('over budget',()=>assert.equal(calculate({...base,budget:10000}).balance,-2900));
test('exact budget',()=>assert.equal(calculate({...base,budget:12900}).balance,0));
test('zero budget',()=>assert.equal(calculate({...base,budget:0}).percent,Infinity));
test('free trip',()=>assert.equal(calculate({days:1,nights:0,people:1,budget:0,travel:0,stay:0,food:0,activities:0,extra:0}).percent,0));
test('invalid input',()=>{for(const changes of [{days:0},{people:1.5},{nights:4},{travel:-1},{budget:NaN},{food:Infinity}])assert.throws(()=>calculate({...base,...changes}));});
test('decimal currency',()=>{const r=calculate({days:1,nights:0,people:3,budget:1,travel:.1,stay:0,food:.2,activities:0,extra:0});assert.equal(r.total,.9);assert.equal(r.balance,.1);});
