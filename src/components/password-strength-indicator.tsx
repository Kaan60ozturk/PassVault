"use client";

import { useState, useEffect, useMemo } from "react";
import { Progress } from "./ui/progress";
import { getPasswordStrength } from "@/ai/actions";
import { Skeleton } from "./ui/skeleton";
import { useLanguage } from "@/hooks/use-language";

interface PasswordStrengthIndicatorProps {
  password?: string;
}

export function PasswordStrengthIndicator({ password = "" }: PasswordStrengthIndicatorProps) {
  const [strength, setStrength] = useState("Boş");
  const [feedback, setFeedback] = useState("Lütfen bir şifre girin.");
  const [loading, setLoading] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    if (!password) {
      setStrength(t('bos'));
      setFeedback(t('lutfenSifreGir'));
      return;
    }

    setLoading(true);
    const handler = setTimeout(() => {
      getPasswordStrength(password)
        .then((res) => {
          setStrength(res.strength);
          setFeedback(res.feedback);
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }, 500); // Debounce for 500ms

    return () => {
      clearTimeout(handler);
    };
  }, [password, t]);

  const strengthKey = useMemo(() => {
    const lowerStrength = strength.toLowerCase();
    if (lowerStrength.includes('weak') || lowerStrength.includes('zayıf')) return 'zayif';
    if (lowerStrength.includes('moderate') || lowerStrength.includes('orta')) return 'orta';
    if (lowerStrength.includes('strong') || lowerStrength.includes('güçlü')) return 'guclu';
    return 'bos';
  }, [strength]);

  const { value, color } = useMemo(() => {
    switch (strengthKey) {
      case "zayif":
        return { value: 33, color: "bg-red-500" };
      case "orta":
        return { value: 66, color: "bg-yellow-500" };
      case "guclu":
        return { value: 100, color: "bg-green-500" };
      default:
        return { value: 0, color: "bg-muted" };
    }
  }, [strengthKey]);

  return (
    <div className="space-y-2 mt-2">
      <Progress value={value} className="h-2 [&>div]:bg-primary" />
      <div className="text-sm text-muted-foreground min-h-[2rem]">
        {loading && <Skeleton className="h-4 w-1/2" />}
        {!loading && (
          <p>
            <span className="font-semibold">{t(strengthKey as any)}:</span> {feedback}
          </p>
        )}
      </div>
    </div>
  );
}
