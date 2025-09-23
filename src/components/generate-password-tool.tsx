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
        title: "Hata",
        description: "Şifre oluşturulurken bir hata oluştu.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPassword);
    setIsCopied(true);
    toast({ title: "Şifre kopyalandı!" });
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
          <DialogTitle>Güvenli Şifre Oluşturucu</DialogTitle>
          <DialogDescription>
            Hatırlaması kolay ve güçlü şifreler oluşturun.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(handleGenerate)} className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
                <Label htmlFor="length">Uzunluk</Label>
                <span className="text-sm font-medium">{lengthValue} karakter</span>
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
            <Label>Karmaşıklık</Label>
            <RadioGroup
              defaultValue="high"
              className="flex gap-4"
              onValueChange={(val: "low" | "moderate" | "high") => form.setValue("complexity", val)}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="low" id="low" />
                <Label htmlFor="low">Düşük</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="moderate" id="moderate" />
                <Label htmlFor="moderate">Orta</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="high" id="high" />
                <Label htmlFor="high">Yüksek</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hints">İpuçları (İsteğe Bağlı)</Label>
            <Input
              id="hints"
              placeholder="Örn: favori hayvan, önemli tarih"
              {...form.register("hints")}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            <Sparkles className="mr-2 h-4 w-4" />
            {isLoading ? "Oluşturuluyor..." : "Oluştur"}
          </Button>
        </form>
        
        {(isLoading || generatedPassword) && (
            <div className="mt-4 space-y-2">
                <Label>Oluşturulan Şifre</Label>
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

        <DialogFooter className="mt-4">
            <Button variant="secondary" onClick={() => onOpenChange(false)}>İptal</Button>
            <Button onClick={handleUsePassword} disabled={!generatedPassword || isLoading}>
                Bu Şifreyi Kullan
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
