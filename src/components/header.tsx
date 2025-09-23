"use client";

import { KeyRound, Search } from "lucide-react";
import Link from "next/link";
import { SettingsSheet } from "./settings-sheet";
import { useLanguage } from "@/hooks/use-language";
import { Input } from "./ui/input";
import { useAppStore } from "@/hooks/use-app-store";
import { use, useEffect, useState } from "react";

export function Header() {
  const { t } = useLanguage();
  const { searchTerm, setSearchTerm } = useAppStore();
  const [localSearch, setLocalSearch] = useState(searchTerm);

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchTerm(localSearch);
    }, 300); // 300ms debounce

    return () => {
      clearTimeout(handler);
    };
  }, [localSearch, setSearchTerm]);

  useEffect(() => {
    setLocalSearch(searchTerm);
  }, [searchTerm]);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      <Link
        href="/"
        className="flex items-center gap-2 text-lg font-semibold md:text-base"
      >
        <KeyRound className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold">{t('sifreSandigi')}</h1>
      </Link>
      <div className="ml-auto flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder={t('uygulamaAra')}
            className="pl-10 w-48 md:w-64"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
          />
        </div>
        <SettingsSheet />
      </div>
    </header>
  );
}
