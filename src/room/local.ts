/** Jedyny plik w tym folderze, który różni się między Blood Rush i Bone Zone. */
import { DEFAULT_BANK } from '../data/questions';
import { DEFAULT_BANK_EN } from '../data/questions.en';
import type { Lang } from '../i18n';

export { tr } from '../i18n';
export { levelName as levelText } from '../data/catalog';
export const APP = 'bloodrush';
export const TITLE = 'Blood Rush';
export const PAGE = 'https://app.cappysoft.pl/BloodRush/';
export const defaultBank = (lang: Lang) => (lang === 'en' ? DEFAULT_BANK_EN : DEFAULT_BANK);
