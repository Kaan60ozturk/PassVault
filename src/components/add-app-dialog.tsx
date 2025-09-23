"use client";

import { useState } from "react";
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
import { PlusCircle } from "lucide-react";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface AddAppDialogProps {
  onAddApp: (name: string, category: string) => void;
}

const categories = [
  "Sosyal Medya",
  "Bankacılık",
  "Video İzleme",
  "E-posta",
  "İş",
  "Eğlence",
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appName || !appCategory) {
      // Optional: Add some user feedback if fields are empty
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
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="text-center">
            <DialogTitle>Yeni Uygulama Ekle</DialogTitle>
            <DialogDescription>
              Şifrelerini kaydetmek istediğiniz uygulamanın adını ve kategorisini girin.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="name">Uygulama Adı</Label>
              <Input
                id="name"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                placeholder="Örn: Instagram"
                required
              />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="category">Kategori</Label>
              <Select onValueChange={setAppCategory} value={appCategory} required>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Bir kategori seçin" />
                </SelectTrigger>
                <SelectContent position="popper">
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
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
