"""Day 04 — Random Forest Churn Predictor 🌲

Day 3 ke Logistic Regression ke baad, ab same data par Random Forest —
kya ek ensemble (bahut saare decision trees) churn prediction mein
Logistic Regression se behtar karta hai?

Dataset: wahi 300 telecom customers jo Day 3 mein use hue the
(data/customers.csv — Day 3 ke data ki copy).
Features: tenure (months), monthly_charges, contract type,
internet service, tech support, senior citizen.
Target: churned (1 = customer left, 0 = stayed).

Fair comparison ke liye Day 3 wali hi train/test split use ki gayi hai:
stratified 80/20 split, random_state=42 — to dono models ko bilkul
wahi 60 test customers mile.
"""
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (accuracy_score, precision_score, recall_score,
                             f1_score, classification_report)

# Day 3 ke Logistic Regression ke results — comparison ke liye
LR_RESULTS = {"Accuracy": 0.70, "Precision": 0.67, "Recall": 0.71, "F1": 0.69}

# 1. Data load karo (Day 3 wala hi data)
df = pd.read_csv("data/customers.csv")
print(f"Customers: {len(df)} | Churn rate: {df['churned'].mean()*100:.1f}%")

# 2. Categorical columns ko one-hot encoding se numbers mein badlo
X = pd.get_dummies(df.drop(columns=["churned"]), columns=[
    "contract", "internet_service", "tech_support"], drop_first=True)
y = df["churned"]

# 3. Wahi split jo Day 3 mein thi — stratified 80/20, random_state=42
#    Taaki dono models ka comparison bilkul fair ho
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y)
print(f"Train: {len(X_train)} customers | Test: {len(X_test)} customers")

# 4. Random Forest train karo — 100 decision trees, har tree data ka
#    alag random hissa dekhta hai, aur aakhir mein majority vote hota hai
#    (scaling ki zaroorat nahi — trees ko feature scale se farq nahi padta)
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
y_prob = model.predict_proba(X_test)[:, 1]

acc = accuracy_score(y_test, y_pred)
prec = precision_score(y_test, y_pred, zero_division=0)
rec = recall_score(y_test, y_pred, zero_division=0)
f1 = f1_score(y_test, y_pred, zero_division=0)
print(f"\nRandom Forest — Accuracy: {acc:.3f} | Precision: {prec:.3f} | "
      f"Recall: {rec:.3f} | F1: {f1:.3f}")
print("\n" + classification_report(y_test, y_pred, zero_division=0))

# 5. Comparison — Day 3 Logistic Regression vs Day 4 Random Forest
print("Model comparison (test set, 60 customers):")
print(f"{'Metric':<12}{'Logistic Reg.':<15}{'Random Forest':<15}{'Difference':<10}")
for name, rf_val in [("Accuracy", acc), ("Precision", prec),
                     ("Recall", rec), ("F1", f1)]:
    lr_val = LR_RESULTS[name]
    print(f"{name:<12}{lr_val:<15.3f}{rf_val:<15.3f}{rf_val - lr_val:+.3f}")

# 6. Feature importances — kaunsa feature churn predict karne mein
#    sabse zyada kaam aaya
importances = pd.Series(model.feature_importances_, index=X.columns)
importances = importances.sort_values(ascending=True)
print("\nFeature importances (sabse important sabse upar):")
print(importances.sort_values(ascending=False).round(3))
top_feature = importances.idxmax()
print(f"\nSabse important feature: {top_feature} "
      f"({importances.max()*100:.1f}% importance)")

# 7. Example: 6-month, month-to-month, fiber, no tech support, Rs 85/month
#    (wahi customer jo Day 3 mein tha — ab Random Forest kya kehta hai?)
example = pd.DataFrame([{
    "tenure_months": 6, "monthly_charges": 85.0,
    "contract": "Month-to-month", "internet_service": "Fiber optic",
    "tech_support": "No", "senior_citizen": 0}])
ex = pd.get_dummies(example, columns=[
    "contract", "internet_service", "tech_support"], drop_first=True)
ex = ex.reindex(columns=X.columns, fill_value=0)
ex_prob = model.predict_proba(ex)[0][1]
print(f"\nExample — 6-month month-to-month fiber customer, no tech support: "
      f"churn probability {ex_prob*100:.0f}% "
      f"(Day 3 Logistic Regression ne 75% kaha tha)")

# 8. Predictions save karo — actual vs predicted + churn probability
pd.DataFrame({
    "actual": y_test.values,
    "predicted": y_pred,
    "churn_probability": y_prob.round(3),
}).to_csv("predictions.csv", index=False)

# Chart 1: Feature importances (horizontal bar chart)
plt.figure(figsize=(8, 5))
importances.plot(kind="barh", color="#2a9d8f")
plt.xlabel("Importance")
plt.title("Feature Importances — Random Forest Churn Predictor")
plt.tight_layout()
plt.savefig("feature_importances.png", dpi=150)
plt.close()

# Chart 2: Model comparison — Logistic Regression vs Random Forest
metrics = ["Accuracy", "Precision", "Recall", "F1"]
lr_vals = [LR_RESULTS[m] for m in metrics]
rf_vals = [acc, prec, rec, f1]
x = range(len(metrics))
width = 0.35
plt.figure(figsize=(8, 5))
plt.bar([i - width/2 for i in x], lr_vals, width,
        label="Logistic Regression (Day 3)", color="#e76f51")
plt.bar([i + width/2 for i in x], rf_vals, width,
        label="Random Forest (Day 4)", color="#2a9d8f")
plt.xticks(list(x), metrics)
plt.ylabel("Score")
plt.ylim(0, 1)
plt.title("Logistic Regression vs Random Forest (test set, 60 customers)")
plt.legend()
for i, (a, b) in enumerate(zip(lr_vals, rf_vals)):
    plt.text(i - width/2, a + 0.02, f"{a:.2f}", ha="center", fontweight="bold")
    plt.text(i + width/2, b + 0.02, f"{b:.2f}", ha="center", fontweight="bold")
plt.tight_layout()
plt.savefig("model_comparison.png", dpi=150)
plt.close()

print("\nSaved: feature_importances.png, model_comparison.png, predictions.csv")
