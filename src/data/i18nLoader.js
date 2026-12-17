/**
 * LAZY LOADER DE IDIOMAS PARA EL NAVEGADOR (R2 Code-Splitting)
 * -------------------------------------------------------------------------
 * En el bundle inicial del navegador solo se cargan 'en' y 'es'.
 * Si el usuario visita cualquiera de los otros 25 idiomas, este módulo
 * descarga sus diccionarios bajo demanda una sola vez y reconstruye LOCALES.
 */
import { LANGUAGE_PACKS, registerExtraLanguagePacks } from './i18nDictionaries.js';
import { registerExtraSections } from './multilingualSections.js';
import { registerExtraCouponLabels } from './couponLabelsI18n.js';
import { registerExtraEventBannerI18n } from './eventsCalendar.js';
import { rebuildLocaleDictionaries } from '../config/locales.js';

let extraLoaded = Boolean(LANGUAGE_PACKS.de && LANGUAGE_PACKS.ms);
let loadingPromise = null;

export function isLanguageLoaded(lang) {
  if (!lang || lang === 'en' || lang === 'es') return true;
  return extraLoaded || Boolean(LANGUAGE_PACKS[lang]);
}

export async function ensureLanguageLoaded(lang) {
  if (isLanguageLoaded(lang)) return true;
  if (loadingPromise) return loadingPromise;

  loadingPromise = Promise.all([
    import('./extraLanguagesPacks.js'),
    import('./extraDictionariesPacks.js'),
    import('./multilingualExtraSections.js'),
    import('./multilingualNationalSections.js'),
    import('./extraCouponLabels.js'),
    import('./extraEventBannerI18n.js')
  ])
    .then(([
      extraLangMod,
      extraCoreMod,
      extraSectionsMod,
      nationalSectionsMod,
      extraCouponMod,
      extraEventsMod
    ]) => {
      registerExtraLanguagePacks(
        extraLangMod.FULL_CATEGORIES_BY_LANG,
        extraLangMod.EXTRA_NATIONAL_LANGUAGE_PACKS,
        extraCoreMod.EXTRA_CORE_LANGUAGE_PACKS
      );
      registerExtraSections(
        extraSectionsMod.EXTRA_LANG_SECTIONS,
        nationalSectionsMod.NATIONAL_LANG_SECTIONS
      );
      registerExtraCouponLabels(
        extraCouponMod.EXTRA_COUPON_I18N,
        extraCouponMod.EXTRA_CAMPAIGN_I18N
      );
      registerExtraEventBannerI18n(extraEventsMod.EXTRA_EVENT_BANNER_I18N);
      rebuildLocaleDictionaries();
      extraLoaded = true;
      return true;
    })
    .catch((err) => {
      loadingPromise = null;
      throw err;
    });

  return loadingPromise;
}
