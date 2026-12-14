import { Building2, ClipboardList, Database } from 'lucide-react';
import type { ReactNode } from "react";

type Props = {}

function ModelTag({ children }: { children: ReactNode }) {
    return <span className="rounded-md border border-border bg-card px-2.5 py-1 font-medium text-foreground">{children}</span>;
}

function ModelFact({
    icon: Icon,
    label,
    value,
  }: {
    icon: typeof Database;
    label: string;
    value: string;
  }) {
    return (
      <div className="flex items-start gap-2.5">
        <Icon className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
        <div>
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <p className="mt-1 text-sm font-medium leading-5 text-foreground">{value}</p>
        </div>
      </div>
    );
}

export default function Footnote({}: Props) {
    
  return (
    <section className="mt-10 border-t border-border pt-8" aria-labelledby="model-heading">
          <div className="grid gap-7 md:grid-cols-[1.05fr_1fr] md:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-teal">Reference</p>
              <h2 id="model-heading" className="mt-1 text-lg font-semibold">About the Model</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                CrediScope is designed for a binary classification model trained on the Home Credit
                Default Risk dataset. The API connection is planned separately; no model performance
                claims are shown here.
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              <ModelFact icon={Database} label="Dataset source" value="Kaggle | Home Credit Default Risk" />
              <ModelFact icon={Building2} label="Training applications" value="307,511" />
              <ModelFact icon={ClipboardList} label="Target variable" value="TARGET" />
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Target values</p>
                <p className="text-sm text-foreground"><span className="font-semibold">0</span> · No payment difficulties</p>
                <p className="text-sm text-foreground"><span className="font-semibold">1</span> · Payment difficulties</p>
              </div>
            </div>
          </div>
        </section>
  )
}