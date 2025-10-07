'use server';

import {
  summarizeReferralDocument,
  SummarizeReferralDocumentOutput,
} from '@/ai/flows/summarize-referral-document';
import {
  interpretReferralSpecialization,
  InterpretReferralSpecializationOutput,
} from '@/ai/flows/interpret-referral-specialization';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  updateDoc,
} from 'firebase/firestore';
import { db } from '@/firebase/server';

const processDocumentSchema = z.object({
  fileContent: z.string().min(10, 'File content is too short.'),
});

type State = {
  summary?: SummarizeReferralDocumentOutput;
  specialization?: InterpretReferralSpecializationOutput;
  error?: string;
  success: boolean;
  referralId?: string;
};

export async function processDocument(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = processDocumentSchema.safeParse({
    fileContent: formData.get('fileContent'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      error: validatedFields.error.flatten().fieldErrors.fileContent?.[0],
    };
  }

  const { fileContent } = validatedFields.data;
  let newReferralRef;

  try {
    const [summary, specialization] = await Promise.all([
      summarizeReferralDocument({ referralText: fileContent }),
      interpretReferralSpecialization({ documentContent: fileContent }),
    ]);

    const newReferral = {
      patientName: 'New Patient', // Placeholder, could be extracted by AI
      referringDoctor: 'Dr. Upload', // Placeholder
      specialist: specialization.specialization,
      createdAt: serverTimestamp(),
      status: 'Pending',
      summary: summary.summary,
    };

    const referralsCollection = collection(db, 'referrals');
    newReferralRef = await addDoc(referralsCollection, newReferral);

    const activityLogCollection = collection(db, 'activityLog');
    await addDoc(activityLogCollection, {
      action: 'AI Analysis Complete',
      details: `Referral processed for ${specialization.specialization}`,
      timestamp: serverTimestamp(),
      referralId: newReferralRef.id,
    });

    revalidatePath('/dashboard/referrals');
    revalidatePath('/dashboard');

    return {
      summary,
      specialization,
      success: true,
      referralId: newReferralRef.id,
    };
  } catch (e) {
    console.error(e);
    const errorMessage =
      e instanceof Error ? e.message : 'An unknown error occurred.';
    
    if (newReferralRef) {
        // If referral was created but activity log failed, update status to Error
        const referralRefToUpdate = doc(db, 'referrals', newReferralRef.id);
        await updateDoc(referralRefToUpdate, {
            status: 'Error',
            summary: 'AI processing failed after initial creation.'
        });
    }

    return {
      success: false,
      error: `AI processing failed: ${errorMessage}`,
    };
  }
}

export async function submitToEpic(referralData: {
  summary: SummarizeReferralDocumentOutput;
  specialization: InterpretReferralSpecializationOutput;
  referralId?: string;
}) {
  try {
    if (!referralData.referralId) {
      throw new Error('Referral ID is missing.');
    }
    // In a real application, you would make an API call to EPIC here.
    // For this demo, we'll just log the data to the console.
    console.log('Submitting to EPIC:', JSON.stringify(referralData, null, 2));

    const referralRef = doc(db, 'referrals', referralData.referralId);
    await updateDoc(referralRef, {
      status: 'Processed',
    });

    const activityLogCollection = collection(db, 'activityLog');
    await addDoc(activityLogCollection, {
      action: 'Submitted to EPIC',
      details: `Referral ID ${referralData.referralId}`,
      timestamp: serverTimestamp(),
      referralId: referralData.referralId,
    });

    revalidatePath('/dashboard/referrals');
    revalidatePath('/dashboard');

    return { success: true, message: 'Data submitted to EPIC successfully.' };
  } catch (error) {
    console.error('Failed to submit to EPIC', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
      success: false,
      message: `Failed to submit data to EPIC: ${errorMessage}`,
    };
  }
}
