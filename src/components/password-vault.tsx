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
import { AppWindow, FolderKey, Search } from "lucide-react";
import { Badge } from "./ui/badge";
import { useLanguage } from "@/hooks/use-language";
import { useState } from "react";
import { Input } from "./ui/input";

export function PasswordVault() {
  const { isLoaded, apps, addApp } = useAppStore();
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");

  const Icon = ({ name, ...props }: { name: string } & icons.LucideProps) => {
    const LucideIcon = icons[name as keyof typeof icons] as icons.LucideIcon;
    if (!LucideIcon) {
        return <AppWindow {...props} />;
    }
    return <LucideIcon {...props} />;
  };
  
  const filteredApps = apps.filter((app) =>
    app.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const hasApps = apps.length > 0;
  const hasFilteredApps = filteredApps.length > 0;

  return (
    <div className="container mx-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight w-full sm:w-auto text-center sm:text-left">{t('uygulamalarim')}</h2>
        <div className="flex w-full sm:w-auto items-center gap-2">
            {hasApps && (
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Uygulama ara..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )}
            {hasApps && <AddAppDialog onAddApp={addApp} />}
        </div>
      </div>

      {!isLoaded && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-44 w-full" />
          ))}
        </div>
      )}
      
      {isLoaded && !hasApps && (
        <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm mt-10">
          <div className="flex flex-col items-center gap-2 text-center py-16 px-4">
            <FolderKey className="h-16 w-16 text-muted-foreground" />
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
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
      
      {isLoaded && hasApps && !hasFilteredApps && (
        <div className="text-center py-16">
          <p>"{searchQuery}" ile eşleşen uygulama bulunamadı.</p>
        </div>
      )}

      {isLoaded && hasFilteredApps && (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
