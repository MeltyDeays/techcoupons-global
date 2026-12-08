import { AFFILIATE_CONFIG } from '../config/affiliateConfig.js';
import { buildExtraLegalTranslations } from './legalTranslationsExtra.js';
import { buildAdditionalLegalPages } from './legalPagesExtra.js';

const OP = AFFILIATE_CONFIG.legalOperator;
const FULL_ADDRESS = `${OP.addressLine1}, ${OP.city}, ${OP.postalCode}, ${OP.country}`;

const CORE_LEGAL_TRANSLATIONS = {
  en: {
    uiLabels: { updated: 'Last updated:', email: 'Email:', phone: 'Tel:' },
    privacy: {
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
            'Outbound product and coupon links use rel="noopener noreferrer sponsored" attributes and connect to official affiliate networks and merchant programs, including Takeads, Admitad, and AliExpress Portals (covering merchants such as AliExpress and Temu).',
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
    impressum: {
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
    }
  },

  es: {
    uiLabels: { updated: 'Actualizado:', email: 'Correo:', phone: 'Tel.:' },
    privacy: {
      title: 'Política de Privacidad y Cumplimiento de Cookies',
      subtitle: `Aviso de privacidad que detalla cómo ${OP.platformName} (${OP.website}) trata los datos técnicos, cookies, enlaces de afiliado y derechos bajo RGPD y CCPA.`,
      operatorCardTitle: 'Responsable del Tratamiento y Contacto',
      crossLinkLabel: 'Ver Aviso Legal / Impressum',
      sections: [
        {
          heading: '1. Responsable del Tratamiento',
          paragraphs: [`El responsable del tratamiento de los datos técnicos y de contacto en ${OP.platformName} (${OP.website}) es ${OP.name}.`],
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
          paragraphs: ['Cuando resulta aplicable el Reglamento General de Protección de Datos (RGPD), el tratamiento se fundamenta en:'],
          bullets: [
            'Interés legítimo (Art. 6.1.f RGPD): mantener la seguridad operativa, prevenir abusos, servir contenido localizado y permitir la atribución no intrusiva de afiliación.',
            'Consentimiento o gestión de consultas (Art. 6.1.a y 6.1.b RGPD): cuando nos contactas voluntariamente por correo o aceptas cookies en los sitios de comercios asociados.'
          ]
        },
        {
          heading: '5. Enlaces a Terceros y Comercios Externos',
          paragraphs: ['Nuestro sitio enlaza a tiendas y plataformas de terceros. Al salir de CuponesTech aplican las políticas de privacidad y cookies de cada comercio externo, sobre las cuales no ejercemos control.']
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
          paragraphs: ['De acuerdo con la normativa aplicable (incluidos el RGPD en la UE/EEE y la CCPA/CPRA en California), puedes ejercer:'],
          bullets: [
            'Derecho de acceso, rectificación, supresión, limitación del tratamiento, portabilidad y oposición.',
            'Derecho a retirar el consentimiento cuando corresponda y a presentar una reclamación ante la autoridad de control competente.',
            `No vendemos datos personales. Puedes ejercer cualquiera de estos derechos gratuitamente escribiendo a ${OP.email}.`
          ]
        },
        {
          heading: '8. Actualizaciones y Contacto',
          paragraphs: [`Esta Política de Privacidad puede actualizarse por cambios técnicos o normativos. Última actualización: ${OP.lastUpdated}. Contacto directo: ${OP.email} · ${OP.phone}.`]
        }
      ]
    },
    impressum: {
      title: 'Impressum (Aviso Legal)',
      subtitle: `Identificación legal del titular, datos de contacto y transparencia de afiliación conforme al § 5 DDG y estándares europeos para ${OP.platformName}.`,
      operatorCardTitle: 'Titular y Operador Legal',
      crossLinkLabel: 'Ver Política de Privacidad',
      sections: [
        {
          heading: '1. Datos del Titular (§ 5 DDG / Aviso Legal)',
          paragraphs: [`Este sitio web (${OP.website}) es operado de forma independiente como directorio editorial de cupones y ofertas por:`],
          bullets: [
            `Titular / Responsable legal: ${OP.name}`,
            `Plataforma: ${OP.platformName}`,
            `Dirección postal: ${OP.addressLine1}`,
            `Ciudad / Código Postal / País: ${OP.city}, ${OP.postalCode}, ${OP.country}`
          ]
        },
        {
          heading: '2. Información de Contacto',
          paragraphs: ['Para consultas legales, auditorías de redes de afiliados, alianzas comerciales o notificaciones de retiro de contenido:'],
          bullets: [`Correo electrónico: ${OP.email}`, `Teléfono: ${OP.phone}`, `Sitio web: ${OP.website}`]
        },
        {
          heading: '3. Responsabilidad Editorial (§ 18 Abs. 2 MStV)',
          paragraphs: [`Responsable del contenido editorial publicado en ${OP.platformName}: ${OP.name}, ${FULL_ADDRESS}.`]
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
          paragraphs: ['Las marcas comerciales y nombres de tiendas citados (como AliExpress o Temu) pertenecen a sus respectivos propietarios y se mencionan únicamente con fines descriptivos.']
        },
        {
          heading: '7. Resolución de Disputas',
          paragraphs: [`No estamos obligados ni participamos en procedimientos de arbitraje ante juntas de consumo. Para atención directa escribe a ${OP.email}. Última actualización: ${OP.lastUpdated}.`]
        }
      ]
    }
  },

  de: {
    uiLabels: { updated: 'Stand:', email: 'E-Mail:', phone: 'Tel.:' },
    privacy: {
      title: 'Datenschutzerklärung & Cookie-Richtlinie',
      subtitle: `Datenschutzhinweise gemäß DSGVO für ${OP.platformName} (${OP.website}), einschließlich Informationen zu Server-Logs, Affiliate-Links (Takeads, Admitad, AliExpress Portals) und Betroffenenrechten.`,
      operatorCardTitle: 'Verantwortlicher & Kontakt',
      crossLinkLabel: 'Impressum anzeigen',
      sections: [
        {
          heading: '1. Verantwortlicher im Sinne der DSGVO',
          paragraphs: [`Verantwortlich für die Datenverarbeitung auf ${OP.platformName} (${OP.website}) ist ${OP.name}.`],
          bullets: [`Name: ${OP.name}`, `Anschrift: ${FULL_ADDRESS}`, `E-Mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Website: ${OP.website}`]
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
          paragraphs: ['Die Verarbeitung technischer Verbindungsdaten erfolgt auf Basis berechtigter Interessen (Art. 6 Abs. 1 lit. f DSGVO) an einem sicheren Betrieb und einer nicht-intrusiven Affiliate-Zuordnung. Bei freiwilligen Anfragen erfolgt die Verarbeitung gemäß Art. 6 Abs. 1 lit. b bzw. lit. a DSGVO.']
        },
        {
          heading: '5. Externe Links & Drittanbieter',
          paragraphs: ['Für Datenschutzbestimmungen und Cookie-Praktiken auf verlinkten Shop-Seiten sind ausschließlich deren jeweilige Betreiber verantwortlich.']
        },
        {
          heading: '6. Speicherdauer & Internationale Datenübermittlung',
          paragraphs: ['Wir führen keine Besucherdatenbank. Technische Server-Logs werden automatisch durch den Hosting-Anbieter rotiert; E-Mail-Anfragen werden nur so lange gespeichert, wie dies zur Bearbeitung oder aufgrund gesetzlicher Pflichten erforderlich ist.']
        },
        {
          heading: '7. Ihre Rechte als betroffene Person',
          paragraphs: ['Sie haben nach der DSGVO jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch und Beschwerde bei einer Aufsichtsbehörde.'],
          bullets: [`Kontakt zur Ausübung Ihrer Rechte: ${OP.email}`]
        },
        {
          heading: '8. Aktualität & Kontakt',
          paragraphs: [`Stand dieser Datenschutzerklärung: ${OP.lastUpdated}. Anfragen richten Sie bitte an ${OP.email} oder telefonisch an ${OP.phone}.`]
        }
      ]
    },
    impressum: {
      title: 'Impressum',
      subtitle: `Angaben gemäß § 5 DDG und § 18 Abs. 2 MStV für ${OP.platformName} (${OP.website}).`,
      operatorCardTitle: 'Diensteanbieter & Kontakt',
      crossLinkLabel: 'Datenschutzerklärung anzeigen',
      sections: [
        {
          heading: '1. Angaben gemäß § 5 DDG',
          paragraphs: [`Verantwortlicher Diensteanbieter dieser Website (${OP.website}):`],
          bullets: [`Name: ${OP.name}`, `Plattform: ${OP.platformName}`, `Anschrift: ${OP.addressLine1}`, `Ort / PLZ / Land: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
        },
        {
          heading: '2. Kontakt',
          paragraphs: ['Direkte Kontaktmöglichkeiten für rechtliche Anfragen, Compliance-Prüfungen und Partnerschaften:'],
          bullets: [`E-Mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Website: ${OP.website}`]
        },
        {
          heading: '3. Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
          paragraphs: [`${OP.name}, ${FULL_ADDRESS}.`]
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
          paragraphs: ['Preise, Gutscheinbedingungen und Verfügbarkeiten unterliegen ausschließlich den jeweiligen Händlern. Für Inhalte externer verlinkter Websites sind stets die jeweiligen Betreiber verantwortlich; bei Bekanntwerden von Rechtsverletzungen entfernen wir betroffene Links umgehend.']
        },
        {
          heading: '6. Urheberrecht & Marken',
          paragraphs: ['Genannte Marken- und Shopnamen (z. B. AliExpress, Temu) sind Eigentum der jeweiligen Rechteinhaber und dienen ausschließlich der beschreibenden Information.']
        },
        {
          heading: '7. Streitbeilegung',
          paragraphs: [`Wir sind weder verpflichtet noch bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Kontakt: ${OP.email}. Stand: ${OP.lastUpdated}.`]
        }
      ]
    }
  },

  fr: {
    uiLabels: { updated: 'Mis à jour :', email: 'E-mail :', phone: 'Tél. :' },
    privacy: {
      title: 'Politique de Confidentialité et Cookies',
      subtitle: `Politique de confidentialité de ${OP.platformName} (${OP.website}) : journaux serveur, cookies, liens d'affiliation (Takeads, Admitad, AliExpress Portals) et droits RGPD/CCPA.`,
      operatorCardTitle: 'Responsable du traitement et contact',
      crossLinkLabel: 'Voir Impressum (Mentions Légales)',
      sections: [
        {
          heading: '1. Responsable du traitement',
          paragraphs: [`Le responsable du traitement des données techniques et de contact sur ${OP.platformName} (${OP.website}) est ${OP.name}.`],
          bullets: [`Responsable : ${OP.name}`, `Adresse : ${FULL_ADDRESS}`, `E-mail : ${OP.email}`, `Téléphone : ${OP.phone}`, `Site web : ${OP.website}`]
        },
        {
          heading: '2. Données collectées et journaux serveur',
          paragraphs: [
            `${OP.platformName} est un annuaire éditorial de codes promo. Nous ne proposons aucun compte utilisateur, ne vendons aucun produit directement et ne traitons aucun paiement.`,
            'Notre hébergeur (Vercel Inc.) traite des journaux techniques transitoires (adresse IP, User-Agent, URL, horodatage) uniquement pour la sécurité et la disponibilité du site.'
          ],
          bullets: ['Correspondance volontaire : si vous nous contactez par e-mail, vos données servent uniquement à répondre à votre demande.']
        },
        {
          heading: '3. Cookies et réseaux d’affiliation',
          paragraphs: [
            'Les liens sortants portent l’attribut rel="noopener noreferrer sponsored" et passent par des réseaux officiels tels que Takeads, Admitad et AliExpress Portals (incluant AliExpress et Temu).',
            'Lors d’un clic, le réseau ou le marchand peut déposer un cookie technique d’attribution afin de comptabiliser les commissions sans frais supplémentaires pour vous. Vous pouvez bloquer les cookies depuis votre navigateur.'
          ]
        },
        {
          heading: '4. Base légale du traitement (Art. 6 RGPD)',
          paragraphs: ['Le traitement repose sur l’intérêt légitime (art. 6(1)(f) RGPD) pour la sécurité technique et l’attribution non intrusive, et sur le consentement/échange préalable (art. 6(1)(a)/(b)) lors d’un contact par e-mail.']
        },
        {
          heading: '5. Liens vers des sites tiers',
          paragraphs: ['Les sites marchands externes appliquent leurs propres politiques de confidentialité et de gestion des cookies.']
        },
        {
          heading: '6. Conservation des données et transferts',
          paragraphs: ['Nous ne conservons aucune base de profils de visiteurs. Les journaux serveur sont automatiquement purgés par l’hébergeur.']
        },
        {
          heading: '7. Vos droits (RGPD et CCPA)',
          paragraphs: ['Vous disposez des droits d’accès, rectification, effacement, limitation, portabilité, opposition et réclamation auprès d’une autorité de contrôle.'],
          bullets: [`Nous ne vendons aucune donnée personnelle. Contact gratuit : ${OP.email}.`]
        },
        {
          heading: '8. Mises à jour et contact',
          paragraphs: [`Dernière mise à jour : ${OP.lastUpdated}. Contact : ${OP.email} · ${OP.phone}.`]
        }
      ]
    },
    impressum: {
      title: 'Impressum (Mentions Légales)',
      subtitle: `Identification légale de l’éditeur, coordonnées et transparence d’affiliation conformément au § 5 DDG pour ${OP.platformName} (${OP.website}).`,
      operatorCardTitle: 'Éditeur et exploitant légal',
      crossLinkLabel: 'Voir la Politique de Confidentialité',
      sections: [
        {
          heading: '1. Mentions selon le § 5 DDG',
          paragraphs: [`Ce site web (${OP.website}) est exploité de manière indépendante par :`],
          bullets: [`Exploitant : ${OP.name}`, `Plateforme : ${OP.platformName}`, `Adresse : ${OP.addressLine1}`, `Ville / Code postal / Pays : ${OP.city}, ${OP.postalCode}, ${OP.country}`]
        },
        {
          heading: '2. Coordonnées de contact',
          paragraphs: ['Pour toute demande juridique, vérification de conformité ou partenariat :'],
          bullets: [`E-mail : ${OP.email}`, `Téléphone : ${OP.phone}`, `Site web : ${OP.website}`]
        },
        {
          heading: '3. Responsabilité éditoriale (§ 18 Abs. 2 MStV)',
          paragraphs: [`Responsable de la publication : ${OP.name}, ${FULL_ADDRESS}.`]
        },
        {
          heading: '4. Objet du service et divulgation d’affiliation',
          paragraphs: [
            `${OP.platformName} n’est pas une boutique en ligne et ne traite ni commandes ni paiements.`,
            'Les liens commerciaux portent la mention rel="noopener noreferrer sponsored" via les réseaux Takeads, Admitad et AliExpress Portals sans coût supplémentaire pour l’utilisateur.'
          ]
        },
        {
          heading: '5. Responsabilité des contenus et liens externes',
          paragraphs: ['Les prix et conditions relèvent exclusivement des marchands. Tout lien signalé pour infraction sera retiré sans délai.']
        },
        {
          heading: '6. Propriété intellectuelle et marques',
          paragraphs: ['Les marques tierces citées (AliExpress, Temu, etc.) appartiennent à leurs propriétaires respectifs.']
        },
        {
          heading: '7. Règlement des litiges',
          paragraphs: [`Nous ne participons pas aux procédures de médiation devant un organisme de règlement des litiges de consommation. Contact : ${OP.email}. Mise à jour : ${OP.lastUpdated}.`]
        }
      ]
    }
  },

  pt: {
    uiLabels: { updated: 'Atualizado em:', email: 'E-mail:', phone: 'Tel.:' },
    privacy: {
      title: 'Política de Privacidade e Conformidade de Cookies',
      subtitle: `Aviso de privacidade da ${OP.platformName} (${OP.website}) sobre registros técnicos, cookies, links de afiliados (Takeads, Admitad, AliExpress Portals) e direitos sob RGPD/LGPD/CCPA.`,
      operatorCardTitle: 'Controlador de Dados e Contato',
      crossLinkLabel: 'Ver Impressum (Aviso Legal)',
      sections: [
        {
          heading: '1. Controlador de Dados',
          paragraphs: [`O responsável pelo tratamento de dados técnicos e de contato na ${OP.platformName} (${OP.website}) é ${OP.name}.`],
          bullets: [`Responsável: ${OP.name}`, `Endereço: ${FULL_ADDRESS}`, `E-mail: ${OP.email}`, `Telefone: ${OP.phone}`, `Site: ${OP.website}`]
        },
        {
          heading: '2. Informações Coletadas e Logs do Servidor',
          paragraphs: [
            `A ${OP.platformName} é um portal informativo de cupons. Não oferecemos contas de usuário, não vendemos produtos diretamente e não processamos pagamentos.`,
            'Nosso provedor de hospedagem (Vercel Inc.) processa registros técnicos transitórios (IP, User-Agent, URL, data/hora) apenas para segurança e disponibilidade.'
          ],
          bullets: ['Contato voluntário por e-mail é utilizado exclusivamente para responder à sua solicitação.']
        },
        {
          heading: '3. Cookies e Redes de Afiliados',
          paragraphs: [
            'Os links externos usam rel="noopener noreferrer sponsored" e conectam a redes oficiais como Takeads, Admitad e AliExpress Portals (incluindo AliExpress e Temu).',
            'Ao clicar em um link, a rede ou loja pode definir um cookie técnico para atribuição de comissão sem custo extra para você. É possível bloquear cookies no navegador.'
          ]
        },
        {
          heading: '4. Base Legal (Art. 6 RGPD)',
          paragraphs: ['Baseamo-nos no interesse legítimo (art. 6(1)(f)) para segurança e atribuição não intrusiva, e no consentimento/atendimento para mensagens enviadas por e-mail.']
        },
        {
          heading: '5. Links de Terceiros e Lojas Externas',
          paragraphs: ['Ao sair da CuponesTech, aplicam-se as políticas de privacidade e cookies de cada loja parceira.']
        },
        {
          heading: '6. Retenção de Dados',
          paragraphs: ['Não mantemos banco de perfis de visitantes; os logs do servidor são rotacionados automaticamente pelo provedor de hospedagem.']
        },
        {
          heading: '7. Seus Direitos de Privacidade (RGPD e CCPA)',
          paragraphs: ['Você tem direito de acesso, retificação, exclusão, limitação, portabilidade, oposição e reclamação junto à autoridade competente.'],
          bullets: [`Não vendemos dados pessoais. Contate gratuitamente ${OP.email}.`]
        },
        {
          heading: '8. Atualizações e Contato',
          paragraphs: [`Última atualização: ${OP.lastUpdated}. Contato: ${OP.email} · ${OP.phone}.`]
        }
      ]
    },
    impressum: {
      title: 'Impressum (Aviso Legal)',
      subtitle: `Identificação legal do titular, contato e divulgação de afiliados nos termos do § 5 DDG para ${OP.platformName} (${OP.website}).`,
      operatorCardTitle: 'Titular e Operador Legal',
      crossLinkLabel: 'Ver Política de Privacidade',
      sections: [
        {
          heading: '1. Informações nos termos do § 5 DDG',
          paragraphs: [`Este site (${OP.website}) é operado de forma independente por:`],
          bullets: [`Operador: ${OP.name}`, `Plataforma: ${OP.platformName}`, `Endereço: ${OP.addressLine1}`, `Cidade / CEP / País: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
        },
        {
          heading: '2. Informações de Contato',
          paragraphs: ['Para questões jurídicas, auditorias de conformidade e parcerias:'],
          bullets: [`E-mail: ${OP.email}`, `Telefone: ${OP.phone}`, `Site: ${OP.website}`]
        },
        {
          heading: '3. Responsabilidade Editorial (§ 18 Abs. 2 MStV)',
          paragraphs: [`Responsável pelo conteúdo: ${OP.name}, ${FULL_ADDRESS}.`]
        },
        {
          heading: '4. Escopo do Serviço e Divulgação de Afiliados',
          paragraphs: [
            `A ${OP.platformName} não é uma loja virtual e não processa pedidos ou pagamentos.`,
            'Links comerciais utilizam rel="noopener noreferrer sponsored" via redes Takeads, Admitad e AliExpress Portals sem custo adicional ao usuário.'
          ]
        },
        {
          heading: '5. Responsabilidade por Conteúdo e Links Externos',
          paragraphs: ['Preços e regras dos cupons dependem de cada loja. Links com infração legal notificada serão removidos imediatamente.']
        },
        {
          heading: '6. Direitos Autorais e Marcas',
          paragraphs: ['Marcas de terceiros (AliExpress, Temu etc.) pertencem aos seus respectivos titulares.']
        },
        {
          heading: '7. Resolução de Conflitos',
          paragraphs: [`Não participamos de arbitragem perante câmaras de consumo. Contato direto: ${OP.email}. Atualizado em: ${OP.lastUpdated}.`]
        }
      ]
    }
  },

  it: {
    uiLabels: { updated: 'Aggiornato:', email: 'Email:', phone: 'Tel:' },
    privacy: {
      title: 'Informativa sulla Privacy e Cookie',
      subtitle: `Informativa GDPR e CCPA per ${OP.platformName} (${OP.website}) su log tecnici, cookie, link di affiliazione (Takeads, Admitad, AliExpress Portals) e diritti degli utenti.`,
      operatorCardTitle: 'Titolare del trattamento e contatti',
      crossLinkLabel: 'Visualizza Impressum (Note Legali)',
      sections: [
        {
          heading: '1. Titolare del trattamento',
          paragraphs: [`Il titolare del trattamento dei dati tecnici e di contatto su ${OP.platformName} (${OP.website}) è ${OP.name}.`],
          bullets: [`Titolare: ${OP.name}`, `Indirizzo: ${FULL_ADDRESS}`, `Email: ${OP.email}`, `Telefono: ${OP.phone}`, `Sito web: ${OP.website}`]
        },
        {
          heading: '2. Dati raccolti e log del server',
          paragraphs: [
            `${OP.platformName} è una directory informativa di codici sconto senza account utente, vendita diretta o gestione pagamenti.`,
            'Il provider di hosting (Vercel Inc.) tratta log tecnici transitori (IP, User-Agent, URL, timestamp) esclusivamente per sicurezza ed erogazione del servizio.'
          ],
          bullets: ['Comunicazioni volontarie via email sono trattate solo per rispondere alla richiesta.']
        },
        {
          heading: '3. Cookie e reti di affiliazione',
          paragraphs: [
            'I link in uscita usano rel="noopener noreferrer sponsored" e collegano a reti ufficiali quali Takeads, Admitad e AliExpress Portals (AliExpress, Temu).',
            'Al clic, la rete o il commerciante può impostare un cookie tecnico di attribuzione senza costi aggiuntivi per l’utente. È possibile disattivare i cookie dal browser.'
          ]
        },
        {
          heading: '4. Base giuridica del trattamento (Art. 6 GDPR)',
          paragraphs: ['Il trattamento si fonda sul legittimo interesse (art. 6(1)(f) GDPR) per sicurezza e attribuzione non invasiva, e sul consenso/riscontro per le email ricevute.']
        },
        {
          heading: '5. Link di terze parti',
          paragraphs: ['Sui siti dei negozi esterni si applicano le rispettive informative privacy e cookie.']
        },
        {
          heading: '6. Conservazione dei dati',
          paragraphs: ['Non manteniamo database di profili dei visitatori; i log vengono ruotati automaticamente dal provider di hosting.']
        },
        {
          heading: '7. Diritti dell’interessato (GDPR e CCPA)',
          paragraphs: ['Hai diritto di accesso, rettifica, cancellazione, limitazione, portabilità, opposizione e reclamo all’autorità garante.'],
          bullets: [`Non vendiamo dati personali. Scrivi gratuitamente a ${OP.email}.`]
        },
        {
          heading: '8. Aggiornamenti e contatti',
          paragraphs: [`Ultimo aggiornamento: ${OP.lastUpdated}. Contatti: ${OP.email} · ${OP.phone}.`]
        }
      ]
    },
    impressum: {
      title: 'Impressum (Note Legali)',
      subtitle: `Identificazione dell’editore, contatti e trasparenza sull’affiliazione ai sensi del § 5 DDG per ${OP.platformName} (${OP.website}).`,
      operatorCardTitle: 'Editore e gestore legale',
      crossLinkLabel: 'Visualizza Informativa Privacy',
      sections: [
        {
          heading: '1. Informazioni ai sensi del § 5 DDG',
          paragraphs: [`Questo sito (${OP.website}) è gestito in modo indipendente da:`],
          bullets: [`Gestore: ${OP.name}`, `Piattaforma: ${OP.platformName}`, `Indirizzo: ${OP.addressLine1}`, `Città / CAP / Paese: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
        },
        {
          heading: '2. Recapiti di contatto',
          paragraphs: ['Per richieste legali, verifiche di conformità e collaborazioni:'],
          bullets: [`Email: ${OP.email}`, `Telefono: ${OP.phone}`, `Sito web: ${OP.website}`]
        },
        {
          heading: '3. Responsabilità editoriale (§ 18 Abs. 2 MStV)',
          paragraphs: [`Responsabile dei contenuti: ${OP.name}, ${FULL_ADDRESS}.`]
        },
        {
          heading: '4. Ambito del servizio e affiliazione',
          paragraphs: [
            `${OP.platformName} non è un e-commerce e non elabora ordini o pagamenti.`,
            'I link commerciali utilizzano rel="noopener noreferrer sponsored" tramite Takeads, Admitad e AliExpress Portals senza costi extra per l’utente.'
          ]
        },
        {
          heading: '5. Responsabilità per contenuti e link esterni',
          paragraphs: ['Prezzi e validità dei codici dipendono dai rispettivi commercianti. In caso di segnalazione legale, i link saranno rimossi tempestivamente.']
        },
        {
          heading: '6. Diritto d’autore e marchi',
          paragraphs: ['I marchi citati (AliExpress, Temu ecc.) appartengono ai rispettivi titolari.']
        },
        {
          heading: '7. Risoluzione delle controversie',
          paragraphs: [`Non partecipiamo a procedure di arbitrato dei consumatori. Contatto diretto: ${OP.email}. Aggiornato: ${OP.lastUpdated}.`]
        }
      ]
    }
  },

  nl: {
    uiLabels: { updated: 'Bijgewerkt:', email: 'E-mail:', phone: 'Tel.:' },
    privacy: {
      title: 'Privacybeleid & Cookieverklaring',
      subtitle: `Privacyverklaring van ${OP.platformName} (${OP.website}) over technische logs, cookies, affiliatelinks (Takeads, Admitad, AliExpress Portals) en rechten onder AVG/GDPR en CCPA.`,
      operatorCardTitle: 'Verwerkingsverantwoordelijke & Contact',
      crossLinkLabel: 'Bekijk Impressum (Colofon)',
      sections: [
        {
          heading: '1. Verwerkingsverantwoordelijke',
          paragraphs: [`Verantwoordelijk voor de verwerking van technische en contactgegevens op ${OP.platformName} (${OP.website}) is ${OP.name}.`],
          bullets: [`Verantwoordelijke: ${OP.name}`, `Adres: ${FULL_ADDRESS}`, `E-mail: ${OP.email}`, `Telefoon: ${OP.phone}`, `Website: ${OP.website}`]
        },
        {
          heading: '2. Verzamelde gegevens & Serverlogs',
          paragraphs: [
            `${OP.platformName} is een informatief kortingsportaal zonder gebruikersaccounts, directe verkoop of betalingsverwerking.`,
            'Onze hostingprovider (Vercel Inc.) verwerkt tijdelijke technische logs (IP-adres, User-Agent, URL, tijdstip) uitsluitend voor beveiliging en levering.'
          ],
          bullets: ['Vrijwillige e-mailcorrespondentie wordt alleen gebruikt om uw vraag te beantwoorden.']
        },
        {
          heading: '3. Cookies & Partnernetwerken',
          paragraphs: [
            'Uitgaande links gebruiken rel="noopener noreferrer sponsored" en verwijzen via officiële netwerken zoals Takeads, Admitad en AliExpress Portals (waaronder AliExpress en Temu).',
            'Bij een klik kan het netwerk of de winkelier een technische attributiecookie plaatsen zonder extra kosten voor u. U kunt cookies in uw browser uitschakelen.'
          ]
        },
        {
          heading: '4. Rechtsgrondslag (Art. 6 AVG/GDPR)',
          paragraphs: ['Verwerking berust op gerechtvaardigd belang (art. 6 lid 1 sub f AVG) voor websitebeveiliging en niet-intrusieve partnertoeschrijving, en toestemming/contact bij e-mail.']
        },
        {
          heading: '5. Externe links & Webwinkels',
          paragraphs: ['Op websites van externe winkels geldt het privacy- en cookiebeleid van de betreffende aanbieder.']
        },
        {
          heading: '6. Bewaartermijn',
          paragraphs: ['Wij houden geen bezoekersprofielen bij. Serverlogs worden automatisch geroteerd door de hostingprovider.']
        },
        {
          heading: '7. Uw privacyrechten (AVG/GDPR & CCPA)',
          paragraphs: ['U heeft recht op inzage, rectificatie, verwijdering, beperking, overdraagbaarheid, bezwaar en klacht bij de toezichthouder.'],
          bullets: [`Wij verkopen geen persoonsgegevens. Neem kosteloos contact op via ${OP.email}.`]
        },
        {
          heading: '8. Wijzigingen & Contact',
          paragraphs: [`Laatst bijgewerkt: ${OP.lastUpdated}. Contact: ${OP.email} · ${OP.phone}.`]
        }
      ]
    },
    impressum: {
      title: 'Impressum (Colofon)',
      subtitle: `Wettelijke uitgeversgegevens, contactinformatie en affiliate-vermelding conform § 5 DDG voor ${OP.platformName} (${OP.website}).`,
      operatorCardTitle: 'Uitgever & Wettelijk exploitant',
      crossLinkLabel: 'Bekijk Privacybeleid',
      sections: [
        {
          heading: '1. Gegevens conform § 5 DDG',
          paragraphs: [`Deze website (${OP.website}) wordt onafhankelijk geëxploiteerd door:`],
          bullets: [`Exploitant: ${OP.name}`, `Platform: ${OP.platformName}`, `Adres: ${OP.addressLine1}`, `Plaats / Postcode / Land: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
        },
        {
          heading: '2. Contactgegevens',
          paragraphs: ['Voor juridische vragen, nalevingscontroles en partnerschappen:'],
          bullets: [`E-mail: ${OP.email}`, `Telefoon: ${OP.phone}`, `Website: ${OP.website}`]
        },
        {
          heading: '3. Redactionele verantwoordelijkheid (§ 18 Abs. 2 MStV)',
          paragraphs: [`Verantwoordelijk voor inhoud: ${OP.name}, ${FULL_ADDRESS}.`]
        },
        {
          heading: '4. Dienstverlening & Affiliate-verklaring',
          paragraphs: [
            `${OP.platformName} is geen webwinkel en verwerkt geen bestellingen of betalingen.`,
            'Commerciële links dragen rel="noopener noreferrer sponsored" via Takeads, Admitad en AliExpress Portals zonder meerkosten voor de gebruiker.'
          ]
        },
        {
          heading: '5. Aansprakelijkheid voor inhoud & externe links',
          paragraphs: ['Prijzen en voorwaarden vallen onder de betreffende winkel. Bij melding van een rechtsinbreuk verwijderen wij de link direct.']
        },
        {
          heading: '6. Auteursrecht & Merken',
          paragraphs: ['Genoemde merknamen (AliExpress, Temu e.d.) zijn eigendom van hun respectieve rechthebbenden.']
        },
        {
          heading: '7. Geschillenbeslechting',
          paragraphs: [`Wij nemen niet deel aan geschillenbeslechting voor een consumentencommissie. Contact: ${OP.email}. Bijgewerkt: ${OP.lastUpdated}.`]
        }
      ]
    }
  },

  pl: {
    uiLabels: { updated: 'Zaktualizowano:', email: 'E-mail:', phone: 'Tel.:' },
    privacy: {
      title: 'Polityka Prywatności i Plików Cookies',
      subtitle: `Informacja RODO i CCPA dla ${OP.platformName} (${OP.website}) dotycząca logów serwera, plików cookies, sieci afiliacyjnych (Takeads, Admitad, AliExpress Portals) oraz praw użytkowników.`,
      operatorCardTitle: 'Administrator danych i kontakt',
      crossLinkLabel: 'Zobacz Impressum (Nota prawna)',
      sections: [
        {
          heading: '1. Administrator danych',
          paragraphs: [`Administratorem danych technicznych i kontaktowych w serwisie ${OP.platformName} (${OP.website}) jest ${OP.name}.`],
          bullets: [`Administrator: ${OP.name}`, `Adres: ${FULL_ADDRESS}`, `E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Strona: ${OP.website}`]
        },
        {
          heading: '2. Zbierane informacje i logi serwera',
          paragraphs: [
            `${OP.platformName} to informacyjny katalog kodów rabatowych bez kont użytkowników, bezpośredniej sprzedaży i obsługi płatności.`,
            'Dostawca hostingu (Vercel Inc.) przetwarza tymczasowe logi techniczne (adres IP, User-Agent, URL, znacznik czasu) wyłącznie w celu bezpieczeństwa i działania serwisu.'
          ],
          bullets: ['Dobrowolny kontakt e-mailowy służy wyłącznie udzieleniu odpowiedzi na zapytanie.']
        },
        {
          heading: '3. Cookies i sieci afiliacyjne',
          paragraphs: [
            'Linki wychodzące posiadają atrybut rel="noopener noreferrer sponsored" i kierują przez oficjalne sieci takie jak Takeads, Admitad i AliExpress Portals (m.in. AliExpress i Temu).',
            'Po kliknięciu sieć lub sklep może zapisać techniczny plik cookie w celu przypisania prowizji bez dodatkowych kosztów dla Ciebie. Cookies można zablokować w przeglądarce.'
          ]
        },
        {
          heading: '4. Podstawa prawna (Art. 6 RODO/GDPR)',
          paragraphs: ['Przetwarzanie opiera się na prawnie uzasadnionym interesie (art. 6 ust. 1 lit. f RODO) dla bezpieczeństwa i nieinwazyjnej atrybucji oraz na zgodzie/kontakcie przy korespondencji e-mail.']
        },
        {
          heading: '5. Linki zewnętrzne',
          paragraphs: ['W zewnętrznych sklepach internetowych obowiązują ich własne polityki prywatności i plików cookies.']
        },
        {
          heading: '6. Okres przechowywania danych',
          paragraphs: ['Nie prowadzimy bazy profili odwiedzających. Logi serwera są automatycznie usuwane zgodnie z polityką dostawcy hostingu.']
        },
        {
          heading: '7. Twoje prawa (RODO/GDPR i CCPA)',
          paragraphs: ['Masz prawo dostępu, sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia danych, sprzeciwu oraz wniesienia skargi do organu nadzorczego.'],
          bullets: [`Nie sprzedajemy danych osobowych. Kontakt bezpłatny: ${OP.email}.`]
        },
        {
          heading: '8. Aktualizacje i kontakt',
          paragraphs: [`Ostatnia aktualizacja: ${OP.lastUpdated}. Kontakt: ${OP.email} · ${OP.phone}.`]
        }
      ]
    },
    impressum: {
      title: 'Impressum (Nota prawna)',
      subtitle: `Dane wydawcy, informacje kontaktowe i informacja afiliacyjna zgodnie z § 5 DDG dla ${OP.platformName} (${OP.website}).`,
      operatorCardTitle: 'Wydawca i operator prawny',
      crossLinkLabel: 'Zobacz Politykę Prywatności',
      sections: [
        {
          heading: '1. Informacje zgodnie z § 5 DDG',
          paragraphs: [`Serwis (${OP.website}) jest prowadzony niezależnie przez:`],
          bullets: [`Operator: ${OP.name}`, `Platforma: ${OP.platformName}`, `Adres: ${OP.addressLine1}`, `Miasto / Kod pocztowy / Kraj: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
        },
        {
          heading: '2. Dane kontaktowe',
          paragraphs: ['W sprawach prawnych, audytów zgodności i współpracy:'],
          bullets: [`E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Strona: ${OP.website}`]
        },
        {
          heading: '3. Odpowiedzialność redakcyjna (§ 18 Abs. 2 MStV)',
          paragraphs: [`Osoba odpowiedzialna za treści: ${OP.name}, ${FULL_ADDRESS}.`]
        },
        {
          heading: '4. Zakres usług i informacja afiliacyjna',
          paragraphs: [
            `${OP.platformName} nie jest sklepem internetowym i nie realizuje zamówień ani płatności.`,
            'Linki handlowe posiadają rel="noopener noreferrer sponsored" i działają poprzez sieci Takeads, Admitad oraz AliExpress Portals bez dodatkowych kosztów dla użytkownika.'
          ]
        },
        {
          heading: '5. Odpowiedzialność za treści i linki zewnętrzne',
          paragraphs: ['Ceny i warunki kuponów zależą od sprzedawców. Po zgłoszeniu naruszenia prawa odpowiedni link zostanie niezwłocznie usunięty.']
        },
        {
          heading: '6. Prawa autorskie i znaki towarowe',
          paragraphs: ['Nazwy marek i sklepów (AliExpress, Temu itp.) należą do ich właścicieli.']
        },
        {
          heading: '7. Rozstrzyganie sporów',
          paragraphs: [`Nie uczestniczymy w postępowaniach przed konsumenckimi sądami polubownymi. Kontakt: ${OP.email}. Zaktualizowano: ${OP.lastUpdated}.`]
        }
      ]
    }
  }
};

const EXTRA_PRIVACY_IMPRESSUM = buildExtraLegalTranslations(OP, FULL_ADDRESS);
const ADDITIONAL_LEGAL_PAGES = buildAdditionalLegalPages(OP, FULL_ADDRESS);

const ALL_LEGAL_TRANSLATIONS = Object.fromEntries(
  Object.keys({ ...CORE_LEGAL_TRANSLATIONS, ...EXTRA_PRIVACY_IMPRESSUM }).map((lang) => {
    const base = CORE_LEGAL_TRANSLATIONS[lang] || EXTRA_PRIVACY_IMPRESSUM[lang];
    const extra = ADDITIONAL_LEGAL_PAGES[lang] || {};
    return [lang, { ...base, ...extra }];
  })
);

const LEGAL_DOC_TYPES = new Set(['privacy', 'impressum', 'terms', 'about', 'contact']);

export function getLegalDocument(type, localeConfig = null) {
  if (!LEGAL_DOC_TYPES.has(type)) return null;

  const lang = localeConfig?.lang || 'en';
  const pack = ALL_LEGAL_TRANSLATIONS[lang] || ALL_LEGAL_TRANSLATIONS.en;
  const doc = pack[type] || ALL_LEGAL_TRANSLATIONS.en[type];
  const crossType = type === 'impressum' ? 'privacy' : 'impressum';
  const crossLinkLabel =
    doc.crossLinkLabel || pack[type === 'impressum' ? 'privacy' : 'impressum']?.crossLinkLabel || ALL_LEGAL_TRANSLATIONS.en[type]?.crossLinkLabel || pack.privacy?.crossLinkLabel;

  return {
    type,
    lang,
    title: doc.title,
    subtitle: doc.subtitle,
    operatorCardTitle: doc.operatorCardTitle,
    crossLinkLabel,
    crossType,
    uiLabels: pack.uiLabels || ALL_LEGAL_TRANSLATIONS.en.uiLabels,
    lastUpdated: OP.lastUpdated,
    operator: {
      ...OP,
      fullAddress: FULL_ADDRESS
    },
    sections: doc.sections
  };
}
