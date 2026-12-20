'use client';

import { useLanguage } from './language-provider';

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={language === 'en' ? 'Cambiar a español' : 'Switch to English'}
      title={language === 'en' ? 'Cambiar a español' : 'Switch to English'}
      className="flex h-7 cursor-pointer items-center justify-center rounded-md border border-neutral-200 bg-white/70 px-2 text-xs font-semibold tracking-wide text-neutral-800 shadow-xs backdrop-blur-lg transition hover:bg-white dark:border-neutral-700 dark:bg-neutral-900/70 dark:text-neutral-100 dark:hover:bg-neutral-800"
    >
      {language === 'en' ? 'ES' : 'EN'}
    </button>
  );
}

export default LanguageToggle;
