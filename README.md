# Tripwise — Smart Budget Trip Planner

A responsive, dependency-free web application for planning group travel expenses in Indian rupees. Estimates are manually entered, not live booking data.

## Run
Open index.html in a modern browser, or serve the project using `python -m http.server 8000` and visit http://localhost:8000. Click **Try example**, calculate a budget, save trips or export CSV.

## Features
- Destination, duration, travellers and group budget
- Travel, stay, food, activities and miscellaneous expenses
- Budget status, remaining balance or deficit, per-person cost, expense bars and contextual savings tips
- Local trip history with loading, deletion and CSV export
- Responsive layout and input validation

## Calculation
Total = travel per person × travellers + stay per night for the group × nights + food per person per day × travellers × days + activities per person × travellers + group extras.

Balance = budget − total. Cost per person = total ÷ travellers. The example totals ₹12,900 with ₹2,100 remaining from ₹15,000.

## Tests
With Node.js 18 or newer: `node --test tests/budget.test.js`. No dependencies are needed.

## Structure
- index.html: application interface
- src/style.css: responsive design
- src/budget.js: calculation and validation
- src/app.js: UI, saved trips and CSV export
- tests/budget.test.js: automated tests
- docs/PROJECT.md: project explanation and team workflow

## Git collaboration
Clone the existing repository:
```sh
git clone https://github.com/elitetrojan10/Budget-planner.git
cd Budget-planner
git switch -c feature/my-task
```
Each member should implement their own changes, test, commit, push their branch, then open a pull request. See docs/PROJECT.md for suggested tasks. Do not fabricate contributor history.

## Deployment
In repository Settings → Pages, choose Deploy from a branch, main, / (root), then Save. GitHub provides the website URL after successful deployment.

## Limitations
Trip data is saved locally in the browser; no accounts, shared database or live travel prices are provided.
