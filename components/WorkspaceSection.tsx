import { ClipboardList, Database, WalletCards } from "lucide-react";

export default function WorkspaceSection() {
    function OverviewTile({
        icon: Icon,
        label,
        value,
        detail,
      }: {
        icon: typeof ClipboardList;
        label: string;
        value: string;
        detail: string;
      }) {
        return (
          <div className="flex min-h-24 items-start gap-3 rounded-lg border border-border bg-card p-4 shadow-sm">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground">{label}</p>
              <p className="mt-1 text-sm font-semibold leading-5 text-foreground">{value}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{detail}</p>
            </div>
          </div>
        );
      }

  return (
    <section aria-labelledby="page-title">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-teal">
                Applicant workspace
              </p>
              <h1 id="page-title" className="text-3xl font-semibold leading-tight text-foreground">
                Credit Risk Assessment
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                Evaluate loan applicants using machine learning to identify potential payment
                difficulties and support more informed lending decisions.
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <OverviewTile
              icon={ClipboardList}
              label="Prediction model"
              value="XGBoost"
              detail=""
            />
            <OverviewTile
              icon={Database}
              label="Dataset"
              value="Home Credit Default Risk"
              detail="Kaggle · 2018"
            />
            <OverviewTile
              icon={WalletCards}
              label="Prediction type"
              value="Binary classification"
              detail="Payment difficulty estimate"
            />
          </div>
        </section>
  )
}