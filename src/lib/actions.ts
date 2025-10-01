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
import { activityLog, referrals } from "./data";
import { revalidatePath } from "next/cache";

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

    // Add to recent referrals
    const newReferralId = `REF${String(referrals.length + 1).padStart(3, '0')}`;
    referrals.unshift({
        id: newReferralId,
        patientName: "New Patient", // Placeholder, could be extracted by AI
        referringDoctor: "Dr. Upload", // Placeholder
        specialist: specialization.specialization,
        date: new Date().toISOString().split('T')[0],
        status: "Pending",
    });

    activityLog.unshift({
      id: `ACT${activityLog.length + 1}`,
      action: "AI Analysis Complete",
      details: `Referral processed for ${specialization.specialization}`,
      timestamp: "Just now",
    });

    revalidatePath("/dashboard/referrals");
    revalidatePath("/dashboard");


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

export async function submitToEpic(referralData: {
  summary: SummarizeReferralDocumentOutput;
  specialization: InterpretReferralSpecializationOutput;
}) {
  try {
    // In a real application, you would make an API call to EPIC here.
    // For this demo, we'll just log the data to the console.
    console.log("Submitting to EPIC:", JSON.stringify(referralData, null, 2));

    // Update the status of the most recent referral
    const recentReferral = referrals[0];
    if (recentReferral) {
        recentReferral.status = "Processed";
    }

    activityLog.unshift({
        id: `ACT${activityLog.length + 1}`,
        action: "Submitted to EPIC",
        details: `Referral ID ${recentReferral?.id || 'N/A'}`,
        timestamp: "Just now",
    });
    
    revalidatePath("/dashboard/referrals");
    revalidatePath("/dashboard");

    return { success: true, message: "Data submitted to EPIC successfully." };
  } catch (error) {
    console.error("Failed to submit to EPIC", error);
    return {
      success: false,
      message: "Failed to submit data to EPIC.",
    };
  }
}