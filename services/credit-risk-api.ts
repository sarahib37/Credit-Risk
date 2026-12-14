
import { z } from "zod";

import {
  toPredictionPayload,
  type ValidApplicant,
} from "@/lib/credit-risk-form";

const predictionResponseSchema = z.object({
  probability_of_payment_difficulties: z.number().min(0).max(1),
  probability_percentage: z.number().min(0).max(100),
  model: z.string().trim().min(1),
  interpretation: z.string().trim().min(1),
  disclaimer: z.string().trim().min(1),
});

export type CreditRiskPrediction = z.infer<
  typeof predictionResponseSchema
>;

export class PredictionApiNotConfiguredError extends Error {
  constructor() {
    super(
      "Live predictions are unavailable because the model API is not connected.",
    );
    this.name = "PredictionApiNotConfiguredError";
  }
}

export function isPredictionApiConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_API_URL?.trim());
}

export async function requestCreditRiskPrediction(
  applicant: ValidApplicant,
): Promise<CreditRiskPrediction> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL
    ?.trim()
    .replace(/\/+$/, "");

  if (!baseUrl) {
    throw new PredictionApiNotConfiguredError();
  }

  let response: Response;

  try {
    response = await fetch(`${baseUrl}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(toPredictionPayload(applicant)),
    });
  } catch {
    throw new Error(
      "The prediction service could not be reached. Check the API connection and try again.",
    );
  }

  if (!response.ok) {
    let detail = "";

    try {
      const errorBody = await response.json();
      detail = errorBody.detail
        ? ` ${String(errorBody.detail)}`
        : "";
    } catch {
      // Keep the HTTP status message if the error body is unreadable.
    }

    throw new Error(
      `The prediction service returned an error (${response.status}).${detail}`,
    );
  }

  let responseBody: unknown;

  try {
    responseBody = await response.json();
  } catch {
    throw new Error(
      "The prediction service returned an unreadable response.",
    );
  }

  const parsedResponse =
    predictionResponseSchema.safeParse(responseBody);

  if (!parsedResponse.success) {
    console.error(
      "Invalid prediction API response:",
      parsedResponse.error.flatten(),
    );

    throw new Error(
      "The prediction service response did not match the expected format.",
    );
  }

  return parsedResponse.data;
}
