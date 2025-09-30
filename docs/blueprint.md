# **App Name**: ReferralFlow

## Core Features:

- Document Upload: Allow users to upload fax documents (PDF or image) via a web interface.
- Referral Field Extraction: Use the Azure Document Intelligence API tool to extract referral fields from uploaded documents.
- Data Submission: Submits the referral data to an external EPIC FHIR API.
- User Authentication: Secure access using Firebase Authentication.
- Action Logging: Log all actions, including API calls and data submissions, to monitor workflow and identify errors.
- Error Handling: Log all errors encountered during document processing or API calls for debugging.
- Automated Fax Interpretation: Use AI to assess whether the information extracted makes sense in context of medical referrals. For instance, the tool might determine the specialization of a doctor being referred to, based on keywords present in the free text.

## Style Guidelines:

- Primary color: HSL(210, 60%, 50%) – A professional, calming blue (#4784D9).
- Background color: HSL(210, 20%, 95%) – Light, desaturated blue for a clean backdrop (#F0F4F8).
- Accent color: HSL(180, 50%, 50%) – A contrasting teal for highlights and call-to-action buttons (#40BFBF).
- Body and headline font: 'Inter', a grotesque-style sans-serif, offering a modern, objective, and neutral look for both headlines and body text.
- Use a consistent style of clear, professional icons to represent document status and actions.
- Clean, organized layout with clear visual hierarchy to guide users through the referral process.
- Subtle transitions and loading indicators to enhance the user experience without being distracting.