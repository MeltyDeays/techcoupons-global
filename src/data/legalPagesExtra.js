import { buildAdditionalLegalPagesPart2 } from './legalPagesExtra2.js';

export function buildAdditionalLegalPages(OP, FULL_ADDRESS) {
  return {
    en: {
      terms: {
        title: 'Terms of Service & Coupon Usage',
        subtitle: `Terms governing access to ${OP.platformName} (${OP.website}), promotional code rules, merchant conditions, and affiliate disclosures.`,
        operatorCardTitle: 'Legal Platform Operator',
        sections: [
          {
            heading: '1. Service Scope & Nature',
            paragraphs: [`${OP.platformName} (${OP.website}) is an independent editorial directory of coupons and deals. We are not an online store, we do not sell physical goods, and we never process customer orders or payments.`]
          },
          {
            heading: '2. Coupon Validity & Merchant Terms',
            paragraphs: ['All promo codes, minimum spend thresholds, currencies, expiration windows, and regional rules are controlled exclusively by external merchants (such as AliExpress and Temu).']
          },
          {
            heading: '3. Affiliate Relationship Disclosure',
            paragraphs: ['Outbound links carry rel="noopener noreferrer sponsored" attributes and connect through Takeads, Admitad, and AliExpress Portals. Qualifying purchases may earn us a commission at no extra cost to you.']
          },
          {
            heading: '4. Intellectual Property & Limitation of Liability',
            paragraphs: ['Third-party trademarks belong to their respective owners. Final checkout prices and eligibility are always determined on the merchant website.']
          },
          {
            heading: '5. Updates & Legal Contact',
            paragraphs: [`Operator: ${OP.name}, ${FULL_ADDRESS}. Contact: ${OP.email} · ${OP.phone}. Last updated: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'About CuponesTech',
        subtitle: `Independent international platform indexing verified promo codes and localized shopping guides across 66 countries and 27 languages.`,
        operatorCardTitle: 'Editorial Team & Operator',
        sections: [
          {
            heading: '1. Who We Are',
            paragraphs: [`${OP.platformName} (${OP.website}) is operated independently by ${OP.name} to help shoppers find verified discounts with transparent terms.`]
          },
          {
            heading: '2. Coupon Verification Methodology',
            paragraphs: ['We reject fabricated codes and audit eligible countries, minimum spend thresholds, expiration dates, and app or web channels before listing.']
          },
          {
            heading: '3. Editorial Independence & CPA Transparency',
            paragraphs: ['Our platform is supported through official affiliate partnerships including Takeads, Admitad, and AliExpress Portals at zero extra cost to users.']
          },
          {
            heading: '4. Official Operator Details',
            paragraphs: [`Responsible operator: ${OP.name}, Address: ${FULL_ADDRESS}, Email: ${OP.email}, Tel: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Contact & Partner Inquiries',
        subtitle: `Official contact channels for ${OP.platformName} (${OP.website}) covering compliance audits, partnerships, and coupon reports.`,
        operatorCardTitle: 'Official Contact Details',
        sections: [
          {
            heading: '1. Official Contact Channels',
            paragraphs: [`Reach platform operator ${OP.name} directly at:`],
            bullets: [`Email: ${OP.email}`, `Telephone: ${OP.phone}`, `Address: ${FULL_ADDRESS}`, `Website: ${OP.website}`]
          },
          {
            heading: '2. Affiliate Networks & Compliance Audits',
            paragraphs: ['For Takeads, Admitad, AliExpress Portals verification reviews or merchant partnerships, please email the address above.']
          },
          {
            heading: '3. Reporting Expired or Broken Codes',
            paragraphs: ['Include the country and promo code in your email so our editorial team can verify and update the listing promptly.']
          },
          {
            heading: '4. Legal & GDPR/CCPA Requests',
            paragraphs: [`Privacy rights inquiries and takedown notices sent to ${OP.email} are normally answered within 24–72 business hours.`]
          }
        ]
      }
    },

    es: {
      terms: {
        title: 'Términos de Servicio y Uso de Cupones',
        subtitle: `Condiciones de uso de ${OP.platformName} (${OP.website}), reglas de códigos promocionales y divulgación de afiliación.`,
        operatorCardTitle: 'Operador Legal de la Plataforma',
        sections: [
          {
            heading: '1. Alcance y Naturaleza del Servicio',
            paragraphs: [`${OP.platformName} (${OP.website}) es un directorio informativo independiente de cupones y ofertas. No somos tienda en línea ni procesamos pedidos o pagos.`]
          },
          {
            heading: '2. Validez de Cupones y Condiciones de Comercios',
            paragraphs: ['Los montos mínimos, moneda, vigencia y restricciones regionales dependen exclusivamente de cada comercio externo (como AliExpress y Temu).']
          },
          {
            heading: '3. Divulgación de Afiliación (CPA)',
            paragraphs: ['Los enlaces salientes usan rel="noopener noreferrer sponsored" a través de Takeads, Admitad y AliExpress Portals, pudiendo generar comisión sin costo extra para ti.']
          },
          {
            heading: '4. Propiedad Intelectual y Limitación de Responsabilidad',
            paragraphs: ['Las marcas citadas pertenecen a sus titulares y el precio final siempre se confirma al pagar en el sitio del comercio.']
          },
          {
            heading: '5. Modificaciones y Contacto Legal',
            paragraphs: [`Operador: ${OP.name}, ${FULL_ADDRESS}. Contacto: ${OP.email} · ${OP.phone}. Actualizado: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Sobre CuponesTech',
        subtitle: `Plataforma editorial internacional con cupones verificados y guías de compra locales en 66 países y 27 idiomas.`,
        operatorCardTitle: 'Equipo Editorial y Operador',
        sections: [
          {
            heading: '1. Quiénes Somos',
            paragraphs: [`${OP.platformName} (${OP.website}) es operado de forma independiente por ${OP.name} para ofrecer descuentos con requisitos claros y verificables.`]
          },
          {
            heading: '2. Metodología de Verificación',
            paragraphs: ['Descartamos códigos inventados y validamos país aplicable, compra mínima en moneda local, fechas y canal de uso antes de publicar.']
          },
          {
            heading: '3. Independencia Editorial y Transparencia CPA',
            paragraphs: ['Monetizamos únicamente mediante redes oficiales como Takeads, Admitad y AliExpress Portals sin recargos para el comprador.']
          },
          {
            heading: '4. Datos Oficiales del Operador',
            paragraphs: [`Operador responsable: ${OP.name}, Dirección: ${FULL_ADDRESS}, Correo: ${OP.email}, Tel.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Contacto y Alianzas Comerciales',
        subtitle: `Canales oficiales de ${OP.platformName} (${OP.website}) para auditorías, alianzas comerciales y reportes de cupones.`,
        operatorCardTitle: 'Canales Oficiales de Contacto',
        sections: [
          {
            heading: '1. Canales Oficiales',
            paragraphs: [`Comunícate directamente con el operador ${OP.name}:`],
            bullets: [`Correo electrónico: ${OP.email}`, `Teléfono: ${OP.phone}`, `Dirección: ${FULL_ADDRESS}`, `Sitio web: ${OP.website}`]
          },
          {
            heading: '2. Redes de Afiliados y Auditorías',
            paragraphs: ['Para verificaciones de Takeads, Admitad, AliExpress Portals o acuerdos comerciales, escríbenos al correo indicado.']
          },
          {
            heading: '3. Reporte de Cupones Vencidos',
            paragraphs: ['Indícanos el país y el código en tu mensaje para revisarlo y actualizar la ficha cuanto antes.']
          },
          {
            heading: '4. Solicitudes Legales y RGPD/CCPA',
            paragraphs: [`Las solicitudes de privacidad o retiro de enlaces recibidas en ${OP.email} se atienden en un plazo habitual de 24 a 72 horas hábiles.`]
          }
        ]
      }
    },

    de: {
      terms: {
        title: 'Nutzungsbedingungen & Gutscheinregeln',
        subtitle: `Nutzungsbedingungen für ${OP.platformName} (${OP.website}), Gültigkeit von Gutscheinen und Affiliate-Transparenz.`,
        operatorCardTitle: 'Rechtlicher Plattformbetreiber',
        sections: [
          {
            heading: '1. Art und Umfang des Dienstes',
            paragraphs: [`${OP.platformName} (${OP.website}) ist ein unabhängiges Gutscheinverzeichnis. Wir betreiben keinen Onlineshop und wickeln keine Zahlungen ab.`]
          },
          {
            heading: '2. Gültigkeit von Gutscheinen & Händlerbedingungen',
            paragraphs: ['Mindestbestellwert, Währung, Laufzeit und Ländervorgaben richten sich ausschließlich nach den jeweiligen Händlern (wie AliExpress und Temu).']
          },
          {
            heading: '3. Affiliate-Hinweis',
            paragraphs: ['Ausgehende Links tragen rel="noopener noreferrer sponsored" und nutzen Netzwerke wie Takeads, Admitad und AliExpress Portals ohne Mehrkosten für Nutzer.']
          },
          {
            heading: '4. Urheberrecht & Haftungsbeschränkung',
            paragraphs: ['Marken Dritter gehören ihren jeweiligen Inhabern; maßgeblich ist stets der Endpreis im Checkout des Händlers.']
          },
          {
            heading: '5. Änderungen & Kontakt',
            paragraphs: [`Betreiber: ${OP.name}, ${FULL_ADDRESS}. Kontakt: ${OP.email} · ${OP.phone}. Stand: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Über CuponesTech',
        subtitle: `Unabhängiges internationales Gutschein- und Kaufratgeber-Portal für 66 Länder und 27 Sprachen.`,
        operatorCardTitle: 'Redaktion & Betreiber',
        sections: [
          {
            heading: '1. Wer wir sind',
            paragraphs: [`${OP.platformName} (${OP.website}) wird unabhängig von ${OP.name} betrieben, um geprüfte Rabatte mit klaren Bedingungen bereitzustellen.`]
          },
          {
            heading: '2. Prüfverfahren für Gutscheine',
            paragraphs: ['Wir veröffentlichen keine erfundenen Codes und prüfen Land, Mindestbestellwert, Gültigkeitszeitraum und Kanal vorab.']
          },
          {
            heading: '3. Redaktionelle Unabhängigkeit & CPA-Transparenz',
            paragraphs: ['Die Finanzierung erfolgt über offizielle Partner wie Takeads, Admitad und AliExpress Portals ohne Zusatzkosten für Käufer.']
          },
          {
            heading: '4. Offizielle Betreiberangaben',
            paragraphs: [`Verantwortlicher Betreiber: ${OP.name}, Anschrift: ${FULL_ADDRESS}, E-Mail: ${OP.email}, Tel.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Kontakt & Partneranfragen',
        subtitle: `Offizielle Kontaktwege zu ${OP.platformName} (${OP.website}) für Compliance-Prüfungen, Partnerschaften und Code-Meldungen.`,
        operatorCardTitle: 'Offizielle Kontaktdaten',
        sections: [
          {
            heading: '1. Offizielle Kontaktkanäle',
            paragraphs: [`Wenden Sie sich direkt an den Betreiber ${OP.name}:`],
            bullets: [`E-Mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Anschrift: ${FULL_ADDRESS}`, `Website: ${OP.website}`]
          },
          {
            heading: '2. Affiliate-Netzwerke & Compliance',
            paragraphs: ['Für Prüfungen durch Takeads, Admitad, AliExpress Portals oder Händlerkooperationen schreiben Sie bitte an die genannte E-Mail-Adresse.']
          },
          {
            heading: '3. Meldung abgelaufener Gutscheine',
            paragraphs: ['Nennen Sie Land und Gutscheincode, damit wir den Eintrag umgehend aktualisieren können.']
          },
          {
            heading: '4. Rechtliche Anfragen & DSGVO/CCPA',
            paragraphs: [`Datenschutz- und Löschungsanfragen an ${OP.email} werden in der Regel innerhalb von 24–72 Werktagsstunden bearbeitet.`]
          }
        ]
      }
    },

    fr: {
      terms: {
        title: 'Conditions d’Utilisation et Règles des Coupons',
        subtitle: `Conditions d’accès à ${OP.platformName} (${OP.website}), validité des codes promotionnels et transparence d’affiliation.`,
        operatorCardTitle: 'Exploitant Légal de la Plateforme',
        sections: [
          {
            heading: '1. Nature et portée du service',
            paragraphs: [`${OP.platformName} (${OP.website}) est un annuaire éditorial indépendant. Nous ne sommes pas une boutique en ligne et ne traitons aucun paiement.`]
          },
          {
            heading: '2. Validité des coupons et conditions marchandes',
            paragraphs: ['Montant minimum, devise, durée et éligibilité géographique dépendent exclusivement des marchands (tels qu’AliExpress et Temu).']
          },
          {
            heading: '3. Divulgation d’affiliation',
            paragraphs: ['Les liens sortants portent rel="noopener noreferrer sponsored" via Takeads, Admitad et AliExpress Portals sans frais supplémentaires pour l’utilisateur.']
          },
          {
            heading: '4. Propriété intellectuelle et responsabilité',
            paragraphs: ['Les marques tierces appartiennent à leurs propriétaires ; seul le prix affiché lors du paiement chez le marchand fait foi.']
          },
          {
            heading: '5. Mises à jour et contact',
            paragraphs: [`Exploitant : ${OP.name}, ${FULL_ADDRESS}. Contact : ${OP.email} · ${OP.phone}. Mise à jour : ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'À propos de CuponesTech',
        subtitle: `Plateforme internationale indépendante de codes promo vérifiés et de guides d’achat dans 66 pays et 27 langues.`,
        operatorCardTitle: 'Rédaction et Exploitant',
        sections: [
          {
            heading: '1. Qui sommes-nous',
            paragraphs: [`${OP.platformName} (${OP.website}) est exploité indépendamment par ${OP.name} pour publier des promotions aux conditions vérifiées.`]
          },
          {
            heading: '2. Méthodologie de vérification',
            paragraphs: ['Nous excluons tout code inventé et vérifions pays, minimum d’achat, dates de validité et canal avant publication.']
          },
          {
            heading: '3. Indépendance éditoriale et transparence CPA',
            paragraphs: ['Le site est rémunéré via Takeads, Admitad et AliExpress Portals sans surcoût pour les acheteurs.']
          },
          {
            heading: '4. Coordonnées officielles de l’exploitant',
            paragraphs: [`Exploitant responsable : ${OP.name}, Adresse : ${FULL_ADDRESS}, E-mail : ${OP.email}, Tél. : ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Contact et Partenariats',
        subtitle: `Canaux officiels de ${OP.platformName} (${OP.website}) pour audits de conformité, partenariats et signalements.`,
        operatorCardTitle: 'Coordonnées Officielles',
        sections: [
          {
            heading: '1. Canaux officiels de contact',
            paragraphs: [`Contactez directement l’exploitant ${OP.name} :`],
            bullets: [`E-mail : ${OP.email}`, `Téléphone : ${OP.phone}`, `Adresse : ${FULL_ADDRESS}`, `Site web : ${OP.website}`]
          },
          {
            heading: '2. Réseaux d’affiliation et conformité',
            paragraphs: ['Pour toute demande liée à Takeads, Admitad, AliExpress Portals ou aux marchands partenaires, écrivez à l’adresse ci-dessus.']
          },
          {
            heading: '3. Signalement de codes expirés',
            paragraphs: ['Indiquez le pays et le code concerné afin que nous puissions vérifier et mettre à jour l’offre.']
          },
          {
            heading: '4. Demandes légales et RGPD/CCPA',
            paragraphs: [`Les demandes relatives aux données personnelles ou retraits envoyées à ${OP.email} reçoivent réponse sous 24 à 72 heures ouvrées.`]
          }
        ]
      }
    },

    pt: {
      terms: {
        title: 'Termos de Uso e Regras de Cupons',
        subtitle: `Condições de acesso à ${OP.platformName} (${OP.website}), regras de cupons promocionais e divulgação de afiliados.`,
        operatorCardTitle: 'Operador Legal da Plataforma',
        sections: [
          {
            heading: '1. Escopo e Natureza do Serviço',
            paragraphs: [`A ${OP.platformName} (${OP.website}) é um catálogo editorial independente. Não somos loja virtual e não processamos pedidos ou pagamentos.`]
          },
          {
            heading: '2. Validade dos Cupons e Regras das Lojas',
            paragraphs: ['Valor mínimo, moeda, prazo e restrições regionais dependem exclusivamente dos lojistas parceiros (como AliExpress e Temu).']
          },
          {
            heading: '3. Divulgação de Afiliação',
            paragraphs: ['Links de saída utilizam rel="noopener noreferrer sponsored" via Takeads, Admitad e AliExpress Portals sem custo adicional para o usuário.']
          },
          {
            heading: '4. Propriedade Intelectual e Limitação de Responsabilidade',
            paragraphs: ['Marcas de terceiros pertencem aos seus titulares; o preço final válido é o exibido no checkout da loja.']
          },
          {
            heading: '5. Atualizações e Contato',
            paragraphs: [`Operador: ${OP.name}, ${FULL_ADDRESS}. Contato: ${OP.email} · ${OP.phone}. Atualizado em: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Sobre a CuponesTech',
        subtitle: `Plataforma internacional independente de cupons verificados e guias de compra em 66 países e 27 idiomas.`,
        operatorCardTitle: 'Equipe Editorial e Operador',
        sections: [
          {
            heading: '1. Quem Somos',
            paragraphs: [`A ${OP.platformName} (${OP.website}) é operada de forma independente por ${OP.name} para reunir ofertas com regras transparentes.`]
          },
          {
            heading: '2. Metodologia de Verificação',
            paragraphs: ['Não publicamos códigos fictícios; conferimos país, compra mínima, vigência e canal antes da exibição.']
          },
          {
            heading: '3. Independência Editorial e Transparência CPA',
            paragraphs: ['A monetização ocorre por meio das redes Takeads, Admitad e AliExpress Portals sem acréscimo de preço ao comprador.']
          },
          {
            heading: '4. Dados Oficiais do Operador',
            paragraphs: [`Operador responsável: ${OP.name}, Endereço: ${FULL_ADDRESS}, E-mail: ${OP.email}, Tel.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Contato e Parcerias',
        subtitle: `Canais oficiais da ${OP.platformName} (${OP.website}) para auditorias, parcerias comerciais e reporte de cupons.`,
        operatorCardTitle: 'Contatos Oficiais',
        sections: [
          {
            heading: '1. Canais Oficiais de Contato',
            paragraphs: [`Entre em contato direto com o operador ${OP.name}:`],
            bullets: [`E-mail: ${OP.email}`, `Telefone: ${OP.phone}`, `Endereço: ${FULL_ADDRESS}`, `Site: ${OP.website}`]
          },
          {
            heading: '2. Redes de Afiliados e Conformidade',
            paragraphs: ['Para verificações da Takeads, Admitad, AliExpress Portals ou parcerias comerciais, escreva para o e-mail acima.']
          },
          {
            heading: '3. Relatar Cupons Expirados',
            paragraphs: ['Informe o país e o código na mensagem para revisão e atualização rápida.']
          },
          {
            heading: '4. Solicitações Legais e RGPD/CCPA',
            paragraphs: [`Pedidos de privacidade ou remoção enviados para ${OP.email} são respondidos em 24 a 72 horas úteis.`]
          }
        ]
      }
    },

    it: {
      terms: {
        title: 'Termini di Servizio e Uso dei Coupon',
        subtitle: `Condizioni d’uso di ${OP.platformName} (${OP.website}), validità dei codici sconto e informativa sull’affiliazione.`,
        operatorCardTitle: 'Gestore Legale della Piattaforma',
        sections: [
          {
            heading: '1. Ambito e Natura del Servizio',
            paragraphs: [`${OP.platformName} (${OP.website}) è una directory editoriale indipendente. Non siamo un negozio online e non elaboriamo pagamenti.`]
          },
          {
            heading: '2. Validità dei Coupon e Condizioni dei Negozi',
            paragraphs: ['Spesa minima, valuta, scadenza e regole regionali dipendono esclusivamente dai commercianti esterni (come AliExpress e Temu).']
          },
          {
            heading: '3. Informativa sull’Affiliazione',
            paragraphs: ['I link esterni usano rel="noopener noreferrer sponsored" tramite Takeads, Admitad e AliExpress Portals senza costi extra per l’utente.']
          },
          {
            heading: '4. Proprietà Intellettuale e Limitazione di Responsabilità',
            paragraphs: ['I marchi appartengono ai legittimi titolari; il prezzo definitivo è quello mostrato al checkout del venditore.']
          },
          {
            heading: '5. Aggiornamenti e Contatti',
            paragraphs: [`Gestore: ${OP.name}, ${FULL_ADDRESS}. Contatti: ${OP.email} · ${OP.phone}. Aggiornato: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Chi Siamo — CuponesTech',
        subtitle: `Piattaforma internazionale indipendente per codici sconto verificati e guide agli acquisti in 66 paesi e 27 lingue.`,
        operatorCardTitle: 'Redazione e Gestore',
        sections: [
          {
            heading: '1. Chi Siamo',
            paragraphs: [`${OP.platformName} (${OP.website}) è gestito in modo indipendente da ${OP.name} per offrire sconti con condizioni trasparenti.`]
          },
          {
            heading: '2. Metodologia di Verifica',
            paragraphs: ['Escludiamo codici inventati e controlliamo paese, spesa minima, validità e canale prima della pubblicazione.']
          },
          {
            heading: '3. Indipendenza Editoriale e Trasparenza CPA',
            paragraphs: ['Il portale collabora con Takeads, Admitad e AliExpress Portals senza costi aggiuntivi per gli utenti.']
          },
          {
            heading: '4. Dati Ufficiali del Gestore',
            paragraphs: [`Gestore responsabile: ${OP.name}, Indirizzo: ${FULL_ADDRESS}, Email: ${OP.email}, Tel: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Contatti e Partnership',
        subtitle: `Canali ufficiali di ${OP.platformName} (${OP.website}) per verifiche di conformità, collaborazioni e segnalazioni.`,
        operatorCardTitle: 'Recapiti Ufficiali',
        sections: [
          {
            heading: '1. Canali Ufficiali di Contatto',
            paragraphs: [`Contatta direttamente il gestore ${OP.name}:`],
            bullets: [`Email: ${OP.email}`, `Telefono: ${OP.phone}`, `Indirizzo: ${FULL_ADDRESS}`, `Sito web: ${OP.website}`]
          },
          {
            heading: '2. Reti di Affiliazione e Audit',
            paragraphs: ['Per verifiche Takeads, Admitad, AliExpress Portals o collaborazioni commerciali scrivi all’indirizzo email sopra indicato.']
          },
          {
            heading: '3. Segnalazione Coupon Scaduti',
            paragraphs: ['Indica paese e codice nel messaggio per consentire un rapido aggiornamento della scheda.']
          },
          {
            heading: '4. Richieste Legali e GDPR/CCPA',
            paragraphs: [`Le richieste su privacy o rimozione inviate a ${OP.email} ricevono riscontro entro 24–72 ore lavorative.`]
          }
        ]
      }
    },

    nl: {
      terms: {
        title: 'Gebruiksvoorwaarden & Couponregels',
        subtitle: `Voorwaarden voor het gebruik van ${OP.platformName} (${OP.website}), geldigheid van kortingscodes en affiliate-informatie.`,
        operatorCardTitle: 'Wettelijk Platformexploitant',
        sections: [
          {
            heading: '1. Aard en Omvang van de Dienst',
            paragraphs: [`${OP.platformName} (${OP.website}) is een onafhankelijke kortingsgids. Wij zijn geen webwinkel en verwerken geen bestellingen of betalingen.`]
          },
          {
            heading: '2. Geldigheid van Coupons & Winkelvoorwaarden',
            paragraphs: ['Minimale besteding, valuta, looptijd en regionale voorwaarden worden bepaald door externe verkopers (zoals AliExpress en Temu).']
          },
          {
            heading: '3. Affiliate-vermelding',
            paragraphs: ['Uitgaande links gebruiken rel="noopener noreferrer sponsored" via Takeads, Admitad en AliExpress Portals zonder extra kosten voor u.']
          },
          {
            heading: '4. Intellectueel Eigendom & Aansprakelijkheid',
            paragraphs: ['Merknamen van derden behoren toe aan hun eigenaars; de uiteindelijke prijs wordt bepaald bij de kassa van de winkelier.']
          },
          {
            heading: '5. Wijzigingen & Contact',
            paragraphs: [`Exploitant: ${OP.name}, ${FULL_ADDRESS}. Contact: ${OP.email} · ${OP.phone}. Bijgewerkt: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Over CuponesTech',
        subtitle: `Onafhankelijk internationaal platform met geverifieerde kortingscodes en koopgidsen in 66 landen en 27 talen.`,
        operatorCardTitle: 'Redactie & Exploitant',
        sections: [
          {
            heading: '1. Wie Wij Zijn',
            paragraphs: [`${OP.platformName} (${OP.website}) wordt onafhankelijk beheerd door ${OP.name} om betrouwbare kortingen te bundelen.`]
          },
          {
            heading: '2. Verificatiemethodiek',
            paragraphs: ['Wij tonen geen verzonnen codes en controleren land, drempelbedrag, geldigheid en kanaal voorafgaand aan publicatie.']
          },
          {
            heading: '3. Redactionele Onafhankelijkheid & CPA-transparantie',
            paragraphs: ['Het platform werkt samen met Takeads, Admitad en AliExpress Portals zonder extra kosten voor bezoekers.']
          },
          {
            heading: '4. Officiële Exploitantgegevens',
            paragraphs: [`Verantwoordelijke exploitant: ${OP.name}, Adres: ${FULL_ADDRESS}, E-mail: ${OP.email}, Tel.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Contact & Partneraanvragen',
        subtitle: `Officiële contactkanalen van ${OP.platformName} (${OP.website}) voor compliance-controles, samenwerkingen en meldingen.`,
        operatorCardTitle: 'Officiële Contactgegevens',
        sections: [
          {
            heading: '1. Officiële Contactkanalen',
            paragraphs: [`Neem rechtstreeks contact op met exploitant ${OP.name}:`],
            bullets: [`E-mail: ${OP.email}`, `Telefoon: ${OP.phone}`, `Adres: ${FULL_ADDRESS}`, `Website: ${OP.website}`]
          },
          {
            heading: '2. Partnernetwerken & Audits',
            paragraphs: ['Voor vragen van Takeads, Admitad, AliExpress Portals of winkels kunt u mailen naar bovenstaand adres.']
          },
          {
            heading: '3. Verlopen Codes Melden',
            paragraphs: ['Vermeld land en kortingscode zodat wij de aanbieding snel kunnen bijwerken.']
          },
          {
            heading: '4. Juridische Verzoeken & AVG/GDPR/CCPA',
            paragraphs: [`Privacy- of verwijderingsverzoeken naar ${OP.email} worden doorgaans binnen 24–72 werkuren beantwoord.`]
          }
        ]
      }
    },

    pl: {
      terms: {
        title: 'Regulamin i Zasady Korzystania z Kuponów',
        subtitle: `Warunki korzystania z ${OP.platformName} (${OP.website}), zasady ważności kodów rabatowych i informacja afiliacyjna.`,
        operatorCardTitle: 'Operator Prawny Platformy',
        sections: [
          {
            heading: '1. Zakres i Charakter Usługi',
            paragraphs: [`${OP.platformName} (${OP.website}) jest niezależnym katalogiem zniżek. Nie jesteśmy sklepem internetowym i nie obsługujemy płatności.`]
          },
          {
            heading: '2. Ważność Kuponów i Warunki Sprzedawców',
            paragraphs: ['Minimalna wartość zamówienia, waluta, czas trwania i ograniczenia krajowe zależą wyłącznie od sklepów zewnętrznych (np. AliExpress, Temu).']
          },
          {
            heading: '3. Informacja o Afiliacji',
            paragraphs: ['Linki wychodzące zawierają rel="noopener noreferrer sponsored" i działają poprzez Takeads, Admitad oraz AliExpress Portals bez dodatkowych kosztów.']
          },
          {
            heading: '4. Własność Intelektualna i Odpowiedzialność',
            paragraphs: ['Znaki towarowe należą do ich właścicieli; wiążąca cena widoczna jest w kasie sklepu.']
          },
          {
            heading: '5. Zmiany i Kontakt',
            paragraphs: [`Operator: ${OP.name}, ${FULL_ADDRESS}. Kontakt: ${OP.email} · ${OP.phone}. Zaktualizowano: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'O Platformie CuponesTech',
        subtitle: `Niezależny międzynarodowy katalog zweryfikowanych kodów rabatowych i poradników zakupowych w 66 krajach i 27 językach.`,
        operatorCardTitle: 'Redakcja i Operator',
        sections: [
          {
            heading: '1. Kim Jesteśmy',
            paragraphs: [`${OP.platformName} (${OP.website}) jest prowadzony niezależnie przez ${OP.name} w celu prezentacji rzetelnych zniżek.`]
          },
          {
            heading: '2. Metodyka Weryfikacji',
            paragraphs: ['Nie publikujemy zmyślonych kodów; przed publikacją sprawdzamy kraj, próg minimalny, daty i kanał aplikacji lub WWW.']
          },
          {
            heading: '3. Niezależność Redakcyjna i Przejrzystość CPA',
            paragraphs: ['Serwis współpracuje z Takeads, Admitad i AliExpress Portals bez ukrytych opłat dla użytkowników.']
          },
          {
            heading: '4. Oficjalne Dane Operatora',
            paragraphs: [`Operator: ${OP.name}, Adres: ${FULL_ADDRESS}, E-mail: ${OP.email}, Tel.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Kontakt i Współpraca',
        subtitle: `Oficjalne kanały kontaktu z ${OP.platformName} (${OP.website}) w sprawach prawnych, audytów i zgłoszeń kodów.`,
        operatorCardTitle: 'Oficjalne Dane Kontaktowe',
        sections: [
          {
            heading: '1. Oficjalne Kanały Kontaktu',
            paragraphs: [`Skontaktuj się bezpośrednio z operatorem ${OP.name}:`],
            bullets: [`E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Adres: ${FULL_ADDRESS}`, `Strona: ${OP.website}`]
          },
          {
            heading: '2. Sieci Afiliacyjne i Audyty',
            paragraphs: ['W sprawach Takeads, Admitad, AliExpress Portals oraz współpracy ze sklepami prosimy pisać na powyższy e-mail.']
          },
          {
            heading: '3. Zgłaszanie Wygasłych Kodów',
            paragraphs: ['Podaj kraj i niedziałający kod, a niezwłocznie zaktualizujemy ofertę.']
          },
          {
            heading: '4. Wnioski Prawne i RODO/CCPA',
            paragraphs: [`Zgłoszenia dotyczące prywatności lub usunięcia treści przesłane na ${OP.email} rozpatrujemy w 24–72 godziny robocze.`]
          }
        ]
      }
    },

    ro: {
      terms: {
        title: 'Termeni de utilizare și reguli pentru cupoane',
        subtitle: `Condițiile de utilizare a platformei ${OP.platformName} (${OP.website}), valabilitatea codurilor și divulgarea afilierii.`,
        operatorCardTitle: 'Operatorul Legal al Platformei',
        sections: [
          {
            heading: '1. Scopul și natura serviciului',
            paragraphs: [`${OP.platformName} (${OP.website}) este un director editorial independent. Nu suntem magazin online și nu procesăm plăți.`]
          },
          {
            heading: '2. Valabilitatea cupoanelor și regulile comercianților',
            paragraphs: ['Pragul minim, moneda, perioada de valabilitate și regulile regionale sunt stabilite exclusiv de comercianți (precum AliExpress și Temu).']
          },
          {
            heading: '3. Divulgarea afilierii',
            paragraphs: ['Linkurile externe conțin rel="noopener noreferrer sponsored" prin Takeads, Admitad și AliExpress Portals fără costuri suplimentare.']
          },
          {
            heading: '4. Proprietate intelectuală și limitarea răspunderii',
            paragraphs: ['Mărcile terțe aparțin proprietarilor de drept; prețul final se confirmă la finalizarea comenzii în magazin.']
          },
          {
            heading: '5. Modificări și contact',
            paragraphs: [`Operator: ${OP.name}, ${FULL_ADDRESS}. Contact: ${OP.email} · ${OP.phone}. Actualizat: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Despre CuponesTech',
        subtitle: `Platformă internațională independentă de coduri promoționale verificate și ghiduri în 66 de țări și 27 de limbi.`,
        operatorCardTitle: 'Redacție și Operator',
        sections: [
          {
            heading: '1. Cine suntem',
            paragraphs: [`${OP.platformName} (${OP.website}) este operat independent de ${OP.name} pentru a indexa reduceri cu condiții clare.`]
          },
          {
            heading: '2. Metodologia de verificare',
            paragraphs: ['Verificăm țara eligibilă, suma minimă, valabilitatea și canalul de utilizare înainte de publicare.']
          },
          {
            heading: '3. Independență editorială și transparență CPA',
            paragraphs: ['Veniturile provin prin rețelele Takeads, Admitad și AliExpress Portals fără costuri suplimentare pentru cumpărători.']
          },
          {
            heading: '4. Datele oficiale ale operatorului',
            paragraphs: [`Operator responsabil: ${OP.name}, Adresă: ${FULL_ADDRESS}, E-mail: ${OP.email}, Tel.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Contact și parteneriate',
        subtitle: `Canale oficiale ale ${OP.platformName} (${OP.website}) pentru verificări de conformitate, parteneriate și raportări.`,
        operatorCardTitle: 'Date Oficiale de Contact',
        sections: [
          {
            heading: '1. Canale oficiale de contact',
            paragraphs: [`Contactați direct operatorul ${OP.name}:`],
            bullets: [`E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Adresă: ${FULL_ADDRESS}`, `Site: ${OP.website}`]
          },
          {
            heading: '2. Rețele de afiliere și audituri',
            paragraphs: ['Pentru Takeads, Admitad, AliExpress Portals sau colaborări comerciale, scrieți la adresa de mai sus.']
          },
          {
            heading: '3. Raportarea codurilor expirate',
            paragraphs: ['Menționați țara și codul pentru a verifica și actualiza rapid oferta.']
          },
          {
            heading: '4. Solicitări legale și GDPR/CCPA',
            paragraphs: [`Cererile de confidențialitate sau eliminare trimise la ${OP.email} primesc răspuns în 24–72 de ore lucrătoare.`]
          }
        ]
      }
    },

    hu: {
      terms: {
        title: 'Felhasználási feltételek és kuponszabályok',
        subtitle: `A ${OP.platformName} (${OP.website}) használatának feltételei, a kuponok érvényessége és a partneri tájékoztatás.`,
        operatorCardTitle: 'Jogi Platformüzemeltető',
        sections: [
          {
            heading: '1. A szolgáltatás köre és jellege',
            paragraphs: [`A ${OP.platformName} (${OP.website}) független kuponkatalógus. Nem webáruház, és nem kezel rendeléseket vagy fizetéseket.`]
          },
          {
            heading: '2. Kuponok érvényessége és kereskedői feltételek',
            paragraphs: ['A minimumköltést, a pénznemet, a határidőt és a területi szabályokat a külső kereskedők (pl. AliExpress, Temu) határozzák meg.']
          },
          {
            heading: '3. Partneri együttműködés nyilatkozata',
            paragraphs: ['A kimenő linkek rel="noopener noreferrer sponsored" attribútummal működnek a Takeads, Admitad és AliExpress Portals hálózatokon keresztül, plusz költség nélkül.']
          },
          {
            heading: '4. Szellemi tulajdon és felelősségkorlátozás',
            paragraphs: ['A védjegyek jogos tulajdonosaikat illetik; a végleges ár a kereskedő pénztárában érvényes.']
          },
          {
            heading: '5. Módosítások és kapcsolat',
            paragraphs: [`Üzemeltető: ${OP.name}, ${FULL_ADDRESS}. Kapcsolat: ${OP.email} · ${OP.phone}. Frissítve: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'A CuponesTech bemutatása',
        subtitle: `Független nemzetközi kupon- és vásárlási útmutató platform 66 országban és 27 nyelven.`,
        operatorCardTitle: 'Szerkesztőség és Üzemeltető',
        sections: [
          {
            heading: '1. Kik vagyunk',
            paragraphs: [`A ${OP.platformName} (${OP.website}) oldalt ${OP.name} függetlenül üzemelteti, átlátható feltételű kedvezmények közzétételére.`]
          },
          {
            heading: '2. Kupon-ellenőrzési módszertan',
            paragraphs: ['Kizárjuk a kitalált kódokat, és ellenőrizzük az országot, minimumösszeget, határidőt és csatornát.']
          },
          {
            heading: '3. Szerkesztői függetlenség és CPA-átláthatóság',
            paragraphs: ['A működést a Takeads, Admitad és AliExpress Portals partnerek támogatják, felhasználói felár nélkül.']
          },
          {
            heading: '4. Hivatalos üzemeltetői adatok',
            paragraphs: [`Felelős üzemeltető: ${OP.name}, Cím: ${FULL_ADDRESS}, E-mail: ${OP.email}, Tel.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Kapcsolat és partneri megkeresések',
        subtitle: `A ${OP.platformName} (${OP.website}) hivatalos elérhetőségei jogi, partneri és kuponbejelentési ügyekben.`,
        operatorCardTitle: 'Hivatalos Elérhetőségek',
        sections: [
          {
            heading: '1. Hivatalos kapcsolatfelvételi csatornák',
            paragraphs: [`Lépjen közvetlenül kapcsolatba az üzemeltetővel (${OP.name}):`],
            bullets: [`E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Cím: ${FULL_ADDRESS}`, `Weboldal: ${OP.website}`]
          },
          {
            heading: '2. Partnerhálózatok és megfelelőségi ellenőrzés',
            paragraphs: ['A Takeads, Admitad, AliExpress Portals és kereskedői együttműködések kapcsán írjon a fenti e-mail-címre.']
          },
          {
            heading: '3. Lejárt kuponok bejelentése',
            paragraphs: ['Adja meg az országot és a kódot üzenetében, és mielőbb frissítjük az adatlapot.']
          },
          {
            heading: '4. Jogi kérelmek és GDPR/CCPA',
            paragraphs: [`A ${OP.email} címre küldött adatvédelmi vagy eltávolítási kérelmeket általában 24–72 munkaórán belül megválaszoljuk.`]
          }
        ]
      }
    },

    th: {
      terms: {
        title: 'ข้อกำหนดการใช้งานและกฎการใช้คูปอง',
        subtitle: `ข้อกำหนดการเข้าใช้งาน ${OP.platformName} (${OP.website}) เงื่อนไขรหัสส่วนลด และการเปิดเผยลิงก์พันธมิตร`,
        operatorCardTitle: 'ผู้ให้บริการแพลตฟอร์มตามกฎหมาย',
        sections: [
          {
            heading: '1. ขอบเขตและลักษณะของบริการ',
            paragraphs: [`${OP.platformName} (${OP.website}) เป็นไดเรกทอรีข้อมูลคูปองอิสระ ไม่ใช่ร้านค้าออนไลน์ และไม่รับชำระเงิน`]
          },
          {
            heading: '2. ความถูกต้องของคูปองและเงื่อนไขร้านค้า',
            paragraphs: ['ยอดขั้นต่ำ สกุลเงิน ระยะเวลา และกฎรายประเทศอยู่ภายใต้การควบคุมของร้านค้าภายนอก (เช่น AliExpress และ Temu)']
          },
          {
            heading: '3. การเปิดเผยความสัมพันธ์พันธมิตร',
            paragraphs: ['ลิงก์ภายนอกใช้ rel="noopener noreferrer sponsored" ผ่าน Takeads, Admitad และ AliExpress Portals โดยไม่เพิ่มค่าใช้จ่ายให้ผู้ใช้']
          },
          {
            heading: '4. ทรัพย์สินทางปัญญาและข้อจำกัดความรับผิด',
            paragraphs: ['เครื่องหมายการค้าบุคคลที่สามเป็นของเจ้าของสิทธิ์ ราคาสุดท้ายยึดตามหน้าชำระเงินของร้านค้า']
          },
          {
            heading: '5. การเปลี่ยนแปลงและช่องทางติดต่อ',
            paragraphs: [`ผู้ดำเนินการ: ${OP.name}, ${FULL_ADDRESS} ติดต่อ: ${OP.email} · ${OP.phone} อัปเดต: ${OP.lastUpdated}`]
          }
        ]
      },
      about: {
        title: 'เกี่ยวกับ CuponesTech',
        subtitle: `แพลตฟอร์มอิสระระดับสากลสำหรับรหัสส่วนลดที่ตรวจสอบแล้วและคู่มือช้อปปิ้งใน 66 ประเทศ 27 ภาษา`,
        operatorCardTitle: 'กองบรรณาธิการและผู้ดำเนินการ',
        sections: [
          {
            heading: '1. เราคือใคร',
            paragraphs: [`${OP.platformName} (${OP.website}) ดำเนินการอย่างอิสระโดย ${OP.name} เพื่อรวบรวมส่วนลดที่มีเงื่อนไขชัดเจน`]
          },
          {
            heading: '2. วิธีการตรวจสอบคูปอง',
            paragraphs: ['เราไม่เผยแพร่โค้ดที่แต่งขึ้น และตรวจสอบประเทศ ยอดขั้นต่ำ วันหมดอายุ และช่องทางใช้งานก่อนแสดงผล']
          },
          {
            heading: '3. ความเป็นอิสระและความโปร่งใส CPA',
            paragraphs: ['เว็บไซต์ได้รับค่าตอบแทนผ่านเครือข่าย Takeads, Admitad และ AliExpress Portals โดยผู้ใช้ไม่มีค่าใช้จ่ายเพิ่ม']
          },
          {
            heading: '4. ข้อมูลผู้ดำเนินการอย่างเป็นทางการ',
            paragraphs: [`ผู้รับผิดชอบ: ${OP.name}, ที่อยู่: ${FULL_ADDRESS}, อีเมล: ${OP.email}, โทร: ${OP.phone}`]
          }
        ]
      },
      contact: {
        title: 'ติดต่อเราและความร่วมมือ',
        subtitle: `ช่องทางติดต่อทางการของ ${OP.platformName} (${OP.website}) สำหรับการตรวจสอบกฎระเบียบ พันธมิตร และแจ้งโค้ด`,
        operatorCardTitle: 'ข้อมูลติดต่ออย่างเป็นทางการ',
        sections: [
          {
            heading: '1. ช่องทางติดต่ออย่างเป็นทางการ',
            paragraphs: [`ติดต่อผู้ดำเนินการแพลตฟอร์ม ${OP.name} ได้โดยตรงที่:`],
            bullets: [`อีเมล: ${OP.email}`, `โทรศัพท์: ${OP.phone}`, `ที่อยู่: ${FULL_ADDRESS}`, `เว็บไซต์: ${OP.website}`]
          },
          {
            heading: '2. เครือข่ายพันธมิตรและการตรวจสอบ',
            paragraphs: ['สำหรับการตรวจสอบจาก Takeads, Admitad, AliExpress Portals หรือความร่วมมือร้านค้า กรุณาส่งอีเมลมายังที่อยู่ด้านบน']
          },
          {
            heading: '3. แจ้งคูปองหมดอายุ',
            paragraphs: ['ระบุประเทศและโค้ดที่ไม่ทำงานในอีเมลเพื่อให้ทีมงานอัปเดตหน้าเว็บอย่างรวดเร็ว']
          },
          {
            heading: '4. คำขอทางกฎหมายและ GDPR/CCPA',
            paragraphs: [`คำขอเกี่ยวกับความเป็นส่วนตัวหรือการลบลิงก์ที่ส่งไปยัง ${OP.email} จะได้รับคำตอบภายใน 24–72 ชั่วโมงทำการ`]
          }
        ]
      }
    },

    vi: {
      terms: {
        title: 'Điều khoản dịch vụ & Quy định mã giảm giá',
        subtitle: `Điều khoản sử dụng ${OP.platformName} (${OP.website}), hiệu lực mã khuyến mãi và công bố tiếp thị liên kết.`,
        operatorCardTitle: 'Đơn vị vận hành pháp lý',
        sections: [
          {
            heading: '1. Phạm vi và bản chất dịch vụ',
            paragraphs: [`${OP.platformName} (${OP.website}) là danh mục thông tin mã giảm giá độc lập, không phải cửa hàng và không xử lý thanh toán.`]
          },
          {
            heading: '2. Hiệu lực mã giảm giá và điều kiện cửa hàng',
            paragraphs: ['Mức chi tiêu tối thiểu, tiền tệ, thời hạn và phạm vi quốc gia hoàn toàn do các cửa hàng bên ngoài (như AliExpress, Temu) quy định.']
          },
          {
            heading: '3. Công bố liên kết tiếp thị',
            paragraphs: ['Liên kết ngoài gắn rel="noopener noreferrer sponsored" qua Takeads, Admitad và AliExpress Portals mà không phát sinh chi phí cho người dùng.']
          },
          {
            heading: '4. Sở hữu trí tuệ và giới hạn trách nhiệm',
            paragraphs: ['Nhãn hiệu bên thứ ba thuộc chủ sở hữu tương ứng; giá cuối cùng được xác nhận tại trang thanh toán của cửa hàng.']
          },
          {
            heading: '5. Cập nhật và liên hệ',
            paragraphs: [`Đơn vị vận hành: ${OP.name}, ${FULL_ADDRESS}. Liên hệ: ${OP.email} · ${OP.phone}. Cập nhật: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Giới thiệu về CuponesTech',
        subtitle: `Nền tảng quốc tế độc lập tổng hợp mã giảm giá đã xác minh và hướng dẫn mua sắm tại 66 quốc gia với 27 ngôn ngữ.`,
        operatorCardTitle: 'Ban biên tập và Vận hành',
        sections: [
          {
            heading: '1. Chúng tôi là ai',
            paragraphs: [`${OP.platformName} (${OP.website}) được ${OP.name} vận hành độc lập nhằm cung cấp ưu đãi có điều kiện minh bạch.`]
          },
          {
            heading: '2. Quy trình xác minh mã giảm giá',
            paragraphs: ['Chúng tôi loại bỏ mã giả mạo và kiểm tra quốc gia, đơn tối thiểu, hạn dùng cùng kênh áp dụng trước khi đăng.']
          },
          {
            heading: '3. Tính độc lập biên tập và minh bạch CPA',
            paragraphs: ['Nền tảng hợp tác cùng Takeads, Admitad và AliExpress Portals mà không thu thêm phí từ người mua.']
          },
          {
            heading: '4. Thông tin đơn vị vận hành chính thức',
            paragraphs: [`Đơn vị phụ trách: ${OP.name}, Địa chỉ: ${FULL_ADDRESS}, Email: ${OP.email}, ĐT: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Liên hệ & Hợp tác đối tác',
        subtitle: `Kênh liên hệ chính thức của ${OP.platformName} (${OP.website}) cho kiểm tra tuân thủ, hợp tác và báo lỗi mã.`,
        operatorCardTitle: 'Thông tin liên hệ chính thức',
        sections: [
          {
            heading: '1. Kênh liên hệ chính thức',
            paragraphs: [`Liên hệ trực tiếp với đơn vị vận hành ${OP.name}:`],
            bullets: [`Email: ${OP.email}`, `Điện thoại: ${OP.phone}`, `Địa chỉ: ${FULL_ADDRESS}`, `Trang web: ${OP.website}`]
          },
          {
            heading: '2. Mạng lưới liên kết và kiểm định',
            paragraphs: ['Đối với yêu cầu từ Takeads, Admitad, AliExpress Portals hoặc đối tác thương mại, vui lòng gửi email về địa chỉ trên.']
          },
          {
            heading: '3. Báo cáo mã hết hạn',
            paragraphs: ['Ghi rõ quốc gia và mã gặp lỗi trong email để chúng tôi kiểm tra và cập nhật kịp thời.']
          },
          {
            heading: '4. Yêu cầu pháp lý và GDPR/CCPA',
            paragraphs: [`Yêu cầu quyền riêng tư hoặc gỡ bỏ nội dung gửi tới ${OP.email} thường được phản hồi trong 24–72 giờ làm việc.`]
          }
        ]
      }
    },

    ms: {
      terms: {
        title: 'Terma Perkhidmatan & Peraturan Kupon',
        subtitle: `Terma penggunaan ${OP.platformName} (${OP.website}), kesahihan kod promosi dan pendedahan ahli gabungan.`,
        operatorCardTitle: 'Pengendali Undang-undang Platform',
        sections: [
          {
            heading: '1. Skop dan Sifat Perkhidmatan',
            paragraphs: [`${OP.platformName} (${OP.website}) ialah direktori kupon bebas. Kami bukan kedai dalam talian dan tidak memproses pembayaran.`]
          },
          {
            heading: '2. Kesahihan Kupon & Syarat Peniaga',
            paragraphs: ['Perbelanjaan minimum, mata wang, tempoh sah dan syarat wilayah ditentukan sepenuhnya oleh peniaga luar (seperti AliExpress dan Temu).']
          },
          {
            heading: '3. Pendedahan Ahli Gabungan',
            paragraphs: ['Pautan keluar menggunakan rel="noopener noreferrer sponsored" melalui Takeads, Admitad dan AliExpress Portals tanpa kos tambahan kepada pengguna.']
          },
          {
            heading: '4. Harta Intelek & Had Liabiliti',
            paragraphs: ['Tanda dagangan pihak ketiga adalah milik pemilik masing-masing; harga muktamad disahkan di halaman pembayaran peniaga.']
          },
          {
            heading: '5. Kemas Kini & Hubungan',
            paragraphs: [`Pengendali: ${OP.name}, ${FULL_ADDRESS}. Hubungi: ${OP.email} · ${OP.phone}. Dikemas kini: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Tentang CuponesTech',
        subtitle: `Platform antarabangsa bebas untuk kod promosi disahkan dan panduan membeli-belah di 66 negara dan 27 bahasa.`,
        operatorCardTitle: 'Sidang Editorial & Pengendali',
        sections: [
          {
            heading: '1. Siapa Kami',
            paragraphs: [`${OP.platformName} (${OP.website}) dikendalikan secara bebas oleh ${OP.name} untuk menyediakan diskaun dengan syarat yang jelas.`]
          },
          {
            heading: '2. Metodologi Pengesahan Kupon',
            paragraphs: ['Kami menolak kod rekaan dan menyemak negara layak, had minimum, tarikh luput serta saluran sebelum diterbitkan.']
          },
          {
            heading: '3. Kebebasan Editorial & Ketelusan CPA',
            paragraphs: ['Platform ini disokong melalui Takeads, Admitad dan AliExpress Portals tanpa caj tambahan kepada pembeli.']
          },
          {
            heading: '4. Maklumat Rasmi Pengendali',
            paragraphs: [`Pengendali bertanggungjawab: ${OP.name}, Alamat: ${FULL_ADDRESS}, E-mel: ${OP.email}, Tel: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Hubungi Kami & Pertanyaan Rakan Kongsi',
        subtitle: `Saluran hubungan rasmi ${OP.platformName} (${OP.website}) untuk semakan pematuhan, perkongsian dan laporan kupon.`,
        operatorCardTitle: 'Butiran Hubungan Rasmi',
        sections: [
          {
            heading: '1. Saluran Hubungan Rasmi',
            paragraphs: [`Hubungi terus pengendali platform ${OP.name}:`],
            bullets: [`E-mel: ${OP.email}`, `Telefon: ${OP.phone}`, `Alamat: ${FULL_ADDRESS}`, `Laman Web: ${OP.website}`]
          },
          {
            heading: '2. Rangkaian Gabungan & Audit',
            paragraphs: ['Untuk pengesahan Takeads, Admitad, AliExpress Portals atau kerjasama peniaga, sila e-mel ke alamat di atas.']
          },
          {
            heading: '3. Melaporkan Kod Tamat Tempoh',
            paragraphs: ['Sertakan negara dan kod dalam mesej anda agar kami dapat mengemas kini senarai dengan segera.']
          },
          {
            heading: '4. Permintaan Undang-undang & GDPR/CCPA',
            paragraphs: [`Permintaan privasi atau penyingkiran pautan ke ${OP.email} biasanya dijawab dalam 24–72 jam waktu bekerja.`]
          }
        ]
      }
    },

    ...buildAdditionalLegalPagesPart2(OP, FULL_ADDRESS)
  };
}
