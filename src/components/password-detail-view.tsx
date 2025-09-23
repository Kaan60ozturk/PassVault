"use client";

import { useState, useEffect } from "react";
import { useAppStore } from "@/hooks/use-app-store";
import { AddPasswordDialog } from "@/components/add-password-dialog";
import { PasswordListItem } from "@/components/password-list-item";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, KeyRound, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { DeleteAppAlert } from "./delete-app-alert";
import { useLanguage } from "@/hooks/use-language";

export function PasswordDetailView({ appId }: { appId: string }) {
  const { isLoaded, getAppById, addPassword, deleteApp } = useAppStore();
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const router = useRouter();
  const { t } = useLanguage();
  
  // Use a local state to hold the app data to prevent re-renders with undefined app
  const [app, setApp] = useState(() => getAppById(appId));

  useEffect(() => {
    if (isLoaded) {
      const currentApp = getAppById(appId);
      if (!currentApp) {
        // If app is deleted (e.g. from another tab), push home.
        // Or if the app never existed, show notFound after a brief moment.
        const timer = setTimeout(() => notFound(), 200);
        return () => clearTimeout(timer);
      }
      setApp(currentApp);
    }
  }, [isLoaded, appId, getAppById, app]);


  const handleDeleteApp = () => {
    if (app) {
      deleteApp(app.id);
      router.push("/");
    }
  };
  
  const handleAddPassword = (value: string, startDate: Date, changeFrequency?: string) => {
    if (app) {
      addPassword(app.id, value, startDate, changeFrequency);
    }
  }

  const sortedPasswords = app?.passwords ? [...app.passwords].sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()) : [];


  return (
    <div className="container mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="h-8 w-8 shrink-0" asChild>
                <Link href="/">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">{t('geri')}</span>
                </Link>
            </Button>
            {isLoaded && app ? (
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{app.name}</h2>
            ) : (
                <Skeleton className="h-9 w-48" />
            )}
        </div>
         {isLoaded && app && (
            <Button variant="destructive" size="sm" onClick={() => setIsAlertOpen(true)} className="w-full sm:w-auto">
                <Trash2 className="mr-2 h-4 w-4" />
                {t('uygulamayiSil')}
            </Button>
         )}
      </div>

      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-xl sm:text-2xl">{t('sifreGecmisi')}</CardTitle>
            <CardDescription className="pt-2">
              {t('sifreGecmisiAciklama')}
            </CardDescription>
          </div>
          {isLoaded && app && <AddPasswordDialog onAddPassword={handleAddPassword} />}
        </CardHeader>
        <CardContent>
          {!isLoaded && (
            <div className="space-y-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          )}

          {isLoaded && app && sortedPasswords.length === 0 && (
            <div className="flex flex-col items-center justify-center text-center py-8 sm:py-12 border-2 border-dashed rounded-lg">
                <KeyRound className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold">{t('henuzSifreKaydedilmedi')}</h3>
                <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-xs">
                    {t('ilkSifreyiEkleyin')}
                </p>
                <div className="mt-4">
                    {app && <AddPasswordDialog onAddPassword={handleAddPassword} />}
                </div>
            </div>
          )}

          {isLoaded && app && sortedPasswords.length > 0 && (
            <div className="space-y-4">
              {sortedPasswords.map((password) => (
                <PasswordListItem key={password.id} password={password} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      
      {app && (
         <DeleteAppAlert
            appName={app.name}
            open={isAlertOpen}
            onOpenChange={setIsAlertOpen}
            onConfirm={handleDeleteApp}
        />
      )}
    </div>
  );
}
