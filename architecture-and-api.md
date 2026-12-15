# CrediScope | System Architecture and API Documentation

## 1. System Overview

CrediScope is a web-based credit risk assessment prototype consisting of two independently deployed applications:

- **Frontend:** A Next.js application that collects applicant information and displays prediction results.
- **Backend:** A FastAPI service that validates incoming data, applies saved preprocessing transformations, and generates predictions using an XGBoost classifier.

The frontend and backend communicate through HTTP requests. The backend exposes a REST API, while the frontend consumes the API through a dedicated service module.

## 2. System Architecture

```text
                    APPLICANT
                        |
                        v
              NEXT.JS FRONTEND
              (Applicant Form)
                        |
                 Zod Validation
                        |
                        v
                API Service Layer
                        |
                  POST /predict
                        |
                        v
                 FASTAPI BACKEND
                        |
                Pydantic Validation
                        |
                        v
                PREPROCESSING
                        |
             +----------+----------+
             |                     |
             v                     v
       Numerical Imputer    Categorical Encoder
             |                     |
             +----------+----------+
                        |
                        v
                FEATURE ALIGNMENT
                  (139 Features)
                        |
                        v
                XGBOOST CLASSIFIER
                        |
                        v
                PREDICTION OUTPUT
                        |
                  JSON RESPONSE
                        |
                        v
              NEXT.JS FRONTEND
                        |
                        v
              RESULTS INTERFACE
```

### 2.1 Frontend

The frontend is built with Next.js and TypeScript.

Its responsibilities include:

- Collecting applicant information through a structured form.
- Validating form inputs before submission.
- Preparing applicant data in the format expected by the backend.
- Sending HTTP requests to the prediction API.
- Handling loading states and API errors.
- Displaying prediction probabilities and their interpretation.

The API integration is separated into a service module to keep communication logic distinct from the interface.

### 2.2 Backend

The backend is built with FastAPI and Python.

Its responsibilities include:

- Exposing HTTP endpoints.
- Validating incoming applicant information using Pydantic.
- Preparing the input data for model inference.
- Applying the saved numerical imputer and categorical encoder.
- Aligning the processed features with the model's expected feature order.
- Generating prediction probabilities using the trained XGBoost classifier.
- Returning structured JSON responses.

### 2.3 Model Inference

The backend loads four serialized artifacts:

| Artifact | Purpose |
|---|---|
| `credit_risk_model.pkl` | Trained XGBoost classifier |
| `credit_risk_imputer.pkl` | Handles missing numerical values |
| `credit_risk_encoder.pkl` | Encodes categorical variables |
| `feature_names.pkl` | Preserves the expected feature order |

The preprocessing pipeline produces 139 features for model inference.

The classifier uses `predict_proba()` to estimate the probability associated with the payment-difficulties class.

## 3. API Documentation

### Base URL

Production API:

`https://credit-risk-api-qvc8.vercel.app`

### 3.1 Health Endpoint

**Method:** `GET`

**Route:** `/`

**Purpose:** Checks API availability and reports whether the model has loaded successfully.

Example request:

```http
GET /
```

Example response:

```json
{
  "message": "Credit Risk Assessment API is running",
  "model_loaded": true,
  "expected_features": 139
}
```

### 3.2 Prediction Endpoint

**Method:** `POST`

**Route:** `/predict`

**Purpose:** Accepts applicant information and returns an estimated probability of payment difficulties.

Example request:

```http
POST /predict
Content-Type: application/json
```

Example request body:

```json
{
  "CNT_CHILDREN": 0,
  "AMT_INCOME_TOTAL": 180000,
  "AMT_CREDIT": 500000,
  "AMT_ANNUITY": 25000,
  "AMT_GOODS_PRICE": 450000,
  "REGION_POPULATION_RELATIVE": 0.018,
  "DAYS_BIRTH": -12000,
  "DAYS_EMPLOYED": -1500,
  "DAYS_REGISTRATION": -2000,
  "FLAG_PHONE": 1,
  "FLAG_EMAIL": 0,
  "AMT_REQ_CREDIT_BUREAU_HOUR": 0,
  "AMT_REQ_CREDIT_BUREAU_DAY": 0,
  "AMT_REQ_CREDIT_BUREAU_WEEK": 0,
  "AMT_REQ_CREDIT_BUREAU_MON": 0,
  "AMT_REQ_CREDIT_BUREAU_QRT": 0,
  "AMT_REQ_CREDIT_BUREAU_YEAR": 1,
  "EXT_SOURCE_1": null,
  "EXT_SOURCE_2": 0.5,
  "EXT_SOURCE_3": 0.6,
  "NAME_CONTRACT_TYPE": "Cash loans",
  "CODE_GENDER": "M",
  "FLAG_OWN_CAR": "Y",
  "FLAG_OWN_REALTY": "Y",
  "NAME_TYPE_SUITE": "Unaccompanied",
  "NAME_INCOME_TYPE": "Working",
  "NAME_EDUCATION_TYPE": "Higher education",
  "NAME_FAMILY_STATUS": "Married",
  "NAME_HOUSING_TYPE": "House / apartment",
  "OCCUPATION_TYPE": "Laborers",
  "ORGANIZATION_TYPE": "Business Entity Type 3"
}
```

This is an illustrative request. The accepted fields, types, optionality and defaults are determined by the backend's Pydantic request model.

### Successful response

Example response:

```json
{
  "probability_of_payment_difficulties": 0.0572,
  "probability_percentage": 5.72,
  "model": "XGBoost Classifier",
  "interpretation": "Lower estimated probability of payment difficulties",
  "disclaimer": "Experimental portfolio model. This result is not a loan approval or rejection recommendation."
}
```

The numerical values are illustrative. Actual predictions depend on the submitted applicant information.

### Response fields

| Field | Type | Description |
|---|---|---|
| `probability_of_payment_difficulties` | Number | Estimated probability between 0 and 1. |
| `probability_percentage` | Number | Probability expressed as a percentage. |
| `model` | String | Name of the prediction model. |
| `interpretation` | String | Human-readable interpretation of the estimate. |
| `disclaimer` | String | Responsible-use notice. |

## 4. API Documentation Interface

FastAPI provides automatically generated interactive documentation.

- **Swagger UI:** `https://credit-risk-api-qvc8.vercel.app/docs`
- **ReDoc:** `https://credit-risk-api-qvc8.vercel.app/redoc`

Swagger UI allows developers to inspect endpoint definitions, submit test requests and review API responses.

## 5. Frontend Integration

The frontend obtains the backend URL from an environment variable:

```env
NEXT_PUBLIC_API_URL=https://credit-risk-api-qvc8.vercel.app
```

The API service uses this base URL when sending prediction requests.

The integration follows this sequence:

1. An applicant's information is entered into the frontend form.
2. The frontend validates the information.
3. The service prepares the request payload.
4. A POST request is sent to `/predict`.
5. The backend validates and preprocesses the submitted information.
6. The XGBoost classifier generates a probability estimate.
7. The backend returns a JSON response.
8. The frontend validates and displays the returned result.

## 6. Deployment

| Component | Platform | Repository |
|---|---|---|
| Frontend | Vercel | [Credit-Risk](https://github.com/sarahib37/Credit-Risk) |
| Backend API | Vercel | [credit-risk-api](https://github.com/sarahib37/credit-risk-api) |

**Live application:** https://credit-risk-liart.vercel.app/

**Backend API:** https://credit-risk-api-qvc8.vercel.app/

## 7. Limitations and Responsible Use

CrediScope is an experimental portfolio application.

Its predictions are statistical estimates based on a historical dataset. They are not verified lending decisions, guarantees of repayment, or recommendations to approve or reject an applicant.

The application has not been established as suitable for production credit underwriting.
