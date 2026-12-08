import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { LOCALES, getLocaleConfig } from '../src/config/locales.js';
import { LANGUAGE_PACKS } from '../src/data/i18nDictionaries.js';
import { getLegalDocument } from '../src/data/legalContent.js';
import { getSectionText, getRouteSlugsForLang, translatePathToLocale } from '../src/data/multilingualSections.js';
import { buildStaticBodyMarkup } from '../scripts/prerender-and-sitemap.js';

const EXPECTED = {
  name: 'Evertz David López Torrez',
  address1: 'Del Barrio Padre Miguel 1C. Oeste, 2C. Sur',
  city: 'Juigalpa, Chontales',
  postal: '55000',
  country: 'Nicaragua',
  email: 'contacto@cuponestech.tech',
  phone: '+505 5843 8412'
};

const ALL_LEGAL_TYPES = ['privacy', 'impressum', 'terms', 'about', 'contact'];

const esc = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

describe('Legal Compliance: All 5 Legal Pages Across 27 Languages (135 Native Docs)', () => {
  it('cubre los 27 idiomas × 5 páginas legales (135 documentos) sin fuga de inglés y con datos reales + Takeads', () => {
    const langs = [...new Set(LOCALES.map((l) => l.lang))];
    assert.equal(langs.length, 27);

    const enLoc = getLocaleConfig('en-us');
    const enDocs = Object.fromEntries(ALL_LEGAL_TYPES.map((t) => [t, getLegalDocument(t, enLoc)]));
    const enUi = getSectionText('en');

    for (const lang of langs) {
      const loc = LOCALES.find((l) => l.lang === lang);
      assert.ok(loc, `Falta locale para idioma ${lang}`);

      for (const type of ALL_LEGAL_TYPES) {
        const doc = getLegalDocument(type, loc);
        const enDoc = enDocs[type];
        const minSections = type === 'privacy' || type === 'impressum' ? 7 : 4;

        assert.ok(doc, `${lang} ${type} debe devolver documento estructurado`);
        assert.equal(doc.lang, lang);
        assert.equal(doc.operator.name, EXPECTED.name);
        assert.equal(doc.operator.email, EXPECTED.email);
        assert.equal(doc.operator.phone, EXPECTED.phone);
        assert.ok(doc.sections.length >= minSections, `${lang} ${type} debe tener al menos ${minSections} secciones`);

        const serialized = JSON.stringify(doc);
        for (const reqVal of Object.values(EXPECTED)) {
          assert.ok(serialized.includes(reqVal), `${lang} ${type} falta ${reqVal}`);
        }
        assert.ok(serialized.includes('Takeads'), `${lang} ${type} debe divulgar Takeads`);

        if (lang !== 'en') {
          assert.notEqual(doc.title, enDoc.title, `${lang} ${type} title cayó en inglés`);
          assert.notEqual(doc.subtitle, enDoc.subtitle, `${lang} ${type} subtitle cayó en inglés`);
          assert.notEqual(doc.operatorCardTitle, enDoc.operatorCardTitle, `${lang} ${type} operatorCardTitle cayó en inglés`);
          assert.notEqual(doc.uiLabels.updated, enDoc.uiLabels.updated, `${lang} ${type} uiLabels.updated cayó en inglés`);
          assert.notEqual(doc.sections[0].heading, enDoc.sections[0].heading, `${lang} ${type} sec 1 cayó en inglés`);
          assert.notEqual(doc.sections[1].heading, enDoc.sections[1].heading, `${lang} ${type} sec 2 cayó en inglés`);
          assert.notEqual(doc.sections[2].heading, enDoc.sections[2].heading, `${lang} ${type} sec 3 cayó en inglés`);
        }
      }

      const ui = getSectionText(lang);
      if (lang !== 'en') {
        assert.notEqual(ui.navFaq, enUi.navFaq, `${lang} navFaq cayó en inglés`);
        assert.notEqual(ui.topMarketsLabel(18), enUi.topMarketsLabel(18), `${lang} topMarketsLabel cayó en inglés`);
        assert.notEqual(ui.searchCountryBtn(66), enUi.searchCountryBtn(66), `${lang} searchCountryBtn cayó en inglés`);
        assert.notEqual(ui.viewAllCountriesLabel(66, 48), enUi.viewAllCountriesLabel(66, 48), `${lang} viewAllCountriesLabel cayó en inglés`);
        assert.notEqual(ui.countriesFoundLabel(5, 66), enUi.countriesFoundLabel(5, 66), `${lang} countriesFoundLabel cayó en inglés`);
        assert.notEqual(ui.topMarketsHint(66), enUi.topMarketsHint(66), `${lang} topMarketsHint cayó en inglés`);
      }
    }

    assert.equal(getLegalDocument('faq', enLoc), null);
  });

  it('conserva cualquiera de las 5 rutas legales al cambiar de país/bandera desde raíz o localizadas', () => {
    const targets = ['es-mx', 'ru-kz', 'ja-jp', 'fr-fr', 'it-it', 'de-de', 'ar-sa'].map(getLocaleConfig);

    for (const loc of targets) {
      const slugs = getRouteSlugsForLang(loc.lang);
      assert.equal(translatePathToLocale('/impressum', loc), `/${loc.code}/${slugs.impressum}`);
      assert.equal(translatePathToLocale('/privacy-policy', loc), `/${loc.code}/${slugs.privacy}`);
      assert.equal(translatePathToLocale('/terms', loc), `/${loc.code}/${slugs.terms}`);
      assert.equal(translatePathToLocale('/about', loc), `/${loc.code}/${slugs.about}`);
      assert.equal(translatePathToLocale('/contact', loc), `/${loc.code}/${slugs.contact}`);
      assert.equal(translatePathToLocale('/en-us/terms', loc), `/${loc.code}/${slugs.terms}`);
      assert.equal(translatePathToLocale('/en-us/about', loc), `/${loc.code}/${slugs.about}`);
      assert.equal(translatePathToLocale('/en-us/contact', loc), `/${loc.code}/${slugs.contact}`);
    }
  });

  it('renderiza HTML SSG nativo para las 5 páginas legales en múltiples idiomas', () => {
    for (const code of ['es-mx', 'ru-kz', 'ja-jp', 'fr-fr', 'it-it', 'ar-sa', 'zh-cn', 'de-de']) {
      const loc = getLocaleConfig(code);
      for (const type of ALL_LEGAL_TYPES) {
        const doc = getLegalDocument(type, loc);
        const html = buildStaticBodyMarkup(loc, { type, storeFilter: null }, []);

        assert.ok(html.includes(esc(doc.title)), `${code} ${type} SSG falta título nativo`);
        assert.ok(html.includes(esc(doc.sections[0].heading)), `${code} ${type} SSG falta sección 1 nativa`);
        assert.ok(html.includes(`href="/${code}/impressum"`), `${code} ${type} footer falta enlace impressum`);
        assert.ok(html.includes(EXPECTED.email), `${code} ${type} SSG falta email`);
        assert.ok(html.includes('Takeads'), `${code} ${type} SSG falta Takeads`);
      }
    }
  });

  it('ningún pack de idioma conserva correos antiguos o de ejemplo', () => {
    for (const [lang, pack] of Object.entries(LANGUAGE_PACKS)) {
      const contactBody = pack.legal?.contactBody || '';
      assert.equal(contactBody.includes('compliance@tudominio.xyz'), false, `${lang} conserva compliance@tudominio.xyz`);
      assert.equal(contactBody.includes('evertz2lopeztorrez@gmail.com'), false, `${lang} conserva evertz2lopeztorrez@gmail.com`);
      assert.ok(contactBody.includes('contacto@cuponestech.tech'), `${lang} debe incluir contacto@cuponestech.tech`);
      assert.ok(pack.legal?.impressumTitle, `${lang} debe tener impressumTitle`);
    }
  });
});
