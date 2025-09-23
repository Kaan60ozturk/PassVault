"use client";

import { useState } from "react";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import { Eye, EyeOff, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PasswordEntry } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

interface PasswordListItemProps {
  password: PasswordEntry;
}

export function PasswordListItem({ password }: PasswordListItemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(password.value);
    setIsCopied(true);
    toast({ title: "Şifre kopyalandı!" });
    setTimeout(() => setIsCopied(false), 2000);
  };

  const formattedStartDate = format(new Date(password.startDate), "d MMMM yyyy", { locale: tr });
  const formattedEndDate = password.endDate
    ? format(new Date(password.endDate), "d MMMM yyyy", { locale: tr })
    : "Mevcut";
  
  const isCurrent = password.endDate === null;

  return (
    <div className={`p-4 rounded-lg border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${isCurrent ? 'bg-primary/5 border-primary/20' : ''}`}>
      <div className="flex-1">
        <div className="flex items-center gap-2">
            <p className="font-mono text-lg">
            {isVisible ? password.value : "•".repeat(12)}
            </p>
            {isCurrent && (
                <span className="text-xs font-semibold text-primary-foreground bg-primary px-2 py-0.5 rounded-full">
                    GÜNCEL
                </span>
            )}
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Kullanım: {formattedStartDate} - {formattedEndDate}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => setIsVisible(!isVisible)} aria-label={isVisible ? "Şifreyi gizle" : "Şifreyi göster"}>
          {isVisible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </Button>
        <Button variant="ghost" size="icon" onClick={handleCopy} aria-label="Şifreyi kopyala">
          {isCopied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
        </Button>
      </div>
    </div>
  );
}
