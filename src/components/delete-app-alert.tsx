"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

interface DeleteAppAlertProps {
  appName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function DeleteAppAlert({
  appName,
  open,
  onOpenChange,
  onConfirm,
}: DeleteAppAlertProps) {
  const { t } = useLanguage();
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t('eminMisin')}</AlertDialogTitle>
          <AlertDialogDescription dangerouslySetInnerHTML={{ __html: t('uygulamaSilmeUyarisi', { appName }) }} />
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t('iptal')}</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            {t('sil')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
