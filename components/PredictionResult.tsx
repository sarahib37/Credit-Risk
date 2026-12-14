
import type { CreditRiskPrediction } from "@/services/credit-risk-api";
import {
  AlertCircle,
  BadgeCheck,
  CheckCircle2,
} from "lucide-react";

type Props = {
  prediction: CreditRiskPrediction;
};

export default function PredictionResult({ prediction }: Props) {
  const hasPaymentDifficulties =
    prediction.probability_of_payment_difficulties >= 0.5;

  const classification = hasPaymentDifficulties
    ? "Higher Risk"
    : "Lower Risk";

  const meterColor = hasPaymentDifficulties
    ? "bg-risk-high"
    : "bg-risk-low";

  const riskColor = hasPaymentDifficulties
    ? "text-risk-high"
    : "text-risk-low";

  const probabilityLabel = new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(prediction.probability_of_payment_difficulties);

  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div
            className={`inline-flex items-center gap-2 rounded-md px-2.5 py-1 text-xs font-semibold ${
              hasPaymentDifficulties
                ? "bg-risk-high/10 text-risk-high"
                : "bg-risk-low/10 text-risk-low"
            }`}
          >
            {hasPaymentDifficulties ? (
              <AlertCircle className="size-3.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
            )}

            {classification}
          </div>

          <p className="mt-3 text-3xl font-semibold leading-tight text-foreground">
            {probabilityLabel}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Probability of payment difficulties
          </p>
        </div>

        <div className="rounded-md border border-border bg-background px-4 py-3 sm:min-w-56">
          <p className="text-xs font-medium text-muted-foreground">
            Model interpretation
          </p>

          <p className="mt-1 text-sm font-semibold text-foreground">
            {prediction.interpretation}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between gap-3 text-xs">
          <span className="font-medium text-muted-foreground">
            Risk indicator
          </span>

          <span className={`font-semibold ${riskColor}`}>
            {probabilityLabel}
          </span>
        </div>

        <div
          className="h-2.5 overflow-hidden rounded-full bg-muted"
          role="meter"
          aria-label="Probability of payment difficulties"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={prediction.probability_percentage}
        >
          <div
            className={`h-full rounded-full transition-[width] duration-500 ${meterColor}`}
            style={{
              width: `${prediction.probability_percentage}%`,
            }}
          />
        </div>
      </div>

      <div className="mt-6 grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            Model
          </p>

          <p className="mt-1 text-sm font-semibold text-foreground">
            {prediction.model}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-muted-foreground">
            Probability
          </p>

          <p className="mt-1 text-sm font-semibold text-foreground">
            {prediction.probability_percentage}%
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 text-xs text-risk-low">
        <BadgeCheck
          className="mt-0.5 size-4 shrink-0"
          aria-hidden="true"
        />

        <span>Response received from the prediction API.</span>
      </div>

      <p className="mt-4 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">
        {prediction.disclaimer}
      </p>
    </div>
  );
}
