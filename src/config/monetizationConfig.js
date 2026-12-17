/**
 * CONFIGURACIÓN MULTI-MONETIZACIÓN POR VARIABLES DE ENTORNO (R5)
 * -------------------------------------------------------------------------
 * Solo lee variables públicas VITE_* (CERO secretos en el cliente).
 * Soporta afiliados digitales/gaming, cashback stacking, tiendas físicas
 * multi-red, publicidad display (solo guías/FAQ) y espacios Featured Deal.
 */

function readPublicEnv(key) {
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
    return String(import.meta.env[key]).trim();
  }
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return String(process.env[key]).trim();
  }
  return '';
}

function readBoolFlag(key, defaultVal = true) {
  const raw = readPublicEnv(key).toLowerCase();
  if (!raw) return defaultVal;
  return raw !== 'false' && raw !== '0' && raw !== 'off';
}

const DEFAULT_FEATURED_DEALS = [
  {
    id: 'featured-gamesir-nova2-lite',
    brand: 'GameSir',
    titleEs: 'GameSir Nova 2 Lite — Mando Hall Effect PC/Switch con 1000Hz',
    titleEn: 'GameSir Nova 2 Lite — Hall Effect Wireless PC/Switch Gamepad',
    badgeEs: 'Oferta Destacada • Patrocinado',
    badgeEn: 'Featured Deal • Sponsored',
    highlightEs: 'Joysticks Hall Effect anti-drift + compatible con cupón de carrito',
    highlightEn: 'Anti-drift Hall Effect sticks + stackable with today’s cart coupon',
    priceLabel: '~$21.99 USD',
    category: 'perifericos-gaming',
    store: 'aliexpress',
    targetUrl: 'https://s.click.aliexpress.com/e/_c3mBZjPN'
  },
  {
    id: 'featured-attack-shark-x3',
    brand: 'Attack Shark',
    titleEs: 'Attack Shark X3 Pro — Mouse Wireless PAW3395 49g',
    titleEn: 'Attack Shark X3 Pro — 49g PAW3395 Wireless Gaming Mouse',
    badgeEs: 'Destacado Gaming • Patrocinado',
    badgeEn: 'Featured Gaming • Sponsored',
    highlightEs: 'Sensor insignia PAW3395 + tri-mode wireless bajo $40',
    highlightEn: 'Flagship PAW3395 sensor + tri-mode wireless under $40',
    priceLabel: '~$34.90 USD',
    category: 'perifericos-gaming',
    store: 'aliexpress',
    targetUrl: 'https://s.click.aliexpress.com/e/_c3mBZjPN'
  },
  {
    id: 'featured-aula-f75',
    brand: 'Aula',
    titleEs: 'Aula F75 — Teclado Mecánico Gasket Mount Hot-Swap 75%',
    titleEn: 'Aula F75 — 75% Gasket-Mount Hot-Swap Mechanical Keyboard',
    badgeEs: 'Top Ventas • Patrocinado',
    badgeEn: 'Top Pick • Sponsored',
    highlightEs: 'Switches lineales pre-lubricados + perilla multimedia',
    highlightEn: 'Factory-lubed linear switches + tri-mode & volume knob',
    priceLabel: '~$46.00 USD',
    category: 'perifericos-gaming',
    store: 'aliexpress',
    targetUrl: 'https://s.click.aliexpress.com/e/_c3mBZjPN'
  },
  {
    id: 'featured-vxe-r1-pro',
    brand: 'VXE',
    titleEs: 'VXE Dragonfly R1 Pro — Mouse Esports Ultraligero 48g',
    titleEn: 'VXE Dragonfly R1 Pro — 48g Ultralight Esports Mouse',
    badgeEs: 'Esports Pick • Patrocinado',
    badgeEn: 'Esports Pick • Sponsored',
    highlightEs: 'Chip Nordic + recubrimiento Ice Coating listo para torneo',
    highlightEn: 'Nordic MCU + Ice Coating ready for competitive FPS',
    priceLabel: '~$38.50 USD',
    category: 'perifericos-gaming',
    store: 'aliexpress',
    targetUrl: 'https://s.click.aliexpress.com/e/_c3mBZjPN'
  }
];

function parseFeaturedDeals() {
  const rawJson = readPublicEnv('VITE_FEATURED_DEAL_JSON');
  if (!rawJson) return DEFAULT_FEATURED_DEALS;
  try {
    const parsed = JSON.parse(rawJson);
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    const clean = arr.filter((d) => d && typeof d === 'object' && d.brand && /^https?:\/\//i.test(d.targetUrl || ''));
    return clean.length > 0 ? clean : DEFAULT_FEATURED_DEALS;
  } catch {
    return DEFAULT_FEATURED_DEALS;
  }
}

export function getMonetizationConfig() {
  const digitalPartners = [
    {
      id: 'eneba',
      name: 'Eneba',
      category: 'gaming-keys',
      descriptionEs: 'Claves Steam, PSN, Xbox y tarjetas regalo con descuento',
      descriptionEn: 'Discounted Steam, PSN, Xbox keys & gift cards',
      url: readPublicEnv('VITE_PARTNER_ENEBA_URL') || 'https://www.eneba.com',
      configured: Boolean(readPublicEnv('VITE_PARTNER_ENEBA_URL'))
    },
    {
      id: 'kinguin',
      name: 'Kinguin',
      category: 'gaming-keys',
      descriptionEs: 'Licencias de juegos PC y software Windows/Office',
      descriptionEn: 'PC game keys & Windows/Office digital licenses',
      url: readPublicEnv('VITE_PARTNER_KINGUIN_URL') || 'https://www.kinguin.net',
      configured: Boolean(readPublicEnv('VITE_PARTNER_KINGUIN_URL'))
    },
    {
      id: 'g2a',
      name: 'G2A',
      category: 'gaming-keys',
      descriptionEs: 'Marketplace global de claves digitales y suscripciones',
      descriptionEn: 'Global digital keys & gaming subscriptions marketplace',
      url: readPublicEnv('VITE_PARTNER_G2A_URL') || 'https://www.g2a.com',
      configured: Boolean(readPublicEnv('VITE_PARTNER_G2A_URL'))
    },
    {
      id: 'cdkeys',
      name: 'CDKeys',
      category: 'gaming-keys',
      descriptionEs: 'Ofertas directas en Game Pass, PS Plus y estrenos PC',
      descriptionEn: 'Direct deals on Game Pass, PS Plus & PC releases',
      url: readPublicEnv('VITE_PARTNER_CDKEYS_URL') || 'https://www.cdkeys.com',
      configured: Boolean(readPublicEnv('VITE_PARTNER_CDKEYS_URL'))
    },
    {
      id: 'nordvpn',
      name: 'NordVPN',
      category: 'privacy-vpn',
      descriptionEs: 'Protección Wi-Fi público y latencia optimizada gaming',
      descriptionEn: 'Public Wi-Fi security & low-latency gaming VPN',
      url: readPublicEnv('VITE_PARTNER_NORDVPN_URL') || 'https://nordvpn.com',
      configured: Boolean(readPublicEnv('VITE_PARTNER_NORDVPN_URL'))
    },
    {
      id: 'surfshark',
      name: 'Surfshark',
      category: 'privacy-vpn',
      descriptionEs: 'VPN dispositivos ilimitados para compras internacionales',
      descriptionEn: 'Unlimited-device VPN for global online shopping',
      url: readPublicEnv('VITE_PARTNER_SURFSHARK_URL') || 'https://surfshark.com',
      configured: Boolean(readPublicEnv('VITE_PARTNER_SURFSHARK_URL'))
    }
  ];

  const cashbackPartners = [
    {
      id: 'rakuten',
      name: 'Rakuten',
      bonusEs: 'Reembolso en USD/EUR + bono de bienvenida en tiendas globales',
      bonusEn: 'Cash back in USD/EUR + welcome bonus at global stores',
      url: readPublicEnv('VITE_CASHBACK_RAKUTEN_URL') || 'https://www.rakuten.com',
      configured: Boolean(readPublicEnv('VITE_CASHBACK_RAKUTEN_URL'))
    },
    {
      id: 'topcashback',
      name: 'TopCashback',
      bonusEs: 'Hasta 6%–10% cashback acumulable sobre códigos AliExpress',
      bonusEn: 'Up to 6%–10% cash back stackable with AliExpress promo codes',
      url: readPublicEnv('VITE_CASHBACK_TOPCASHBACK_URL') || 'https://www.topcashback.com',
      configured: Boolean(readPublicEnv('VITE_CASHBACK_TOPCASHBACK_URL'))
    },
    {
      id: 'letyshops',
      name: 'LetyShops',
      bonusEs: 'Popular en LATAM y España con retiro PayPal/cuenta local',
      bonusEn: 'Popular across LATAM & Europe with fast PayPal payout',
      url: readPublicEnv('VITE_CASHBACK_LETYSHOPS_URL') || 'https://letyshops.com',
      configured: Boolean(readPublicEnv('VITE_CASHBACK_LETYSHOPS_URL'))
    }
  ];

  const physicalStores = [
    {
      id: 'banggood',
      name: 'Banggood',
      network: 'Admitad',
      noteEs: 'Gadgets RC, impresoras 3D y herramientas',
      noteEn: 'RC gear, 3D printers & electronics',
      url: readPublicEnv('VITE_STORE_BANGGOOD_URL') || 'https://www.banggood.com',
      configured: Boolean(readPublicEnv('VITE_STORE_BANGGOOD_URL'))
    },
    {
      id: 'geekbuying',
      name: 'Geekbuying',
      network: 'Admitad',
      noteEs: 'Mini PCs, proyectores y estaciones de energía',
      noteEn: 'Mini PCs, projectors & power stations',
      url: readPublicEnv('VITE_STORE_GEEKBUYING_URL') || 'https://www.geekbuying.com',
      configured: Boolean(readPublicEnv('VITE_STORE_GEEKBUYING_URL'))
    },
    {
      id: 'dhgate',
      name: 'DHgate',
      network: 'Admitad',
      noteEs: 'Lotes mayoristas y accesorios directos de fábrica',
      noteEn: 'Wholesale bundles & factory-direct accessories',
      url: readPublicEnv('VITE_STORE_DHGATE_URL') || 'https://www.dhgate.com',
      configured: Boolean(readPublicEnv('VITE_STORE_DHGATE_URL'))
    },
    {
      id: 'shein',
      name: 'SHEIN',
      network: 'Admitad',
      noteEs: 'Moda, hogar y accesorios de escritorio',
      noteEn: 'Fashion, home & desk accessories',
      url: readPublicEnv('VITE_STORE_SHEIN_URL') || 'https://www.shein.com',
      configured: Boolean(readPublicEnv('VITE_STORE_SHEIN_URL'))
    },
    {
      id: 'amazon',
      name: 'Amazon Associates (OneLink)',
      network: 'Amazon OneLink',
      noteEs: 'Enrutamiento automático a tu tienda Amazon regional',
      noteEn: 'Geo-routed to your local Amazon storefront',
      url: readPublicEnv('VITE_STORE_AMAZON_ONELINK_URL') || 'https://www.amazon.com',
      configured: Boolean(readPublicEnv('VITE_STORE_AMAZON_ONELINK_URL'))
    },
    {
      id: 'mercadolibre',
      name: 'Mercado Libre Afiliados',
      network: 'Mercado Libre',
      noteEs: 'Envíos locales rápidos en Latinoamérica',
      noteEn: 'Fast local delivery across Latin America',
      url: readPublicEnv('VITE_STORE_MERCADOLIBRE_URL') || 'https://www.mercadolibre.com',
      configured: Boolean(readPublicEnv('VITE_STORE_MERCADOLIBRE_URL'))
    }
  ];

  const displayAdsProvider = readPublicEnv('VITE_DISPLAY_ADS_PROVIDER').toLowerCase();
  const displayAds = {
    provider: ['adsense', 'journey', 'ezoic'].includes(displayAdsProvider) ? displayAdsProvider : '',
    adsenseClientId: readPublicEnv('VITE_ADSENSE_CLIENT_ID'),
    adsenseSlotGuide: readPublicEnv('VITE_ADSENSE_SLOT_GUIDE'),
    ezoicSiteId: readPublicEnv('VITE_EZOIC_SITE_ID'),
    journeySiteId: readPublicEnv('VITE_JOURNEY_SITE_ID')
  };

  return {
    flags: {
      digitalPartners: readBoolFlag('VITE_ENABLE_DIGITAL_PARTNERS', true),
      cashbackStacking: readBoolFlag('VITE_ENABLE_CASHBACK_STACKING', true),
      multiStore: readBoolFlag('VITE_ENABLE_MULTI_STORE', true),
      featuredDeals: readBoolFlag('VITE_ENABLE_FEATURED_DEALS', true)
    },
    digitalPartners,
    cashbackPartners,
    physicalStores,
    displayAds,
    featuredDeals: parseFeaturedDeals()
  };
}
