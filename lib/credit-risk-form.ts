import { z } from "zod";

export const GENDER_OPTIONS = [
  { value: "F", label: "Female" },
  { value: "M", label: "Male" },
] as const;

export const FAMILY_STATUS_OPTIONS = [
  "Civil marriage",
  "Married",
  "Single / not married",
  "Separated",
  "Widow",
] as const;

export const EDUCATION_OPTIONS = [
  "Higher education",
  "Secondary / secondary special",
  "Incomplete higher",
  "Lower secondary",
  "Academic degree",
] as const;

export const HOUSING_OPTIONS = [
  "House / apartment",
  "Rented apartment",
  "With parents",
  "Municipal apartment",
  "Office apartment",
  "Co-op apartment",
] as const;

export const INCOME_TYPE_OPTIONS = [
  "Working",
  "Commercial associate",
  "Pensioner",
  "State servant",
  "Student",
  "Unemployed",
  "Maternity leave",
  "Businessman",
] as const;

export const CONTRACT_OPTIONS = ["Cash loans", "Revolving loans"] as const;

export const ACCOMPANIMENT_OPTIONS = [
  "Unaccompanied",
  "Family",
  "Spouse / partner",
  "Children",
  "Other A",
  "Other B",
  "Group of people",
] as const;

export const YES_NO_OPTIONS = [
  { value: "Y", label: "Yes" },
  { value: "N", label: "No" },
] as const;

export const OCCUPATION_OPTIONS = [
  "Accountants",
  "Cleaning staff",
  "Cooking staff",
  "Core staff",
  "Drivers",
  "HR staff",
  "High skill tech staff",
  "IT staff",
  "Laborers",
  "Low-skill Laborers",
  "Managers",
  "Medicine staff",
  "Private service staff",
  "Realty agents",
  "Sales staff",
  "Secretaries",
  "Security staff",
  "Waiters/barmen staff",
] as const;

export const ORGANIZATION_OPTIONS = [
  "Advertising",
  "Agriculture",
  "Bank",
  "Business Entity Type 1",
  "Business Entity Type 2",
  "Business Entity Type 3",
  "Cleaning",
  "Construction",
  "Culture",
  "Electricity",
  "Emergency",
  "Government",
  "Hotel",
  "Housing",
  "Industry: type 1",
  "Industry: type 2",
  "Industry: type 3",
  "Industry: type 4",
  "Industry: type 5",
  "Industry: type 6",
  "Industry: type 7",
  "Industry: type 8",
  "Industry: type 9",
  "Industry: type 10",
  "Industry: type 11",
  "Industry: type 12",
  "Industry: type 13",
  "Insurance",
  "Kindergarten",
  "Legal Services",
  "Medicine",
  "Military",
  "Mobile",
  "Other",
  "Police",
  "Postal",
  "Realtor",
  "Religion",
  "Restaurant",
  "School",
  "Security",
  "Security Ministries",
  "Self-employed",
  "Services",
  "Telecom",
  "Trade: type 1",
  "Trade: type 2",
  "Trade: type 3",
  "Trade: type 4",
  "Trade: type 5",
  "Trade: type 6",
  "Transport: type 1",
  "Transport: type 2",
  "Transport: type 3",
  "Transport: type 4",
  "University",
  "XNA",
] as const;

const numericField = (
  label: string,
  minimum: number,
  maximum: number,
  wholeNumber = false,
  allowNegative = false,
) => {
  const numberSchema = wholeNumber
    ? z
        .number()
        .int({ error: "Enter a whole number." })
        .min(minimum, { error: `${label} must be at least ${minimum}.` })
        .max(maximum, { error: `${label} must be ${maximum} or less.` })
    : z
        .number()
        .min(minimum, { error: `${label} is below the supported range.` })
        .max(maximum, { error: `${label} is above the supported range.` });
        const numericPattern = allowNegative
        ? /^-?\d+(?:\.\d+)?$/
        : /^\d+(?:\.\d+)?$/;

  return z
    .string()
    .trim()
    .min(1, { error: `${label} is required.` })
    .regex(numericPattern, { error: "Enter a valid number." })
    .transform(Number)
    .pipe(numberSchema);
};

const optionalNumericField = (
  label: string,
  minimum: number,
  maximum: number,
  wholeNumber = false,
  allowNegative = false,
) =>
  z.union([
    z.literal("").transform(() => null),
    numericField(label, minimum, maximum, wholeNumber, allowNegative),
  ]);

const selectField = <const T extends readonly string[]>(options: T, label: string) =>
  z.enum(options, { error: `Select ${label.toLowerCase()}.` });

const isValidDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsedDate = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value;
};

const requiredDate = (label: string) =>
  z
    .string()
    .min(1, { error: `${label} is required.` })
    .refine(isValidDate, { error: `Enter a valid ${label.toLowerCase()}.` })
    .refine((value) => value <= new Date().toISOString().slice(0, 10), {
      error: `${label} cannot be in the future.`,
    });

const optionalDate = (label: string) =>
  z.union([z.literal(""), requiredDate(label)]).transform((value) => (value === "" ? null : value));

export const applicantSchema = z.object({
  gender: z.enum(["F", "M"], { error: "Select a gender." }),
  ageYears: numericField("Age", 18, 100, true),
  familyStatus: selectField(FAMILY_STATUS_OPTIONS, "a family status"),
  children: numericField("Number of children", 0, 20, true),
  familySize: numericField("Family size", 1, 30, true),
  education: selectField(EDUCATION_OPTIONS, "an education level"),
  housingType: selectField(HOUSING_OPTIONS, "a housing type"),
  annualIncome: numericField("Annual income", 0.01, 1_000_000_000),
  creditAmount: numericField("Credit amount", 0.01, 1_000_000_000),
  annuityAmount: numericField("Annuity amount", 0.01, 100_000_000),
  goodsPrice: numericField("Goods price", 0.01, 1_000_000_000),
  incomeType: selectField(INCOME_TYPE_OPTIONS, "an income type"),
  contractType: selectField(CONTRACT_OPTIONS, "a contract type"),
  ownsCar: z.enum(["Y", "N"], { error: "Choose whether the applicant owns a car." }),
  ownsRealty: z.enum(["Y", "N"], { error: "Choose whether the applicant owns real estate." }),
  employmentYears: numericField("Employment duration", 0, 60),
  occupationType: selectField(OCCUPATION_OPTIONS, "an occupation type"),
  organizationType: selectField(ORGANIZATION_OPTIONS, "an organization type"),

  // Bank and credit bureau information
  accompaniment: selectField(
    ACCOMPANIMENT_OPTIONS,
    "an accompanying person",
  ),

  regionPopulationRelative: numericField(
    "Region population indicator",
    0,
    1,
  ),

  registrationYears: numericField(
    "Years since registration",
    0,
    100,
  ),

  hasPhone: z.enum(["Y", "N"], {
    error: "Select whether the applicant has a phone.",
  }),

  hasEmail: z.enum(["Y", "N"], {
    error: "Select whether the applicant has an email.",
  }),

  bureauHour: optionalNumericField(
    "Hourly bureau enquiries",
    0,
    1000,
    true,
  ),

  bureauDay: optionalNumericField(
    "Daily bureau enquiries",
    0,
    1000,
    true,
  ),

  bureauWeek: optionalNumericField(
    "Weekly bureau enquiries",
    0,
    1000,
    true,
  ),

  bureauMonth: optionalNumericField(
    "Monthly bureau enquiries",
    0,
    1000,
    true,
  ),

  bureauQuarter: optionalNumericField(
    "Quarterly bureau enquiries",
    0,
    1000,
    true,
  ),

  bureauYear: optionalNumericField(
    "Annual bureau enquiries",
    0,
    1000,
    true,
  ),

  externalSource1: optionalNumericField(
    "External credit score 1",
    0,
    1,
  ),

  externalSource2: optionalNumericField(
    "External credit score 2",
    0,
    1,
  ),

  externalSource3: optionalNumericField(
    "External credit score 3",
    0,
    1,
  ),

});

export type ApplicantFormValues = {
  [Field in keyof typeof applicantSchema.shape]: string;
};

export type ValidApplicant = z.output<typeof applicantSchema>;
export type ApplicantField = keyof ApplicantFormValues;

export const EMPTY_APPLICANT_FORM: ApplicantFormValues = {
  gender: "",
  ageYears: "",
  familyStatus: "",
  children: "",
  familySize: "",
  education: "",
  housingType: "",
  annualIncome: "",
  creditAmount: "",
  annuityAmount: "",
  goodsPrice: "",
  incomeType: "",
  contractType: "",
  ownsCar: "",
  ownsRealty: "",
  employmentYears: "",
  occupationType: "",
  organizationType: "",
  accompaniment: "",
  regionPopulationRelative: "",
  registrationYears: "",
  hasPhone: "",
  hasEmail: "",
  bureauHour: "",
  bureauDay: "",
  bureauWeek: "",
  bureauMonth: "",
  bureauQuarter: "",
  bureauYear: "",
  externalSource1: "",
  externalSource2: "",
  externalSource3: "",

};

export function toPredictionPayload(applicant: ValidApplicant) {
  return {
    CODE_GENDER: applicant.gender,
    DAYS_BIRTH: -Math.round(applicant.ageYears * 365.25),
    NAME_FAMILY_STATUS: applicant.familyStatus,
    CNT_CHILDREN: applicant.children,
    NAME_EDUCATION_TYPE: applicant.education,
    NAME_HOUSING_TYPE: applicant.housingType,
    AMT_INCOME_TOTAL: applicant.annualIncome,
    AMT_CREDIT: applicant.creditAmount,
    AMT_ANNUITY: applicant.annuityAmount,
    AMT_GOODS_PRICE: applicant.goodsPrice,
    NAME_INCOME_TYPE: applicant.incomeType,
    NAME_CONTRACT_TYPE: applicant.contractType,
    FLAG_OWN_CAR: applicant.ownsCar,
    FLAG_OWN_REALTY: applicant.ownsRealty,
    DAYS_EMPLOYED: -Math.round(applicant.employmentYears * 365.25),
    OCCUPATION_TYPE: applicant.occupationType,
    ORGANIZATION_TYPE: applicant.organizationType,

    NAME_TYPE_SUITE: applicant.accompaniment,

    REGION_POPULATION_RELATIVE:
      applicant.regionPopulationRelative,

    DAYS_REGISTRATION:
      -Math.round(applicant.registrationYears * 365.25),

    FLAG_PHONE: applicant.hasPhone === "Y" ? 1 : 0,
    FLAG_EMAIL: applicant.hasEmail === "Y" ? 1 : 0,

    AMT_REQ_CREDIT_BUREAU_HOUR: applicant.bureauHour,
    AMT_REQ_CREDIT_BUREAU_DAY: applicant.bureauDay,
    AMT_REQ_CREDIT_BUREAU_WEEK: applicant.bureauWeek,
    AMT_REQ_CREDIT_BUREAU_MON: applicant.bureauMonth,
    AMT_REQ_CREDIT_BUREAU_QRT: applicant.bureauQuarter,
    AMT_REQ_CREDIT_BUREAU_YEAR: applicant.bureauYear,

    EXT_SOURCE_1: applicant.externalSource1,
    EXT_SOURCE_2: applicant.externalSource2,
    EXT_SOURCE_3: applicant.externalSource3,

  };
}