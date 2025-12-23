
"use server";

import { z } from "zod";
import { studentRegisterSchema, professorRegisterSchema, clubRegisterSchema, houseRegisterSchema, loginSchema, otpSchema } from "./schemas";

type ActionResponse = {
    success: boolean;
    message?: string;
    error?: string;
}

// Mock function to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function registerStudent(data: z.infer<typeof studentRegisterSchema>): Promise<ActionResponse> {
    await delay(1500);
    console.log("Registering student:", data);
    
    // TODO: Implement actual database logic, password hashing, and OTP sending
    
    if (data.email.includes("fail")) {
        return { success: false, error: "This email address is already in use." };
    }

    return { success: true, message: `OTP sent to ${data.email}` };
}

export async function registerProfessor(data: z.infer<typeof professorRegisterSchema>): Promise<ActionResponse> {
    await delay(1500);
    console.log("Registering professor:", data);
    // TODO: Implement actual database logic
    return { success: true, message: `OTP sent to ${data.email}` };
}

export async function registerClub(data: z.infer<typeof clubRegisterSchema>): Promise<ActionResponse> {
    await delay(1500);
    console.log("Registering club/sport:", data);
    // TODO: Implement actual database logic
    return { success: true, message: `OTP sent to ${data.memberWebmail}` };
}

export async function registerHouse(data: z.infer<typeof houseRegisterSchema>): Promise<ActionResponse> {
    await delay(1500);
    console.log("Registering house:", data);
    // TODO: Implement actual database logic
    return { success: true, message: `OTP sent to ${data.memberWebmail}` };
}


export async function verifyOtp(data: z.infer<typeof otpSchema>): Promise<ActionResponse> {
    await delay(1000);
    console.log("Verifying OTP:", data.otp);

    // TODO: Implement actual OTP verification logic
    if (data.otp === "000000") {
        return { success: false, error: "Invalid or expired OTP." };
    }
    
    // Special case for club/house registration
    if (data.userType === 'club' || data.userType === 'house') {
        return { success: true, message: "Verification successful! Your account is pending admin approval." };
    }

    return { success: true, message: "Account verified successfully! You can now log in." };
}

export async function login(data: z.infer<typeof loginSchema>): Promise<ActionResponse> {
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
}

export async function checkAnonymousHandle(handle: string): Promise<{ available: boolean }> {
    await delay(500);
    console.log("Checking handle:", handle);

    // TODO: Implement actual database check
    const unavailableHandles = ["admin", "root", "test", "user", "anonymous"];
    if (unavailableHandles.includes(handle.toLowerCase())) {
        return { available: false };
    }

    return { available: true };
}

export async function forgotPassword(email: string): Promise<ActionResponse> {
    await delay(1000);
    console.log("Forgot password for:", email);

    // TODO: Implement sending password reset link
    return { success: true, message: "If an account exists for this email, a reset link has been sent." };
}
