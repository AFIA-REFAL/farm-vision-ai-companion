import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { supabase } from '@/integrations/supabase/client';

export const LanguageSelector = () => {
  const { i18n, t } = useTranslation();

  const changeLanguage = async (lang: string) => {
    await i18n.changeLanguage(lang);
    localStorage.setItem('preferredLanguage', lang);
    
    // Update user profile if logged in
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await (supabase as any)
        .from('profiles')
        .upsert({ user_id: user.id, preferred_language: lang })
        .select()
        .single();
    }
  };

  return (
    <Select value={i18n.language} onValueChange={changeLanguage}>
      <SelectTrigger className="w-full md:w-40 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30 hover:border-primary/50 transition-all">
        <div className="flex items-center gap-2">
          <Languages className="h-4 w-4 text-primary" />
          <SelectValue />
        </div>
      </SelectTrigger>
      <SelectContent className="bg-card border-primary/20 max-h-[300px] overflow-y-auto">
        <SelectItem value="en" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇬🇧 {t('language.en')}</span>
        </SelectItem>
        <SelectItem value="hi" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇮🇳 {t('language.hi')}</span>
        </SelectItem>
        <SelectItem value="te" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇮🇳 {t('language.te')}</span>
        </SelectItem>
        <SelectItem value="es" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇪🇸 {t('language.es')}</span>
        </SelectItem>
        <SelectItem value="bn" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇧🇩 {t('language.bn')}</span>
        </SelectItem>
        <SelectItem value="pa" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇮🇳 {t('language.pa')}</span>
        </SelectItem>
        <SelectItem value="mr" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇮🇳 {t('language.mr')}</span>
        </SelectItem>
        <SelectItem value="ta" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇮🇳 {t('language.ta')}</span>
        </SelectItem>
        <SelectItem value="kn" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇮🇳 {t('language.kn')}</span>
        </SelectItem>
        <SelectItem value="gu" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇮🇳 {t('language.gu')}</span>
        </SelectItem>
        <SelectItem value="pt" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇧🇷 {t('language.pt')}</span>
        </SelectItem>
        <SelectItem value="fr" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇫🇷 {t('language.fr')}</span>
        </SelectItem>
        <SelectItem value="ur" className="cursor-pointer hover:bg-primary/10">
          <span className="font-medium">🇵🇰 {t('language.ur')}</span>
        </SelectItem>
      </SelectContent>
    </Select>
  );
};