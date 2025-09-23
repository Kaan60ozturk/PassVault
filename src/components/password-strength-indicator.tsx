"use client";

import { useState, useEffect, useMemo } from "react";
import { Progress } from "./ui/progress";
import { getPasswordStrength } from "@/ai/actions";
import { Skeleton } from "./ui/skeleton";

interface PasswordStrengthIndicatorProps {
  password?: string;
}

export function PasswordStrengthIndicator({ password = "" }: PasswordStrengthIndicatorProps) {
  const [strength, setStrength] = useState("Boş");
  const [feedback, setFeedback] = useState("Lütfen bir şifre girin.");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!password) {
      setStrength("Boş");
      setFeedback("Lütfen bir şifre girin.");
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
  }, [password]);

  const { value, color } = useMemo(() => {
    switch (strength.toLowerCase()) {
      case "weak":
      case "zayıf":
        return { value: 33, color: "bg-red-500" };
      case "moderate":
      case "orta":
        return { value: 66, color: "bg-yellow-500" };
      case "strong":
      case "güçlü":
        return { value: 100, color: "bg-green-500" };
      default:
        return { value: 0, color: "bg-muted" };
    }
  }, [strength]);

  return (
    <div className="space-y-2 mt-2">
      <Progress value={value} className="h-2 [&>div]:bg-primary" />
      <div className="text-sm text-muted-foreground min-h-[2rem]">
        {loading && <Skeleton className="h-4 w-1/2" />}
        {!loading && (
          <p>
            <span className="font-semibold">{strength}:</span> {feedback}
          </p>
        )}
      </div>
    </div>
  );
}
