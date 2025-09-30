"use server";

import {
  summarizeReferralDocument,
  SummarizeReferralDocumentOutput,
} from "@/ai/flows/summarize-referral-document";
import {
  interpretReferralSpecialization,
  InterpretReferralSpecializationOutput,
} from "@/ai/flows/interpret-referral-specialization";
import { z } from "zod";

const processDocumentSchema = z.object({
  fileContent: z.string().min(10, "File content is too short."),
});

type State = {
  summary?: SummarizeReferralDocumentOutput;
  specialization?: InterpretReferralSpecializationOutput;
  error?: string;
  success: boolean;
};

export async function processDocument(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = processDocumentSchema.safeParse({
    fileContent: formData.get("fileContent"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      error: validatedFields.error.flatten().fieldErrors.fileContent?.[0],
    };
  }

  const { fileContent } = validatedFields.data;

  try {
    const [summary, specialization] = await Promise.all([
      summarizeReferralDocument({ referralText: fileContent }),
      interpretReferralSpecialization({ documentContent: fileContent }),
    ]);

    return {
      summary,
      specialization,
      success: true,
    };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
    return {
      ...prevState,
      success: false,
      error: `AI processing failed: ${errorMessage}`,
    };
  }
}
