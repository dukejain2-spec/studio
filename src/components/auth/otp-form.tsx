"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { otpSchema } from "@/lib/schemas";
import { Loader2 } from "lucide-react";

type OtpFormValues = z.infer<typeof otpSchema>;

interface OtpFormProps {
  email: string;
  userType: "student" | "professor" | "club" | "house";
  onOtpVerified: () => void;
  onBack: () => void;
}

// Mock function to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));


export function OtpForm({ email, userType, onOtpVerified, onBack }: OtpFormProps) {
  const { toast } = useToast();
  const [resendCooldown, setResendCooldown] = useState(60);

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);


  const form = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
      email,
      userType,
    },
  });

  const { formState: { isSubmitting } } = form;

  const onSubmit = async (data: OtpFormValues) => {
    await delay(1000);
    console.log("Verifying OTP:", data.otp);

    if (data.otp === "000000") {
      toast({
        variant: "destructive",
        title: "Verification Failed",
        description: "Invalid or expired OTP.",
      });
      form.setError("otp", { type: "manual", message: "Invalid or expired OTP." });
      return;
    }
    
    // Special case for club/house registration
    if (data.userType === 'club' || data.userType === 'house') {
       toast({
        title: "Verification Successful",
        description: "Your account is pending admin approval.",
      });
    } else {
        toast({
            title: "Verification Successful",
            description: "Account verified successfully! You can now log in.",
        });
    }

    onOtpVerified();
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    setResendCooldown(60);
    toast({
        title: "OTP Resent",
        description: "A new OTP has been sent to your email.",
    });
    // TODO: Add actual resend OTP action call
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 text-center">
        <FormField
          control={form.control}
          name="otp"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">OTP</FormLabel>
              <FormControl>
                <Input {...field} placeholder="••••••" maxLength={6} className="text-center text-2xl tracking-[0.5em] font-mono" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Verify
        </Button>

        <div className="text-sm text-muted-foreground">
            <button type="button" onClick={handleResendOtp} disabled={resendCooldown > 0} className="font-semibold text-primary hover:underline disabled:text-muted-foreground disabled:no-underline disabled:cursor-not-allowed">
                Resend OTP
            </button>
            {resendCooldown > 0 && ` in ${resendCooldown}s`}
        </div>

        <Button variant="link" onClick={onBack}>Back to Login</Button>
      </form>
    </Form>
  );
}
