'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Bot, FileCheck2, Loader2, Send, UploadCloud } from 'lucide-react';
import { useFormStatus } from 'react-dom';
import { processDocument, submitToEpic } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import {
  useEffect,
  useRef,
  useState,
  useActionState,
  useTransition,
} from 'react';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Processing...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-4 w-4" />
          Process with AI
        </>
      )}
    </Button>
  );
}

export function FileUploadCard() {
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [fileContent, setFileContent] = useState<string>('');
  const formRef = useRef<HTMLFormElement>(null);

  const initialState = { success: false };
  const [state, formAction] = useActionState(processDocument, initialState);
  const [isEpicPending, startEpicTransition] = useTransition();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onload = (event) => {
        setFileContent(event.target?.result as string);
      };
      reader.readAsText(selectedFile);
    }
  };

  const handleEpicSubmit = () => {
    if (!state.summary || !state.specialization) return;

    startEpicTransition(async () => {
      const result = await submitToEpic({
        summary: state.summary!,
        specialization: state.specialization!,
        referralId: state.referralId,
      });
      if (result.success) {
        toast({
          title: 'Submission Sent',
          description: 'Referral data has been sent to the EPIC FHIR API.',
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Submission Error',
          description: result.message,
        });
      }
    });
  };

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Processing Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <Card>
      <form ref={formRef} action={formAction}>
        <input type="hidden" name="fileContent" value={fileContent} />
        <CardHeader>
          <CardTitle>Upload Referral Document</CardTitle>
          <CardDescription>
            Upload a PDF or text file containing the referral information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4 rounded-md border p-4">
            <UploadCloud className="h-10 w-10 text-muted-foreground" />
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">
                {file ? file.name : 'Click to select a file'}
              </p>
              <p className="text-sm text-muted-foreground">
                Text files are recommended for this demo.
              </p>
            </div>
            <Input
              id="file-upload"
              type="file"
              className="sr-only"
              onChange={handleFileChange}
              accept=".txt,.pdf"
              name="file"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => document.getElementById('file-upload')?.click()}
            >
              Browse
            </Button>
          </div>

          {state.success && state.summary && state.specialization && (
            <div className="space-y-4 rounded-md border border-green-500/50 bg-green-50/50 dark:bg-green-900/10 p-4">
              <h3 className="font-semibold flex items-center text-green-700 dark:text-green-400">
                <FileCheck2 className="mr-2" />
                AI Analysis Complete
              </h3>
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Summary</h4>
                <p className="text-sm text-muted-foreground">
                  {state.summary.summary}
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-sm">
                  Interpreted Specialization
                </h4>
                <div className="flex items-center gap-2">
                  <Badge>{state.specialization.specialization}</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    Confidence:
                    <Progress
                      value={state.specialization.confidenceLevel * 100}
                      className="w-24 h-2"
                    />
                    <span>
                      {Math.round(state.specialization.confidenceLevel * 100)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="justify-between">
          <SubmitButton />
          {state.success && (
            <Button
              variant="secondary"
              onClick={handleEpicSubmit}
              disabled={isEpicPending}
            >
              {isEpicPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" /> Submit to EPIC
                </>
              )}
            </Button>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
