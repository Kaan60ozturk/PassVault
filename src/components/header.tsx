"use client";

import { KeyRound, Search } from "lucide-react";
import Link from "next/link";
import { SettingsSheet } from "./settings-sheet";
import { useLanguage } from "@/hooks/use-language";
import { Input } from "./ui/input";
import { useAppStore } from "@/hooks/use-app-store";
import { useEffect, useState } from "react";

export function Header() {
  const { t } = useLanguage();
  const { searchTerm, setSearchTerm } = useAppStore();
  const [localSearch, setLocalSearch] = useState(searchTerm || "");

  // Debounce search term changes
  useEffect(() => {
    const handler = setTimeout(() => {
      // Avoid setting search term if it hasn't changed from the store's perspective
      if (localSearch !== searchTerm) {
        setSearchTerm(localSearch);
      }
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [localSearch, searchTerm, setSearchTerm]);

  // Sync local search with global search term if it changes from elsewhere
  useEffect(() => {
    if (searchTerm !== localSearch) {
      setLocalSearch(searchTerm || "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
