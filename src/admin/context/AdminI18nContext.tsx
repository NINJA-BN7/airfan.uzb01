import React, { createContext, useContext, useEffect, useState } from 'react';
import { ADMIN_TRANSLATIONS, type AdminTranslations } from '@/admin/i18n/translations';
import type { AdminLang } from '@/types/admin';

const LANG_KEY = 'airfan_admin_lang_v1';

interface AdminI18nContextValue {
  lang: AdminLang;
  setLang: (lang: AdminLang) => void;
  t: AdminTranslations;
}

const AdminI18nContext = createContext<AdminI18nContextValue | null>(null);

export function AdminI18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<AdminLang>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'ru' || saved === 'uz' || saved === 'en') return saved;
      return 'ru';
    } catch {
      return 'ru';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  return (
    <AdminI18nContext.Provider value={{ lang, setLang, t: ADMIN_TRANSLATIONS[lang] }}>
      {children}
    </AdminI18nContext.Provider>
  );
}

export function useAdminI18n(): AdminI18nContextValue {
  const ctx = useContext(AdminI18nContext);
  if (!ctx) throw new Error('useAdminI18n must be used within AdminI18nProvider');
  return ctx;
}

