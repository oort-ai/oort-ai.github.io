import type { Locale, Translation } from './types';
import { en } from './locales/en';
import { zhCn } from './locales/zh-cn';
import { zhTw } from './locales/zh-tw';
import { ja } from './locales/ja';
import { ko } from './locales/ko';
import { fr } from './locales/fr';
import { de } from './locales/de';
import { es } from './locales/es';

const dictionaries: Record<Locale, Translation> = {
  en,
  'zh-cn': zhCn,
  'zh-tw': zhTw,
  ja,
  ko,
  fr,
  de,
  es,
};

export function getTranslation(locale: Locale): Translation {
  return dictionaries[locale] ?? en;
}

export { LOCALES, type Locale, type LocaleMeta, type Translation } from './types';
