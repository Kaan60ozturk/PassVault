"use client";

import { KeyRound, Search } from "lucide-react";
import Link from "next/link";
import { SettingsSheet } from "./settings-sheet";
import { useLanguage } from "@/hooks/use-language";
import { Input } from "./ui/input";
import { useAppStore } from "@/hooks/use-app-store";

interface HeaderProps {
  searchQuery?: string;
  onSearchQueryChange?: (query: string) => void;
}

export function Header({ searchQuery, onSearchQueryChange }: HeaderProps) {
  const { t } = useLanguage();
  const { apps } = useAppStore();
  const hasApps = apps.length > 0;
  const showSearch = searchQuery !== undefined && onSearchQueryChange;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      <Link
        href="/"
        className="flex items-center gap-2 text-lg font-semibold md:text-base"
      >
        <KeyRound className="h-6 w-6 text-primary" />
        <h1 className="hidden sm:block text-xl font-bold">{t('sifreSandigi')}</h1>
      </Link>
      <div className="ml-auto flex flex-1 items-center justify-end gap-4">
        {showSearch && hasApps && (
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={t('uygulamaAra')}
              className="pl-8"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
            />
          </div>
        )}
        <SettingsSheet />
      </div>
    </header>
  );
}
