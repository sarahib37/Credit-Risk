"use client";

import { useState } from "react";

import Header from "@/components/Header";
import WorkspaceSection from "@/components/WorkspaceSection";
import CreditForm from "@/components/CreditForm";
import Prediction from "@/components/Prediction";
import Footnote from "@/components/Footnote";
import Footer from "@/components/Footer";

import {
  isPredictionApiConfigured,
  type CreditRiskPrediction,
} from "@/services/credit-risk-api";

export default function Index() {
  const [prediction, setPrediction] =
    useState<CreditRiskPrediction | null>(null);

  const [assessmentError, setAssessmentError] =
    useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const apiConfigured = isPredictionApiConfigured();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <WorkspaceSection />

        <CreditForm
          setPrediction={setPrediction}
          setAssessmentError={setAssessmentError}
          setIsSubmitting={setIsSubmitting}
        />

        <Prediction
          assessmentError={assessmentError}
          apiConfigured={apiConfigured}
          isSubmitting={isSubmitting}
          prediction={prediction}
        />

        <Footnote />
      </main>

      <Footer />
    </div>
  );
}