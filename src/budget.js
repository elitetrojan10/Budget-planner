(function (root) {
  'use strict';
  const money = n => Math.round(n * 100);
  function calculate(input) {
    const { days, nights, people, budget, travel, stay, food, activities, extra } = input;
    if (![days, nights, people].every(Number.isSafeInteger) || days < 1 || people < 1 || nights < 0 || nights > days || days > 365 || people > 100) throw new Error('Enter valid days, nights and travellers.');
    if (![budget, travel, stay, food, activities, extra].every(n => Number.isFinite(n) && n >= 0 && n <= 1e7)) throw new Error('Enter costs between ₹0 and ₹1 crore.');
    const costs = {Travel: money(travel)*people, Stay: money(stay)*nights, Food: money(food)*people*days, Activities: money(activities)*people, Other: money(extra)};
    const total = Object.values(costs).reduce((a,b)=>a+b,0);
    const balance = money(budget)-total;
    return { costs: Object.fromEntries(Object.entries(costs).map(([k,v])=>[k,v/100])), total:total/100, balance:balance/100, perPerson:total/100/people, percent:money(budget) ? total/money(budget)*100 : (total ? Infinity : 0) };
  }
  const api = {calculate};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TripBudget = api;
})(globalThis);
