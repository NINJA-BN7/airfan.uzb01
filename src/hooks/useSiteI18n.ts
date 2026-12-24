import { useAdminI18n } from '@/admin/context/AdminI18nContext';
import { SITE_TRANSLATIONS } from '@/i18n/siteTranslations';

export function useSiteI18n() {
  const { lang, setLang } = useAdminI18n();
  const s = SITE_TRANSLATIONS[lang];

  const getCategoryName = (slug: string, fallback: string) =>
    s.categoriesMap[slug]?.name ?? fallback;

  const getCategoryDesc = (slug: string, fallback: string) =>
    s.categoriesMap[slug]?.desc ?? fallback;

  return { lang, setLang, s, getCategoryName, getCategoryDesc };
}
