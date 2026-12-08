import { AFFILIATE_CONFIG } from '../config/affiliateConfig.js';

const OP = AFFILIATE_CONFIG.legalOperator;
const FULL_ADDRESS = `${OP.addressLine1}, ${OP.city}, ${OP.postalCode}, ${OP.country}`;

const PRIVACY_TEMPLATES = {
  en: {
    title: 'Privacy Policy & Cookie Compliance',
    subtitle: `Privacy notice explaining how ${OP.platformName} (${OP.website}) handles technical data, cookies, affiliate links, and user rights under GDPR and CCPA.`,
    operatorCardTitle: 'Data Controller & Contact',
    crossLinkLabel: 'View Legal Notice / Impressum',
    sections: [
      {
        heading: '1. Data Controller',
        paragraphs: [
          `The data controller responsible for processing technical and contact information on ${OP.platformName} (${OP.website}) is ${OP.name}.`
        ],
        bullets: [
          `Responsible Person: ${OP.name}`,
          `Address: ${FULL_ADDRESS}`,
          `Email: ${OP.email}`,
          `Telephone: ${OP.phone}`,
          `Website: ${OP.website}`
        ]
      },
      {
        heading: '2. Information We Collect & Server Logs',
        paragraphs: [
          `${OP.platformName} is an informational coupon and deal aggregator. We do not offer user registration accounts, we do not sell products directly, and we never process payments, credit cards, or banking details.`,
          'When you visit our pages, our hosting provider (Vercel Inc.) automatically processes standard transient server logs solely to ensure security, availability, and content delivery. Language and country preferences are determined from the URL path or browser language settings without creating user profiles.'
        ],
        bullets: [
          'Transient server connection metadata: IP address, browser user-agent, requested URL, referring page, and request timestamp.',
          'Voluntary communications: If you email us directly, we process your email address and message content only to respond to your inquiry.'
        ]
      },
      {
        heading: '3. Cookies, Affiliate Links & Partner Networks',
        paragraphs: [
          `Outbound product and coupon links use rel="noopener noreferrer sponsored" attributes and connect to official affiliate networks and merchant programs, including Takeads, Admitad, and AliExpress Portals (covering merchants such as AliExpress and Temu).`,
          `${OP.platformName} does not run invasive behavioral ad trackers or forced redirects. When you click an affiliate link, the affiliate network (such as Takeads, Admitad, or AliExpress Portals) or the destination merchant may place a technical attribution cookie or click identifier on your device solely to record referrals and attribute commissions at no extra cost to you.`,
          'You can block, restrict, or delete cookies at any time through your browser privacy settings. Disabling third-party cookies will not prevent you from browsing coupons on our website.'
        ]
      },
      {
        heading: '4. Legal Basis for Processing (GDPR Art. 6)',
        paragraphs: [
          'Where the EU/EEA General Data Protection Regulation (GDPR) applies, we process technical request data on the following legal bases:'
        ],
        bullets: [
          'Legitimate interest (Art. 6(1)(f) GDPR): Maintaining website security, preventing abuse, delivering localized content, and enabling non-intrusive affiliate referral attribution.',
          'Consent / Pre-contractual communication (Art. 6(1)(a) & (b) GDPR): Where you voluntarily contact us by email or accept cookies on partner/merchant websites.'
        ]
      },
      {
        heading: '5. Third-Party Links & External Merchants',
        paragraphs: [
          'Our pages contain links to external stores and affiliate partner domains. Once you leave CuponesTech, the privacy policy and cookie practices of the destination website apply. We do not control and are not responsible for how external merchants process data on their domains.'
        ]
      },
      {
        heading: '6. Data Retention & International Transfers',
        paragraphs: [
          'We do not maintain a database of visitor personal profiles. Transient infrastructure logs are automatically rotated by our hosting provider according to standard security retention schedules. Direct email correspondence is retained only as long as necessary to resolve your request or satisfy statutory obligations.',
          'Because our static CDN infrastructure operates globally, technical requests may be routed through servers located outside your country of residence with appropriate technical safeguards.'
        ]
      },
      {
        heading: '7. Your Privacy Rights (GDPR & CCPA)',
        paragraphs: [
          'Depending on your jurisdiction, including the EU/EEA (GDPR) and California (CCPA/CPRA), you have the right to:'
        ],
        bullets: [
          'Request access to, correction of, or deletion of any personal information you have provided to us.',
          'Request restriction of processing, data portability, or object to processing based on legitimate interests.',
          'Withdraw consent where processing relies on consent, and lodge a complaint with your local data protection supervisory authority.',
          `We do not sell personal information. To exercise any privacy right free of charge, contact ${OP.email}.`
        ]
      },
      {
        heading: '8. Policy Updates & Contact',
        paragraphs: [
          `We may update this Privacy Policy to reflect regulatory or technical changes. Last updated: ${OP.lastUpdated}. For any privacy inquiry, please write to ${OP.email} or call ${OP.phone}.`
        ]
      }
    ]
  },
  es: {
    title: 'Política de Privacidad y Cumplimiento de Cookies',
    subtitle: `Aviso de privacidad que detalla cómo ${OP.platformName} (${OP.website}) trata los datos técnicos, cookies, enlaces de afiliado y derechos bajo RGPD y CCPA.`,
    operatorCardTitle: 'Responsable del Tratamiento y Contacto',
    crossLinkLabel: 'Ver Aviso Legal / Impressum',
    sections: [
      {
        heading: '1. Responsable del Tratamiento',
        paragraphs: [
          `El responsable del tratamiento de los datos técnicos y de contacto en ${OP.platformName} (${OP.website}) es ${OP.name}.`
        ],
        bullets: [
          `Titular responsable: ${OP.name}`,
          `Dirección postal: ${FULL_ADDRESS}`,
          `Correo electrónico: ${OP.email}`,
          `Teléfono: ${OP.phone}`,
          `Sitio web: ${OP.website}`
        ]
      },
      {
        heading: '2. Información que Recopilamos y Registros del Servidor',
        paragraphs: [
          `${OP.platformName} es un portal informativo de cupones y ofertas. No ofrecemos cuentas de registro de usuario, no vendemos productos directamente ni procesamos pagos, tarjetas bancarias ni datos financieros.`,
          'Al visitar nuestras páginas, nuestro proveedor de alojamiento (Vercel Inc.) procesa registros técnicos transitorios exclusivamente para seguridad, disponibilidad y entrega de contenido. La selección de idioma y país se resuelve mediante la ruta URL o el idioma del navegador sin crear perfiles personales.'
        ],
        bullets: [
          'Metadatos técnicos transitorios: dirección IP, User-Agent del navegador, URL solicitada, página de referencia y fecha/hora.',
          'Comunicaciones voluntarias: si nos escribes por correo electrónico, trataremos tu dirección y mensaje únicamente para responder tu consulta.'
        ]
      },
      {
        heading: '3. Cookies, Enlaces de Afiliados y Redes Asociadas',
        paragraphs: [
          'Los enlaces salientes hacia ofertas y cupones utilizan el atributo estándar rel="noopener noreferrer sponsored" y conectan con redes oficiales de afiliación y programas asociados, incluyendo Takeads, Admitad y AliExpress Portals (para comercios como AliExpress y Temu).',
          `${OP.platformName} no ejecuta scripts publicitarios invasivos ni redirecciones forzadas. Al hacer clic en un enlace de afiliado, la red asociada (como Takeads, Admitad o AliExpress Portals) o el comercio de destino puede establecer una cookie técnica o identificador de clic para atribuir la referencia sin costo adicional para ti.`,
          'Puedes bloquear, restringir o eliminar las cookies en cualquier momento desde la configuración de tu navegador sin que ello impida consultar los cupones del sitio.'
        ]
      },
      {
        heading: '4. Base Legal del Tratamiento (Art. 6 RGPD)',
        paragraphs: [
          'Cuando resulta aplicable el Reglamento General de Protección de Datos (RGPD), el tratamiento se fundamenta en:'
        ],
        bullets: [
          'Interés legítimo (Art. 6.1.f RGPD): mantener la seguridad operativa, prevenir abusos, servir contenido localizado y permitir la atribución no intrusiva de afiliación.',
          'Consentimiento o gestión de consultas (Art. 6.1.a y 6.1.b RGPD): cuando nos contactas voluntariamente por correo o aceptas cookies en los sitios de comercios asociados.'
        ]
      },
      {
        heading: '5. Enlaces a Terceros y Comercios Externos',
        paragraphs: [
          'Nuestro sitio enlaza a tiendas y plataformas de terceros. Al salir de CuponesTech aplican las políticas de privacidad y cookies de cada comercio externo, sobre las cuales no ejercemos control.'
        ]
      },
      {
        heading: '6. Conservación de Datos y Transferencias Internacionales',
        paragraphs: [
          'No mantenemos bases de datos con perfiles de visitantes. Los registros técnicos de infraestructura rotan automáticamente según las políticas de seguridad del proveedor de hosting, y las consultas por correo se conservan solo durante el tiempo necesario para atenderlas o cumplir obligaciones legales.',
          'Debido a la entrega global mediante CDN, las solicitudes técnicas pueden procesarse en servidores fuera de tu país bajo medidas técnicas de protección estándar.'
        ]
      },
      {
        heading: '7. Tus Derechos de Privacidad (RGPD y CCPA)',
        paragraphs: [
          'De acuerdo con la normativa aplicable (incluidos el RGPD en la UE/EEE y la CCPA/CPRA en California), puedes ejercer:'
        ],
        bullets: [
          'Derecho de acceso, rectificación, supresión, limitación del tratamiento, portabilidad y oposición.',
          'Derecho a retirar el consentimiento cuando corresponda y a presentar una reclamación ante la autoridad de control competente.',
          `No vendemos datos personales. Puedes ejercer cualquiera de estos derechos gratuitamente escribiendo a ${OP.email}.`
        ]
      },
      {
        heading: '8. Actualizaciones y Contacto',
        paragraphs: [
          `Esta Política de Privacidad puede actualizarse por cambios técnicos o normativos. Última actualización: ${OP.lastUpdated}. Contacto directo: ${OP.email} · ${OP.phone}.`
        ]
      }
    ]
  },
  de: {
    title: 'Datenschutzerklärung & Cookie-Richtlinie',
    subtitle: `Datenschutzhinweise gemäß DSGVO für ${OP.platformName} (${OP.website}), einschließlich Informationen zu Server-Logs, Affiliate-Links (Takeads, Admitad, AliExpress Portals) und Betroffenenrechten.`,
    operatorCardTitle: 'Verantwortlicher & Kontakt',
    crossLinkLabel: 'Impressum anzeigen',
    sections: [
      {
        heading: '1. Verantwortlicher im Sinne der DSGVO',
        paragraphs: [
          `Verantwortlich für die Datenverarbeitung auf ${OP.platformName} (${OP.website}) ist ${OP.name}.`
        ],
        bullets: [
          `Name: ${OP.name}`,
          `Anschrift: ${FULL_ADDRESS}`,
          `E-Mail: ${OP.email}`,
          `Telefon: ${OP.phone}`,
          `Website: ${OP.website}`
        ]
      },
      {
        heading: '2. Erhobene Daten & Server-Logfiles',
        paragraphs: [
          `${OP.platformName} ist ein unabhängiges Gutschein- und Angebotsportal. Es gibt keine Benutzerkonten, keinen Direktverkauf und keine Zahlungsabwicklung auf unserer Website.`,
          'Beim Aufruf unserer Seiten verarbeitet unser Hosting-Anbieter (Vercel Inc.) vorübergehend technische Zugriffsdaten zur Sicherstellung von Stabilität, Sicherheit und Auslieferung. Sprach- und Ländereinstellungen erfolgen über den URL-Pfad oder Browsereinstellungen.'
        ],
        bullets: [
          'Technische Zugriffsdaten: IP-Adresse, User-Agent, aufgerufene URL, Referrer und Zeitstempel.',
          'Kontaktaufnahme per E-Mail: Bei direkter Kontaktaufnahme verarbeiten wir Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage.'
        ]
      },
      {
        heading: '3. Cookies, Affiliate-Links & Partnernetzwerke',
        paragraphs: [
          'Ausgehende Angebotslinks sind mit rel="noopener noreferrer sponsored" gekennzeichnet und verweisen über offizielle Affiliate-Netzwerke wie Takeads, Admitad und AliExpress Portals auf Partnershops (u. a. AliExpress und Temu).',
          'Wir setzen keine invasiven Tracking-Skripte oder erzwungene Weiterleitungen ein. Erst beim Klick auf einen Partnerlink kann das jeweilige Netzwerk (z. B. Takeads, Admitad, AliExpress Portals) oder der Händler ein technisches Zuordnungs-Cookie bzw. eine Klick-ID setzen, um Provisionen korrekt zuzuordnen. Für Sie entstehen dadurch keine Mehrkosten.',
          'Sie können Cookies jederzeit in den Einstellungen Ihres Browsers blockieren oder löschen.'
        ]
      },
      {
        heading: '4. Rechtsgrundlagen (Art. 6 DSGVO)',
        paragraphs: [
          'Die Verarbeitung technischer Verbindungsdaten erfolgt auf Basis berechtigter Interessen (Art. 6 Abs. 1 lit. f DSGVO) an einem sicheren Betrieb und einer nicht-intrusiven Affiliate-Zuordnung. Bei freiwilligen Anfragen erfolgt die Verarbeitung gemäß Art. 6 Abs. 1 lit. b bzw. lit. a DSGVO.'
        ]
      },
      {
        heading: '5. Externe Links & Drittanbieter',
        paragraphs: [
          'Für Datenschutzbestimmungen und Cookie-Praktiken auf verlinkten Shop-Seiten sind ausschließlich deren jeweilige Betreiber verantwortlich.'
        ]
      },
      {
        heading: '6. Speicherdauer & Internationale Datenübermittlung',
        paragraphs: [
          'Wir führen keine Besucherdatenbank. Technische Server-Logs werden automatisch durch den Hosting-Anbieter rotiert; E-Mail-Anfragen werden nur so lange gespeichert, wie dies zur Bearbeitung oder aufgrund gesetzlicher Pflichten erforderlich ist.'
        ]
      },
      {
        heading: '7. Ihre Rechte als betroffene Person',
        paragraphs: [
          'Sie haben nach der DSGVO jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch und Beschwerde bei einer Aufsichtsbehörde.'
        ],
        bullets: [
          `Kontakt zur Ausübung Ihrer Rechte: ${OP.email}`
        ]
      },
      {
        heading: '8. Aktualität & Kontakt',
        paragraphs: [
          `Stand dieser Datenschutzerklärung: ${OP.lastUpdated}. Anfragen richten Sie bitte an ${OP.email} oder telefonisch an ${OP.phone}.`
        ]
      }
    ]
  }
};

const IMPRESSUM_TEMPLATES = {
  en: {
    title: 'Impressum (Legal Notice)',
    subtitle: `Statutory publisher identification, contact details, and affiliate disclosure pursuant to § 5 DDG (German Digital Services Act) and international transparency standards for ${OP.platformName}.`,
    operatorCardTitle: 'Publisher & Legal Operator',
    crossLinkLabel: 'View Privacy Policy',
    sections: [
      {
        heading: '1. Information Pursuant to § 5 DDG (Legal Notice)',
        paragraphs: [
          `This website (${OP.website}) is operated independently as an editorial coupon and deal directory by:`
        ],
        bullets: [
          `Operator / Legal Owner: ${OP.name}`,
          `Platform Name: ${OP.platformName}`,
          `Street Address: ${OP.addressLine1}`,
          `City / Postal Code / Country: ${OP.city}, ${OP.postalCode}, ${OP.country}`
        ]
      },
      {
        heading: '2. Contact Information',
        paragraphs: [
          'For legal inquiries, compliance reviews, merchant partnerships, or takedown notifications, you may reach us directly at:'
        ],
        bullets: [
          `Email: ${OP.email}`,
          `Telephone: ${OP.phone}`,
          `Website: ${OP.website}`
        ]
      },
      {
        heading: '3. Editorial Responsibility (§ 18 Abs. 2 MStV)',
        paragraphs: [
          `Responsible for editorial content and publication on ${OP.platformName}: ${OP.name}, ${FULL_ADDRESS}.`
        ]
      },
      {
        heading: '4. Service Scope & Affiliate Disclosure',
        paragraphs: [
          `${OP.platformName} is an independent informational platform indexing promotional codes, shopping guides, and merchant offers. We are not an online store, we do not sell physical goods, and we do not process orders or customer payments.`,
          'All outbound commercial links are marked with rel="noopener noreferrer sponsored" and operate through authorized affiliate networks including Takeads, Admitad, and AliExpress Portals. Qualifying purchases may earn us a commission at no additional cost to the user.'
        ]
      },
      {
        heading: '5. Liability for Content & External Links',
        paragraphs: [
          'We verify coupon rules and editorial guides with care, but offer terms, prices, stock, and regional eligibility remain exclusively under the control of the respective third-party merchants.',
          'Our platform contains links to external third-party websites whose contents we cannot control. Upon notification of any legal infringement, we will remove affected links promptly.'
        ]
      },
      {
        heading: '6. Copyright & Trademarks',
        paragraphs: [
          'All merchant names, product images, and trademarks (including AliExpress and Temu) belong to their respective owners and are used solely for descriptive identification. Original editorial texts and structure are protected by copyright.'
        ]
      },
      {
        heading: '7. Dispute Resolution',
        paragraphs: [
          `We are neither obligated nor willing to participate in dispute resolution proceedings before a consumer arbitration board. For direct resolution of any issue, contact ${OP.email}. Last updated: ${OP.lastUpdated}.`
        ]
      }
    ]
  },
  es: {
    title: 'Impressum (Aviso Legal)',
    subtitle: `Identificación legal del titular, datos de contacto y transparencia de afiliación conforme al § 5 DDG y estándares europeos para ${OP.platformName}.`,
    operatorCardTitle: 'Titular y Operador Legal',
    crossLinkLabel: 'Ver Política de Privacidad',
    sections: [
      {
        heading: '1. Datos del Titular (§ 5 DDG / Aviso Legal)',
        paragraphs: [
          `Este sitio web (${OP.website}) es operado de forma independiente como directorio editorial de cupones y ofertas por:`
        ],
        bullets: [
          `Titular / Responsable legal: ${OP.name}`,
          `Plataforma: ${OP.platformName}`,
          `Dirección postal: ${OP.addressLine1}`,
          `Ciudad / Código Postal / País: ${OP.city}, ${OP.postalCode}, ${OP.country}`
        ]
      },
      {
        heading: '2. Información de Contacto',
        paragraphs: [
          'Para consultas legales, auditorías de redes de afiliados, alianzas comerciales o notificaciones de retiro de contenido:'
        ],
        bullets: [
          `Correo electrónico: ${OP.email}`,
          `Teléfono: ${OP.phone}`,
          `Sitio web: ${OP.website}`
        ]
      },
      {
        heading: '3. Responsabilidad Editorial (§ 18 Abs. 2 MStV)',
        paragraphs: [
          `Responsable del contenido editorial publicado en ${OP.platformName}: ${OP.name}, ${FULL_ADDRESS}.`
        ]
      },
      {
        heading: '4. Alcance del Servicio y Divulgación de Afiliación',
        paragraphs: [
          `${OP.platformName} es una plataforma informativa independiente. No somos una tienda en línea, no vendemos productos directamente ni procesamos pagos de clientes.`,
          'Los enlaces comerciales salientes utilizan el atributo rel="noopener noreferrer sponsored" y operan a través de redes oficiales de afiliados como Takeads, Admitad y AliExpress Portals, pudiendo generar una comisión por compras elegibles sin costo extra para el usuario.'
        ]
      },
      {
        heading: '5. Responsabilidad sobre Contenidos y Enlaces Externos',
        paragraphs: [
          'Auditamos nuestras guías y códigos periódicamente; sin embargo, los precios finales, disponibilidad y condiciones de carrito dependen exclusivamente de cada comercio externo.',
          'No controlamos el contenido de los sitios externos enlazados. Si se nos notifica alguna infracción legal, retiraremos el enlace afectado de inmediato.'
        ]
      },
      {
        heading: '6. Propiedad Intelectual y Marcas de Terceros',
        paragraphs: [
          'Las marcas comerciales y nombres de tiendas citados (como AliExpress o Temu) pertenecen a sus respectivos propietarios y se mencionan únicamente con fines descriptivos.'
        ]
      },
      {
        heading: '7. Resolución de Disputas',
        paragraphs: [
          `No estamos obligados ni participamos en procedimientos de arbitraje ante juntas de consumo. Para atención directa escribe a ${OP.email}. Última actualización: ${OP.lastUpdated}.`
        ]
      }
    ]
  },
  de: {
    title: 'Impressum',
    subtitle: `Angaben gemäß § 5 DDG und § 18 Abs. 2 MStV für ${OP.platformName} (${OP.website}).`,
    operatorCardTitle: 'Diensteanbieter & Kontakt',
    crossLinkLabel: 'Datenschutzerklärung anzeigen',
    sections: [
      {
        heading: '1. Angaben gemäß § 5 DDG',
        paragraphs: [
          `Verantwortlicher Diensteanbieter dieser Website (${OP.website}):`
        ],
        bullets: [
          `Name: ${OP.name}`,
          `Plattform: ${OP.platformName}`,
          `Anschrift: ${OP.addressLine1}`,
          `Ort / PLZ / Land: ${OP.city}, ${OP.postalCode}, ${OP.country}`
        ]
      },
      {
        heading: '2. Kontakt',
        paragraphs: [
          'Direkte Kontaktmöglichkeiten für rechtliche Anfragen, Compliance-Prüfungen und Partnerschaften:'
        ],
        bullets: [
          `E-Mail: ${OP.email}`,
          `Telefon: ${OP.phone}`,
          `Website: ${OP.website}`
        ]
      },
      {
        heading: '3. Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
        paragraphs: [
          `${OP.name}, ${FULL_ADDRESS}.`
        ]
      },
      {
        heading: '4. Leistungsbeschreibung & Affiliate-Hinweis',
        paragraphs: [
          `${OP.platformName} ist ein unabhängiges Informations- und Gutscheinportal. Wir betreiben keinen eigenen Onlineshop und wickeln keine Bestellungen oder Zahlungen ab.`,
          'Ausgehende Partnerlinks tragen das Attribut rel="noopener noreferrer sponsored" und werden über offizielle Affiliate-Netzwerke wie Takeads, Admitad und AliExpress Portals bereitgestellt. Bei qualifizierten Käufen erhalten wir gegebenenfalls eine Provision ohne Mehrkosten für Nutzer.'
        ]
      },
      {
        heading: '5. Haftung für Inhalte und Links',
        paragraphs: [
          'Preise, Gutscheinbedingungen und Verfügbarkeiten unterliegen ausschließlich den jeweiligen Händlern. Für Inhalte externer verlinkter Websites sind stets die jeweiligen Betreiber verantwortlich; bei Bekanntwerden von Rechtsverletzungen entfernen wir betroffene Links umgehend.'
        ]
      },
      {
        heading: '6. Urheberrecht & Marken',
        paragraphs: [
          'Genannte Marken- und Shopnamen (z. B. AliExpress, Temu) sind Eigentum der jeweiligen Rechteinhaber und dienen ausschließlich der beschreibenden Information.'
        ]
      },
      {
        heading: '7. Streitbeilegung',
        paragraphs: [
          `Wir sind weder verpflichtet noch bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Kontakt: ${OP.email}. Stand: ${OP.lastUpdated}.`
        ]
      }
    ]
  }
};

export function getLegalDocument(type, localeConfig = null) {
  if (type !== 'privacy' && type !== 'impressum') return null;

  const lang = localeConfig?.lang || 'en';
  const templates = type === 'privacy' ? PRIVACY_TEMPLATES : IMPRESSUM_TEMPLATES;
  const doc = templates[lang] || templates.en;

  const localizedIntro =
    type === 'privacy' && lang !== 'en' && lang !== 'es' && lang !== 'de'
      ? localeConfig?.dict?.legal?.privacyBody || ''
      : '';

  return {
    type,
    lang,
    title: doc.title,
    subtitle: doc.subtitle,
    operatorCardTitle: doc.operatorCardTitle,
    crossLinkLabel: doc.crossLinkLabel,
    localizedIntro,
    lastUpdated: OP.lastUpdated,
    operator: {
      ...OP,
      fullAddress: FULL_ADDRESS
    },
    sections: doc.sections
  };
}
