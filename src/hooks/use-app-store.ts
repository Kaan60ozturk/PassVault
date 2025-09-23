"use client";

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Application, PasswordEntry } from '@/lib/types';
import { useToast } from './use-toast';
import { getIconForAppName } from '@/lib/icon-map';
import { addMonths, addYears } from 'date-fns';
import { useLanguage } from './use-language';

const STORE_KEY = 'sifre-sandigi-data';

export function useAppStore() {
  const [apps, setApps] = useState<Application[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();
  const langContext = useLanguage();
  const t = langContext.t;

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(STORE_KEY);
      if (item) {
        setApps(JSON.parse(item));
      }
    } catch (error) {
      console.error('Failed to load data from localStorage', error);
      toast({
        title: t('veriYuklenemedi'),
        description: t('veriYuklemeHatasi'),
        variant: 'destructive',
      });
    }
    setIsLoaded(true);
  }, [toast, t]);

  useEffect(() => {
    if (isLoaded) {
      try {
        window.localStorage.setItem(STORE_KEY, JSON.stringify(apps));
      } catch (error) {
        console.error('Failed to save data to localStorage', error);
        toast({
          title: t('veriKaydedilemedi'),
          description: t('veriKaydetmeHatasi'),
          variant: 'destructive',
        });
      }
    }
  }, [apps, isLoaded, toast, t]);

  const addApp = useCallback((name: string, category: string) => {
    if (!name.trim() || !category) {
      toast({
        title: t('eksikBilgi'),
        description: t('lutfenAlanlariDoldurun'),
        variant: "destructive",
      });
      return;
    }
    if (apps.some(app => app.name.toLowerCase() === name.trim().toLowerCase())) {
      toast({ title: t('hata'), description: t('buUygulamaMevcut'), variant: 'destructive'});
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
    toast({ title: t('basarili'), description: t('uygulamaEklendi', { appName: name.trim() })});
  }, [apps, toast, t]);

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
          if (changeFrequency && changeFrequency !== 'none') {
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
    toast({ title: t('basarili'), description: t('sifreEklendi') });
  }, [toast, t]);

  const deleteApp = useCallback((appId: string) => {
    setApps(prevApps => prevApps.filter(app => app.id !== appId));
    toast({ title: t('silindi'), description: t('uygulamaSilindi') });
  }, [toast, t]);

  const deleteAllData = useCallback(() => {
    setApps([]);
     try {
      window.localStorage.removeItem(STORE_KEY);
      toast({ title: t('tumVerilerSilindi'), description: t('tumVerilerSilindiAciklama') });
    } catch (error) {
       console.error('Failed to clear data from localStorage', error);
       toast({
        title: t('hata'),
        description: t('veriSilmeHatasi'),
        variant: 'destructive',
      });
    }
  }, [toast, t]);
  
  const filteredApps = useMemo(() => {
    if (!searchTerm) return apps;
    return apps.filter(app =>
      app.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [apps, searchTerm]);

  return { isLoaded, apps, addApp, getAppById, addPassword, deleteApp, deleteAllData, searchTerm, setSearchTerm, filteredApps };
}
