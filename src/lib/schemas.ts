import { z } from "zod";
import { HOUSES, CLUB_TYPES } from "./constants";

const passwordSchema = z.string().min(8, "Password must be at least 8 characters long.")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
  .regex(/[0-9]/, "Password must contain at least one number.")
  .regex(/[^a-zA-Z0-9]/, "Password must contain at least one special character.");

export const studentRegisterSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters."),
  entryNumber: z.string().regex(/^\d{4}[A-Za-z]{2}\d{5}$/, "Invalid entry number format (e.g., 2023CS12345)."),
  email: z.string().email().refine(email => email.endsWith("@iitd.ac.in"), "Must be a valid IITD email address."),
  house: z.enum(HOUSES, { errorMap: () => ({ message: "Please select a valid house." }) }),
  anonymousHandle: z.string().min(3, "Handle must be at least 3 characters.").regex(/^[a-zA-Z0-9_]+$/, "Handle can only contain letters, numbers, and underscores."),
  password: passwordSchema,
});

export const professorRegisterSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters."),
  email: z.string().email().refine(email => email.endsWith("@iitd.ac.in"), "Must be a valid IITD email address."),
  password: passwordSchema,
});

export const clubRegisterSchema = z.object({
  clubOrSport: z.enum(["Club", "Sport"]),
  name: z.string().min(3, "Name must be at least 3 characters."),
  memberWebmail: z.string().email().refine(email => email.endsWith("@iitd.ac.in"), "Must be a valid IITD webmail address."),
  officialEmail: z.string().email("Invalid email address."),
  clubType: z.enum(CLUB_TYPES).optional(),
  password: passwordSchema,
}).refine(data => data.clubOrSport !== 'Club' || !!data.clubType, {
  message: "Club type is required for clubs.",
  path: ["clubType"],
});

export const houseRegisterSchema = z.object({
  houseName: z.enum(HOUSES, { errorMap: () => ({ message: "Please select a valid house." }) }),
  memberWebmail: z.string().email().refine(email => email.endsWith("@iitd.ac.in"), "Must be a valid IITD webmail address."),
  officialEmail: z.string().email("Invalid email address."),
  password: passwordSchema,
});

export const otpSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits."),
  email: z.string().email(),
  userType: z.enum(["student", "professor", "club", "house"]),
});

export const loginSchema = z.object({
    userType: z.enum(["student_professor", "club_sport", "house"]),
    identifier: z.string().min(1, "This field is required."),
    password: z.string().min(1, "Password is required."),
})

export type UserType = z.infer<typeof loginSchema>['userType'];
