"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { loginSchema, UserType } from "@/lib/schemas";
import { HOUSES } from "@/lib/constants";
import { PasswordInput } from "./password-input";
import { Loader2, Mail, Hash, Building, Users } from "lucide-react";
import React from "react";
import { useRouter } from "next/navigation";

type LoginFormValues = z.infer<typeof loginSchema>;

interface LoginFormProps {
  userType: UserType;
  onSwitchToRegister: () => void;
}

// Mock function to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export function LoginForm({ userType }: LoginFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      userType,
      identifier: "",
      password: "",
    },
    // Rerender form when userType changes
    key: userType,
  });

  const { formState: { isSubmitting }, watch, setError } = form;
  const identifierValue = watch("identifier");

  const onSubmit = async (data: LoginFormValues) => {
    // Ensure the latest userType from the tab is included
    const result = await (async (data: LoginFormValues) => {
        await delay(1000);
        console.log("Logging in with:", data);

        // TODO: Implement actual login logic (DB check, password verification)
        if (data.identifier === "bb1252171@iitd.ac.in" && data.password === "Duke@2025") {
            return { success: true, message: "Login successful!" };
        }

        if (data.identifier === "name@iitd.ac.in" && data.password === "12345678") {
            return { success: true, message: "Login successful!" };
        }
        
        if (data.password === "password123") {
            return { success: true, message: "Login successful!" };
        }

        return { success: false, error: "Invalid credentials. Please try again." };
    })({ ...data, userType });

    if (result.success) {
      toast({
        title: "Login Successful",
        description: "Redirecting to your dashboard...",
      });
      router.push("/dashboard");
    } else {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: result.error,
      });
    }
  };

  const handleForgotPassword = async () => {
    if (userType !== 'student_professor') {
        toast({
            variant: "destructive",
            title: "Feature not available",
            description: "Forgot password is only available for students and professors.",
        });
        return;
    }

    if (!identifierValue) {
        setError("identifier", { type: "manual", message: "Please enter your email to reset password." });
        return;
    }
    
    // a basic email validation
    if (!identifierValue.includes('@')) {
        setError("identifier", { type: "manual", message: "Please enter a valid email address to reset password." });
        return;
    }
    
    toast({ title: "Processing...", description: "Sending password reset link." });
    await delay(1000);
    console.log("Forgot password for:", identifierValue);
    toast({ title: "Request Sent", description: "If an account exists for this email, a reset link has been sent." });
  };


  const getIdentifierFields = () => {
    switch (userType) {
      case 'student_professor':
        return {
          label: "Entry Number or Email",
          placeholder: "2023CS12345 or name@iitd.ac.in",
          icon: identifierValue.includes('@') ? Mail : Hash,
        };
      case 'club_sport':
        return {
          label: "Club / Sport Name",
          placeholder: "Enter name",
          icon: Users,
        };
      case 'house':
        return {
          label: "House Name",
          placeholder: "Select your house",
          icon: Building,
        };
    }
  };
  const { label, placeholder, icon: Icon } = getIdentifierFields();

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="identifier"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{label}</FormLabel>
              {userType === 'house' ? (
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                        <div className="relative flex w-full items-center">
                            <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <span className="pl-10"><SelectValue placeholder={placeholder} /></span>
                        </div>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {HOUSES.map(house => <SelectItem key={house} value={house}>{house}</SelectItem>)}
                  </SelectContent>
                </Select>
              ) : (
                <FormControl>
                    <div className="relative">
                        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder={placeholder} {...field} className="pl-10" />
                    </div>
                </FormControl>
              )}
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-between">
                <FormLabel>Password</FormLabel>
                {userType === 'student_professor' && (
                    <button type="button" onClick={handleForgotPassword} className="text-sm font-semibold text-primary hover:underline">
                        Forgot Password?
                    </button>
                )}
              </div>
              <FormControl>
                <PasswordInput placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Log In
        </Button>
      </form>
    </Form>
  );
}
