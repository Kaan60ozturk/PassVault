"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Application, PasswordEntry } from '@/lib/types';
import { useToast } from './use-toast';
import { getIconForAppName } from '@/lib/icon-map';
import { addMonths, addYears } from 'date-fns';

const STORE_KEY = 'sifre-sandigi-data';

export function useAppStore() {
  const [apps, setApps] = useState<Application[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(STORE_KEY);
      if (item) {
        setApps(JSON.parse(item));
      }
    } catch (error) {
      console.error('Failed to load data from localStorage', error);
      toast({
        title: 'Veri Yüklenemedi',
        description: 'Kaydedilmiş şifreleriniz yüklenirken bir hata oluştu.',
        variant: 'destructive',
      });
    }
    setIsLoaded(true);
  }, [toast]);

  useEffect(() => {
    if (isLoaded) {
      try {
        window.localStorage.setItem(STORE_KEY, JSON.stringify(apps));
      } catch (error) {
        console.error('Failed to save data to localStorage', error);
        toast({
          title: 'Veri Kaydedilemedi',
          description: 'Değişiklikleriniz kaydedilirken bir hata oluştu.',
          variant: 'destructive',
        });
      }
    }
  }, [apps, isLoaded, toast]);

  const addApp = useCallback((name: string, category: string) => {
    if (!name.trim() || !category) {
      toast({
        title: "Eksik Bilgi",
        description: "Lütfen tüm alanları doldurun.",
        variant: "destructive",
      });
      return;
    }
    if (apps.some(app => app.name.toLowerCase() === name.trim().toLowerCase())) {
      toast({ title: "Hata", description: "Bu uygulama zaten mevcut.", variant: 'destructive'});
      return;
    }
    const newApp: Application = {
      id: crypto.randomUUID(),
      name: name.trim(),
      category: category.trim(),
      passwords: [],
      icon: getIconForAppName(name.trim()),
    };
    setApps(prevApps => [...prevApps, newApp]);
    toast({ title: "Başarılı", description: `${name.trim()} uygulaması eklendi.`});
  }, [apps, toast]);

  const getAppById = useCallback((id: string) => {
    return apps.find(app => app.id === id);
  }, [apps]);

  const addPassword = useCallback((appId: string, passwordValue: string, startDate: Date, changeFrequency?: string) => {
    setApps(prevApps => {
      return prevApps.map(app => {
        if (app.id === appId) {
          const sortedPasswords = [...app.passwords].sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
          const currentPassword = sortedPasswords.find(p => p.endDate === null);
          
          const updatedPasswords = [...app.passwords];
          if (currentPassword) {
            const currentPasswordIndex = updatedPasswords.findIndex(p => p.id === currentPassword.id);
            if(currentPasswordIndex !== -1) {
              updatedPasswords[currentPasswordIndex] = { ...updatedPasswords[currentPasswordIndex], endDate: startDate.toISOString() };
            }
          }

          let expiryDate: Date | null = null;
          if (changeFrequency) {
            const [value, unit] = changeFrequency.split('-');
            const amount = parseInt(value);
            if (unit === 'ay') {
              expiryDate = addMonths(startDate, amount);
            } else if (unit === 'yil') {
              expiryDate = addYears(startDate, amount);
            }
          }

          const newPassword: PasswordEntry = {
            id: crypto.randomUUID(),
            value: passwordValue,
            startDate: startDate.toISOString(),
            endDate: null,
            expiryDate: expiryDate ? expiryDate.toISOString() : null,
          };
          
          return { ...app, passwords: [...updatedPasswords, newPassword] };
        }
        return app;
      });
    });
    toast({ title: "Başarılı", description: "Yeni şifre eklendi." });
  }, [toast]);

  const deleteApp = useCallback((appId: string) => {
    setApps(prevApps => prevApps.filter(app => app.id !== appId));
    toast({ title: "Silindi", description: "Uygulama başarıyla silindi." });
  }, [toast]);

  const deleteAllData = useCallback(() => {
    setApps([]);
     try {
      window.localStorage.removeItem(STORE_KEY);
      toast({ title: "Tüm Veriler Silindi", description: "Tüm uygulama ve şifreleriniz başarıyla silindi." });
    } catch (error) {
       console.error('Failed to clear data from localStorage', error);
       toast({
        title: 'Hata',
        description: 'Veriler silinirken bir hata oluştu.',
        variant: 'destructive',
      });
    }
  }, [toast]);

  return { isLoaded, apps, addApp, getAppById, addPassword, deleteApp, deleteAllData };
}
