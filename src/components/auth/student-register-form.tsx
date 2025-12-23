"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PasswordInput } from "./password-input";
import { PasswordStrength } from "./password-strength";
import { useToast } from "@/hooks/use-toast";
import { studentRegisterSchema } from "@/lib/schemas";
import { HOUSES } from "@/lib/constants";
import { Loader2, User, Mail, Hash, Building, AtSign, Check, X } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { useDebounce } from "use-debounce";

type StudentRegisterFormValues = z.infer<typeof studentRegisterSchema>;

interface StudentRegisterFormProps {
  onRegisterSuccess: (email: string) => void;
  onSwitchToLogin: () => void;
}

// Mock function to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));


export function StudentRegisterForm({ onRegisterSuccess }: StudentRegisterFormProps) {
  const [password, setPassword] = useState("");
  const { toast } = useToast();
  
  const form = useForm<StudentRegisterFormValues>({
    resolver: zodResolver(studentRegisterSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      entryNumber: "",
      email: "",
      anonymousHandle: "",
      password: "",
    },
  });

  const { formState: { isSubmitting }, watch } = form;

  const [handle, setHandle] = useState("");
  const [debouncedHandle] = useDebounce(handle, 500);
  const [isHandleLoading, setIsHandleLoading] = useState(false);
  const [isHandleAvailable, setIsHandleAvailable] = useState<boolean | null>(null);

  const checkHandle = useCallback(async (handleToCheck: string) => {
    if (handleToCheck.length < 3) {
      setIsHandleAvailable(null);
      return;
    }
    setIsHandleLoading(true);
    try {
        await delay(500);
        console.log("Checking handle:", handleToCheck);

        const unavailableHandles = ["admin", "root", "test", "user", "anonymous"];
        const available = !unavailableHandles.includes(handleToCheck.toLowerCase());

      setIsHandleAvailable(available);
      if (!available) {
        form.setError("anonymousHandle", { type: "manual", message: "This handle is already taken." });
      } else {
        form.clearErrors("anonymousHandle");
      }
    } catch (error) {
      setIsHandleAvailable(null);
    } finally {
      setIsHandleLoading(false);
    }
  }, [form]);

  useEffect(() => {
    checkHandle(debouncedHandle);
  }, [debouncedHandle, checkHandle]);

  const onSubmit = async (data: StudentRegisterFormValues) => {
    if (isHandleAvailable === false) {
        form.setError("anonymousHandle", { type: "manual", message: "This handle is already taken. Please choose another." });
        return;
    }
    
    await delay(1500);
    console.log("Registering student:", data);

    if (data.email.includes("fail")) {
        toast({
            variant: "destructive",
            title: "Registration Failed",
            description: "This email address is already in use.",
        });
        return;
    }

    toast({
        title: "Registration Submitted",
        description: `OTP sent to ${data.email}`,
    });
    onRegisterSuccess(data.email);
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
          name="entryNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Entry Number</FormLabel>
              <FormControl>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="e.g., 2023CS12345" {...field} className="pl-10" />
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
          name="house"
          render={({ field }) => (
            <FormItem>
              <FormLabel>House</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <div className="relative flex w-full items-center">
                        <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <span className="pl-10"><SelectValue placeholder="Select your house" /></span>
                    </div>
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {HOUSES.map(house => <SelectItem key={house} value={house}>{house}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="anonymousHandle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Anonymous Handle</FormLabel>
              <FormControl>
                <div className="relative">
                  <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Your secret identity" {...field} onChange={e => {
                      field.onChange(e);
                      setHandle(e.target.value);
                  }} className="pl-10" />
                   <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        {isHandleLoading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                        {isHandleAvailable === true && !isHandleLoading && <Check className="h-4 w-4 text-green-500" />}
                        {isHandleAvailable === false && !isHandleLoading && <X className="h-4 w-4 text-red-500" />}
                    </div>
                </div>
              </FormControl>
              <FormDescription>This will be your username for anonymous posts.</FormDescription>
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
                }}/>
              </FormControl>
              <PasswordStrength password={password} />
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Create Account
        </Button>
      </form>
    </Form>
  );
}
