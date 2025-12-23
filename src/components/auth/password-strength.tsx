"use client";

import { useState, useEffect } from 'react';
import { Progress } from "@/components/ui/progress";
import { cn } from '@/lib/utils';

interface PasswordStrengthProps {
  password?: string;
}

type Strength = {
  level: 'none' | 'weak' | 'medium' | 'strong';
  color: string;
  value: number;
  label: string;
};

const STRENGTH_LEVELS: Record<string, Strength> = {
  none: { level: 'none', color: 'bg-transparent', value: 0, label: '' },
  weak: { level: 'weak', color: 'bg-red-500', value: 25, label: 'Weak' },
  medium: { level: 'medium', color: 'bg-yellow-500', value: 66, label: 'Medium' },
  strong: { level: 'strong', color: 'bg-green-500', value: 100, label: 'Strong' },
};

export function PasswordStrength({ password = "" }: PasswordStrengthProps) {
  const [strength, setStrength] = useState<Strength>(STRENGTH_LEVELS.none);

  useEffect(() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    
    if (password.length === 0) {
        setStrength(STRENGTH_LEVELS.none);
    } else if (score < 2) {
      setStrength(STRENGTH_LEVELS.weak);
    } else if (score < 4) {
      setStrength(STRENGTH_LEVELS.medium);
    } else {
      setStrength(STRENGTH_LEVELS.strong);
    }
  }, [password]);

  if (strength.level === 'none') {
    return null;
  }

  return (
    <div className="flex items-center gap-2 text-xs">
      <Progress value={strength.value} className={cn("h-1", strength.color)} />
      <span className="font-medium">{strength.label}</span>
    </div>
  );
}
