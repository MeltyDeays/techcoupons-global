import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getLocaleConfig } from '../src/config/locales.js';
import { LANGUAGE_PACKS } from '../src/data/i18nDictionaries.js';
import { getLegalDocument } from '../src/data/legalContent.js';
import { buildStaticBodyMarkup } from '../scripts/prerender-and-sitemap.js';

const EXPECTED = {
  name: 'Evertz David López Torrez',
  address1: 'Del Barrio Padre Miguel 1C. Oeste, 2C. Sur',
  city: 'Juigalpa',
  postal: '55000',
  country: 'Nicaragua',
  email: 'contacto@cuponestech.tech',
  phone: '+505 5843 8412'
};

describe('Legal Compliance: Privacy Policy & Impressum (GDPR / § 5 DDG / Takeads)', () => {
  it('genera Privacy Policy e Impressum completos en en-us, es-mx, de-de y fr-fr con datos reales y Takeads', () => {
    for (const code of ['en-us', 'es-mx', 'de-de', 'fr-fr']) {
      const loc = getLocaleConfig(code);

      for (const type of ['privacy', 'impressum']) {
        const doc = getLegalDocument(type, loc);
        assert.ok(doc, `${code} ${type} debe devolver documento estructurado`);
        assert.equal(doc.operator.name, EXPECTED.name);
        assert.equal(doc.operator.email, EXPECTED.email);
        assert.equal(doc.operator.phone, EXPECTED.phone);
        assert.ok(doc.sections.length >= 7, `${code} ${type} debe tener al menos 7 secciones`);

        const serialized = JSON.stringify(doc);
        assert.ok(serialized.includes(EXPECTED.name), `${code} ${type} falta nombre`);
        assert.ok(serialized.includes(EXPECTED.address1), `${code} ${type} falta dirección`);
        assert.ok(serialized.includes(EXPECTED.city), `${code} ${type} falta ciudad`);
        assert.ok(serialized.includes(EXPECTED.postal), `${code} ${type} falta código postal`);
        assert.ok(serialized.includes(EXPECTED.country), `${code} ${type} falta país`);
        assert.ok(serialized.includes(EXPECTED.email), `${code} ${type} falta email`);
        assert.ok(serialized.includes(EXPECTED.phone), `${code} ${type} falta teléfono`);
        assert.ok(serialized.includes('Takeads'), `${code} ${type} debe divulgar Takeads`);
      }
    }

    assert.equal(getLegalDocument('terms', getLocaleConfig('en-us')), null);
  });

  it('renderiza HTML SSG completo para privacy e impressum y enlaces en el footer', () => {
    const us = getLocaleConfig('en-us');
    const privacyMarkup = buildStaticBodyMarkup(us, { type: 'privacy', storeFilter: null }, []);
    const impressumMarkup = buildStaticBodyMarkup(us, { type: 'impressum', storeFilter: null }, []);

    for (const html of [privacyMarkup, impressumMarkup]) {
      assert.ok(html.includes(EXPECTED.name));
      assert.ok(html.includes(EXPECTED.email));
      assert.ok(html.includes(EXPECTED.phone));
      assert.ok(html.includes('Takeads'));
      assert.ok(html.includes('href="/en-us/privacy"'));
      assert.ok(html.includes('href="/en-us/impressum"'));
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
