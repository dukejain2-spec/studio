"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PasswordInput } from "./password-input";
import { PasswordStrength } from "./password-strength";
import { useToast } from "@/hooks/use-toast";
import { registerHouse } from "@/lib/actions";
import { houseRegisterSchema } from "@/lib/schemas";
import { HOUSES } from "@/lib/constants";
import { Loader2, Mail, Building } from "lucide-react";
import { useState } from "react";

type HouseRegisterFormValues = z.infer<typeof houseRegisterSchema>;

interface HouseRegisterFormProps {
  onRegisterSuccess: (email: string) => void;
  onSwitchToLogin: () => void;
}

export function HouseRegisterForm({ onRegisterSuccess }: HouseRegisterFormProps) {
  const [password, setPassword] = useState("");
  const { toast } = useToast();
  const form = useForm<HouseRegisterFormValues>({
    resolver: zodResolver(houseRegisterSchema),
    defaultValues: {
      memberWebmail: "",
      officialEmail: "",
      password: "",
    },
  });

  const { formState: { isSubmitting } } = form;

  const onSubmit = async (data: HouseRegisterFormValues) => {
    const result = await registerHouse(data);
    if (result.success) {
      toast({
        title: "Registration Submitted",
        description: result.message,
      });
      onRegisterSuccess(data.memberWebmail);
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
          name="houseName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>House Name</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <div className="relative flex w-full items-center">
                        <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <span className="pl-10"><SelectValue placeholder="Select a house" /></span>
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
          name="memberWebmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>IITD Webmail of a Member</FormLabel>
              <FormControl>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="member@iitd.ac.in" {...field} className="pl-10" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="officialEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Official House Email</FormLabel>
              <FormControl>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="house_official@iitd.ac.in" {...field} className="pl-10" />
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
