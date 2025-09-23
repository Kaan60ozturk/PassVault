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
import { KeyRound, Plus, Sparkles } from "lucide-react";
import { PasswordStrengthIndicator } from "./password-strength-indicator";
import { DatePicker } from "./ui/date-picker";
import { GeneratePasswordTool } from "./generate-password-tool";

interface AddPasswordDialogProps {
  onAddPassword: (value: string, startDate: Date) => void;
}

const passwordSchema = z.object({
  password: z.string().min(1, "Şifre boş olamaz."),
  startDate: z.date({ required_error: "Başlangıç tarihi gereklidir." }),
});

export function AddPasswordDialog({ onAddPassword }: AddPasswordDialogProps) {
  const [open, setOpen] = useState(false);
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);

  const {
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      password: "",
      startDate: new Date(),
    },
  });
  
  const passwordValue = watch("password");

  const onSubmit = (data: z.infer<typeof passwordSchema>) => {
    onAddPassword(data.password, data.startDate);
    reset();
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
            <Plus className="mr-2 h-4 w-4" /> Yeni Şifre Ekle
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[480px]">
          <form onSubmit={handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>Yeni Şifre Ekle</DialogTitle>
              <DialogDescription>
                Yeni şifrenizi ve kullanım başlangıç tarihini girin.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="password">Şifre</Label>
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => <Input id="password" type="password" {...field} />}
                />
                {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
                <PasswordStrengthIndicator password={passwordValue} />
              </div>

              <div className="space-y-2">
                <Label>Başlangıç Tarihi</Label>
                 <Controller
                    name="startDate"
                    control={control}
                    render={({ field }) => (
                        <DatePicker date={field.value} setDate={field.onChange} className="w-full"/>
                    )}
                 />
                {errors.startDate && <p className="text-sm text-destructive">{errors.startDate.message}</p>}
              </div>

               <Button type="button" variant="outline" className="w-full" onClick={() => setIsGeneratorOpen(true)}>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Güvenli Şifre Oluştur
               </Button>
            </div>
            <DialogFooter>
              <Button type="submit">Kaydet</Button>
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
