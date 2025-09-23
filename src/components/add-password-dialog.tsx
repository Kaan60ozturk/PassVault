"use client";

import { useState } from "react";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Plus, Sparkles } from "lucide-react";
import { PasswordStrengthIndicator } from "./password-strength-indicator";
import { DatePicker } from "./ui/date-picker";
import { GeneratePasswordTool } from "./generate-password-tool";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useLanguage } from "@/hooks/use-language";

interface AddPasswordDialogProps {
  onAddPassword: (value: string, startDate: Date, changeFrequency?: string) => void;
}

const passwordSchema = z.object({
  password: z.string().min(1, "Şifre boş olamaz."),
  startDate: z.date({ required_error: "Başlangıç tarihi gereklidir." }),
  changeFrequency: z.string().optional(),
});

const frequencyOptions = [
    { value: '3-ay', label: '3ay' },
    { value: '6-ay', label: '6ay' },
    { value: '9-ay', label: '9ay' },
    { value: '1-yil', label: '1yil' },
];

export function AddPasswordDialog({ onAddPassword }: AddPasswordDialogProps) {
  const [open, setOpen] = useState(false);
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useLanguage();

  const {
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema.extend({
      password: z.string().min(1, t('sifreBosOlamaz')),
      startDate: z.date({ required_error: t('baslangicTarihiGerekli') }),
    })),
    defaultValues: {
      password: "",
      startDate: new Date(),
    },
  });
  
  const passwordValue = watch("password");

  const onSubmit = (data: z.infer<typeof passwordSchema>) => {
    onAddPassword(data.password, data.startDate, data.changeFrequency);
    reset();
    setShowPassword(false);
    setOpen(false);
  };

  const handleUseGeneratedPassword = (generatedPassword: string) => {
    setValue("password", generatedPassword);
    setIsGeneratorOpen(false);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> {t('yeniSifreEkle')}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            <DialogHeader>
              <DialogTitle>{t('yeniSifreEkle')}</DialogTitle>
              <DialogDescription>
                {t('yeniSifreEkleAciklama')}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-6">
              <div className="grid gap-2">
                <Label htmlFor="password">{t('sifre')}</Label>
                <div className="relative">
                   {/* Dummy fields to trick password managers */}
                  <input type="text" name="username" style={{ display: 'none' }} />
                  <input type="password" name="password" style={{ display: 'none' }} />
                  <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        className="pr-10"
                        {...field}
                      />
                    )}
                  />
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="icon" 
                    className="absolute inset-y-0 right-0 h-full px-3 text-muted-foreground"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? t('sifreyiGizle') : t('sifreyiGoster')}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </Button>
                </div>
                {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
                <div className="mt-1 min-h-[2.5rem]">
                  <PasswordStrengthIndicator password={passwordValue} />
                </div>
              </div>

              <div className="grid gap-2">
                <Label>{t('baslangicTarihi')}</Label>
                <Controller
                    name="startDate"
                    control={control}
                    render={({ field }) => (
                        <DatePicker date={field.value} setDate={field.onChange} className="w-full"/>
                    )}
                />
                {errors.startDate && <p className="text-sm text-destructive">{errors.startDate.message}</p>}
              </div>
              <div className="grid gap-2">
                <Label>{t('degistirmeSikligi')}</Label>
                 <Controller
                    name="changeFrequency"
                    control={control}
                    render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger>
                                <SelectValue placeholder={t('birSiklikSecin')} />
                            </SelectTrigger>
                            <SelectContent position="popper">
                                <SelectItem value="none">{t('belirtilmemis')}</SelectItem>
                                {frequencyOptions.map(option => (
                                    <SelectItem key={option.value} value={option.value}>
                                        {t(option.label as any)}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}
                />
                {errors.changeFrequency && <p className="text-sm text-destructive">{errors.changeFrequency.message}</p>}
              </div>

               <Button type="button" variant="default" className="w-full" onClick={() => setIsGeneratorOpen(true)}>
                  <Sparkles className="mr-2 h-4 w-4" />
                  {t('guvenliSifreOlustur')}
               </Button>
            </div>
            <DialogFooter>
              <Button type="submit">{t('kaydet')}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <GeneratePasswordTool 
        open={isGeneratorOpen} 
        onOpenChange={setIsGeneratorOpen}
        onPasswordGenerated={handleUseGeneratedPassword}
      />
    </>
  );
}
