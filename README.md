# Day 04 (Rewrite) — Random Forest Churn Predictor, in JavaScript

The Day 4 project, rebuilt from scratch in plain HTML, CSS and JavaScript — no Python
anywhere. The same 300 telecom customers, the same question: does a random forest
predict churn better than logistic regression?

## What it does

- Loads the same data as the original (tenure, monthly charges, contract, internet
  service, tech support, senior citizen) — embedded in `data.js`, with the original
  CSV kept in `data/customers.csv`
- Uses the same split method as the original — stratified 80/20, seed 42, so both
  models are tested on the same 60 customers
- Trains a **random forest implemented from scratch in JavaScript**: 40 bagged
  decision trees, each trained on a bootstrap sample, random feature subsets at
  every split, Gini impurity, majority vote
- Trains a **logistic regression from scratch** (gradient descent on standardised
  features) for the same head-to-head comparison as the original
- Reports accuracy, precision, recall and F1 for both models, plus feature
  importances, and draws two SVG charts: model comparison and feature importances
- Predicts the churn probability of a new customer

## How to run

No install, no server, no build step. Open `index.html` in any modern browser —
training runs in the page in well under a second.

To regenerate `predictions.csv` and `results.txt` with the exact same code
(requires Node.js, for verification only — the page itself needs nothing):

```bash
node -e "const fs=require('fs');const m=require('./script.js');const r=m.runAll();fs.writeFileSync('predictions.csv',r.predictionsCsv);fs.writeFileSync('results.txt',m.resultsText(r));"
```

## Results (this run)

- **Random Forest — Accuracy: 56.7%** — 34 of 60 test customers predicted correctly
- **Precision: 0.533 | Recall: 0.571 | F1-score: 0.552**
- **Logistic Regression — Accuracy: 68.3%** — 41 of 60 test customers predicted correctly
- **Precision: 0.655 | Recall: 0.679 | F1-score: 0.667**
- **Most important feature: monthly_charges (38.5%)**, followed by tenure_months
  (30.2%) — together they account for 68.7% of the importance
- **Example:** a 6-month, month-to-month, fiber customer with no tech support,
  paying ₹85/month → **85% churn probability** from the Random Forest
  (Logistic Regression: 85%)

## Model comparison (test set, 60 customers)

| Metric | Logistic Regression | Random Forest | Difference |
| --- | --- | --- | --- |
| Accuracy | 0.683 | 0.567 | −0.117 |
| Precision | 0.655 | 0.533 | −0.122 |
| Recall | 0.679 | 0.571 | −0.107 |
| F1-score | 0.667 | 0.552 | −0.115 |

## How these numbers compare with the original (Python / scikit-learn)

The original Day 4 run gave Random Forest 61.7% accuracy and F1 0.63, against
Logistic Regression's 70% and 0.69. The conclusion is the same here — **the Random
Forest lost again** — but the numbers differ. Three honest reasons:

1. **A different test set.** The split method is the same (stratified 80/20, seed 42),
   but the random-number generator is a small JavaScript PRNG, not scikit-learn's,
   so the exact 60 test customers differ from the original run.
2. **A smaller forest.** The original used 100 trees with no depth limit. This version
   uses 40 trees and a max depth of 8, so it trains instantly in a browser. On a
   test set of only 60 customers, small changes matter a lot: trying 25–100 trees
   and depths 6–20 moved the Random Forest accuracy between 56.7% and 68.3%,
   so the gap to the original is mostly small-sample noise, not a different finding.
3. **A reimplemented logistic regression.** The original used scikit-learn's solver;
   this version uses plain gradient descent (2,000 iterations, standardised features),
   which lands close to the original — 68.3% vs 70% accuracy, F1 0.667 vs 0.69 —
   but not identical.

## Output

- `index.html` + `style.css` + `script.js` + `data.js` — the app
- `data/customers.csv` — the original data file
- `predictions.csv` — actual and predicted churn for the 60 test customers, with
  churn probability (also downloadable from the page)
- `results.txt` — the metrics this run produced

## What I learned

- A random forest can be built from scratch: bagging, random feature subsets and
  Gini impurity are each only a few lines of code once the tree recursion is in place
- Trees do not need feature scaling, but logistic regression does — the same lesson
  as the original, now visible in the code instead of hidden inside a library
- A more complex model is not always better — on 300 customers the simpler logistic
  regression won again, by an even wider margin this time
- Small test sets are noisy: with only 60 test customers, one customer is worth 1.7
  accuracy points, so a few borderline customers can swing the result
- Rewriting a project in another language is a good test of whether I understood it:
  the library calls are gone, so every step — encoding, splitting, training,
  scoring — has to be written out

Day 4 of my daily projects — same project, new stack: JavaScript in the browser.
