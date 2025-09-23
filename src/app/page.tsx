"use client";

import { Header } from "@/components/header";
import { PasswordVault } from "@/components/password-vault";
import { useLanguage } from "@/hooks/use-language";
import { useEffect } from "react";

export default function Home() {
  const { t, locale } = useLanguage();

  useEffect(() => {
    document.title = t('sifreSandigi');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('sifreGuvenligi'));
    document.documentElement.lang = locale;
  }, [t, locale]);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <PasswordVault />
      </main>
    </div>
  );
}
