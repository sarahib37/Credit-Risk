# CrediScope | Credit Risk Assessment Frontend

A web-based credit risk assessment interface that enables users to submit applicant information and view machine learning-generated estimates of potential payment difficulties.

**Live application:** https://credit-risk-liart.vercel.app/  
**Frontend repository:** https://github.com/sarahib37/Credit-Risk  
**Backend repository:** https://github.com/sarahib37/credit-risk-api  
**Backend API:** https://credit-risk-api-qvc8.vercel.app/

---

## 1. Project Overview

CrediScope is an experimental credit risk assessment application built to demonstrate the integration of a machine learning model into a web-based financial assessment workflow.

The frontend provides an applicant assessment workspace where users can enter personal, financial, employment, and available credit bureau information.

Submitted information is validated in the browser and sent to a separately deployed FastAPI backend. The backend processes the applicant data using saved preprocessing artifacts and an XGBoost classification model, then returns an estimated probability of payment difficulties.

The frontend displays the returned prediction and its interpretation.

This application is an independent portfolio prototype. It is not a production banking platform or an automated loan approval system.

## 2. Problem, Approach and Result

### Problem

Machine learning predictions are more useful when they can be accessed through an understandable interface rather than requiring users to interact directly with Python scripts or API endpoints.

The objective was to build a user-friendly web application that connects applicant information to a deployed credit risk classification model.

### Approach

The frontend was developed using Next.js and TypeScript.

The implementation includes:

- A structured applicant information form.
- Grouped input sections for personal, financial, employment, and bank/credit bureau information.
- Client-side form validation using Zod.
- Reusable form components and UI elements.
- A dedicated API service for communicating with the FastAPI backend.
- Response validation before displaying prediction results.
- Loading, error, and API connection states.
- A responsive interface for different screen sizes.

### Result

The application is deployed on Vercel and connected to the independently deployed FastAPI prediction service.

Users can:
- Enter applicant information through the web interface.
- Submit validated information for assessment.
- Receive a model-generated probability estimate.
- View an interpretation of the prediction.
- Reset the form and perform another assessment.

## 3. Application Workflow

```text
             User opens CrediScope
                      |
                      v
             Applicant Workspace
                      |
                      v
            Enter Applicant Details
                      |
                      v
             Client-side Validation
                  (Zod)
                      |
             +--------+--------+
             |                 |
          Invalid             Valid
             |                 |
             v                 v
       Display Errors     Build API Payload
                               |
                               v
                       POST /predict
                               |
                               v
                        FastAPI Backend
                               |
                               v
                      XGBoost Prediction
                               |
                               v
                       JSON Response
                               |
                               v
                     Response Validation
                            (Zod)
                               |
                               v
                      Display Prediction
```

The frontend and backend are maintained in separate GitHub repositories and deployed independently.

## 4. Application Features

### Applicant information

The form is divided into sections to make data entry easier.

**Personal information**
- Gender
- Age
- Family status
- Number of children
- Family size
- Education level
- Housing type

**Financial information**
- Annual income
- Credit amount
- Annuity amount
- Goods price
- Income type
- Contract type
- Car ownership
- Real estate ownership

**Employment information**
- Employment duration
- Occupation type
- Organization type

**Bank and credit bureau information**
- Accompanying person
- Regional population indicator
- Registration duration
- Phone availability
- Email availability
- Credit bureau enquiry information
- External credit scores

The interface distinguishes applicant-provided information from additional information that may be obtained from bank records and credit bureau reports.

### Form validation

Zod is used to validate applicant information before a prediction request is submitted.

The validation workflow helps prevent invalid or incomplete submissions and provides field-level feedback.

### API integration

The frontend communicates with the backend through a dedicated service module.

The service:
- Checks whether the API URL is configured.
- Converts validated form data into the expected backend payload.
- Sends prediction requests to the `/predict` endpoint.
- Handles unsuccessful API responses.
- Validates returned prediction data before passing it to the interface.

### Prediction results

When a valid response is received, the interface displays the estimated probability of payment difficulties and the model's interpretation.

The frontend does not independently calculate or determine the applicant's risk score. Prediction results come from the backend model.

## 5. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | React application framework |
| React | Component-based user interface |
| TypeScript | Static typing |
| Tailwind CSS | Styling and responsive layouts |
| shadcn/ui | Reusable interface components |
| Radix UI | Accessible UI primitives |
| Zod | Form and API response validation |
| Lucide React | Interface icons |
| Vercel | Frontend deployment |

## 6. Repository Structure

```text
Credit-Risk/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   └── ui/
│
├── hooks/
│
├── lib/
│   └── credit-risk-form.ts
│
├── public/
│
├── services/
│   └── credit-risk-api.ts
│
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
└── .gitignore
```

### Key directories and files

| Path | Responsibility |
|---|---|
| `app/` | Next.js App Router pages, application layout and global styles. |
| `components/ui/` | Reusable interface components. |
| `hooks/` | Reusable React hooks. |
| `lib/credit-risk-form.ts` | Applicant form schema, field definitions, validation and payload preparation. |
| `services/credit-risk-api.ts` | Backend API communication and prediction response validation. |
| `public/` | Static assets. |
| `package.json` | Project scripts and dependencies. |

## 7. Backend Integration

The frontend relies on a separately deployed FastAPI backend.

### Backend endpoint

```text
POST https://credit-risk-api-qvc8.vercel.app/predict
```

The API URL is configured through an environment variable.

### Environment configuration

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=https://credit-risk-api-qvc8.vercel.app
```

For local development, the API can instead point to:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

Restart the Next.js development server after modifying environment variables.

**Important:** `NEXT_PUBLIC_` variables are exposed to browser-side code. Only use this prefix for values that are safe to make public, such as the API base URL. Never place private API keys or credentials in this variable.

### Request and response handling

The frontend sends applicant information to the backend using the API service module.

The response is validated against the expected prediction structure before being displayed.

For details about the prediction schema, preprocessing pipeline, model artifacts and backend setup, see the [backend repository](https://github.com/sarahib37/credit-risk-api).

## 8. Running Locally

### Prerequisites

- Node.js (compatible with the installed Next.js version).
- npm.
- Git.
- Access to the CrediScope backend API, either locally or through its deployed URL.

### Clone the repository

```bash
git clone https://github.com/sarahib37/Credit-Risk.git

cd Credit-Risk
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_API_URL=https://credit-risk-api-qvc8.vercel.app
```

### Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Create a production build

```bash
npm run build
```

### Start the production server locally

```bash
npm run start
```

Run the production build before starting the production server.

## 9. Deployment

The frontend is deployed independently on Vercel.

**Live application:**

https://credit-risk-liart.vercel.app/

The backend is deployed separately:

https://credit-risk-api-qvc8.vercel.app/

The frontend uses the `NEXT_PUBLIC_API_URL` environment variable to identify the backend API.

For a Vercel deployment, configure this variable in the project's Environment Variables settings and redeploy after changing it.

## 10. Limitations and Responsible Use

CrediScope is an experimental portfolio application.

- Predictions depend on the quality and availability of submitted applicant information.
- The frontend does not independently verify the accuracy of external bank or credit bureau information.
- The model's predictions are estimates, not guarantees of repayment or default.
- The application has not been established as suitable for real-world lending decisions.
- The system does not replace human assessment, regulatory checks or a complete credit underwriting process.

The application should not be used as the sole basis for approving, rejecting or pricing a loan.

## 11. Future Improvements

- Expand automated component and integration testing.
- Improve accessibility and keyboard navigation.
- Add clearer API failure and recovery states.
- Improve form usability and input guidance.
- Add more comprehensive validation for financial and demographic fields.
- Improve frontend monitoring and error reporting.
- Add an assessment history feature where appropriate privacy and security controls are in place.
- Improve the presentation of model limitations and prediction explanations.

---

**Project:** CrediScope | Credit Risk Assessment

**Frontend repository:** https://github.com/sarahib37/Credit-Risk

**Backend repository:** https://github.com/sarahib37/credit-risk-api

**Live application:** https://credit-risk-liart.vercel.app/

Developed as an independent machine learning and software engineering portfolio project.
