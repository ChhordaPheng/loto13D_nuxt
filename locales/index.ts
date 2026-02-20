import en from '~/locales/en/index';
import km from '~/locales/km/index';

export const defaultLocale = process.env.NUXT_APP_DEFAULT_LANGUAGE;

export const languages = {
    en: en,
    km: km,
}
