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
import { Timestamp } from 'firebase-admin/firestore';
import { db } from '@/firebase/admin';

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
      createdAt: Timestamp.now(),
      status: 'Pending',
      summary: summary.summary,
    };

    const referralsCollection = db.collection('referrals');
    newReferralRef = await referralsCollection.add(newReferral);

    const activityLogCollection = db.collection('activityLog');
    await activityLogCollection.add({
      action: 'AI Analysis Complete',
      details: `Referral processed for ${specialization.specialization}`,
      timestamp: Timestamp.now(),
      referralId: newReferralRef.id,
    });

    revalidatePath('/');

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
        const referralRefToUpdate = db.collection('referrals').doc(newReferralRef.id);
        await referralRefToUpdate.update({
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

    const referralRef = db.collection('referrals').doc(referralData.referralId);
    await referralRef.update({
      status: 'Processed',
    });

    const activityLogCollection = db.collection('activityLog');
    await activityLogCollection.add({
      action: 'Submitted to EPIC',
      details: `Referral ID ${referralData.referralId}`,
      timestamp: Timestamp.now(),
      referralId: referralData.referralId,
    });

    revalidatePath('/');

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
