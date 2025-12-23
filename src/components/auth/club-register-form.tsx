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
import { registerClub } from "@/lib/actions";
import { clubRegisterSchema } from "@/lib/schemas";
import { CLUB_TYPES } from "@/lib/constants";
import { Loader2, User, Mail, Building, Users } from "lucide-react";
import { useState } from "react";

type ClubRegisterFormValues = z.infer<typeof clubRegisterSchema>;

interface ClubRegisterFormProps {
  onRegisterSuccess: (email: string) => void;
  onSwitchToLogin: () => void;
}

export function ClubRegisterForm({ onRegisterSuccess }: ClubRegisterFormProps) {
  const [password, setPassword] = useState("");
  const { toast } = useToast();
  const form = useForm<ClubRegisterFormValues>({
    resolver: zodResolver(clubRegisterSchema),
    defaultValues: {
      clubOrSport: "Club",
      name: "",
      memberWebmail: "",
      officialEmail: "",
      password: "",
    },
  });

  const { formState: { isSubmitting }, watch } = form;
  const clubOrSport = watch("clubOrSport");

  const onSubmit = async (data: ClubRegisterFormValues) => {
    const result = await registerClub(data);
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
          name="clubOrSport"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Club">Club</SelectItem>
                  <SelectItem value="Sport">Sport</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{clubOrSport} Name</FormLabel>
              <FormControl>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder={`Enter ${clubOrSport.toLowerCase()} name`} {...field} className="pl-10" />
                </div>
              </FormControl>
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
              <FormLabel>Official {clubOrSport} Email</FormLabel>
              <FormControl>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder={`official_${clubOrSport.toLowerCase()}@iitd.ac.in`} {...field} className="pl-10" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {clubOrSport === "Club" && (
          <FormField
            control={form.control}
            name="clubType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Club Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                       <div className="relative flex w-full items-center">
                          <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <span className="pl-10"><SelectValue placeholder="Select club type" /></span>
                        </div>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {CLUB_TYPES.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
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
