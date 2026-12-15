# Project documentation

## Problem and objective
Travellers often underestimate costs by mixing per-person, per-day and group prices. Tripwise calculates expenses consistently and helps users decide whether their estimates fit a budget.

## Architecture
HTML form → app.js reads inputs → budget.js validates and calculates → app.js renders total, balance, bars and tips → localStorage or CSV export.

## Four-member collaboration plan
1. Interface: improve layout and accessible labels (feature/ui).
2. Calculation: add edge-case checks or additional cost categories (feature/budget).
3. Storage: improve sorting and saved-trip workflow (feature/storage).
4. Testing/documentation: add browser test cases and screenshots (feature/testing).

Each student should implement, test, commit and explain their actual changes. These are proposed tasks, not a record of completed individual work.

## Demonstration
1. Click Try example. Verify total ₹12,900, remaining ₹2,100, per person ₹6,450.
2. Change budget to ₹10,000 and calculate. Verify ₹2,900 shortfall.
3. Save the trip, reload the page, and load it from history.
4. Export a CSV and inspect it in a spreadsheet or text editor.
5. Enter nights greater than days and verify error. Check mobile view.

## Limitations and future scope
Estimates are entered manually, saved only in the current browser, and not verified against real prices. Possible enhancements: destination price APIs, authentication, database, currency conversion, itinerary scheduling.

## Viva preparation
- Why Git? Tracks version history and supports collaboration.
- Why separate budget.js? Pure functions are reusable and easy to test.
- Why localStorage? It persists small data without a backend, but is browser-specific.
- Why integer paise? Reduces floating-point rounding errors in currency sums.
- What is a pull request? A proposal to review and merge a branch.
- How is group cost calculated? Fixed group expenses are not multiplied by people; per-person costs are multiplied.
