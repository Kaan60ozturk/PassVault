"use client"

import * as React from "react"
import { Moon, Sun, Settings, Trash2, Languages } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Label } from "./ui/label"
import { RadioGroup, RadioGroupItem } from "./ui/radio-group"
import { Separator } from "./ui/separator"
import { useAppStore } from "@/hooks/use-app-store"
import { DeleteAllDataAlert } from "./delete-all-data-alert"
import { useLanguage } from "@/hooks/use-language"

export function SettingsSheet() {
  const { theme, setTheme } = useTheme()
  const { deleteAllData } = useAppStore();
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
  const { locale, setLocale, t } = useLanguage();

  const handleConfirmDelete = () => {
    deleteAllData();
    setIsAlertOpen(false);
  }

  return (
    <>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon">
            <Settings className="h-[1.2rem] w-[1.2rem] transition-all" />
            <span className="sr-only">{t('ayarlariAc')}</span>
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{t('ayarlar')}</SheetTitle>
          </SheetHeader>
          <div className="grid gap-6 py-6">
            <div className="grid gap-3">
              <Label>{t('tema')}</Label>
              <RadioGroup
                value={theme}
                onValueChange={setTheme}
                className="grid grid-cols-3 gap-4"
              >
                <div>
                  <RadioGroupItem value="light" id="light" className="peer sr-only" />
                  <Label
                    htmlFor="light"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    <Sun className="mb-2 h-6 w-6" />
                    {t('aydinlik')}
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="dark" id="dark" className="peer sr-only" />
                  <Label
                    htmlFor="dark"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    <Moon className="mb-2 h-6 w-6" />
                    {t('karanlik')}
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="system" id="system" className="peer sr-only" />
                  <Label
                    htmlFor="system"
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    <Settings className="mb-2 h-6 w-6" />
                    {t('sistem')}
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <Separator />
            <div className="grid gap-3">
              <Label>{t('dil')}</Label>
              <RadioGroup
                value={locale}
                onValueChange={(value) => setLocale(value as 'tr' | 'en')}
                className="grid grid-cols-2 gap-4"
              >
                <div>
                  <RadioGroupItem value="tr" id="tr" className="peer sr-only" />
                  <Label
                    htmlFor="tr"
                    className="flex items-center justify-center gap-2 rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    🇹🇷 Türkçe
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="en" id="en" className="peer sr-only" />
                  <Label
                    htmlFor="en"
                    className="flex items-center justify-center gap-2 rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                  >
                    🇬🇧 English
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <Separator />
            <div className="grid gap-3">
                <Label>{t('veriYonetimi')}</Label>
                <Button variant="destructive" onClick={() => setIsAlertOpen(true)}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    {t('tumVerileriSil')}
                </Button>
                <p className="text-xs text-muted-foreground">
                    {t('veriSilmeUyarisi')}
                </p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
       <DeleteAllDataAlert
        open={isAlertOpen}
        onOpenChange={setIsAlertOpen}
        onConfirm={handleConfirmDelete}
      />
    </>
  )
}
