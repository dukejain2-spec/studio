"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "./password-input";
import { PasswordStrength } from "./password-strength";
import { useToast } from "@/hooks/use-toast";
import { registerProfessor } from "@/lib/actions";
import { professorRegisterSchema } from "@/lib/schemas";
import { Loader2, User, Mail } from "lucide-react";
import { useState } from "react";

type ProfessorRegisterFormValues = z.infer<typeof professorRegisterSchema>;

interface ProfessorRegisterFormProps {
  onRegisterSuccess: (email: string) => void;
  onSwitchToLogin: () => void;
}

export function ProfessorRegisterForm({ onRegisterSuccess }: ProfessorRegisterFormProps) {
  const [password, setPassword] = useState("");
  const { toast } = useToast();
  const form = useForm<ProfessorRegisterFormValues>({
    resolver: zodResolver(professorRegisterSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
  });

  const { formState: { isSubmitting } } = form;

  const onSubmit = async (data: ProfessorRegisterFormValues) => {
    const result = await registerProfessor(data);
    if (result.success) {
      toast({
        title: "Registration Submitted",
        description: result.message,
      });
      onRegisterSuccess(data.email);
    } else {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: result.error,
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Enter your full name" {...field} className="pl-10" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>IITD Email</FormLabel>
              <FormControl>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="name@iitd.ac.in" {...field} className="pl-10" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <PasswordInput placeholder="••••••••" {...field} onChange={e => {
                  field.onChange(e);
                  setPassword(e.target.value);
                }} />
              </FormControl>
              <PasswordStrength password={password} />
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Register
        </Button>
      </form>
    </Form>
  );
}
