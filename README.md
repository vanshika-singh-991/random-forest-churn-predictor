# Day 04 — Random Forest Churn Predictor 🌲

Day 3 ke Logistic Regression ke baad, ab wahi 300 telecom customers par Random Forest — kya 100 decision trees ka ensemble churn prediction mein Logistic Regression se behtar karta hai?

## Kya karta hai
- Day 3 wala hi data load karta hai (tenure, monthly charges, contract, internet service, tech support, senior citizen)
- Fair comparison ke liye Day 3 wali hi train/test split use karta hai — stratified 80/20, `random_state=42`, to dono models ko wahi 60 test customers mile
- `RandomForestClassifier` (100 trees) train karta hai aur test data par check karta hai
- Accuracy, Precision, Recall aur F1-score batata hai — aur Day 3 ke Logistic Regression se seedha compare karta hai
- Feature importances batata hai — kaunsa feature churn predict karne mein sabse zyada kaam aaya
- Ek naye customer ke churn hone ki probability predict karta hai
- 2 charts banata hai: Feature Importances aur Model Comparison

## Results (tested)
- **Accuracy: 61.7%** — 60 test customers mein se 37 sahi predict kiye (Day 3: 70%, 42 sahi)
- **Precision: 0.57 | Recall: 0.71 | F1-score: 0.63** (Day 3: 0.67 | 0.71 | 0.69)
- **Surprise result:** Random Forest Logistic Regression se behtar nahi raha! Accuracy 8.3 points kam, F1 0.06 kam — sirf Recall barabar raha (0.71 vs 0.71)
- **Sabse important feature: monthly_charges (37.9%)**, uske baad tenure_months (36.0%) — dono milke 74% importance
- **Example:** 6-month, month-to-month, fiber, no tech support, ₹85/month wala customer → **98% churn probability** (Day 3 Logistic Regression ne 75% kaha tha)

## Model comparison (test set, 60 customers)

| Metric | Logistic Regression (Day 3) | Random Forest (Day 4) | Difference |
| --- | --- | --- | --- |
| Accuracy | 0.70 | 0.62 | −0.08 |
| Precision | 0.67 | 0.57 | −0.10 |
| Recall | 0.71 | 0.71 | 0.00 |
| F1-score | 0.69 | 0.63 | −0.06 |

## Run karo
```bash
pip install -r requirements.txt
python random_forest_churn_predictor.py
```

## Output
- `feature_importances.png` — kaunsa feature sabse zyada matter karta hai
- `model_comparison.png` — Logistic Regression vs Random Forest, side by side
- `predictions.csv` — test customers ki actual aur predicted churn, churn probability ke saath

## Seekha kya
- Random Forest ek ensemble hai — 100 decision trees, har tree data ka alag random hissa dekhta hai, aakhir mein majority vote
- Trees ko feature scaling ki zaroorat nahi hoti (Logistic Regression mein `StandardScaler` lagta tha)
- Feature importances se pata chalta hai model kis par bharosa kar raha hai — yahan monthly charges aur tenure sabse upar
- Zyada complex model hamesha behtar nahi hota — chhote dataset (300 rows) par simple Logistic Regression jeet gaya
- Negative result bhi result hai: model compare karna hi asli data science hai, sirf accuracy badhana nahi
