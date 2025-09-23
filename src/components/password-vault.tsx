"use client";

import Link from "next/link";
import * as icons from "lucide-react";
import { useAppStore } from "@/hooks/use-app-store";
import { AddAppDialog } from "@/components/add-app-dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AppWindow, FolderKey, SearchX } from "lucide-react";
import { Badge } from "./ui/badge";
import { useLanguage } from "@/hooks/use-language";

export function PasswordVault() {
  const { isLoaded, filteredApps, addApp, searchTerm } = useAppStore();
  const { t } = useLanguage();

  const Icon = ({ name, ...props }: { name: string } & icons.LucideProps) => {
    const LucideIcon = icons[name as keyof typeof icons] as icons.LucideIcon;
    if (!LucideIcon) {
        return <AppWindow {...props} />;
    }
    return <LucideIcon {...props} />;
  };
  
  const hasApps = useAppStore(state => state.apps.length > 0);

  return (
    <div className="container mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold tracking-tight">{t('uygulamalarim')}</h2>
        {hasApps && <AddAppDialog onAddApp={addApp} />}
      </div>

      {!isLoaded && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-44 w-full" />
          ))}
        </div>
      )}

      {isLoaded && !hasApps && (
        <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm mt-10">
          <div className="flex flex-col items-center gap-2 text-center py-20">
            <FolderKey className="h-16 w-16 text-muted-foreground" />
            <h3 className="text-2xl font-bold tracking-tight">
              {t('henuzUygulamaEklenmedi')}
            </h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              {t('baslamakIcinUygulamaEkle')}
            </p>
            <div className="mt-6">
              <AddAppDialog onAddApp={addApp} />
            </div>
          </div>
        </div>
      )}
      
      {isLoaded && hasApps && filteredApps.length === 0 && searchTerm && (
         <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm mt-10">
            <div className="flex flex-col items-center gap-2 text-center py-20">
              <SearchX className="h-16 w-16 text-muted-foreground" />
              <h3 className="text-2xl font-bold tracking-tight">
                {t('uygulamaBulunamadi')}
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                {t('aramaKriterleriniDegistir', { searchTerm })}
              </p>
            </div>
          </div>
      )}

      {isLoaded && filteredApps.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredApps.map((app) => (
            <Link href={`/uygulamalar/${app.id}`} key={app.id}>
              <Card className="hover:shadow-lg hover:border-primary transition-all duration-200 h-full flex flex-col">
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <CardTitle className="text-lg font-medium">
                            {app.name}
                        </CardTitle>
                        <Icon name={app.icon} className="h-6 w-6 text-muted-foreground" />
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>
                    {app.passwords.length > 0
                      ? `${app.passwords.length} ${t('sifreKayitli')}`
                      : t('henuzSifreYok')}
                  </CardDescription>
                </CardContent>
                {app.category && (
                    <CardFooter>
                        <Badge variant="secondary">{t(app.category as any)}</Badge>
                    </CardFooter>
                )}
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
