"use client";

import { useState } from "react";
import { format, formatDistanceToNow, differenceInDays } from "date-fns";
import { tr, enUS } from "date-fns/locale";
import { Eye, EyeOff, Copy, Check, AlertTriangle, CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PasswordEntry } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";

interface PasswordListItemProps {
  password: PasswordEntry;
}

export function PasswordListItem({ password }: PasswordListItemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();
  const { t, locale } = useLanguage();
  const dateLocale = locale === 'tr' ? tr : enUS;

  const handleCopy = () => {
    navigator.clipboard.writeText(password.value);
    setIsCopied(true);
    toast({ title: t('sifreKopyalandi') });
    setTimeout(() => setIsCopied(false), 2000);
  };

  const formattedStartDate = format(new Date(password.startDate), "d MMMM yyyy", { locale: dateLocale });
  const formattedEndDate = password.endDate
    ? format(new Date(password.endDate), "d MMMM yyyy", { locale: dateLocale })
    : t('mevcut');
  
  const isCurrent = password.endDate === null;

  const getExpiryInfo = () => {
    if (!isCurrent || !password.expiryDate) return null;

    const expiry = new Date(password.expiryDate);
    const now = new Date();
    const daysUntilExpiry = differenceInDays(expiry, now);
    const distance = formatDistanceToNow(expiry, { addSuffix: true, locale: dateLocale });
    
    if (daysUntilExpiry < 0) {
      return {
        text: t('suresiDoldu', { distance }),
        color: "text-red-600 dark:text-red-500",
        icon: <AlertTriangle className="h-4 w-4" />,
      };
    }
    if (daysUntilExpiry <= 7) {
      return {
        text: t('suresiDolacak', { distance }),
        color: "text-yellow-600 dark:text-yellow-500",
        icon: <AlertTriangle className="h-4 w-4" />,
      };
    }
    return {
      text: `${t('sonKullanma')}: ${format(expiry, "d MMMM yyyy", { locale: dateLocale })}`,
      color: "text-muted-foreground",
      icon: <CalendarClock className="h-4 w-4" />,
    };
  };

  const expiryInfo = getExpiryInfo();

  return (
    <div className={cn(
      "p-4 rounded-lg border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
      isCurrent && 'bg-primary/5 border-primary/20'
    )}>
      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
            <p className="font-mono text-lg break-all">
            {isVisible ? password.value : "•".repeat(12)}
            </p>
            {isCurrent && (
                <span className="text-xs font-semibold text-primary-foreground bg-primary px-2 py-0.5 rounded-full shrink-0">
                    {t('guncel')}
                </span>
            )}
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-x-4 gap-y-1 text-sm">
          <p className="text-muted-foreground">
            {t('kullanim')}: {formattedStartDate} - {formattedEndDate}
          </p>
          {expiryInfo && (
              <div className={cn("flex items-center gap-1.5", expiryInfo.color)}>
                {expiryInfo.icon}
                <span className="font-medium">{expiryInfo.text}</span>
              </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 self-end sm:self-center">
        <Button variant="ghost" size="icon" onClick={() => setIsVisible(!isVisible)} aria-label={isVisible ? t('sifreyiGizle') : t('sifreyiGoster')}>
          {isVisible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </Button>
        <Button variant="ghost" size="icon" onClick={handleCopy} aria-label={t('sifreyiKopyala')}>
          {isCopied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
        </Button>
      </div>
    </div>
  );
}
