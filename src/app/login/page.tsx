// src/app/login/page.tsx
'use client';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useFirebase } from "@/firebase/provider";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const loginGraphic = PlaceHolderImages.find(
    (img) => img.id === "login-graphic"
  )!;

  const { auth } = useFirebase();
  const router = useRouter();
  const { toast } = useToast();

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push("/dashboard");
    } catch (error) {
      console.error("Error during Google login: ", error);
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Could not sign in with Google. Please try again.",
      });
    }
  };

  return (
    <div className="w-full h-screen lg:grid lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <div className="flex items-center justify-center gap-2 font-semibold text-2xl">
              <FileText className="h-7 w-7 text-primary" />
              <h1 className="font-bold">Zen AI FAX</h1>
            </div>
            <p className="text-balance text-muted-foreground">
              Login or sign up to continue
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Sign In</CardTitle>
              <CardDescription>
                Sign in with your Google account to access your dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 pt-0">
               <p className="text-center text-sm text-muted-foreground">
                For demo purposes, only Google login is enabled.
              </p>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button variant="outline" className="w-full" onClick={handleGoogleLogin}>
                Login with Google
              </Button>
            </CardFooter>
          </Card>
          <div className="mt-4 text-center text-sm">
            By signing in, you agree to our{" "}
            <Link href="#" className="underline">
              Terms of Service
            </Link>
            .
          </div>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        <Image
          src={loginGraphic.imageUrl}
          alt={loginGraphic.description}
          data-ai-hint={loginGraphic.imageHint}
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
}
