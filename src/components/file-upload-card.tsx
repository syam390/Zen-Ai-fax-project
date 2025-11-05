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
import { useToast } from '@/hooks/use-toast';
import { useRef, useState, useTransition } from 'react';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

function SubmitButton({ isPending }: { isPending: boolean }) {
  return (
    <Button type="submit" disabled={isPending}>
      {isPending ? (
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
  const formRef = useRef<HTMLFormElement>(null);
  const [isProcessing, startProcessingTransition] = useTransition();
  const [isEpicPending, startEpicTransition] = useTransition();
  const [analysisResult, setAnalysisResult] = useState<{
    summary: string,
    specialization: string,
    confidenceLevel: number
  } | null>(null);


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setAnalysisResult(null); // Reset analysis on new file
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'No File Selected',
        description: 'Please select a file to upload.',
      });
      return;
    }
    startProcessingTransition(() => {
      // Simulate AI processing
      setTimeout(() => {
        setAnalysisResult({
          summary: 'This is a mock AI-generated summary of the referral document. Key details about the patient and their condition would be listed here.',
          specialization: 'Cardiology',
          confidenceLevel: 0.95
        });
        toast({
          title: 'Processing Complete',
          description: 'Mock AI analysis has finished.',
        });
      }, 1500);
    });
  }

  const handleEpicSubmit = () => {
    if (!analysisResult) return;

    startEpicTransition(async () => {
       // Simulate EPIC submission
       setTimeout(() => {
        toast({
          title: 'Submission Sent',
          description: 'Mock referral data has been sent to the EPIC FHIR API.',
        });
      }, 1000);
    });
  };


  return (
    <Card>
      <form ref={formRef} onSubmit={handleFormSubmit}>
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

          { (isProcessing && !analysisResult) && (
             <div className="flex items-center text-sm text-muted-foreground">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                AI is analyzing the document...
             </div>
          )}

          {analysisResult && (
            <div className="space-y-4 rounded-md border border-green-500/50 bg-green-50/50 dark:bg-green-900/10 p-4">
              <h3 className="font-semibold flex items-center text-green-700 dark:text-green-400">
                <FileCheck2 className="mr-2" />
                AI Analysis Complete
              </h3>
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Summary</h4>
                <p className="text-sm text-muted-foreground">
                  {analysisResult.summary}
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-sm">
                  Interpreted Specialization
                </h4>
                <div className="flex items-center gap-2">
                  <Badge>{analysisResult.specialization}</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    Confidence:
                    <Progress
                      value={analysisResult.confidenceLevel * 100}
                      className="w-24 h-2"
                    />
                    <span>
                      {Math.round(analysisResult.confidenceLevel * 100)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="justify-between">
          <SubmitButton isPending={isProcessing} />
          {analysisResult && (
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
