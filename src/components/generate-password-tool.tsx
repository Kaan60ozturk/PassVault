"use client";

import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { generateSecurePasswordAction } from "@/ai/actions";
import { Copy, Sparkles, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "./ui/skeleton";
import { useLanguage } from "@/hooks/use-language";

interface GeneratePasswordToolProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onPasswordGenerated: (password: string) => void;
}

const generatorSchema = z.object({
  length: z.number().min(8).max(32).default(16),
  complexity: z.enum(["low", "moderate", "high"]).default("high"),
  hints: z.string().optional(),
});

type GeneratorFormValues = z.infer<typeof generatorSchema>;

export function GeneratePasswordTool({ open, onOpenChange, onPasswordGenerated }: GeneratePasswordToolProps) {
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  const form = useForm<GeneratorFormValues>({
    resolver: zodResolver(generatorSchema),
    defaultValues: {
      length: 16,
      complexity: "high",
      hints: "",
    },
  });

  const lengthValue = form.watch("length");

  const handleGenerate = async (values: GeneratorFormValues) => {
    setIsLoading(true);
    setGeneratedPassword("");
    try {
      const result = await generateSecurePasswordAction(values);
      setGeneratedPassword(result.password);
    } catch (error) {
      toast({
        title: t('hata'),
        description: t('sifreOlusturmaHatasi'),
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPassword);
    setIsCopied(true);
    toast({ title: t('sifreKopyalandi') });
    setTimeout(() => setIsCopied(false), 2000);
  };
  
  const handleUsePassword = () => {
    onPasswordGenerated(generatedPassword);
    form.reset();
    setGeneratedPassword("");
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('guvenliSifreOlusturucu')}</DialogTitle>
          <DialogDescription>
            {t('kolayGucluSifreler')}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(handleGenerate)} className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
                <Label htmlFor="length">{t('uzunluk')}</Label>
                <span className="text-sm font-medium">{lengthValue} {t('karakter')}</span>
            </div>
            <Slider
              id="length"
              min={8}
              max={32}
              step={1}
              value={[lengthValue]}
              onValueChange={(vals) => form.setValue("length", vals[0])}
            />
          </div>

          <div className="space-y-2">
            <Label>{t('karmasiklik')}</Label>
            <RadioGroup
              defaultValue="high"
              className="flex gap-4"
              onValueChange={(val: "low" | "moderate" | "high") => form.setValue("complexity", val)}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="low" id="low" />
                <Label htmlFor="low">{t('dusuk')}</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="moderate" id="moderate" />
                <Label htmlFor="moderate">{t('orta')}</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="high" id="high" />
                <Label htmlFor="high">{t('yuksek')}</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hints">{t('ipuclari')}</Label>
            <Input
              id="hints"
              placeholder={t('ipucuPlaceholder')}
              {...form.register("hints")}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            <Sparkles className="mr-2 h-4 w-4" />
            {isLoading ? t('olusturuluyor') : t('olustur')}
          </Button>
        </form>
        
        {(isLoading || generatedPassword) && (
            <div className="mt-4 space-y-2">
                <Label>{t('olusturulanSifre')}</Label>
                {isLoading && <Skeleton className="h-10 w-full" />}
                {generatedPassword && !isLoading && (
                    <div className="flex items-center gap-2">
                        <Input readOnly value={generatedPassword} className="font-mono" />
                        <Button variant="outline" size="icon" onClick={handleCopy}>
                            {isCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                        </Button>
                    </div>
                )}
            </div>
        )}

        <DialogFooter className="mt-4 sm:flex-row sm:justify-end sm:space-x-2">
            <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('iptal')}</Button>
            <Button onClick={handleUsePassword} disabled={!generatedPassword || isLoading}>
                {t('buSifreyiKullan')}
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
