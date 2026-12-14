
"use client";

import { useState, type FormEvent, type Dispatch, type SetStateAction } from "react";

import {
  applicantSchema,
  EDUCATION_OPTIONS,
  EMPTY_APPLICANT_FORM,
  FAMILY_STATUS_OPTIONS,
  GENDER_OPTIONS,
  HOUSING_OPTIONS,
  INCOME_TYPE_OPTIONS,
  OCCUPATION_OPTIONS,
  ORGANIZATION_OPTIONS,
  CONTRACT_OPTIONS,
  YES_NO_OPTIONS,
  type ApplicantField,
  type ApplicantFormValues,
  ACCOMPANIMENT_OPTIONS,
} from "@/lib/credit-risk-form";

import {
  isPredictionApiConfigured,
  requestCreditRiskPrediction,
  type CreditRiskPrediction,
} from "@/services/credit-risk-api";

import {
  AlertCircle,
  RotateCcw,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SelectOption = {
  label: string;
  value: string;
};

type CreditFormProps = {
  setPrediction: Dispatch<SetStateAction<CreditRiskPrediction | null>>;
  setAssessmentError: Dispatch<SetStateAction<string | null>>;
  setIsSubmitting: Dispatch<SetStateAction<boolean>>;
};

const toSelectOptions = (
  values: readonly string[],
): SelectOption[] =>
  values.map((value) => ({
    value,
    label: value,
  }));

const familyStatusChoices = toSelectOptions(FAMILY_STATUS_OPTIONS);
const genderChoices = GENDER_OPTIONS;
const educationChoices = toSelectOptions(EDUCATION_OPTIONS);
const housingChoices = toSelectOptions(HOUSING_OPTIONS);
const incomeChoices = toSelectOptions(INCOME_TYPE_OPTIONS);
const contractChoices = toSelectOptions(CONTRACT_OPTIONS);
const occupationChoices = toSelectOptions(OCCUPATION_OPTIONS);
const organizationChoices = toSelectOptions(ORGANIZATION_OPTIONS);
const yesNoChoices = YES_NO_OPTIONS;

export default function CreditForm({
  setPrediction,
  setAssessmentError,
  setIsSubmitting,
}: CreditFormProps) {
  const [applicant, setApplicant] =
    useState<ApplicantFormValues>(EMPTY_APPLICANT_FORM);

  const [errors, setErrors] = useState<
    Partial<Record<ApplicantField, string>>
  >({});

  const [apiStatus, setApiStatus] = useState<
    "configured" | "responding" | "unavailable"
  >(
    isPredictionApiConfigured()
      ? "configured"
      : "unavailable",
  );

  const updateApplicant = (
    name: ApplicantField,
    value: string,
  ) => {
    setApplicant((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }));

    setPrediction(null);
    setAssessmentError(null);
  };

  const resetForm = () => {
    setApplicant(EMPTY_APPLICANT_FORM);
    setErrors({});
    setPrediction(null);
    setAssessmentError(null);

    setApiStatus(
      isPredictionApiConfigured()
        ? "configured"
        : "unavailable",
    );
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setPrediction(null);
    setAssessmentError(null);

    const parsedApplicant =
      applicantSchema.safeParse(applicant);

    if (!parsedApplicant.success) {
      const nextErrors: Partial<
        Record<ApplicantField, string>
      > = {};

      for (const issue of parsedApplicant.error.issues) {
        const field = issue.path[0];

        if (
          typeof field === "string" &&
          field in EMPTY_APPLICANT_FORM
        ) {
          nextErrors[field as ApplicantField] ??=
            issue.message;
        }
      }

      setErrors(nextErrors);
      return;
    }

    if (!isPredictionApiConfigured()) {
      setAssessmentError(
        "The prediction API is not configured. Please check your NEXT_PUBLIC_API_URL environment variable.",
      );

      setApiStatus("unavailable");
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const result = await requestCreditRiskPrediction(
        parsedApplicant.data,
      );

      setPrediction(result);
      setApiStatus("responding");
    } catch (error) {
      setApiStatus("unavailable");

      setAssessmentError(
        error instanceof Error
          ? error.message
          : "The assessment could not be completed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderInput = (
    name: ApplicantField,
    label: string,
    placeholder: string,
    options?: {
      min?: number;
      max?: number;
      step?: number;
      type?: string;
    },
  ) => (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>

      <Input
        id={name}
        name={name}
        type={options?.type ?? "number"}
        value={applicant[name] ?? ""}
        onChange={(event) =>
          updateApplicant(name, event.target.value)
        }
        placeholder={placeholder}
        min={options?.min}
        max={options?.max}
        step={options?.step ?? "any"}
        aria-invalid={Boolean(errors[name])}
      />

      {errors[name] && (
        <p className="text-xs text-destructive">
          {errors[name]}
        </p>
      )}
    </div>
  );

  const renderSelect = (
    name: ApplicantField,
    label: string,
    placeholder: string,
    options: readonly SelectOption[],
  ) => (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>

      <Select
        value={String(applicant[name] ?? "")}
        onValueChange={(value) =>
          updateApplicant(name, value)
        }
      >
        <SelectTrigger
          id={name}
          aria-invalid={Boolean(errors[name])}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {errors[name] && (
        <p className="text-xs text-destructive">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <section
      className="mt-9 space-y-6"
      aria-labelledby="applicant-heading"
    >
      <div className="rounded-lg border border-border bg-card shadow-sm">
        <div className="flex flex-col gap-3 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h2
              id="applicant-heading"
              className="text-lg font-semibold"
            >
              Applicant Information
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Enter applicant details to generate an experimental
              credit risk assessment.
            </p>
          </div>

          <span className="text-xs text-muted-foreground">
            Required fields are validated before submission
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-7 px-5 py-6 sm:px-7"
        >
          {/* Personal information */}
          <section>
            <h3 className="mb-4 font-semibold">
              Personal information
            </h3>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {renderSelect(
                "gender",
                "Gender",
                "Select gender",
                genderChoices,
              )}

              {renderInput(
                "ageYears",
                "Age (years)",
                "e.g. 32",
                {
                  min: 18,
                  max: 100,
                  step: 1,
                },
              )}

              {renderSelect(
                "familyStatus",
                "Family status",
                "Select status",
                familyStatusChoices,
              )}

              {renderInput(
                "children",
                "Number of children",
                "e.g. 1",
                {
                  min: 0,
                  max: 20,
                  step: 1,
                },
              )}

              {renderInput(
                "familySize",
                "Family size",
                "e.g. 3",
                {
                  min: 1,
                  max: 30,
                  step: 1,
                },
              )}

              {renderSelect(
                "education",
                "Education level",
                "Select education",
                educationChoices,
              )}

              {renderSelect(
                "housingType",
                "Housing type",
                "Select housing",
                housingChoices,
              )}
            </div>
          </section>

          <div className="border-t border-border" />

          {/* Financial information */}
          <section>
            <h3 className="mb-4 font-semibold">
              Financial information
            </h3>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {renderInput(
                "annualIncome",
                "Annual income",
                "e.g. 180000",
                {
                  min: 0.01,
                  max: 1_000_000_000,
                },
              )}

              {renderInput(
                "creditAmount",
                "Credit amount",
                "e.g. 450000",
                {
                  min: 0.01,
                  max: 1_000_000_000,
                },
              )}

              {renderInput(
                "annuityAmount",
                "Annuity amount",
                "e.g. 25000",
                {
                  min: 0.01,
                  max: 100_000_000,
                },
              )}

              {renderInput(
                "goodsPrice",
                "Goods price",
                "e.g. 400000",
                {
                  min: 0.01,
                  max: 1_000_000_000,
                },
              )}

              {renderSelect(
                "incomeType",
                "Income type",
                "Select income type",
                incomeChoices,
              )}

              {renderSelect(
                "contractType",
                "Contract type",
                "Select contract",
                contractChoices,
              )}

              {renderSelect(
                "ownsCar",
                "Owns a car",
                "Select yes or no",
                yesNoChoices,
              )}

              {renderSelect(
                "ownsRealty",
                "Owns real estate",
                "Select yes or no",
                yesNoChoices,
              )}
            </div>
          </section>

          <div className="border-t border-border" />

          {/* Employment information */}
          <section>
            <h3 className="mb-4 font-semibold">
              Employment information
            </h3>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {renderInput(
                "employmentYears",
                "Employment duration (years)",
                "e.g. 5",
                {
                  min: 0,
                  max: 60,
                  step: 0.1,
                },
              )}

              {renderSelect(
                "occupationType",
                "Occupation type",
                "Select occupation",
                occupationChoices,
              )}

              {renderSelect(
                "organizationType",
                "Organization type",
                "Select organization",
                organizationChoices,
              )}
            </div>
          </section>


          {/* Bank and credit bureau information */}
          <section>
            <h3 className="mb-2 font-semibold">
              Bank and credit bureau information
            </h3>

            <p className="mb-4 text-sm text-muted-foreground">
              Enter information obtained from the applicant's bank records
              and available credit bureau reports. Leave unavailable
              numerical information blank.
            </p>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {renderSelect(
              "accompaniment",
              "Who accompanied the applicant?",
              "Select accompanying person",
              toSelectOptions(ACCOMPANIMENT_OPTIONS),
            )}

              {renderInput(
                "regionPopulationRelative",
                "Region population indicator",
                "e.g. 0.035792",
                { min: 0, max: 1, step: 0.000001 },
              )}

              {renderInput(
                "registrationYears",
                "Years since registration",
                "e.g. 3",
                { min: 0, max: 100, step: 0.1 },
              )}

              {renderSelect(
                "hasPhone",
                "Has a phone",
                "Select yes or no",
                YES_NO_OPTIONS,
              )}

              {renderSelect(
                "hasEmail",
                "Has an email",
                "Select yes or no",
                YES_NO_OPTIONS,
              )}
            </div>

            <div className="mt-7">
              <h4 className="mb-3 text-sm font-semibold">
                Credit bureau enquiries
              </h4>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {renderInput(
                  "bureauHour",
                  "Hourly enquiries",
                  "e.g. 0",
                  { min: 0, max: 1000, step: 1 },
                )}

                {renderInput(
                  "bureauDay",
                  "Daily enquiries",
                  "e.g. 0",
                  { min: 0, max: 1000, step: 1 },
                )}

                {renderInput(
                  "bureauWeek",
                  "Weekly enquiries",
                  "e.g. 1",
                  { min: 0, max: 1000, step: 1 },
                )}

                {renderInput(
                  "bureauMonth",
                  "Monthly enquiries",
                  "e.g. 2",
                  { min: 0, max: 1000, step: 1 },
                )}

                {renderInput(
                  "bureauQuarter",
                  "Quarterly enquiries",
                  "e.g. 0",
                  { min: 0, max: 1000, step: 1 },
                )}

                {renderInput(
                  "bureauYear",
                  "Annual enquiries",
                  "e.g. 3",
                  { min: 0, max: 1000, step: 1 },
                )}
              </div>
            </div>

            <div className="mt-7">
              <h4 className="mb-2 text-sm font-semibold">
                External credit scores
              </h4>

              <p className="mb-4 text-sm text-muted-foreground">
                Enter scores between 0 and 1 from the available external
                credit data.
              </p>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {renderInput(
                  "externalSource1",
                  "External source 1",
                  "e.g. 0.3563",
                  { min: 0, max: 1, step: 0.000001 },
                )}

                {renderInput(
                  "externalSource2",
                  "External source 2",
                  "e.g. 0.2859",
                  { min: 0, max: 1, step: 0.000001 },
                )}

                {renderInput(
                  "externalSource3",
                  "External source 3",
                  "e.g. 0.7463",
                  { min: 0, max: 1, step: 0.000001 },
                )}
              </div>
            </div>
          </section>


          {/* Validation errors */}
          {Object.keys(errors).length > 0 && (
            <div
              className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive"
              role="alert"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0" />

              <span>
                Review the required fields and correct the highlighted
                values.
              </span>
            </div>
          )}

          {/* Form actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
            >
              <RotateCcw aria-hidden="true" />
              Clear form
            </Button>

            <Button
              type="submit"
              size="lg"
              className="min-w-52"
            >
              <ShieldCheck aria-hidden="true" />
              Assess Credit Risk
            </Button>
          </div>
        </form>
      </div>

      {/* API status */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span
          className={`size-2 rounded-full ${
            apiStatus === "responding"
              ? "bg-green-500"
              : apiStatus === "configured"
                ? "bg-yellow-500"
                : "bg-red-500"
          }`}
        />

        API status:{" "}
        {apiStatus === "responding"
          ? "Connected"
          : apiStatus === "configured"
            ? "Configured"
            : "Unavailable"}
      </div>
    </section>
  );
}
