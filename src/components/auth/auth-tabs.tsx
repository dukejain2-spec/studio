"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { StudentRegisterForm } from "./student-register-form";
import { ProfessorRegisterForm } from "./professor-register-form";
import { ClubRegisterForm } from "./club-register-form";
import { HouseRegisterForm } from "./house-register-form";
import { LoginForm } from "./login-form";
import { OtpForm } from "./otp-form";
import type { UserType } from "@/lib/schemas";

type AuthMode = "login" | "register-student" | "register-professor" | "register-club" | "register-house" | "otp";
type UserCategory = "student_professor" | "club_sport" | "house";

export function AuthTabs() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [userCategory, setUserCategory] = useState<UserCategory>("student_professor");
  const [otpTarget, setOtpTarget] = useState({ email: "", userType: "" as "student" | "professor" | "club" | "house" });
  const [showProfessorRegister, setShowProfessorRegister] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleTabChange = (value: string) => {
    setUserCategory(value as UserCategory);
    setMode("login");
    setShowProfessorRegister(false);
  };
  
  const onRegisterSuccess = (email: string, userType: "student" | "professor" | "club" | "house") => {
    setOtpTarget({ email, userType });
    setMode("otp");
  };

  const onOtpVerified = () => {
    setMode("login");
  };

  const renderContent = () => {
    switch (mode) {
      case "login":
        return <LoginForm userType={userCategory} onSwitchToRegister={handleSwitchToRegister} />;
      case "register-student":
        return <StudentRegisterForm onRegisterSuccess={(email) => onRegisterSuccess(email, "student")} onSwitchToLogin={() => setMode("login")} />;
      case "register-professor":
        return <ProfessorRegisterForm onRegisterSuccess={(email) => onRegisterSuccess(email, "professor")} onSwitchToLogin={() => setMode("login")} />;
      case "register-club":
        return <ClubRegisterForm onRegisterSuccess={(email) => onRegisterSuccess(email, "club")} onSwitchToLogin={() => setMode("login")} />;
      case "register-house":
        return <HouseRegisterForm onRegisterSuccess={(email) => onRegisterSuccess(email, "house")} onSwitchToLogin={() => setMode("login")} />;
      case "otp":
        return <OtpForm email={otpTarget.email} userType={otpTarget.userType} onOtpVerified={onOtpVerified} onBack={() => setMode('login')} />;
      default:
        return null;
    }
  };

  const handleSwitchToRegister = () => {
    if (userCategory === 'student_professor') {
        setMode(showProfessorRegister ? 'register-professor' : 'register-student');
    } else if (userCategory === 'club_sport') {
        setMode('register-club');
    } else if (userCategory === 'house') {
        setMode('register-house');
    }
  };

  const getTitle = () => {
    if (mode === 'otp') return "Verify Your Email";
    if (mode.startsWith('register')) {
        if (userCategory === 'student_professor') {
            return showProfessorRegister ? "Professor Registration" : "Student Registration";
        }
        if (userCategory === 'club_sport') return "Club / Sport Registration";
        if (userCategory === 'house') return "House Registration";
    }
    return "Welcome Back";
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">{getTitle()}</CardTitle>
        <CardDescription>
          {isClient && (
            <>
              {mode === 'otp' ? (
                `Enter the 6-digit code sent to ${otpTarget.email}`
              ) : mode.startsWith('register') ? (
                <>
                  Already have an account?{' '}
                  <button onClick={() => setMode('login')} className="font-semibold text-primary hover:underline">
                    Log In
                  </button>
                </>
              ) : (
                <>
                  Don't have an account?{' '}
                  <button onClick={handleSwitchToRegister} className="font-semibold text-primary hover:underline">
                    Register
                  </button>
                </>
              )}
            </>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {mode !== "otp" && (
            <Tabs value={userCategory} onValueChange={handleTabChange} className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="student_professor">Student/Prof</TabsTrigger>
                    <TabsTrigger value="club_sport">Club/Sport</TabsTrigger>
                    <TabsTrigger value="house">House</TabsTrigger>
                </TabsList>
                 <TabsContent value="student_professor">
                    {mode === 'login' && <div className="text-center text-sm mt-4">Login for Students and Professors</div>}
                    {mode.startsWith('register') && (
                        <div className="text-center text-sm mt-4">
                            <label className="flex items-center justify-center gap-2">
                                <input type="checkbox" checked={showProfessorRegister} onChange={(e) => {
                                    setShowProfessorRegister(e.target.checked);
                                    setMode(e.target.checked ? 'register-professor' : 'register-student');
                                }} />
                                Are you a Professor?
                            </label>
                        </div>
                    )}
                </TabsContent>
                <TabsContent value="club_sport">
                    {mode === 'login' && <div className="text-center text-sm mt-4">Login for Clubs and Sports Teams</div>}
                </TabsContent>
                <TabsContent value="house">
                   {mode === 'login' && <div className="text-center text-sm mt-4">Login for House Representatives</div>}
                </TabsContent>
            </Tabs>
        )}
        <div className="mt-4">{renderContent()}</div>
      </CardContent>
    </Card>
  );
}
