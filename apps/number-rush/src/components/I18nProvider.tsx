import { createContext, useCallback, useContext } from 'react';
import type { ReactNode } from 'react';
import { t as translate } from '@/lib/i18n';
import type { Key, Vars } from '@/lib/i18n';

const Ctx = createContext<string>('en');
export function I18nProvider({ locale, children }: { locale: string; children: ReactNode }) {
  return <Ctx.Provider value={locale}>{children}</Ctx.Provider>;
}
export const useLocale = (): string => useContext(Ctx);
export function useT() {
  const locale = useContext(Ctx);
  return useCallback((key: Key, vars?: Vars) => translate(locale, key, vars), [locale]);
}
