// Day 4 data — the same 300 telecom customers as the original project.
// Generated from data/customers.csv. Each row: tenure, monthly charges,
// contract type, internet service, tech support, senior citizen, churned.
const CUSTOMERS = [
 {
  "tenure_months": 52,
  "monthly_charges": 75.28,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 15,
  "monthly_charges": 49.65,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 72,
  "monthly_charges": 61.98,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 61,
  "monthly_charges": 45.62,
  "contract": "Two year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 21,
  "monthly_charges": 81.15,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 24,
  "monthly_charges": 28.16,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 3,
  "monthly_charges": 20.52,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 22,
  "monthly_charges": 82.79,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 53,
  "monthly_charges": 39.43,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 2,
  "monthly_charges": 27.09,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 30,
  "monthly_charges": 59.68,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 38,
  "monthly_charges": 25.08,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 2,
  "monthly_charges": 108.66,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 64,
  "monthly_charges": 22.76,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 60,
  "monthly_charges": 77.89,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 21,
  "monthly_charges": 63.85,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 33,
  "monthly_charges": 87.2,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 58,
  "monthly_charges": 52.82,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 22,
  "monthly_charges": 35.5,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 49,
  "monthly_charges": 118.18,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 59,
  "monthly_charges": 103.89,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 42,
  "monthly_charges": 106.04,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 60,
  "monthly_charges": 45.03,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 15,
  "monthly_charges": 23.88,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 62,
  "monthly_charges": 50.33,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 62,
  "monthly_charges": 73.71,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 47,
  "monthly_charges": 52.67,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 62,
  "monthly_charges": 102.79,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 51,
  "monthly_charges": 47.15,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 55,
  "monthly_charges": 116.53,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 64,
  "monthly_charges": 65.73,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 3,
  "monthly_charges": 104.2,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 51,
  "monthly_charges": 39.44,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 7,
  "monthly_charges": 61.14,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 21,
  "monthly_charges": 89.95,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 39,
  "monthly_charges": 33.84,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 18,
  "monthly_charges": 33.27,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 4,
  "monthly_charges": 116.95,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 60,
  "monthly_charges": 91.46,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 14,
  "monthly_charges": 24.11,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 9,
  "monthly_charges": 59.88,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 53,
  "monthly_charges": 63.35,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 2,
  "monthly_charges": 94.4,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 60,
  "monthly_charges": 45.09,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 71,
  "monthly_charges": 38.43,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 44,
  "monthly_charges": 28.09,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 8,
  "monthly_charges": 62.83,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 47,
  "monthly_charges": 88.85,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 35,
  "monthly_charges": 25.82,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 36,
  "monthly_charges": 111.52,
  "contract": "Two year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 50,
  "monthly_charges": 64.24,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 4,
  "monthly_charges": 43.98,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 2,
  "monthly_charges": 29.39,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 6,
  "monthly_charges": 38.29,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 54,
  "monthly_charges": 113.46,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 4,
  "monthly_charges": 83.83,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 54,
  "monthly_charges": 71.67,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 63,
  "monthly_charges": 85.71,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 18,
  "monthly_charges": 63.57,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 44,
  "monthly_charges": 93,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 34,
  "monthly_charges": 24.77,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 62,
  "monthly_charges": 76.6,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 14,
  "monthly_charges": 35.86,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 48,
  "monthly_charges": 32.02,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 15,
  "monthly_charges": 54.19,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 72,
  "monthly_charges": 29.18,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 62,
  "monthly_charges": 29.42,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 40,
  "monthly_charges": 51.14,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 53,
  "monthly_charges": 117.95,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 24,
  "monthly_charges": 37.53,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 26,
  "monthly_charges": 21.72,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 60,
  "monthly_charges": 96.34,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 41,
  "monthly_charges": 100.69,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 29,
  "monthly_charges": 54.63,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 15,
  "monthly_charges": 66.47,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 45,
  "monthly_charges": 84.98,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 65,
  "monthly_charges": 24.81,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 71,
  "monthly_charges": 114.91,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 9,
  "monthly_charges": 108.67,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 1,
  "monthly_charges": 46.09,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 8,
  "monthly_charges": 21.53,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 63,
  "monthly_charges": 113.34,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 11,
  "monthly_charges": 70.1,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 8,
  "monthly_charges": 73.94,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 35,
  "monthly_charges": 88.4,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 35,
  "monthly_charges": 81.59,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 33,
  "monthly_charges": 114.39,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 5,
  "monthly_charges": 114.43,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 41,
  "monthly_charges": 106.72,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 28,
  "monthly_charges": 83.64,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 7,
  "monthly_charges": 100.09,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 72,
  "monthly_charges": 87.72,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 12,
  "monthly_charges": 77.34,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 34,
  "monthly_charges": 32.85,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 33,
  "monthly_charges": 101.12,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 48,
  "monthly_charges": 102.06,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 23,
  "monthly_charges": 82.59,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 62,
  "monthly_charges": 102.04,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 37,
  "monthly_charges": 85.15,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 44,
  "monthly_charges": 40.67,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 35,
  "monthly_charges": 47.4,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 65,
  "monthly_charges": 41.46,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 47,
  "monthly_charges": 57.73,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 3,
  "monthly_charges": 23.9,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 1,
  "monthly_charges": 81.83,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 5,
  "monthly_charges": 53.66,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 14,
  "monthly_charges": 85.57,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 27,
  "monthly_charges": 58.54,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 9,
  "monthly_charges": 88.16,
  "contract": "Two year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 15,
  "monthly_charges": 54.06,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 42,
  "monthly_charges": 46.07,
  "contract": "Two year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 51,
  "monthly_charges": 69.6,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 63,
  "monthly_charges": 89.29,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 52,
  "monthly_charges": 54.83,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 4,
  "monthly_charges": 113.66,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 23,
  "monthly_charges": 23.92,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 15,
  "monthly_charges": 61.79,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 43,
  "monthly_charges": 116.76,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 29,
  "monthly_charges": 74.8,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 36,
  "monthly_charges": 62.35,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 13,
  "monthly_charges": 76.85,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 32,
  "monthly_charges": 77.59,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 71,
  "monthly_charges": 93.16,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 59,
  "monthly_charges": 32.77,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 28,
  "monthly_charges": 45,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 66,
  "monthly_charges": 78.05,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 42,
  "monthly_charges": 106.71,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 45,
  "monthly_charges": 76.19,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 62,
  "monthly_charges": 43.86,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 57,
  "monthly_charges": 87.98,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 6,
  "monthly_charges": 93.99,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 28,
  "monthly_charges": 43.82,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 28,
  "monthly_charges": 57.77,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 44,
  "monthly_charges": 73.43,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 30,
  "monthly_charges": 69.66,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 62,
  "monthly_charges": 58.96,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 62,
  "monthly_charges": 49.76,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 1,
  "monthly_charges": 30,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 27,
  "monthly_charges": 25.35,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 62,
  "monthly_charges": 115.85,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 3,
  "monthly_charges": 104.71,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 70,
  "monthly_charges": 55.49,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 72,
  "monthly_charges": 115.68,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 27,
  "monthly_charges": 87.68,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 9,
  "monthly_charges": 68.25,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 62,
  "monthly_charges": 69.3,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 37,
  "monthly_charges": 28.33,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 51,
  "monthly_charges": 29.17,
  "contract": "Two year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 44,
  "monthly_charges": 80.24,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 24,
  "monthly_charges": 75.37,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 59,
  "monthly_charges": 41.27,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 32,
  "monthly_charges": 114.62,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 52,
  "monthly_charges": 98.13,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 62,
  "monthly_charges": 31.35,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 58,
  "monthly_charges": 113.09,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 52,
  "monthly_charges": 117.42,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 12,
  "monthly_charges": 119.59,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 39,
  "monthly_charges": 25.59,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 2,
  "monthly_charges": 93.7,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 3,
  "monthly_charges": 74.59,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 56,
  "monthly_charges": 90.58,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 59,
  "monthly_charges": 116.87,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 2,
  "monthly_charges": 88.8,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 2,
  "monthly_charges": 103.7,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 54,
  "monthly_charges": 106.69,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 1,
  "monthly_charges": 103.85,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 19,
  "monthly_charges": 62.61,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 2,
  "monthly_charges": 42.26,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 53,
  "monthly_charges": 59.67,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 44,
  "monthly_charges": 109.19,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 32,
  "monthly_charges": 34.66,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 70,
  "monthly_charges": 71.33,
  "contract": "Two year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 32,
  "monthly_charges": 43.32,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 68,
  "monthly_charges": 78.13,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 55,
  "monthly_charges": 106.31,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 56,
  "monthly_charges": 108.04,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 17,
  "monthly_charges": 43.67,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 38,
  "monthly_charges": 110.77,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 24,
  "monthly_charges": 79.19,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 69,
  "monthly_charges": 55.02,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 70,
  "monthly_charges": 90.82,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 11,
  "monthly_charges": 68.17,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 16,
  "monthly_charges": 57.8,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 59,
  "monthly_charges": 90.51,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 70,
  "monthly_charges": 44.87,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 3,
  "monthly_charges": 53.03,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 20,
  "monthly_charges": 63.45,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 59,
  "monthly_charges": 45.37,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 36,
  "monthly_charges": 60.52,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 19,
  "monthly_charges": 77.15,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 67,
  "monthly_charges": 94.1,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 19,
  "monthly_charges": 96.72,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 20,
  "monthly_charges": 102.28,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 71,
  "monthly_charges": 94.42,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 52,
  "monthly_charges": 88.1,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 33,
  "monthly_charges": 43.75,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 40,
  "monthly_charges": 60.02,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 39,
  "monthly_charges": 67.77,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 1,
  "monthly_charges": 28.29,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 11,
  "monthly_charges": 72.84,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 57,
  "monthly_charges": 63.63,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 50,
  "monthly_charges": 100.21,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 23,
  "monthly_charges": 117.79,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 31,
  "monthly_charges": 75.6,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 42,
  "monthly_charges": 52.27,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 7,
  "monthly_charges": 24.34,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 16,
  "monthly_charges": 112.46,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 60,
  "monthly_charges": 111.91,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 2,
  "monthly_charges": 45.3,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 1,
  "monthly_charges": 89.54,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 48,
  "monthly_charges": 27.54,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 12,
  "monthly_charges": 36.62,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 69,
  "monthly_charges": 41.68,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 37,
  "monthly_charges": 49.45,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 32,
  "monthly_charges": 119.58,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 9,
  "monthly_charges": 89.69,
  "contract": "Two year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 19,
  "monthly_charges": 58.42,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 48,
  "monthly_charges": 93.71,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 3,
  "monthly_charges": 111.53,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 20,
  "monthly_charges": 115.87,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 24,
  "monthly_charges": 25.79,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 54,
  "monthly_charges": 59.45,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 33,
  "monthly_charges": 30.68,
  "contract": "Two year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 24,
  "monthly_charges": 53.57,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 72,
  "monthly_charges": 36.97,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 36,
  "monthly_charges": 84.68,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 38,
  "monthly_charges": 58.83,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 25,
  "monthly_charges": 42.94,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 18,
  "monthly_charges": 46.59,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 66,
  "monthly_charges": 56.03,
  "contract": "Two year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 54,
  "monthly_charges": 45.99,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 35,
  "monthly_charges": 65.32,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 61,
  "monthly_charges": 23.23,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 41,
  "monthly_charges": 47.98,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 33,
  "monthly_charges": 61.12,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 68,
  "monthly_charges": 80.28,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 33,
  "monthly_charges": 47.1,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 14,
  "monthly_charges": 33.32,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 21,
  "monthly_charges": 27.62,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 48,
  "monthly_charges": 114.05,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 20,
  "monthly_charges": 61.66,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 8,
  "monthly_charges": 78.12,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 7,
  "monthly_charges": 111.92,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 67,
  "monthly_charges": 28.27,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 17,
  "monthly_charges": 107.67,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 33,
  "monthly_charges": 75.16,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 48,
  "monthly_charges": 36.48,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 59,
  "monthly_charges": 61.13,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 22,
  "monthly_charges": 97.76,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 30,
  "monthly_charges": 68.04,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 38,
  "monthly_charges": 118.53,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 51,
  "monthly_charges": 57.67,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 54,
  "monthly_charges": 94.96,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 8,
  "monthly_charges": 59.3,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 27,
  "monthly_charges": 102.92,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 27,
  "monthly_charges": 76.91,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 21,
  "monthly_charges": 26.35,
  "contract": "Two year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 30,
  "monthly_charges": 23.68,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 28,
  "monthly_charges": 33.39,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 64,
  "monthly_charges": 21.37,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 69,
  "monthly_charges": 27.54,
  "contract": "Two year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 61,
  "monthly_charges": 89.17,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 48,
  "monthly_charges": 73.43,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 19,
  "monthly_charges": 94.99,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 4,
  "monthly_charges": 111.32,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 35,
  "monthly_charges": 78.51,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 64,
  "monthly_charges": 92.61,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 49,
  "monthly_charges": 95.71,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 17,
  "monthly_charges": 57.79,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 44,
  "monthly_charges": 44.11,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 30,
  "monthly_charges": 40.5,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 46,
  "monthly_charges": 45.14,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 6,
  "monthly_charges": 47.47,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 37,
  "monthly_charges": 40.72,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 24,
  "monthly_charges": 107.82,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 46,
  "monthly_charges": 95.7,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 53,
  "monthly_charges": 24.69,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 60,
  "monthly_charges": 46.87,
  "contract": "Two year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 63,
  "monthly_charges": 22.22,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 32,
  "monthly_charges": 69.82,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 33,
  "monthly_charges": 67.62,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 67,
  "monthly_charges": 103.14,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 18,
  "monthly_charges": 50.78,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 25,
  "monthly_charges": 101.64,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 54,
  "monthly_charges": 116.8,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 1
 },
 {
  "tenure_months": 58,
  "monthly_charges": 28.84,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 67,
  "monthly_charges": 99.18,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 46,
  "monthly_charges": 79,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 24,
  "monthly_charges": 68,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 32,
  "monthly_charges": 62.05,
  "contract": "Two year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 47,
  "monthly_charges": 98.47,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 23,
  "monthly_charges": 83.94,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 66,
  "monthly_charges": 100.5,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 27,
  "monthly_charges": 110.32,
  "contract": "One year",
  "internet_service": "No",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 2,
  "monthly_charges": 81.73,
  "contract": "One year",
  "internet_service": "DSL",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 17,
  "monthly_charges": 118.05,
  "contract": "Month-to-month",
  "internet_service": "No",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 0
 },
 {
  "tenure_months": 33,
  "monthly_charges": 80.81,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 0
 },
 {
  "tenure_months": 9,
  "monthly_charges": 83.66,
  "contract": "One year",
  "internet_service": "Fiber optic",
  "tech_support": "Yes",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 43,
  "monthly_charges": 75.48,
  "contract": "Month-to-month",
  "internet_service": "Fiber optic",
  "tech_support": "No",
  "senior_citizen": 0,
  "churned": 1
 },
 {
  "tenure_months": 48,
  "monthly_charges": 29.1,
  "contract": "Month-to-month",
  "internet_service": "DSL",
  "tech_support": "No",
  "senior_citizen": 1,
  "churned": 0
 }
];
if (typeof module !== "undefined") module.exports = CUSTOMERS;
