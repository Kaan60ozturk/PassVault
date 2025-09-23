"use client";

import { KeyRound } from "lucide-react";
import Link from "next/link";
import { SettingsSheet } from "./settings-sheet";
import { useLanguage } from "@/hooks/use-language";

export function Header() {
  const { t } = useLanguage();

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
        <SettingsSheet />
      </div>
    </header>
  );
}
