const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calculate } = require('../src/budget');

const dayTrip = {
  days: 1, nights: 0, people: 2, budget: 1000,
  travel: 200, stay: 1500, food: 100, activities: 50, extra: 100
};

test('a day trip incurs no room charge even with a nightly rate', () => {
  const result = calculate(dayTrip);
  assert.equal(result.costs.Stay, 0);
  assert.equal(result.total, 800);
  assert.equal(result.balance, 200);
  assert.equal(result.perPerson, 400);
});

test('adding a third traveller keeps group extras fixed and exceeds the budget', () => {
  const result = calculate({ ...dayTrip, people: 3 });
  assert.equal(result.costs.Other, 100);
  assert.equal(result.total, 1150);
  assert.equal(result.balance, -150);
  assert.ok(Math.abs(result.percent - 115) < 1e-9);
});
