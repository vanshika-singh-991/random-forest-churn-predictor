// Day 04 (rewrite) — Random Forest Churn Predictor, JavaScript edition.
// Plain JavaScript, no libraries, no build step, no Python anywhere.
// Runs in the browser (index.html) and under Node.js (for generating
// predictions.csv / results.txt with the exact same code).
//
// Models, both implemented from scratch:
//   1. Random forest — bagged decision trees, random feature subsets,
//      Gini impurity, majority vote.
//   2. Logistic regression — gradient descent on standardised features,
//      for the same head-to-head comparison as the original project.
//
// Data: the same 300 telecom customers as the original (data.js /
// data/customers.csv). Split: stratified 80/20, seed 42 — the same
// method as the original. Note: the random-number generator here is a
// small seeded PRNG (mulberry32), not scikit-learn's, so the exact 60
// test customers differ from the original run even though the split
// method and seed are the same. That is why the numbers can differ
// slightly from the original (see README.md).

(function () {
  'use strict';

  // ---------------------------------------------------------------- data --
  var CUSTOMERS = (typeof require === 'function')
    ? require('./data.js')
    : (typeof window !== 'undefined' ? window.CUSTOMERS : null);
  if (!CUSTOMERS) throw new Error('Customer data not loaded (data.js).');

  // ------------------------------------------------------------- utilities --
  // Seeded PRNG (mulberry32) — deterministic, so every run gives the
  // same split, the same bootstrap samples and the same results.
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rng) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  // ---------------------------------------------------------- feature work --
  // One-hot encoding, exactly like the original (pandas get_dummies,
  // drop_first=True): contract "Month-to-month", internet "DSL" and
  // tech support "No" are the dropped reference categories.
  var FEATURES = [
    'tenure_months', 'monthly_charges', 'senior_citizen',
    'contract_One year', 'contract_Two year',
    'internet_service_Fiber optic', 'internet_service_No',
    'tech_support_Yes'
  ];

  function encodeRow(r) {
    return [
      r.tenure_months,
      r.monthly_charges,
      r.senior_citizen,
      r.contract === 'One year' ? 1 : 0,
      r.contract === 'Two year' ? 1 : 0,
      r.internet_service === 'Fiber optic' ? 1 : 0,
      r.internet_service === 'No' ? 1 : 0,
      r.tech_support === 'Yes' ? 1 : 0
    ];
  }

  // Stratified 80/20 split, seed 42. Test counts per class use the
  // largest-remainder method (class 0: 161 -> 32, class 1: 139 -> 28).
  function stratifiedSplit(rows, testFraction, seed) {
    var rng = mulberry32(seed);
    var byClass = { 0: [], 1: [] };
    rows.forEach(function (r, i) { byClass[r.churned].push(i); });
    var nTestTotal = Math.round(rows.length * testFraction);
    var raw = {};
    [0, 1].forEach(function (c) {
      raw[c] = byClass[c].length * testFraction;
    });
    var counts = {};
    var assigned = 0;
    [0, 1].forEach(function (c) {
      counts[c] = Math.floor(raw[c]);
      assigned += counts[c];
    });
    var order = [0, 1].sort(function (a, b) {
      return (raw[b] - Math.floor(raw[b])) - (raw[a] - Math.floor(raw[a]));
    });
    var k = 0;
    while (assigned < nTestTotal) { counts[order[k % 2]]++; assigned++; k++; }

    var testIdx = [], trainIdx = [];
    [0, 1].forEach(function (c) {
      shuffle(byClass[c], rng);
      testIdx = testIdx.concat(byClass[c].slice(0, counts[c]));
      trainIdx = trainIdx.concat(byClass[c].slice(counts[c]));
    });
    return { trainIdx: trainIdx, testIdx: testIdx };
  }

  // --------------------------------------------------------------- metrics --
  function metrics(actual, predicted) {
    var tp = 0, tn = 0, fp = 0, fn = 0;
    for (var i = 0; i < actual.length; i++) {
      if (actual[i] === 1 && predicted[i] === 1) tp++;
      else if (actual[i] === 0 && predicted[i] === 0) tn++;
      else if (actual[i] === 0 && predicted[i] === 1) fp++;
      else fn++;
    }
    var n = actual.length;
    var accuracy = (tp + tn) / n;
    var precision = (tp + fp) === 0 ? 0 : tp / (tp + fp);
    var recall = (tp + fn) === 0 ? 0 : tp / (tp + fn);
    var f1 = (precision + recall) === 0 ? 0
      : 2 * precision * recall / (precision + recall);
    return { accuracy: accuracy, precision: precision, recall: recall,
             f1: f1, tp: tp, tn: tn, fp: fp, fn: fn, n: n };
  }

  // --------------------------------------------------------- decision tree --
  function gini(labels) {
    if (!labels.length) return 0;
    var ones = 0;
    for (var i = 0; i < labels.length; i++) ones += labels[i];
    var p = ones / labels.length;
    return 1 - p * p - (1 - p) * (1 - p);
  }

  // Build one decision tree. At each node, a random subset of
  // `maxFeatures` features is tried; the best split is the one with the
  // lowest weighted Gini impurity. `importances` accumulates the total
  // impurity decrease per feature (mean decrease in impurity).
  function buildTree(X, y, indices, depth, opts, rng, importances) {
    var labels = indices.map(function (i) { return y[i]; });
    var ones = 0;
    labels.forEach(function (l) { ones += l; });
    var node = {
      prob: labels.length ? ones / labels.length : 0,
      majority: ones * 2 >= labels.length ? 1 : 0,
      n: labels.length
    };
    var nodeGini = gini(labels);

    if (depth >= opts.maxDepth || indices.length < 2 || nodeGini === 0) {
      return node;
    }

    // Random feature subset for this split (without replacement).
    var featurePool = [];
    for (var f = 0; f < X[0].length; f++) featurePool.push(f);
    shuffle(featurePool, rng);
    var candidates = featurePool.slice(0, opts.maxFeatures);

    var best = null;
    candidates.forEach(function (f) {
      var values = [];
      indices.forEach(function (i) {
        if (values.indexOf(X[i][f]) === -1) values.push(X[i][f]);
      });
      values.sort(function (a, b) { return a - b; });
      for (var v = 0; v < values.length - 1; v++) {
        var threshold = (values[v] + values[v + 1]) / 2;
        var left = [], right = [];
        indices.forEach(function (i) {
          (X[i][f] <= threshold ? left : right).push(i);
        });
        if (!left.length || !right.length) continue;
        var leftGini = gini(left.map(function (i) { return y[i]; }));
        var rightGini = gini(right.map(function (i) { return y[i]; }));
        var weighted = (left.length * leftGini + right.length * rightGini)
          / indices.length;
        if (!best || weighted < best.weighted) {
          best = { feature: f, threshold: threshold, weighted: weighted,
                   left: left, right: right };
        }
      }
    });

    if (!best || best.weighted >= nodeGini) return node; // no useful split

    var decrease = nodeGini - best.weighted;
    importances[best.feature] += (indices.length / opts.nTrain) * decrease;

    node.feature = best.feature;
    node.threshold = best.threshold;
    node.left = buildTree(X, y, best.left, depth + 1, opts, rng, importances);
    node.right = buildTree(X, y, best.right, depth + 1, opts, rng, importances);
    return node;
  }

  function treePredictProb(node, x) {
    while (node.feature !== undefined) {
      node = (x[node.feature] <= node.threshold) ? node.left : node.right;
    }
    return node.prob;
  }

  // -------------------------------------------------------- random forest --
  // The original used 100 trees with no depth limit. This rewrite uses
  // 40 trees and a max depth of 8: on 240 training rows that is more
  // than enough for the trees to fit, and it keeps training instant in
  // a browser. The smaller forest is one reason the numbers can differ
  // slightly from the original.
  function trainRandomForest(X, y, opts) {
    var rng = mulberry32(opts.seed);
    var trees = [];
    var importances = new Array(X[0].length).fill(0);
    var n = X.length;
    for (var t = 0; t < opts.nTrees; t++) {
      // Bootstrap sample: n rows drawn with replacement.
      var sample = [];
      for (var i = 0; i < n; i++) sample.push(Math.floor(rng() * n));
      var treeOpts = { maxDepth: opts.maxDepth,
                       maxFeatures: opts.maxFeatures, nTrain: n };
      trees.push(buildTree(X, y, sample, 0, treeOpts, rng, importances));
    }
    var total = importances.reduce(function (a, b) { return a + b; }, 0);
    var normalised = importances.map(function (v) {
      return total > 0 ? v / total : 0;
    });
    return { trees: trees, importances: normalised };
  }

  function forestPredictProb(forest, x) {
    var sum = 0;
    forest.trees.forEach(function (tree) {
      sum += treePredictProb(tree, x);
    });
    return sum / forest.trees.length;
  }

  // --------------------------------------------------- logistic regression --
  // Gradient descent on standardised features (mean/std from the train
  // set, as StandardScaler did in the original). L2 penalty matches
  // scikit-learn's default C=1.0 in mean-loss form: lambda = 1 / (2 * n).
  function trainLogisticRegression(X, y, opts) {
    var n = X.length, d = X[0].length;
    var mean = [], std = [];
    for (var j = 0; j < d; j++) {
      var s = 0;
      for (var i = 0; i < n; i++) s += X[i][j];
      mean[j] = s / n;
      var v = 0;
      for (var k = 0; k < n; k++) v += Math.pow(X[k][j] - mean[j], 2);
      std[j] = Math.sqrt(v / n) || 1;
    }
    function scale(x) {
      var out = [];
      for (var j = 0; j < d; j++) out.push((x[j] - mean[j]) / std[j]);
      return out;
    }
    var Xs = X.map(scale);
    var w = new Array(d).fill(0);
    var b = 0;
    var lr = opts.learningRate, lambda = 1 / (2 * n);
    for (var iter = 0; iter < opts.iterations; iter++) {
      var gw = new Array(d).fill(0), gb = 0;
      for (var i = 0; i < n; i++) {
        var z = b;
        for (var j = 0; j < d; j++) z += w[j] * Xs[i][j];
        var p = 1 / (1 + Math.exp(-z));
        var err = p - y[i];
        for (var jj = 0; jj < d; jj++) gw[jj] += err * Xs[i][jj];
        gb += err;
      }
      for (var j2 = 0; j2 < d; j2++) {
        w[j2] -= lr * (gw[j2] / n + lambda * w[j2]);
      }
      b -= lr * (gb / n);
    }
    return {
      predictProb: function (x) {
        var xs = scale(x);
        var z = b;
        for (var j = 0; j < d; j++) z += w[j] * xs[j];
        return 1 / (1 + Math.exp(-z));
      }
    };
  }

  // ------------------------------------------------------------- run all ---
  function runAll() {
    var X = CUSTOMERS.map(encodeRow);
    var y = CUSTOMERS.map(function (r) { return r.churned; });
    var split = stratifiedSplit(CUSTOMERS, 0.2, 42);
    var XTrain = split.trainIdx.map(function (i) { return X[i]; });
    var yTrain = split.trainIdx.map(function (i) { return y[i]; });
    var XTest = split.testIdx.map(function (i) { return X[i]; });
    var yTest = split.testIdx.map(function (i) { return y[i]; });

    var forest = trainRandomForest(XTrain, yTrain, {
      nTrees: 40, maxDepth: 8,
      maxFeatures: Math.max(1, Math.round(Math.sqrt(X[0].length))),
      seed: 42
    });
    var rfProbs = XTest.map(function (x) { return forestPredictProb(forest, x); });
    var rfPred = rfProbs.map(function (p) { return p >= 0.5 ? 1 : 0; });
    var rfMetrics = metrics(yTest, rfPred);

    var lr = trainLogisticRegression(XTrain, yTrain,
      { learningRate: 0.1, iterations: 2000 });
    var lrProbs = XTest.map(function (x) { return lr.predictProb(x); });
    var lrPred = lrProbs.map(function (p) { return p >= 0.5 ? 1 : 0; });
    var lrMetrics = metrics(yTest, lrPred);

    var importanceRanking = FEATURES.map(function (name, i) {
      return { feature: name, importance: forest.importances[i] };
    }).sort(function (a, b) { return b.importance - a.importance; });

    // The same example customer as the original: 6-month, month-to-month,
    // fiber optic, no tech support, Rs 85/month, not a senior citizen.
    var example = encodeRow({
      tenure_months: 6, monthly_charges: 85.0, contract: 'Month-to-month',
      internet_service: 'Fiber optic', tech_support: 'No', senior_citizen: 0
    });
    var exampleRf = forestPredictProb(forest, example);
    var exampleLr = lr.predictProb(example);

    var predictionsCsv = 'actual,predicted,churn_probability\n' +
      yTest.map(function (actual, i) {
        return actual + ',' + rfPred[i] + ',' + rfProbs[i].toFixed(3);
      }).join('\n') + '\n';

    return {
      nCustomers: CUSTOMERS.length,
      nTrain: XTrain.length, nTest: XTest.length,
      churnRate: y.reduce(function (a, b) { return a + b; }, 0) / y.length,
      rf: rfMetrics, lr: lrMetrics,
      importances: importanceRanking,
      topFeature: importanceRanking[0],
      exampleRfProb: exampleRf, exampleLrProb: exampleLr,
      predictionsCsv: predictionsCsv,
      testActual: yTest, testPredicted: rfPred, testProbs: rfProbs,
      forest: forest
    };
  }

  // ------------------------------------------------------------ SVG charts --
  function svgComparison(rf, lr) {
    var rows = [
      ['Accuracy', lr.accuracy, rf.accuracy],
      ['Precision', lr.precision, rf.precision],
      ['Recall', lr.recall, rf.recall],
      ['F1-score', lr.f1, rf.f1]
    ];
    var W = 640, H = 300, padL = 90, padB = 34, padT = 30;
    var plotW = W - padL - 20, plotH = H - padT - padB;
    var groupW = plotW / rows.length, barW = 34;
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" ' +
      'aria-label="Bar chart comparing Logistic Regression and Random Forest">';
    out += '<text x="' + (W / 2) + '" y="18" text-anchor="middle" ' +
      'class="chart-title">Logistic Regression vs Random Forest (test set, 60 customers)</text>';
    for (var g = 0; g <= 5; g++) {
      var gy = padT + plotH - (g / 5) * plotH;
      out += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (W - 20) + '" y2="' + gy +
        '" class="grid"/>';
      out += '<text x="' + (padL - 8) + '" y="' + (gy + 4) + '" text-anchor="end" ' +
        'class="axis">' + (g / 5).toFixed(1) + '</text>';
    }
    rows.forEach(function (row, i) {
      var cx = padL + groupW * i + groupW / 2;
      [[row[1], '#e76f51', -barW - 3], [row[2], '#2a9d8f', 3]].forEach(function (pair) {
        var val = pair[0], color = pair[1], off = pair[2];
        var h = val * plotH;
        var x = cx + off - barW / 2;
        var yy = padT + plotH - h;
        out += '<rect x="' + x.toFixed(1) + '" y="' + yy.toFixed(1) + '" width="' + barW +
          '" height="' + h.toFixed(1) + '" fill="' + color + '" rx="3"/>';
        out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (yy - 5).toFixed(1) +
          '" text-anchor="middle" class="bar-label">' + val.toFixed(2) + '</text>';
      });
      out += '<text x="' + cx.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" ' +
        'class="axis">' + row[0] + '</text>';
    });
    out += '<rect x="' + (W - 330) + '" y="' + (H - 2) + '" width="12" height="12" fill="#e76f51"/>' +
      '<text x="' + (W - 314) + '" y="' + (H + 8) + '" class="axis">Logistic Regression</text>' +
      '<rect x="' + (W - 170) + '" y="' + (H - 2) + '" width="12" height="12" fill="#2a9d8f"/>' +
      '<text x="' + (W - 154) + '" y="' + (H + 8) + '" class="axis">Random Forest</text>';
    return out + '</svg>';
  }

  function svgImportances(ranking) {
    var W = 640, rowH = 34, padL = 190, padT = 30, padB = 16;
    var H = padT + ranking.length * rowH + padB;
    var maxImp = ranking[0].importance;
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" ' +
      'aria-label="Horizontal bar chart of feature importances">';
    out += '<text x="' + (W / 2) + '" y="18" text-anchor="middle" ' +
      'class="chart-title">Feature Importances — Random Forest</text>';
    ranking.forEach(function (item, i) {
      var y = padT + i * rowH;
      var w = (item.importance / maxImp) * (W - padL - 70);
      out += '<text x="' + (padL - 8) + '" y="' + (y + 16) + '" text-anchor="end" ' +
        'class="axis">' + item.feature + '</text>';
      out += '<rect x="' + padL + '" y="' + (y + 4) + '" width="' + w.toFixed(1) +
        '" height="18" fill="#2a9d8f" rx="3"/>';
      out += '<text x="' + (padL + w + 8).toFixed(1) + '" y="' + (y + 18) +
        '" class="bar-label">' + (item.importance * 100).toFixed(1) + '%</text>';
    });
    return out + '</svg>';
  }

  // ------------------------------------------------------------- rendering --
  function fmt(n) { return (n * 100).toFixed(1) + '%'; }
  function fmt3(n) { return n.toFixed(3); }

  function render(results) {
    var el = function (id) { return document.getElementById(id); };
    el('dataset').textContent = results.nCustomers + ' customers | ' +
      (results.churnRate * 100).toFixed(1) + '% churn rate | Train: ' +
      results.nTrain + ' | Test: ' + results.nTest;
    el('rf-accuracy').textContent = fmt(results.rf.accuracy);
    el('rf-f1').textContent = fmt3(results.rf.f1);
    el('lr-accuracy').textContent = fmt(results.lr.accuracy);
    el('lr-f1').textContent = fmt3(results.lr.f1);
    el('rf-detail').textContent = 'Precision ' + fmt3(results.rf.precision) +
      ' | Recall ' + fmt3(results.rf.recall) + ' | ' + (results.rf.tp + results.rf.tn) +
      ' correct out of ' + results.rf.n;
    el('lr-detail').textContent = 'Precision ' + fmt3(results.lr.precision) +
      ' | Recall ' + fmt3(results.lr.recall) + ' | ' + (results.lr.tp + results.lr.tn) +
      ' correct out of ' + results.lr.n;
    var winner = results.rf.accuracy >= results.lr.accuracy
      ? 'Random Forest' : 'Logistic Regression';
    el('verdict').textContent = 'On this run, ' + winner + ' wins. ' +
      'The simpler model ' +
      (winner === 'Logistic Regression' ? 'wins again' : 'loses this time') +
      ' — the same head-to-head question as the original project, ' +
      'answered in JavaScript this time.';
    el('top-feature').textContent = results.topFeature.feature + ' — ' +
      (results.topFeature.importance * 100).toFixed(1) + '% of total importance';
    el('example').textContent = 'A 6-month, month-to-month, fiber customer ' +
      'with no tech support paying Rs 85/month: Random Forest says ' +
      (results.exampleRfProb * 100).toFixed(0) + '% churn probability ' +
      '(Logistic Regression: ' + (results.exampleLrProb * 100).toFixed(0) + '%).';

    var table = '<table><thead><tr><th>Metric</th><th>Logistic Regression</th>' +
      '<th>Random Forest</th><th>Difference</th></tr></thead><tbody>';
    [['Accuracy', results.lr.accuracy, results.rf.accuracy],
     ['Precision', results.lr.precision, results.rf.precision],
     ['Recall', results.lr.recall, results.rf.recall],
     ['F1-score', results.lr.f1, results.rf.f1]].forEach(function (row) {
      var diff = row[2] - row[1];
      table += '<tr><td>' + row[0] + '</td><td>' + fmt3(row[1]) + '</td><td>' +
        fmt3(row[2]) + '</td><td>' + (diff >= 0 ? '+' : '') + diff.toFixed(3) +
        '</td></tr>';
    });
    table += '</tbody></table>';
    el('comparison-table').innerHTML = table;

    var list = '<ol>';
    results.importances.forEach(function (item) {
      list += '<li><strong>' + item.feature + '</strong> — ' +
        (item.importance * 100).toFixed(1) + '%</li>';
    });
    el('importance-list').innerHTML = list + '</ol>';

    el('chart-comparison').innerHTML = svgComparison(results.rf, results.lr);
    el('chart-importances').innerHTML = svgImportances(results.importances);

    el('download').addEventListener('click', function () {
      var blob = new Blob([results.predictionsCsv], { type: 'text/csv' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'predictions.csv';
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }

  function resultsText(results) {
    var lines = [
      'Day 04 (rewrite) — Random Forest Churn Predictor (JavaScript)',
      '==============================================================',
      'Dataset: ' + results.nCustomers + ' telecom customers, ' +
        (results.churnRate * 100).toFixed(1) + '% churn rate',
      'Split: stratified 80/20, seed 42 (Train ' + results.nTrain +
        ' / Test ' + results.nTest + ')',
      'Random forest: 40 trees, max depth 8, max_features = sqrt(8) = 3, seed 42',
      'Logistic regression: gradient descent, 2000 iterations, standardised features',
      '',
      'Random Forest — Accuracy: ' + fmt3(results.rf.accuracy) +
        ' | Precision: ' + fmt3(results.rf.precision) +
        ' | Recall: ' + fmt3(results.rf.recall) +
        ' | F1: ' + fmt3(results.rf.f1),
      '  Correct: ' + (results.rf.tp + results.rf.tn) + ' of ' + results.rf.n +
        ' test customers (TP ' + results.rf.tp + ', TN ' + results.rf.tn +
        ', FP ' + results.rf.fp + ', FN ' + results.rf.fn + ')',
      'Logistic Regression — Accuracy: ' + fmt3(results.lr.accuracy) +
        ' | Precision: ' + fmt3(results.lr.precision) +
        ' | Recall: ' + fmt3(results.lr.recall) +
        ' | F1: ' + fmt3(results.lr.f1),
      '  Correct: ' + (results.lr.tp + results.lr.tn) + ' of ' + results.lr.n +
        ' test customers (TP ' + results.lr.tp + ', TN ' + results.lr.tn +
        ', FP ' + results.lr.fp + ', FN ' + results.lr.fn + ')',
      '',
      'Feature importances (Random Forest, mean decrease in Gini impurity):'
    ];
    results.importances.forEach(function (item) {
      lines.push('  ' + item.feature + ': ' + (item.importance * 100).toFixed(1) + '%');
    });
    lines.push('');
    lines.push('Most important feature: ' + results.topFeature.feature + ' (' +
      (results.topFeature.importance * 100).toFixed(1) + '%)');
    lines.push('Example customer (6-month, month-to-month, fiber, no tech support, Rs 85/month):');
    lines.push('  Random Forest churn probability: ' +
      (results.exampleRfProb * 100).toFixed(0) + '%');
    lines.push('  Logistic Regression churn probability: ' +
      (results.exampleLrProb * 100).toFixed(0) + '%');
    return lines.join('\n') + '\n';
  }

  // -------------------------------------------------------------- entry ----
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () {
      render(runAll());
    });
  }
  if (typeof module !== 'undefined') {
    module.exports = { runAll: runAll, resultsText: resultsText,
                       svgComparison: svgComparison,
                       svgImportances: svgImportances };
  }
})();
