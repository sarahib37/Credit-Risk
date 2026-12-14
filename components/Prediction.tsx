
import { AlertCircle, CircleHelp, LoaderCircle } from "lucide-react";
import { CreditRiskPrediction } from "@/services/credit-risk-api";
import PredictionResult from "./PredictionResult";

type PredictionProps = {
  assessmentError: string | null;
  apiConfigured: boolean;
  isSubmitting: boolean;
  prediction: CreditRiskPrediction | null;
};

export default function Prediction({
  assessmentError,
  apiConfigured,
  isSubmitting,
  prediction,
}: PredictionProps) {
  return (
    <section className="mt-9" aria-labelledby="results-heading">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-teal">
            Assessment output
          </p>
          <h2 id="results-heading" className="mt-1 text-lg font-semibold">
            Prediction Results
          </h2>
        </div>

        <p className="text-xs text-muted-foreground">
          Results appear only after a live model response.
        </p>
      </div>

      {assessmentError && (
        <div
          className="mb-4 flex items-start gap-3 rounded-lg border border-risk-caution/30 bg-risk-caution/5 px-4 py-3.5"
          role="alert"
        >
          <AlertCircle
            className="mt-0.5 size-5 shrink-0 text-risk-caution"
            aria-hidden="true"
          />

          <div>
            <p className="text-sm font-semibold text-foreground">
              {apiConfigured
                ? "Assessment unavailable"
                : "Model not connected"}
            </p>

            <p className="mt-1 text-sm leading-5 text-muted-foreground">
              {assessmentError}
            </p>

            {!apiConfigured && (
              <p className="mt-1 text-sm leading-5 text-muted-foreground">
                Configure the prediction API URL to enable live assessments.
              </p>
            )}
          </div>
        </div>
      )}

      {isSubmitting ? (
        <div
          className="flex min-h-36 items-center justify-center gap-3 rounded-lg border border-border bg-card px-5 py-8 shadow-sm"
          aria-live="polite"
        >
          <LoaderCircle
            className="size-5 animate-spin text-teal"
            aria-hidden="true"
          />
          <span className="text-sm font-medium text-muted-foreground">
            Waiting for the prediction service…
          </span>
        </div>
      ) : prediction ? (
        <PredictionResult prediction={prediction} />
      ) : (
        <div className="flex min-h-36 flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card px-5 py-8 text-center">
          <CircleHelp
            className="size-6 text-muted-foreground"
            aria-hidden="true"
          />

          <p className="mt-3 text-sm font-medium text-foreground">
            Your assessment will appear here.
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            No prediction has been generated.
          </p>
        </div>
      )}

      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        This prediction is a machine-learning estimate based on the
        information provided. It should not be treated as a definitive
        lending decision.
      </p>
    </section>
  );
}
