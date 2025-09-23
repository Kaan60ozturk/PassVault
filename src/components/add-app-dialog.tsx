"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle } from "lucide-react";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { DialogTrigger } from "./ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface AddAppDialogProps {
  onAddApp: (name: string, category: string) => void;
}

const categories = [
  "Sosyal Medya",
  "Bankacılık",
  "Video İzleme",
  "E-posta",
  "İş",
  "Alışveriş",
  "Oyun",
  "Eğitim",
  "Sağlık",
  "Diğer"
];

export function AddAppDialog({ onAddApp }: AddAppDialogProps) {
  const [open, setOpen] = useState(false);
  const [appName, setAppName] = useState("");
  const [appCategory, setAppCategory] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appName.trim() || !appCategory) {
      toast({
        title: "Eksik Bilgi",
        description: "Lütfen tüm alanları doldurun.",
        variant: "destructive",
      });
      return;
    }
    onAddApp(appName, appCategory);
    setAppName("");
    setAppCategory("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="h-10 gap-1">
          <PlusCircle className="h-5 w-5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Yeni Uygulama Ekle
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className={cn("sm:max-w-lg", "overflow-visible")}>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-center">Yeni Uygulama Ekle</DialogTitle>
          </DialogHeader>
          <div className="grid gap-y-4 py-4">
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="name" className="text-right">Uygulama Adı</Label>
              <Input
                id="name"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                placeholder="Örn: Instagram"
                
                className="col-span-2"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="category" className="text-right">Kategori</Label>
              <Select onValueChange={setAppCategory} value={appCategory} >
                <SelectTrigger id="category" className="col-span-2">
                  <SelectValue placeholder="Bir kategori seçin" />
                </SelectTrigger>
                <SelectContent position="popper" side="bottom" align="start" className="max-h-60">
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>

              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" className="w-full">Ekle</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
