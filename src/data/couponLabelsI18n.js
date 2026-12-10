const COUPON_I18N = {
  en: {
    req: {
      country: (list) => `Account & shipping in: ${list}`,
      globalCountry: 'Valid in all supported countries (Global)',
      userType: {
        all: 'Valid for all users',
        new: 'New accounts only (first order)',
        existing: 'Existing customers only'
      },
      minSpend: (v) => `Minimum ${v} on items (excl. shipping & tax)`,
      noMin: 'No minimum spend',
      channel: { app: 'App only', web: 'Website only', both: 'App & website' },
      validUntil: (d) => `Valid until ${d}`,
      maxDiscount: (v) => `Max discount ${v}`,
      once: 'One code per order',
      verified: (d) => `Verified on ${d}`,
      off: 'off',
      titleWithMin: (disc, min, code) => `${disc} off orders over ${min}${code ? ` — Code ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} off${code ? ` — Code ${code}` : ''}`
    },
    card: {
      expired: 'Expired',
      evergreen: 'Evergreen Voucher',
      thruDate: (d) => `Thru ${d}`,
      expiresInDays: (n) => `Expires in ${n} days`,
      expiresTomorrow: 'Expires tomorrow',
      expiresTodayHours: (h) => `Expires today (${h}h)`,
      expiresToday: 'Expires today',
      newAccountsBanner: '🌟 New Accounts Only (First Order)',
      newUserTag: 'New User',
      allShoppersBanner: '👥 Valid for All Shoppers',
      allAccountsTag: 'All Accounts',
      welcomeTag: 'Welcome',
      universalTag: 'Universal',
      modalNewTitle: '⚠️ NOTICE: Exclusive for New Accounts',
      modalNewBody:
        'This coupon is strictly restricted to your first order. If you previously made a purchase on this account, the store checkout will reject it.',
      modalAllTitle: '✓ Universal Coupon (New & Existing Accounts)',
      modalAllBody: 'You can apply this coupon at checkout whether you are a new or returning customer.'
    },
    section: {
      sectionHeading: 'Verified & Welcome Coupons',
      activeLabel: 'active',
      filterAccountLabel: 'Filter by account type:',
      filterAll: 'All',
      filterRegular: '👥 All Shoppers',
      filterNew: '🌟 New Users Only',
      jumpToCouponsBtn: (n) => `View ${n} active coupons ↓`,
      searchDealsPlaceholder: 'Search products (GameSir, Aula F75, UGREEN, mouse, keyboards...) or coupons'
    }
  },
  es: {
    req: {
      country: (list) => `Cuenta y envío en: ${list}`,
      globalCountry: 'Válido para todos los países admitidos (Global)',
      userType: {
        all: 'Válido para todos los usuarios',
        new: 'Solo cuentas nuevas (primera compra)',
        existing: 'Solo cuentas con compras previas'
      },
      minSpend: (v) => `Compra mínima ${v} en productos (sin envío ni impuestos)`,
      noMin: 'Sin compra mínima',
      channel: { app: 'Solo en la app', web: 'Solo en la web', both: 'App y web' },
      validUntil: (d) => `Válido hasta ${d}`,
      maxDiscount: (v) => `Descuento máximo ${v}`,
      once: 'Un código por pedido',
      verified: (d) => `Verificado el ${d}`,
      off: 'de descuento',
      titleWithMin: (disc, min, code) => `Descuento de ${disc} en compras desde ${min}${code ? ` — Código ${code}` : ''}`,
      titleNoMin: (disc, code) => `Descuento de ${disc}${code ? ` — Código ${code}` : ''}`
    },
    card: {
      expired: 'Expirado',
      evergreen: 'Cupón Permanente',
      thruDate: (d) => `Hasta ${d}`,
      expiresInDays: (n) => `Expira en ${n} días`,
      expiresTomorrow: 'Expira mañana',
      expiresTodayHours: (h) => `Expira hoy (${h}h)`,
      expiresToday: 'Expira hoy',
      newAccountsBanner: '🌟 Solo Nuevos Usuarios (1ª Compra)',
      newUserTag: 'Cuenta Nueva',
      allShoppersBanner: '👥 Válido para Todos los Usuarios',
      allAccountsTag: 'Sin Restricción',
      welcomeTag: 'Bienvenida',
      universalTag: 'Universal',
      modalNewTitle: '⚠️ ATENCIÓN: Cupón Exclusivo para Cuentas Nuevas',
      modalNewBody:
        'Este código solo se aplica si es tu primera compra con la cuenta. Si ya has comprado antes, el sistema de la tienda lo rechazará como no elegible.',
      modalAllTitle: '✓ Cupón Universal (Cuentas Nuevas y Existentes)',
      modalAllBody: 'Puedes aplicar este cupón directamente en el carrito sin restricción de ser nuevo usuario.'
    },
    section: {
      sectionHeading: 'Cupones Verificados y de Bienvenida',
      activeLabel: 'activos',
      filterAccountLabel: 'Filtrar por tipo de cuenta:',
      filterAll: 'Todos',
      filterRegular: '👥 Para Todos',
      filterNew: '🌟 Nuevos Usuarios',
      jumpToCouponsBtn: (n) => `Ver ${n} cupones activos ↓`,
      searchDealsPlaceholder: 'Buscar productos (GameSir, Aula F75, UGREEN, mouse, teclados...) o cupones'
    }
  },
  de: {
    req: {
      country: (list) => `Konto & Versand in: ${list}`,
      globalCountry: 'Gültig in allen unterstützten Ländern (Global)',
      userType: {
        all: 'Gültig für alle Nutzer',
        new: 'Nur für Neukunden (erste Bestellung)',
        existing: 'Nur für Bestandskunden'
      },
      minSpend: (v) => `Mindestbestellwert ${v} auf Artikel (ohne Versand & Steuern)`,
      noMin: 'Kein Mindestbestellwert',
      channel: { app: 'Nur in der App', web: 'Nur im Web', both: 'App & Web' },
      validUntil: (d) => `Gültig bis ${d}`,
      maxDiscount: (v) => `Max. Rabatt ${v}`,
      once: 'Ein Code pro Bestellung',
      verified: (d) => `Geprüft am ${d}`,
      off: 'Rabatt',
      titleWithMin: (disc, min, code) => `${disc} Rabatt ab ${min}${code ? ` — Code ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} Rabatt${code ? ` — Code ${code}` : ''}`
    },
    card: {
      expired: 'Abgelaufen',
      evergreen: 'Dauergutschein',
      thruDate: (d) => `Bis ${d}`,
      expiresInDays: (n) => `Läuft in ${n} Tagen ab`,
      expiresTomorrow: 'Läuft morgen ab',
      expiresTodayHours: (h) => `Läuft heute ab (${h} Std.)`,
      expiresToday: 'Läuft heute ab',
      newAccountsBanner: '🌟 Nur für Neukunden (1. Bestellung)',
      newUserTag: 'Neukunde',
      allShoppersBanner: '👥 Für alle Käufer gültig',
      allAccountsTag: 'Alle Konten',
      welcomeTag: 'Willkommen',
      universalTag: 'Universell',
      modalNewTitle: '⚠️ HINWEIS: Nur für neue Konten',
      modalNewBody: 'Dieser Gutschein gilt ausschließlich für die erste Bestellung. Bestehende Konten werden an der Kasse abgelehnt.',
      modalAllTitle: '✓ Universalgutschein (Neu- & Bestandskunden)',
      modalAllBody: 'Sie können diesen Code direkt im Warenkorb einlösen – unabhängig davon, ob Sie Neu- oder Bestandskunde sind.'
    },
    section: {
      sectionHeading: 'Geprüfte & Willkommens-Gutscheine',
      activeLabel: 'aktiv',
      filterAccountLabel: 'Nach Kontotyp filtern:',
      filterAll: 'Alle',
      filterRegular: '👥 Für alle',
      filterNew: '🌟 Nur Neukunden',
      jumpToCouponsBtn: (n) => `${n} aktive Gutscheine ansehen ↓`,
      searchDealsPlaceholder: 'Produkte (GameSir, Aula F75, UGREEN, Maus, Tastatur...) oder Gutscheine suchen'
    }
  },
  fr: {
    req: {
      country: (list) => `Compte et livraison : ${list}`,
      globalCountry: 'Valable dans tous les pays pris en charge (Global)',
      userType: {
        all: 'Valable pour tous les utilisateurs',
        new: 'Nouveaux comptes uniquement (1re commande)',
        existing: 'Clients existants uniquement'
      },
      minSpend: (v) => `Minimum ${v} sur les articles (hors livraison et taxes)`,
      noMin: 'Sans minimum d’achat',
      channel: { app: 'Application uniquement', web: 'Site web uniquement', both: 'App et site web' },
      validUntil: (d) => `Valable jusqu’au ${d}`,
      maxDiscount: (v) => `Réduction max. ${v}`,
      once: 'Un code par commande',
      verified: (d) => `Vérifié le ${d}`,
      off: 'de réduction',
      titleWithMin: (disc, min, code) => `${disc} dès ${min} d’achat${code ? ` — Code ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} de réduction${code ? ` — Code ${code}` : ''}`
    },
    card: {
      expired: 'Expiré',
      evergreen: 'Code Permanent',
      thruDate: (d) => `Jusqu’au ${d}`,
      expiresInDays: (n) => `Expire dans ${n} jours`,
      expiresTomorrow: 'Expire demain',
      expiresTodayHours: (h) => `Expire aujourd’hui (${h}h)`,
      expiresToday: 'Expire aujourd’hui',
      newAccountsBanner: '🌟 Nouveaux comptes uniquement (1re commande)',
      newUserTag: 'Nouveau client',
      allShoppersBanner: '👥 Valable pour tous les acheteurs',
      allAccountsTag: 'Tous comptes',
      welcomeTag: 'Bienvenue',
      universalTag: 'Universel',
      modalNewTitle: '⚠️ ATTENTION : Réservé aux nouveaux comptes',
      modalNewBody: 'Ce code est strictement réservé à votre première commande. Les comptes existants seront refusés lors du paiement.',
      modalAllTitle: '✓ Coupon Universel (Nouveaux & Anciens comptes)',
      modalAllBody: 'Vous pouvez appliquer ce coupon directement dans le panier sans condition de nouveau compte.'
    },
    section: {
      sectionHeading: 'Coupons Vérifiés & Bienvenue',
      activeLabel: 'actifs',
      filterAccountLabel: 'Filtrer par type de compte :',
      filterAll: 'Tous',
      filterRegular: '👥 Pour tous',
      filterNew: '🌟 Nouveaux clients',
      jumpToCouponsBtn: (n) => `Voir ${n} coupons actifs ↓`,
      searchDealsPlaceholder: 'Rechercher produits (GameSir, Aula F75, UGREEN, souris, claviers...) ou coupons'
    }
  },
  pt: {
    req: {
      country: (list) => `Conta e entrega em: ${list}`,
      globalCountry: 'Válido em todos os países suportados (Global)',
      userType: {
        all: 'Válido para todos os usuários',
        new: 'Apenas novas contas (1º pedido)',
        existing: 'Apenas clientes existentes'
      },
      minSpend: (v) => `Mínimo de ${v} em produtos (sem frete e impostos)`,
      noMin: 'Sem compra mínima',
      channel: { app: 'Apenas no app', web: 'Apenas no site', both: 'App e site' },
      validUntil: (d) => `Válido até ${d}`,
      maxDiscount: (v) => `Desconto máx. ${v}`,
      once: 'Um código por pedido',
      verified: (d) => `Verificado em ${d}`,
      off: 'de desconto',
      titleWithMin: (disc, min, code) => `${disc} de desconto acima de ${min}${code ? ` — Código ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} de desconto${code ? ` — Código ${code}` : ''}`
    },
    card: {
      expired: 'Expirado',
      evergreen: 'Cupom Permanente',
      thruDate: (d) => `Até ${d}`,
      expiresInDays: (n) => `Expira em ${n} dias`,
      expiresTomorrow: 'Expira amanhã',
      expiresTodayHours: (h) => `Expira hoje (${h}h)`,
      expiresToday: 'Expira hoje',
      newAccountsBanner: '🌟 Apenas Novos Usuários (1ª Compra)',
      newUserTag: 'Conta Nova',
      allShoppersBanner: '👥 Válido para Todos os Usuários',
      allAccountsTag: 'Todas as Contas',
      welcomeTag: 'Boas-vindas',
      universalTag: 'Universal',
      modalNewTitle: '⚠️ ATENÇÃO: Exclusivo para Contas Novas',
      modalNewBody: 'Este código aplica-se somente à sua primeira compra. Contas com pedidos anteriores serão recusadas no checkout.',
      modalAllTitle: '✓ Cupom Universal (Contas Novas e Antigas)',
      modalAllBody: 'Você pode aplicar este cupom diretamente no carrinho sem restrição de usuário novo.'
    },
    section: {
      sectionHeading: 'Cupons Verificados e de Boas-vindas',
      activeLabel: 'ativos',
      filterAccountLabel: 'Filtrar por tipo de conta:',
      filterAll: 'Todos',
      filterRegular: '👥 Para Todos',
      filterNew: '🌟 Novos Usuários',
      jumpToCouponsBtn: (n) => `Ver ${n} cupons ativos ↓`,
      searchDealsPlaceholder: 'Buscar produtos (GameSir, Aula F75, UGREEN, mouse, teclados...) ou cupons'
    }
  },
  it: {
    req: {
      country: (list) => `Account e spedizione in: ${list}`,
      globalCountry: 'Valido in tutti i paesi supportati (Globale)',
      userType: {
        all: 'Valido per tutti gli utenti',
        new: 'Solo nuovi account (primo ordine)',
        existing: 'Solo clienti esistenti'
      },
      minSpend: (v) => `Spesa minima ${v} sui prodotti (escl. spedizione e tasse)`,
      noMin: 'Nessuna spesa minima',
      channel: { app: 'Solo su app', web: 'Solo su web', both: 'App e web' },
      validUntil: (d) => `Valido fino al ${d}`,
      maxDiscount: (v) => `Sconto max. ${v}`,
      once: 'Un codice per ordine',
      verified: (d) => `Verificato il ${d}`,
      off: 'di sconto',
      titleWithMin: (disc, min, code) => `${disc} di sconto su ordini da ${min}${code ? ` — Codice ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} di sconto${code ? ` — Codice ${code}` : ''}`
    },
    card: {
      expired: 'Scaduto',
      evergreen: 'Coupon Permanente',
      thruDate: (d) => `Fino al ${d}`,
      expiresInDays: (n) => `Scade tra ${n} giorni`,
      expiresTomorrow: 'Scade domani',
      expiresTodayHours: (h) => `Scade oggi (${h}h)`,
      expiresToday: 'Scade oggi',
      newAccountsBanner: '🌟 Solo Nuovi Account (1° Ordine)',
      newUserTag: 'Nuovo Utente',
      allShoppersBanner: '👥 Valido per Tutti gli Acquirenti',
      allAccountsTag: 'Tutti gli Account',
      welcomeTag: 'Benvenuto',
      universalTag: 'Universale',
      modalNewTitle: '⚠️ ATTENZIONE: Solo per Nuovi Account',
      modalNewBody: 'Questo codice è valido solo sul primo ordine. Se hai già acquistato, il checkout del negozio lo rifiuterà.',
      modalAllTitle: '✓ Coupon Universale (Nuovi e Vecchi Account)',
      modalAllBody: 'Puoi applicare questo coupon direttamente nel carrello senza limiti di primo acquisto.'
    },
    section: {
      sectionHeading: 'Coupon Verificati e di Benvenuto',
      activeLabel: 'attivi',
      filterAccountLabel: 'Filtra per tipo di account:',
      filterAll: 'Tutti',
      filterRegular: '👥 Per Tutti',
      filterNew: '🌟 Solo Nuovi Utenti',
      jumpToCouponsBtn: (n) => `Vedi ${n} coupon attivi ↓`,
      searchDealsPlaceholder: 'Cerca prodotti (GameSir, Aula F75, UGREEN, mouse, tastiere...) o coupon'
    }
  },
  nl: {
    req: {
      country: (list) => `Account & verzending in: ${list}`,
      globalCountry: 'Geldig in alle ondersteunde landen (Globaal)',
      userType: {
        all: 'Geldig voor alle gebruikers',
        new: 'Alleen nieuwe accounts (eerste bestelling)',
        existing: 'Alleen bestaande klanten'
      },
      minSpend: (v) => `Minimaal ${v} aan producten (excl. verzending & btw)`,
      noMin: 'Geen minimumbesteding',
      channel: { app: 'Alleen in app', web: 'Alleen op website', both: 'App & website' },
      validUntil: (d) => `Geldig t/m ${d}`,
      maxDiscount: (v) => `Max. korting ${v}`,
      once: 'Eén code per bestelling',
      verified: (d) => `Geverifieerd op ${d}`,
      off: 'korting',
      titleWithMin: (disc, min, code) => `${disc} korting vanaf ${min}${code ? ` — Code ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} korting${code ? ` — Code ${code}` : ''}`
    },
    card: {
      expired: 'Verlopen',
      evergreen: 'Permanente Voucher',
      thruDate: (d) => `T/m ${d}`,
      expiresInDays: (n) => `Verloopt over ${n} dagen`,
      expiresTomorrow: 'Verloopt morgen',
      expiresTodayHours: (h) => `Verloopt vandaag (${h}u)`,
      expiresToday: 'Verloopt vandaag',
      newAccountsBanner: '🌟 Alleen Nieuwe Accounts (1e Bestelling)',
      newUserTag: 'Nieuwe Gebruiker',
      allShoppersBanner: '👥 Geldig voor Alle Kopers',
      allAccountsTag: 'Alle Accounts',
      welcomeTag: 'Welkom',
      universalTag: 'Universeel',
      modalNewTitle: '⚠️ LET OP: Alleen voor Nieuwe Accounts',
      modalNewBody: 'Deze code geldt uitsluitend voor je eerste bestelling. Bestaande accounts worden bij het afrekenen geweigerd.',
      modalAllTitle: '✓ Universele Coupon (Nieuwe & Bestaande Klanten)',
      modalAllBody: 'Je kunt deze kortingscode direct toepassen in de winkelwagen, ook als je al eerder besteld hebt.'
    },
    section: {
      sectionHeading: 'Geverifieerde & Welkomstcoupons',
      activeLabel: 'actief',
      filterAccountLabel: 'Filter op accounttype:',
      filterAll: 'Alle',
      filterRegular: '👥 Voor Iedereen',
      filterNew: '🌟 Alleen Nieuw',
      jumpToCouponsBtn: (n) => `Bekijk ${n} actieve coupons ↓`,
      searchDealsPlaceholder: 'Zoek producten (GameSir, Aula F75, UGREEN, muis, toetsenbord...) of coupons'
    }
  },
  pl: {
    req: {
      country: (list) => `Konto i wysyłka: ${list}`,
      globalCountry: 'Ważny we wszystkich obsługiwanych krajach (Globalnie)',
      userType: {
        all: 'Dla wszystkich użytkowników',
        new: 'Tylko nowe konta (pierwszy zakup)',
        existing: 'Tylko obecni klienci'
      },
      minSpend: (v) => `Min. ${v} na produkty (bez wysyłki i podatków)`,
      noMin: 'Brak kwoty minimalnej',
      channel: { app: 'Tylko aplikacja', web: 'Tylko strona WWW', both: 'Aplikacja i WWW' },
      validUntil: (d) => `Ważny do ${d}`,
      maxDiscount: (v) => `Maks. rabat ${v}`,
      once: 'Jeden kod na zamówienie',
      verified: (d) => `Zweryfikowano ${d}`,
      off: 'zniżki',
      titleWithMin: (disc, min, code) => `${disc} taniej od ${min}${code ? ` — Kod ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} taniej${code ? ` — Kod ${code}` : ''}`
    },
    card: {
      expired: 'Wygasł',
      evergreen: 'Stały Kupon',
      thruDate: (d) => `Do ${d}`,
      expiresInDays: (n) => `Wygasa za ${n} dni`,
      expiresTomorrow: 'Wygasa jutro',
      expiresTodayHours: (h) => `Wygasa dziś (${h}h)`,
      expiresToday: 'Wygasa dziś',
      newAccountsBanner: '🌟 Tylko Nowe Konta (1. Zakup)',
      newUserTag: 'Nowy Użytkownik',
      allShoppersBanner: '👥 Ważny dla Wszystkich',
      allAccountsTag: 'Wszystkie Konta',
      welcomeTag: 'Powitalny',
      universalTag: 'Uniwersalny',
      modalNewTitle: '⚠️ UWAGA: Wyłącznie dla Nowych Kont',
      modalNewBody: 'Ten kod działa tylko przy pierwszym zamówieniu. Jeśli kupowałeś już wcześniej, kasa sklepu go odrzuci.',
      modalAllTitle: '✓ Kupon Uniwersalny (Nowe i Stałe Konta)',
      modalAllBody: 'Możesz użyć tego kuponu w koszyku niezależnie od tego, czy jesteś nowym czy stałym klientem.'
    },
    section: {
      sectionHeading: 'Zweryfikowane i Powitalne Kupony',
      activeLabel: 'aktywne',
      filterAccountLabel: 'Filtruj według typu konta:',
      filterAll: 'Wszystkie',
      filterRegular: '👥 Dla Wszystkich',
      filterNew: '🌟 Tylko Nowi',
      jumpToCouponsBtn: (n) => `Zobacz ${n} aktywnych kuponów ↓`,
      searchDealsPlaceholder: 'Szukaj produktów (GameSir, Aula F75, UGREEN, mysz, klawiatura...) lub kuponów'
    }
  },
  ru: {
    req: {
      country: (list) => `Аккаунт и доставка: ${list}`,
      globalCountry: 'Действует во всех поддерживаемых странах (Глобально)',
      userType: {
        all: 'Для всех пользователей',
        new: 'Только новые аккаунты (первый заказ)',
        existing: 'Только для текущих покупателей'
      },
      minSpend: (v) => `Минимум ${v} на товары (без доставки и налогов)`,
      noMin: 'Без минимальной суммы',
      channel: { app: 'Только в приложении', web: 'Только на сайте', both: 'Приложение и сайт' },
      validUntil: (d) => `Действует до ${d}`,
      maxDiscount: (v) => `Макс. скидка ${v}`,
      once: 'Один код на заказ',
      verified: (d) => `Проверено ${d}`,
      off: 'скидка',
      titleWithMin: (disc, min, code) => `Скидка ${disc} при заказе от ${min}${code ? ` — Код ${code}` : ''}`,
      titleNoMin: (disc, code) => `Скидка ${disc}${code ? ` — Код ${code}` : ''}`
    },
    card: {
      expired: 'Истек',
      evergreen: 'Постоянный купон',
      thruDate: (d) => `До ${d}`,
      expiresInDays: (n) => `Истекает через ${n} дн.`,
      expiresTomorrow: 'Истекает завтра',
      expiresTodayHours: (h) => `Истекает сегодня (${h}ч)`,
      expiresToday: 'Истекает сегодня',
      newAccountsBanner: '🌟 Только новые аккаунты (1-й заказ)',
      newUserTag: 'Новый аккаунт',
      allShoppersBanner: '👥 Для всех покупателей',
      allAccountsTag: 'Все аккаунты',
      welcomeTag: 'Приветственный',
      universalTag: 'Универсальный',
      modalNewTitle: '⚠️ ВНИМАНИЕ: Только для новых аккаунтов',
      modalNewBody: 'Этот промокод действует строго на первый заказ. При повторных покупках магазин отклонит скидку при оформлении.',
      modalAllTitle: '✓ Универсальный купон (для новых и текущих аккаунтов)',
      modalAllBody: 'Вы можете применить этот купон в корзине без ограничения для новых пользователей.'
    },
    section: {
      sectionHeading: 'Проверенные и приветственные купоны',
      activeLabel: 'активных',
      filterAccountLabel: 'Фильтр по типу аккаунта:',
      filterAll: 'Все',
      filterRegular: '👥 Для всех',
      filterNew: '🌟 Новым',
      jumpToCouponsBtn: (n) => `Смотреть ${n} активных купонов ↓`,
      searchDealsPlaceholder: 'Поиск товаров (GameSir, Aula F75, UGREEN, мышь, клавиатура...) или купонов'
    }
  },
  uk: {
    req: {
      country: (list) => `Акаунт і доставка: ${list}`,
      globalCountry: 'Діє у всіх підтримуваних країнах (Глобально)',
      userType: {
        all: 'Для всіх користувачів',
        new: 'Лише нові акаунти (перше замовлення)',
        existing: 'Лише для наявних клієнтів'
      },
      minSpend: (v) => `Мінімум ${v} на товари (без доставки та податків)`,
      noMin: 'Без мінімальної суми',
      channel: { app: 'Лише в додатку', web: 'Лише на сайті', both: 'Додаток і сайт' },
      validUntil: (d) => `Діє до ${d}`,
      maxDiscount: (v) => `Макс. знижка ${v}`,
      once: 'Один код на замовлення',
      verified: (d) => `Перевірено ${d}`,
      off: 'знижки',
      titleWithMin: (disc, min, code) => `Знижка ${disc} від ${min}${code ? ` — Код ${code}` : ''}`,
      titleNoMin: (disc, code) => `Знижка ${disc}${code ? ` — Код ${code}` : ''}`
    },
    card: {
      expired: 'Прострочено',
      evergreen: 'Постійний купон',
      thruDate: (d) => `До ${d}`,
      expiresInDays: (n) => `Спливає через ${n} дн.`,
      expiresTomorrow: 'Спливає завтра',
      expiresTodayHours: (h) => `Спливає сьогодні (${h}год)`,
      expiresToday: 'Спливає сьогодні',
      newAccountsBanner: '🌟 Лише нові акаунти (1-ше замовлення)',
      newUserTag: 'Новий акаунт',
      allShoppersBanner: '👥 Для всіх покупців',
      allAccountsTag: 'Усі акаунти',
      welcomeTag: 'Вітальний',
      universalTag: 'Універсальний',
      modalNewTitle: '⚠️ УВАГА: Лише для нових акаунтів',
      modalNewBody: 'Цей промокод діє виключно на перше замовлення. Повторні замовлення буде відхилено на касі магазину.',
      modalAllTitle: '✓ Універсальний купон (нові та чинні акаунти)',
      modalAllBody: 'Ви можете застосувати цей купон у кошику без обмеження щодо першого замовлення.'
    },
    section: {
      sectionHeading: 'Перевірені та вітальні купони',
      activeLabel: 'активних',
      filterAccountLabel: 'Фільтр за типом акаунта:',
      filterAll: 'Усі',
      filterRegular: '👥 Для всіх',
      filterNew: '🌟 Новим',
      jumpToCouponsBtn: (n) => `Переглянути ${n} активних купонів ↓`,
      searchDealsPlaceholder: 'Пошук товарів (GameSir, Aula F75, UGREEN, миша, клавіатура...) або купонів'
    }
  },
  ja: {
    req: {
      country: (list) => `アカウント・配送先: ${list}`,
      globalCountry: '対象国すべてで利用可能（グローバル）',
      userType: {
        all: 'すべてのユーザー対象',
        new: '新規アカウント限定（初回注文）',
        existing: '既存ユーザー限定'
      },
      minSpend: (v) => `最低注文金額 ${v}（送料・税込前）`,
      noMin: '最低金額なし',
      channel: { app: 'アプリ限定', web: 'Webサイト限定', both: 'アプリ＆Web' },
      validUntil: (d) => `有効期限: ${d}`,
      maxDiscount: (v) => `最大割引 ${v}`,
      once: '1注文につき1コード',
      verified: (d) => `確認日: ${d}`,
      off: '割引',
      titleWithMin: (disc, min, code) => `${min}以上で${disc}オフ${code ? ` — コード ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc}オフ${code ? ` — コード ${code}` : ''}`
    },
    card: {
      expired: '期限切れ',
      evergreen: '常設クーポン',
      thruDate: (d) => `${d}まで`,
      expiresInDays: (n) => `あと${n}日で終了`,
      expiresTomorrow: '明日終了',
      expiresTodayHours: (h) => `本日終了（残り${h}時間）`,
      expiresToday: '本日終了',
      newAccountsBanner: '🌟 新規アカウント限定（初回注文）',
      newUserTag: '新規限定',
      allShoppersBanner: '👥 全ユーザー利用可能',
      allAccountsTag: '全アカウント',
      welcomeTag: '初回特典',
      universalTag: '共通',
      modalNewTitle: '⚠️ 注意：新規アカウント専用クーポン',
      modalNewBody: 'このコードは初回注文のみ適用可能です。過去の購入履歴があるアカウントでは決済時に無効となります。',
      modalAllTitle: '✓ 共通クーポン（新規・既存ユーザー両対応）',
      modalAllBody: '新規・リピーターを問わず、カート画面でそのまま適用できます。'
    },
    section: {
      sectionHeading: '検証済み・初回限定クーポン',
      activeLabel: '件有効',
      filterAccountLabel: 'アカウント種別で絞り込む:',
      filterAll: 'すべて',
      filterRegular: '👥 全員対象',
      filterNew: '🌟 新規限定',
      jumpToCouponsBtn: (n) => `有効なクーポン ${n} 件を見る ↓`,
      searchDealsPlaceholder: '商品（GameSir, Aula F75, UGREEN, マウス, キーボード等）やクーポンを検索'
    }
  },
  ko: {
    req: {
      country: (list) => `계정 및 배송 국가: ${list}`,
      globalCountry: '지원되는 모든 국가에서 사용 가능 (글로벌)',
      userType: {
        all: '모든 사용자 적용 가능',
        new: '신규 계정 전용 (첫 주문)',
        existing: '기존 회원 전용'
      },
      minSpend: (v) => `상품 금액 ${v} 이상 (배송비·세금 제외)`,
      noMin: '최소 주문 금액 없음',
      channel: { app: '앱 전용', web: '웹 전용', both: '앱 및 웹' },
      validUntil: (d) => `유효 기간: ${d}`,
      maxDiscount: (v) => `최대 할인 ${v}`,
      once: '주문당 1개 사용',
      verified: (d) => `검증일: ${d}`,
      off: '할인',
      titleWithMin: (disc, min, code) => `${min} 이상 주문 시 ${disc} 할인${code ? ` — 코드 ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} 할인${code ? ` — 코드 ${code}` : ''}`
    },
    card: {
      expired: '만료됨',
      evergreen: '상시 쿠폰',
      thruDate: (d) => `${d}까지`,
      expiresInDays: (n) => `${n}일 후 만료`,
      expiresTomorrow: '내일 만료',
      expiresTodayHours: (h) => `오늘 만료 (${h}시간 남음)`,
      expiresToday: '오늘 만료',
      newAccountsBanner: '🌟 신규 계정 전용 (첫 구매)',
      newUserTag: '신규 회원',
      allShoppersBanner: '👥 모든 구매자 적용 가능',
      allAccountsTag: '전체 계정',
      welcomeTag: '웰컴 혜택',
      universalTag: '공통 쿠폰',
      modalNewTitle: '⚠️ 안내: 신규 계정 전용 쿠폰',
      modalNewBody: '이 코드는 첫 주문에만 적용됩니다. 기존 구매 이력이 있는 계정은 결제 시 거부됩니다.',
      modalAllTitle: '✓ 공용 쿠폰 (신규 및 기존 계정 모두 가능)',
      modalAllBody: '신규·기존 고객 구분 없이 장바구니 결제 단계에서 바로 사용할 수 있습니다.'
    },
    section: {
      sectionHeading: '검증 및 신규 가입 쿠폰',
      activeLabel: '개 활성',
      filterAccountLabel: '계정 유형 필터:',
      filterAll: '전체',
      filterRegular: '👥 전체 대상',
      filterNew: '🌟 신규 전용',
      jumpToCouponsBtn: (n) => `사용 가능한 쿠폰 ${n}개 보기 ↓`,
      searchDealsPlaceholder: '상품(GameSir, Aula F75, UGREEN, 마우스, 키보드 등) 또는 쿠폰 검색'
    }
  },
  zh: {
    req: {
      country: (list) => `适用账户与收货地：${list}`,
      globalCountry: '适用于所有支持国家/地区（全球通用）',
      userType: {
        all: '所有用户可用',
        new: '仅限新用户（首单专享）',
        existing: '仅限老用户'
      },
      minSpend: (v) => `商品满 ${v} 可用（不含运费和税费）`,
      noMin: '无最低消费门槛',
      channel: { app: '仅限 App', web: '仅限网页版', both: 'App 与网页通用' },
      validUntil: (d) => `有效期至 ${d}`,
      maxDiscount: (v) => `最高减 ${v}`,
      once: '每笔订单限用 1 个',
      verified: (d) => `核验日期：${d}`,
      off: '立减',
      titleWithMin: (disc, min, code) => `满 ${min} 减 ${disc}${code ? ` — 优惠码 ${code}` : ''}`,
      titleNoMin: (disc, code) => `立减 ${disc}${code ? ` — 优惠码 ${code}` : ''}`
    },
    card: {
      expired: '已过期',
      evergreen: '长期有效券',
      thruDate: (d) => `截止 ${d}`,
      expiresInDays: (n) => `${n} 天后到期`,
      expiresTomorrow: '明天到期',
      expiresTodayHours: (h) => `今日到期（剩 ${h} 小时）`,
      expiresToday: '今日到期',
      newAccountsBanner: '🌟 仅限新注册账户（首单）',
      newUserTag: '新用户',
      allShoppersBanner: '👥 所有用户均可使用',
      allAccountsTag: '不限账户',
      welcomeTag: '新人礼券',
      universalTag: '全员通用',
      modalNewTitle: '⚠️ 注意：仅限新账户使用',
      modalNewBody: '此优惠码仅限首次下单使用。如果该账户已有消费记录，结账时将会提示不可用。',
      modalAllTitle: '✓ 全员通用优惠券（新老用户皆可用）',
      modalAllBody: '无论新老用户，均可直接在购物车结账页面输入使用。'
    },
    section: {
      sectionHeading: '已核验与新人优惠券',
      activeLabel: '张可用',
      filterAccountLabel: '按账户类型筛选：',
      filterAll: '全部',
      filterRegular: '👥 所有用户',
      filterNew: '🌟 仅新用户',
      jumpToCouponsBtn: (n) => `查看 ${n} 张可用优惠券 ↓`,
      searchDealsPlaceholder: '搜索商品（GameSir、Aula F75、UGREEN、鼠标、键盘等）或优惠码'
    }
  },
  ar: {
    req: {
      country: (list) => `الحساب والشحن في: ${list}`,
      globalCountry: 'صالح في جميع الدول المدعومة (عالمي)',
      userType: {
        all: 'صالح لجميع المستخدمين',
        new: 'للحسابات الجديدة فقط (أول طلب)',
        existing: 'للعملاء الحاليين فقط'
      },
      minSpend: (v) => `الحد الأدنى ${v} للمنتجات (بدون الشحن والضرائب)`,
      noMin: 'بدون حد أدنى للطلب',
      channel: { app: 'التطبيق فقط', web: 'الموقع فقط', both: 'التطبيق والموقع' },
      validUntil: (d) => `صالح حتى ${d}`,
      maxDiscount: (v) => `الحد الأقصى للخصم ${v}`,
      once: 'كود واحد لكل طلب',
      verified: (d) => `تم التحقق في ${d}`,
      off: 'خصم',
      titleWithMin: (disc, min, code) => `خصم ${disc} للطلبات فوق ${min}${code ? ` — الكود ${code}` : ''}`,
      titleNoMin: (disc, code) => `خصم ${disc}${code ? ` — الكود ${code}` : ''}`
    },
    card: {
      expired: 'منتهي الصلاحية',
      evergreen: 'كوبون دائم',
      thruDate: (d) => `حتى ${d}`,
      expiresInDays: (n) => `ينتهي خلال ${n} أيام`,
      expiresTomorrow: 'ينتهي غداً',
      expiresTodayHours: (h) => `ينتهي اليوم (${h} س)`,
      expiresToday: 'ينتهي اليوم',
      newAccountsBanner: '🌟 للحسابات الجديدة فقط (أول طلب)',
      newUserTag: 'مستخدم جديد',
      allShoppersBanner: '👥 متاح لجميع المتسوقين',
      allAccountsTag: 'جميع الحسابات',
      welcomeTag: 'ترحيبي',
      universalTag: 'شامل',
      modalNewTitle: '⚠️ تنبيه: حصري للحسابات الجديدة',
      modalNewBody: 'يُطبق هذا الرمز على طلبك الأول فقط. إذا سبق لك الشراء بهذا الحساب، سيرفضه نظام الدفع.',
      modalAllTitle: '✓ كوبون شامل (للحسابات الجديدة والحالية)',
      modalAllBody: 'يمكنك تطبيق هذا الكوبون مباشرة في سلة التسوق سواء كنت مستخدماً جديداً أو حالياً.'
    },
    section: {
      sectionHeading: 'كوبونات موثقة وترحيبية',
      activeLabel: 'فعّال',
      filterAccountLabel: 'تصفية حسب نوع الحساب:',
      filterAll: 'الكل',
      filterRegular: '👥 للجميع',
      filterNew: '🌟 مستخدمون جدد',
      jumpToCouponsBtn: (n) => `عرض ${n} كوبونات نشطة ↓`,
      searchDealsPlaceholder: 'ابحث عن منتجات (GameSir، Aula F75، UGREEN...) أو كوبونات'
    }
  },
  he: {
    req: {
      country: (list) => `חשבון ומשלוח ב: ${list}`,
      globalCountry: 'תקף בכל המדינות הנתמכות (גלובלי)',
      userType: {
        all: 'תקף לכל המשתמשים',
        new: 'חשבונות חדשים בלבד (הזמנה ראשונה)',
        existing: 'לקוחות קיימים בלבד'
      },
      minSpend: (v) => `מינימום ${v} על מוצרים (ללא משלוח ומס)`,
      noMin: 'ללא מינימום הזמנה',
      channel: { app: 'באפליקציה בלבד', web: 'באתר בלבד', both: 'באפליקציה ובאתר' },
      validUntil: (d) => `בתוקף עד ${d}`,
      maxDiscount: (v) => `הנחה מרבית ${v}`,
      once: 'קוד אחד להזמנה',
      verified: (d) => `אומת ב-${d}`,
      off: 'הנחה',
      titleWithMin: (disc, min, code) => `${disc} הנחה בקנייה מעל ${min}${code ? ` — קוד ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} הנחה${code ? ` — קוד ${code}` : ''}`
    },
    card: {
      expired: 'פג תוקף',
      evergreen: 'קופון קבוע',
      thruDate: (d) => `עד ${d}`,
      expiresInDays: (n) => `פג בעוד ${n} ימים`,
      expiresTomorrow: 'פג מחר',
      expiresTodayHours: (h) => `פג היום (${h} שע׳)`,
      expiresToday: 'פג היום',
      newAccountsBanner: '🌟 חשבונות חדשים בלבד (הזמנה 1)',
      newUserTag: 'משתמש חדש',
      allShoppersBanner: '👥 תקף לכל הקונים',
      allAccountsTag: 'כל החשבונות',
      welcomeTag: 'הטבת הצטרפות',
      universalTag: 'אוניברסלי',
      modalNewTitle: '⚠️ שים לב: בלעדי לחשבונות חדשים',
      modalNewBody: 'קוד זה מיועד להזמנה הראשונה בלבד. חשבונות שכבר ביצעו רכישה יידחו בקופה.',
      modalAllTitle: '✓ קופון אוניברסלי (חדשים וקיימים)',
      modalAllBody: 'ניתן להזין קוד זה ישירות בעגלה ללא הגבלת משתמש חדש.'
    },
    section: {
      sectionHeading: 'קופונים מאומתים והטבות פתיחה',
      activeLabel: 'פעילים',
      filterAccountLabel: 'סנן לפי סוג חשבון:',
      filterAll: 'הכול',
      filterRegular: '👥 לכולם',
      filterNew: '🌟 חדשים בלבד',
      jumpToCouponsBtn: (n) => `צפה ב-${n} קופונים פעילים ↓`,
      searchDealsPlaceholder: 'חפש מוצרים (GameSir, Aula F75, UGREEN, עכבר, מקלדת...) או קופונים'
    }
  },
  tr: {
    req: {
      country: (list) => `Hesap ve teslimat: ${list}`,
      globalCountry: 'Desteklenen tüm ülkelerde geçerli (Global)',
      userType: {
        all: 'Tüm kullanıcılar için geçerli',
        new: 'Yalnızca yeni hesaplar (ilk sipariş)',
        existing: 'Yalnızca mevcut müşteriler'
      },
      minSpend: (v) => `Ürünlerde min. ${v} (kargo ve vergi hariç)`,
      noMin: 'Alt limit yok',
      channel: { app: 'Sadece uygulama', web: 'Sadece web sitesi', both: 'Uygulama ve web' },
      validUntil: (d) => `Son geçerlilik: ${d}`,
      maxDiscount: (v) => `Maks. indirim ${v}`,
      once: 'Sipariş başına bir kod',
      verified: (d) => `Doğrulandı: ${d}`,
      off: 'indirim',
      titleWithMin: (disc, min, code) => `${min} üzeri siparişlerde ${disc} indirim${code ? ` — Kod ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} indirim${code ? ` — Kod ${code}` : ''}`
    },
    card: {
      expired: 'Süresi Doldu',
      evergreen: 'Sürekli Kupon',
      thruDate: (d) => `${d} tarihine dek`,
      expiresInDays: (n) => `${n} gün içinde bitiyor`,
      expiresTomorrow: 'Yarın bitiyor',
      expiresTodayHours: (h) => `Bugün bitiyor (${h}s)`,
      expiresToday: 'Bugün bitiyor',
      newAccountsBanner: '🌟 Sadece Yeni Hesaplar (İlk Sipariş)',
      newUserTag: 'Yeni Kullanıcı',
      allShoppersBanner: '👥 Tüm Alıcılar İçin Geçerli',
      allAccountsTag: 'Tüm Hesaplar',
      welcomeTag: 'Hoş Geldin',
      universalTag: 'Evrensel',
      modalNewTitle: '⚠️ DİKKAT: Yeni Hesaplara Özel Kupon',
      modalNewBody: 'Bu kod yalnızca ilk siparişinizde geçerlidir. Daha önce alışveriş yapılan hesaplarda ödeme ekranında reddedilir.',
      modalAllTitle: '✓ Evrensel Kupon (Yeni ve Mevcut Hesaplar)',
      modalAllBody: 'Yeni veya mevcut müşteri olmanız fark etmeksizin bu kuponu sepette kullanabilirsiniz.'
    },
    section: {
      sectionHeading: 'Doğrulanmış ve Hoş Geldin Kuponları',
      activeLabel: 'aktif',
      filterAccountLabel: 'Hesap türüne göre filtrele:',
      filterAll: 'Tümü',
      filterRegular: '👥 Herkes İçin',
      filterNew: '🌟 Sadece Yeni',
      jumpToCouponsBtn: (n) => `${n} aktif kuponu gör ↓`,
      searchDealsPlaceholder: 'Ürün (GameSir, Aula F75, UGREEN, mouse, klavye...) veya kupon ara'
    }
  },
  sv: {
    req: {
      country: (list) => `Konto & leverans i: ${list}`,
      globalCountry: 'Gäller i alla stödda länder (Globalt)',
      userType: {
        all: 'Gäller för alla användare',
        new: 'Endast nya konton (första köpet)',
        existing: 'Endast befintliga kunder'
      },
      minSpend: (v) => `Minst ${v} på varor (exkl. frakt & moms)`,
      noMin: 'Inget minimibelopp',
      channel: { app: 'Endast i appen', web: 'Endast på webben', both: 'App & webb' },
      validUntil: (d) => `Gäller t.o.m. ${d}`,
      maxDiscount: (v) => `Maxrabatt ${v}`,
      once: 'En kod per beställning',
      verified: (d) => `Verifierad ${d}`,
      off: 'rabatt',
      titleWithMin: (disc, min, code) => `${disc} rabatt över ${min}${code ? ` — Kod ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} rabatt${code ? ` — Kod ${code}` : ''}`
    },
    card: {
      expired: 'Utgången',
      evergreen: 'Fast Kupong',
      thruDate: (d) => `T.o.m. ${d}`,
      expiresInDays: (n) => `Går ut om ${n} dagar`,
      expiresTomorrow: 'Går ut imorgon',
      expiresTodayHours: (h) => `Går ut idag (${h}h)`,
      expiresToday: 'Går ut idag',
      newAccountsBanner: '🌟 Endast nya konton (1:a köp)',
      newUserTag: 'Ny kund',
      allShoppersBanner: '👥 Gäller för alla kunder',
      allAccountsTag: 'Alla konton',
      welcomeTag: 'Välkomst',
      universalTag: 'Universell',
      modalNewTitle: '⚠️ OBS: Endast för nya konton',
      modalNewBody: 'Denna kod gäller endast din första beställning. Befintliga konton nekas i kassan.',
      modalAllTitle: '✓ Universalkupong (Nya & Befintliga)',
      modalAllBody: 'Du kan använda koden direkt i kassan oavsett om du handlat tidigare eller ej.'
    },
    section: {
      sectionHeading: 'Verifierade & Välkomstkuponger',
      activeLabel: 'aktiva',
      filterAccountLabel: 'Filtrera efter kontotyp:',
      filterAll: 'Alla',
      filterRegular: '👥 För alla',
      filterNew: '🌟 Endast nya',
      jumpToCouponsBtn: (n) => `Visa ${n} aktiva kuponger ↓`,
      searchDealsPlaceholder: 'Sök produkter (GameSir, Aula F75, UGREEN, mus, tangentbord...) eller kuponger'
    }
  },
  no: {
    req: {
      country: (list) => `Konto og levering i: ${list}`,
      globalCountry: 'Gyldig i alle støttede land (Globalt)',
      userType: {
        all: 'Gyldig for alle brukere',
        new: 'Kun nye kontoer (første kjøp)',
        existing: 'Kun eksisterende kunder'
      },
      minSpend: (v) => `Minimum ${v} på varer (ekskl. frakt og mva)`,
      noMin: 'Ingen minimumsbestilling',
      channel: { app: 'Kun i appen', web: 'Kun på nett', both: 'App og nett' },
      validUntil: (d) => `Gyldig til ${d}`,
      maxDiscount: (v) => `Maks rabatt ${v}`,
      once: 'Én kode per bestilling',
      verified: (d) => `Verifisert ${d}`,
      off: 'rabatt',
      titleWithMin: (disc, min, code) => `${disc} rabatt over ${min}${code ? ` — Kode ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} rabatt${code ? ` — Kode ${code}` : ''}`
    },
    card: {
      expired: 'Utløpt',
      evergreen: 'Fast Kupong',
      thruDate: (d) => `Til ${d}`,
      expiresInDays: (n) => `Utløper om ${n} dager`,
      expiresTomorrow: 'Utløper i morgen',
      expiresTodayHours: (h) => `Utløper i dag (${h}t)`,
      expiresToday: 'Utløper i dag',
      newAccountsBanner: '🌟 Kun nye kontoer (1. kjøp)',
      newUserTag: 'Ny bruker',
      allShoppersBanner: '👥 Gyldig for alle kunder',
      allAccountsTag: 'Alle kontoer',
      welcomeTag: 'Velkomst',
      universalTag: 'Universell',
      modalNewTitle: '⚠️ MERK: Kun for nye kontoer',
      modalNewBody: 'Denne koden gjelder kun første bestilling. Kontoer med tidligere kjøp blir avvist i kassen.',
      modalAllTitle: '✓ Universalkupong (Nye & Eksisterende)',
      modalAllBody: 'Du kan bruke denne kupongen i handlekurven uansett om du er ny eller fast kunde.'
    },
    section: {
      sectionHeading: 'Verifiserte & Velkomstkuponger',
      activeLabel: 'aktive',
      filterAccountLabel: 'Filtrer etter kontotype:',
      filterAll: 'Alle',
      filterRegular: '👥 For alle',
      filterNew: '🌟 Kun nye',
      jumpToCouponsBtn: (n) => `Se ${n} aktive kuponger ↓`,
      searchDealsPlaceholder: 'Søk produkter (GameSir, Aula F75, UGREEN, mus, tastatur...) eller kuponger'
    }
  },
  da: {
    req: {
      country: (list) => `Konto & levering i: ${list}`,
      globalCountry: 'Gyldig i alle understøttede lande (Global)',
      userType: {
        all: 'Gyldig for alle brugere',
        new: 'Kun nye konti (første ordre)',
        existing: 'Kun eksisterende kunder'
      },
      minSpend: (v) => `Minimum ${v} på varer (ekskl. fragt & moms)`,
      noMin: 'Intet minimumskøb',
      channel: { app: 'Kun i appen', web: 'Kun på web', both: 'App & web' },
      validUntil: (d) => `Gyldig til ${d}`,
      maxDiscount: (v) => `Maks. rabat ${v}`,
      once: 'Én kode pr. ordre',
      verified: (d) => `Verificeret ${d}`,
      off: 'rabat',
      titleWithMin: (disc, min, code) => `${disc} rabat over ${min}${code ? ` — Kode ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} rabat${code ? ` — Kode ${code}` : ''}`
    },
    card: {
      expired: 'Udløbet',
      evergreen: 'Fast Kupon',
      thruDate: (d) => `Indtil ${d}`,
      expiresInDays: (n) => `Udløber om ${n} dage`,
      expiresTomorrow: 'Udløber i morgen',
      expiresTodayHours: (h) => `Udløber i dag (${h}t)`,
      expiresToday: 'Udløber i dag',
      newAccountsBanner: '🌟 Kun nye konti (1. køb)',
      newUserTag: 'Ny bruger',
      allShoppersBanner: '👥 Gyldig for alle kunder',
      allAccountsTag: 'Alle konti',
      welcomeTag: 'Velkomst',
      universalTag: 'Universel',
      modalNewTitle: '⚠️ BEMÆRK: Kun til nye konti',
      modalNewBody: 'Denne rabatkode gælder kun dit første køb. Eksisterende konti vil blive afvist ved betaling.',
      modalAllTitle: '✓ Universel Kupon (Nye & Eksisterende)',
      modalAllBody: 'Du kan anvende denne kupon direkte i kurven uanset om du er ny eller tilbagevendende kunde.'
    },
    section: {
      sectionHeading: 'Verificerede & Velkomstkuponer',
      activeLabel: 'aktive',
      filterAccountLabel: 'Filtrer efter kontotype:',
      filterAll: 'Alle',
      filterRegular: '👥 For alle',
      filterNew: '🌟 Kun nye',
      jumpToCouponsBtn: (n) => `Se ${n} aktive kuponer ↓`,
      searchDealsPlaceholder: 'Søg produkter (GameSir, Aula F75, UGREEN, mus, tastatur...) eller kuponer'
    }
  },
  fi: {
    req: {
      country: (list) => `Tili ja toimitus: ${list}`,
      globalCountry: 'Voimassa kaikissa tuetuissa maissa (Globaali)',
      userType: {
        all: 'Voimassa kaikille käyttäjille',
        new: 'Vain uudet tilit (ensimmäinen tilaus)',
        existing: 'Vain nykyiset asiakkaat'
      },
      minSpend: (v) => `Vähintään ${v} tuotteisiin (ilman toimituskuluja)`,
      noMin: 'Ei vähimmäisostoa',
      channel: { app: 'Vain sovelluksessa', web: 'Vain verkkosivulla', both: 'Sovellus ja verkko' },
      validUntil: (d) => `Voimassa ${d} asti`,
      maxDiscount: (v) => `Enimmäisalennus ${v}`,
      once: 'Yksi koodi per tilaus',
      verified: (d) => `Vahvistettu ${d}`,
      off: 'alennus',
      titleWithMin: (disc, min, code) => `${disc} alennus yli ${min} tilauksiin${code ? ` — Koodi ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} alennus${code ? ` — Koodi ${code}` : ''}`
    },
    card: {
      expired: 'Vanhentunut',
      evergreen: 'Pysyvä Kuponki',
      thruDate: (d) => `Asti ${d}`,
      expiresInDays: (n) => `Vanhenee ${n} päivässä`,
      expiresTomorrow: 'Vanhenee huomenna',
      expiresTodayHours: (h) => `Vanhenee tänään (${h}t)`,
      expiresToday: 'Vanhenee tänään',
      newAccountsBanner: '🌟 Vain uudet tilit (1. tilaus)',
      newUserTag: 'Uusi käyttäjä',
      allShoppersBanner: '👥 Kaikille ostajille',
      allAccountsTag: 'Kaikki tilit',
      welcomeTag: 'Tervetuloetu',
      universalTag: 'Yleinen',
      modalNewTitle: '⚠️ HUOMIO: Vain uusille tileille',
      modalNewBody: 'Tämä koodi toimii vain ensimmäisessä tilauksessasi. Aiemmin tilanneet tilit hylätään kassalla.',
      modalAllTitle: '✓ Yleiskuponki (Uudet ja nykyiset tilit)',
      modalAllBody: 'Voit käyttää tämän kupongin suoraan ostoskorissa riippumatta siitä, oletko uusi vai palaava asiakas.'
    },
    section: {
      sectionHeading: 'Vahvistetut ja Tervetuliaiskupongit',
      activeLabel: 'aktiivista',
      filterAccountLabel: 'Suodata tilatyypin mukaan:',
      filterAll: 'Kaikki',
      filterRegular: '👥 Kaikille',
      filterNew: '🌟 Vain uudet',
      jumpToCouponsBtn: (n) => `Katso ${n} aktiivista kuponkia ↓`,
      searchDealsPlaceholder: 'Hae tuotteita (GameSir, Aula F75, UGREEN, hiiri, näppäimistö...) tai kuponkeja'
    }
  },
  el: {
    req: {
      country: (list) => `Λογαριασμός & αποστολή: ${list}`,
      globalCountry: 'Ισχύει σε όλες τις υποστηριζόμενες χώρες (Παγκόσμιο)',
      userType: {
        all: 'Ισχύει για όλους τους χρήστες',
        new: 'Μόνο νέοι λογαριασμοί (1η παραγγελία)',
        existing: 'Μόνο υφιστάμενοι πελάτες'
      },
      minSpend: (v) => `Ελάχιστο ${v} σε προϊόντα (χωρίς μεταφορικά & φόρους)`,
      noMin: 'Χωρίς ελάχιστη αγορά',
      channel: { app: 'Μόνο στην εφαρμογή', web: 'Μόνο στον ιστότοπο', both: 'Εφαρμογή & ιστότοπος' },
      validUntil: (d) => `Ισχύει έως ${d}`,
      maxDiscount: (v) => `Μέγιστη έκπτωση ${v}`,
      once: 'Ένας κωδικός ανά παραγγελία',
      verified: (d) => `Επαληθεύτηκε ${d}`,
      off: 'έκπτωση',
      titleWithMin: (disc, min, code) => `Έκπτωση ${disc} για αγορές άνω των ${min}${code ? ` — Κωδικός ${code}` : ''}`,
      titleNoMin: (disc, code) => `Έκπτωση ${disc}${code ? ` — Κωδικός ${code}` : ''}`
    },
    card: {
      expired: 'Έληξε',
      evergreen: 'Μόνιμο Κουπόνι',
      thruDate: (d) => `Έως ${d}`,
      expiresInDays: (n) => `Λήγει σε ${n} ημέρες`,
      expiresTomorrow: 'Λήγει αύριο',
      expiresTodayHours: (h) => `Λήγει σήμερα (${h}ω)`,
      expiresToday: 'Λήγει σήμερα',
      newAccountsBanner: '🌟 Μόνο νέοι λογαριασμοί (1η αγορά)',
      newUserTag: 'Νέος χρήστης',
      allShoppersBanner: '👥 Ισχύει για όλους',
      allAccountsTag: 'Όλοι οι λογαριασμοί',
      welcomeTag: 'Καλωσορίσματος',
      universalTag: 'Καθολικό',
      modalNewTitle: '⚠️ ΠΡΟΣΟΧΗ: Αποκλειστικά για νέους λογαριασμούς',
      modalNewBody: 'Αυτός ο κωδικός ισχύει αυστηρά για την πρώτη σας παραγγελία. Υφιστάμενοι λογαριασμοί απορρίπτονται στο ταμείο.',
      modalAllTitle: '✓ Καθολικό Κουπόνι (Νέοι & Υφιστάμενοι)',
      modalAllBody: 'Μπορείτε να εφαρμόσετε αυτό το κουπόνι απευθείας στο καλάθι ανεξάρτητα από προηγούμενες αγορές.'
    },
    section: {
      sectionHeading: 'Επαληθευμένα Κουπόνια & Καλωσορίσματος',
      activeLabel: 'ενεργά',
      filterAccountLabel: 'Φιλτράρισμα ανά τύπο λογαριασμού:',
      filterAll: 'Όλα',
      filterRegular: '👥 Για όλους',
      filterNew: '🌟 Μόνο νέοι',
      jumpToCouponsBtn: (n) => `Προβολή ${n} ενεργών κουπονιών ↓`,
      searchDealsPlaceholder: 'Αναζήτηση προϊόντων (GameSir, Aula F75, UGREEN...) ή κουπονιών'
    }
  },
  cs: {
    req: {
      country: (list) => `Účet a doručení: ${list}`,
      globalCountry: 'Platí ve všech podporovaných zemích (Globálně)',
      userType: {
        all: 'Platí pro všechny uživatele',
        new: 'Pouze nové účty (první nákup)',
        existing: 'Pouze stávající zákazníci'
      },
      minSpend: (v) => `Minimálně ${v} za zboží (bez dopravy a daně)`,
      noMin: 'Bez minimální útraty',
      channel: { app: 'Pouze v aplikaci', web: 'Pouze na webu', both: 'Aplikace i web' },
      validUntil: (d) => `Platí do ${d}`,
      maxDiscount: (v) => `Max. sleva ${v}`,
      once: 'Jeden kód na objednávku',
      verified: (d) => `Ověřeno ${d}`,
      off: 'sleva',
      titleWithMin: (disc, min, code) => `Sleva ${disc} při nákupu nad ${min}${code ? ` — Kód ${code}` : ''}`,
      titleNoMin: (disc, code) => `Sleva ${disc}${code ? ` — Kód ${code}` : ''}`
    },
    card: {
      expired: 'Vypršel',
      evergreen: 'Stálý Kupón',
      thruDate: (d) => `Do ${d}`,
      expiresInDays: (n) => `Vyprší za ${n} dní`,
      expiresTomorrow: 'Vyprší zítra',
      expiresTodayHours: (h) => `Vyprší dnes (${h}h)`,
      expiresToday: 'Vyprší dnes',
      newAccountsBanner: '🌟 Pouze nové účty (1. nákup)',
      newUserTag: 'Nový uživatel',
      allShoppersBanner: '👥 Platí pro všechny kupující',
      allAccountsTag: 'Všechny účty',
      welcomeTag: 'Uvítací',
      universalTag: 'Univerzální',
      modalNewTitle: '⚠️ UPOZORNĚNÍ: Pouze pro nové účty',
      modalNewBody: 'Tento kód platí výhradně na první objednávku. Starší účty budou u pokladny odmítnuty.',
      modalAllTitle: '✓ Univerzální kupón (noví i stálí zákazníci)',
      modalAllBody: 'Tento kupón můžete uplatnit v košíku bez omezení prvního nákupu.'
    },
    section: {
      sectionHeading: 'Ověřené a uvítací kupóny',
      activeLabel: 'aktivních',
      filterAccountLabel: 'Filtrovat podle typu účtu:',
      filterAll: 'Všechny',
      filterRegular: '👥 Pro všechny',
      filterNew: '🌟 Jen noví',
      jumpToCouponsBtn: (n) => `Zobrazit ${n} aktivních kupónů ↓`,
      searchDealsPlaceholder: 'Hledat produkty (GameSir, Aula F75, UGREEN, myš, klávesnice...) nebo kupóny'
    }
  },
  ro: {
    req: {
      country: (list) => `Cont și livrare în: ${list}`,
      globalCountry: 'Valabil în toate țările acceptate (Global)',
      userType: {
        all: 'Valabil pentru toți utilizatorii',
        new: 'Doar conturi noi (prima comandă)',
        existing: 'Doar clienți existenți'
      },
      minSpend: (v) => `Minim ${v} pentru produse (fără transport și taxe)`,
      noMin: 'Fără sumă minimă',
      channel: { app: 'Doar în aplicație', web: 'Doar pe site', both: 'Aplicație și site' },
      validUntil: (d) => `Valabil până la ${d}`,
      maxDiscount: (v) => `Reducere max. ${v}`,
      once: 'Un cod per comandă',
      verified: (d) => `Verificat pe ${d}`,
      off: 'reducere',
      titleWithMin: (disc, min, code) => `Reducere ${disc} la comenzi peste ${min}${code ? ` — Cod ${code}` : ''}`,
      titleNoMin: (disc, code) => `Reducere ${disc}${code ? ` — Cod ${code}` : ''}`
    },
    card: {
      expired: 'Expirat',
      evergreen: 'Cupon Permanent',
      thruDate: (d) => `Până la ${d}`,
      expiresInDays: (n) => `Expiră în ${n} zile`,
      expiresTomorrow: 'Expiră mâine',
      expiresTodayHours: (h) => `Expiră azi (${h}h)`,
      expiresToday: 'Expiră azi',
      newAccountsBanner: '🌟 Doar conturi noi (Prima comandă)',
      newUserTag: 'Utilizator nou',
      allShoppersBanner: '👥 Valabil pentru toți cumpărătorii',
      allAccountsTag: 'Toate conturile',
      welcomeTag: 'Bun venit',
      universalTag: 'Universal',
      modalNewTitle: '⚠️ ATENȚIE: Exclusiv pentru conturi noi',
      modalNewBody: 'Acest cod se aplică strict la prima comandă. Conturile cu comenzi anterioare vor fi respinse la plată.',
      modalAllTitle: '✓ Cupon Universal (Conturi Noi și Existente)',
      modalAllBody: 'Poți aplica acest cupon direct în coș indiferent dacă ești client nou sau existent.'
    },
    section: {
      sectionHeading: 'Cupoane Verificate și de Bun Venit',
      activeLabel: 'active',
      filterAccountLabel: 'Filtrează după tipul de cont:',
      filterAll: 'Toate',
      filterRegular: '👥 Pentru toți',
      filterNew: '🌟 Doar utilizatori noi',
      jumpToCouponsBtn: (n) => `Vezi ${n} cupoane active ↓`,
      searchDealsPlaceholder: 'Caută produse (GameSir, Aula F75, UGREEN, mouse, tastaturi...) sau cupoane'
    }
  },
  hu: {
    req: {
      country: (list) => `Fiók és szállítás: ${list}`,
      globalCountry: 'Minden támogatott országban érvényes (Globális)',
      userType: {
        all: 'Minden felhasználónak érvényes',
        new: 'Csak új fiókoknak (első rendelés)',
        existing: 'Csak meglévő vásárlóknak'
      },
      minSpend: (v) => `Minimum ${v} termékekre (szállítás és adó nélkül)`,
      noMin: 'Nincs minimumköltés',
      channel: { app: 'Csak alkalmazásban', web: 'Csak weboldalon', both: 'App és web' },
      validUntil: (d) => `Érvényes eddig: ${d}`,
      maxDiscount: (v) => `Max. kedvezmény ${v}`,
      once: 'Rendelésenként egy kód',
      verified: (d) => `Ellenőrizve: ${d}`,
      off: 'kedvezmény',
      titleWithMin: (disc, min, code) => `${disc} kedvezmény ${min} felett${code ? ` — Kód ${code}` : ''}`,
      titleNoMin: (disc, code) => `${disc} kedvezmény${code ? ` — Kód ${code}` : ''}`
    },
    card: {
      expired: 'Lejárt',
      evergreen: 'Állandó Kupon',
      thruDate: (d) => `${d}-ig`,
      expiresInDays: (n) => `${n} nap múlva lejár`,
      expiresTomorrow: 'Holnap lejár',
      expiresTodayHours: (h) => `Ma lejár (${h}ó)`,
      expiresToday: 'Ma lejár',
      newAccountsBanner: '🌟 Csak új fiókoknak (1. rendelés)',
      newUserTag: 'Új felhasználó',
      allShoppersBanner: '👥 Minden vásárlónak érvényes',
      allAccountsTag: 'Minden fiók',
      welcomeTag: 'Üdvözlő',
      universalTag: 'Univerzális',
      modalNewTitle: '⚠️ FIGYELEM: Kizárólag új fiókoknak',
      modalNewBody: 'Ez a kupon kizárólag az első rendelésre érvényes. Korábbi vásárlás esetén a pénztár elutasítja.',
      modalAllTitle: '✓ Univerzális kupon (Új és meglévő fiókok)',
      modalAllBody: 'A kupon korlátozás nélkül felhasználható a kosárban új és visszatérő vásárlóknak is.'
    },
    section: {
      sectionHeading: 'Ellenőrzött és üdvözlő kuponok',
      activeLabel: 'aktív',
      filterAccountLabel: 'Szűrés fióktípus szerint:',
      filterAll: 'Összes',
      filterRegular: '👥 Mindenkinek',
      filterNew: '🌟 Csak újaknak',
      jumpToCouponsBtn: (n) => `${n} aktív kupon megtekintése ↓`,
      searchDealsPlaceholder: 'Termékek (GameSir, Aula F75, UGREEN, egér, billentyűzet...) vagy kuponok keresése'
    }
  },
  th: {
    req: {
      country: (list) => `บัญชีและการจัดส่งใน: ${list}`,
      globalCountry: 'ใช้ได้ในทุกประเทศที่รองรับ (ทั่วโลก)',
      userType: {
        all: 'ใช้ได้กับผู้ใช้ทุกคน',
        new: 'เฉพาะบัญชีใหม่ (คำสั่งซื้อแรก)',
        existing: 'เฉพาะลูกค้าปัจจุบัน'
      },
      minSpend: (v) => `ยอดขั้นต่ำ ${v} สำหรับสินค้า (ไม่รวมค่าส่งและภาษี)`,
      noMin: 'ไม่มีขั้นต่ำ',
      channel: { app: 'เฉพาะในแอป', web: 'เฉพาะบนเว็บ', both: 'แอปและเว็บ' },
      validUntil: (d) => `ใช้ได้ถึง ${d}`,
      maxDiscount: (v) => `ลดสูงสุด ${v}`,
      once: '1 โค้ดต่อคำสั่งซื้อ',
      verified: (d) => `ตรวจสอบเมื่อ ${d}`,
      off: 'ส่วนลด',
      titleWithMin: (disc, min, code) => `ลด ${disc} เมื่อสั่งซื้อครบ ${min}${code ? ` — โค้ด ${code}` : ''}`,
      titleNoMin: (disc, code) => `ส่วนลด ${disc}${code ? ` — โค้ด ${code}` : ''}`
    },
    card: {
      expired: 'หมดอายุ',
      evergreen: 'คูปองถาวร',
      thruDate: (d) => `ถึง ${d}`,
      expiresInDays: (n) => `หมดอายุใน ${n} วัน`,
      expiresTomorrow: 'หมดอายุพรุ่งนี้',
      expiresTodayHours: (h) => `หมดอายุวันนี้ (${h} ชม.)`,
      expiresToday: 'หมดอายุวันนี้',
      newAccountsBanner: '🌟 เฉพาะบัญชีใหม่ (ออเดอร์แรก)',
      newUserTag: 'ผู้ใช้ใหม่',
      allShoppersBanner: '👥 ใช้ได้สำหรับผู้ซื้อทุกคน',
      allAccountsTag: 'ทุกบัญชี',
      welcomeTag: 'ต้อนรับ',
      universalTag: 'ทั่วไป',
      modalNewTitle: '⚠️ คำเตือน: เฉพาะบัญชีใหม่เท่านั้น',
      modalNewBody: 'โค้ดนี้ใช้ได้เฉพาะคำสั่งซื้อแรกเท่านั้น หากเคยสั่งซื้อแล้วระบบจะปฏิเสธที่หน้าชำระเงิน',
      modalAllTitle: '✓ คูปองทั่วไป (บัญชีใหม่และปัจจุบัน)',
      modalAllBody: 'สามารถใช้คูปองนี้ในตะกร้าได้ทันทีไม่ว่าจะเป็นลูกค้าใหม่หรือลูกค้าเดิม'
    },
    section: {
      sectionHeading: 'คูปองที่ตรวจสอบแล้วและต้อนรับสมาชิกใหม่',
      activeLabel: 'รายการ',
      filterAccountLabel: 'กรองตามประเภทบัญชี:',
      filterAll: 'ทั้งหมด',
      filterRegular: '👥 สำหรับทุกคน',
      filterNew: '🌟 เฉพาะผู้ใช้ใหม่',
      jumpToCouponsBtn: (n) => `ดูคูปองที่ใช้ได้ ${n} รายการ ↓`,
      searchDealsPlaceholder: 'ค้นหาสินค้า (GameSir, Aula F75, UGREEN, เมาส์, คีย์บอร์ด...) หรือคูปอง'
    }
  },
  vi: {
    req: {
      country: (list) => `Tài khoản & giao hàng tại: ${list}`,
      globalCountry: 'Áp dụng tại mọi quốc gia được hỗ trợ (Toàn cầu)',
      userType: {
        all: 'Áp dụng cho mọi người dùng',
        new: 'Chỉ tài khoản mới (đơn đầu tiên)',
        existing: 'Chỉ khách hàng hiện tại'
      },
      minSpend: (v) => `Tối thiểu ${v} tiền hàng (không gồm phí ship & thuế)`,
      noMin: 'Không yêu cầu đơn tối thiểu',
      channel: { app: 'Chỉ trên ứng dụng', web: 'Chỉ trên web', both: 'Ứng dụng & web' },
      validUntil: (d) => `Hiệu lực đến ${d}`,
      maxDiscount: (v) => `Giảm tối đa ${v}`,
      once: 'Một mã cho mỗi đơn',
      verified: (d) => `Xác minh ngày ${d}`,
      off: 'giảm',
      titleWithMin: (disc, min, code) => `Giảm ${disc} cho đơn từ ${min}${code ? ` — Mã ${code}` : ''}`,
      titleNoMin: (disc, code) => `Giảm ${disc}${code ? ` — Mã ${code}` : ''}`
    },
    card: {
      expired: 'Đã hết hạn',
      evergreen: 'Mã Vĩnh Viễn',
      thruDate: (d) => `Đến ${d}`,
      expiresInDays: (n) => `Hết hạn sau ${n} ngày`,
      expiresTomorrow: 'Hết hạn ngày mai',
      expiresTodayHours: (h) => `Hết hạn hôm nay (${h}g)`,
      expiresToday: 'Hết hạn hôm nay',
      newAccountsBanner: '🌟 Chỉ Tài Khoản Mới (Đơn Đầu)',
      newUserTag: 'Người dùng mới',
      allShoppersBanner: '👥 Áp Dụng Cho Mọi Khách Hàng',
      allAccountsTag: 'Mọi tài khoản',
      welcomeTag: 'Chào mừng',
      universalTag: 'Phổ thông',
      modalNewTitle: '⚠️ LƯU Ý: Dành Riêng Cho Tài Khoản Mới',
      modalNewBody: 'Mã này chỉ áp dụng cho đơn hàng đầu tiên. Tài khoản đã từng mua hàng sẽ bị từ chối khi thanh toán.',
      modalAllTitle: '✓ Mã Giảm Giá Chung (Mọi Tài Khoản)',
      modalAllBody: 'Bạn có thể áp dụng trực tiếp mã này tại giỏ hàng dù là khách hàng mới hay khách quen.'
    },
    section: {
      sectionHeading: 'Mã Giảm Giá Đã Xác Minh & Chào Mừng',
      activeLabel: 'đang hoạt động',
      filterAccountLabel: 'Lọc theo loại tài khoản:',
      filterAll: 'Tất cả',
      filterRegular: '👥 Cho mọi người',
      filterNew: '🌟 Chỉ khách mới',
      jumpToCouponsBtn: (n) => `Xem ${n} mã đang hoạt động ↓`,
      searchDealsPlaceholder: 'Tìm sản phẩm (GameSir, Aula F75, UGREEN, chuột, bàn phím...) hoặc mã giảm giá'
    }
  },
  ms: {
    req: {
      country: (list) => `Akaun & penghantaran di: ${list}`,
      globalCountry: 'Sah di semua negara yang disokong (Global)',
      userType: {
        all: 'Sah untuk semua pengguna',
        new: 'Akaun baharu sahaja (pesanan pertama)',
        existing: 'Pelanggan sedia ada sahaja'
      },
      minSpend: (v) => `Minimum ${v} untuk barang (tidak termasuk pos & cukai)`,
      noMin: 'Tiada perbelanjaan minimum',
      channel: { app: 'Aplikasi sahaja', web: 'Laman web sahaja', both: 'Aplikasi & web' },
      validUntil: (d) => `Sah sehingga ${d}`,
      maxDiscount: (v) => `Diskaun maks. ${v}`,
      once: 'Satu kod setiap pesanan',
      verified: (d) => `Disahkan pada ${d}`,
      off: 'diskaun',
      titleWithMin: (disc, min, code) => `Diskaun ${disc} bagi pesanan melebihi ${min}${code ? ` — Kod ${code}` : ''}`,
      titleNoMin: (disc, code) => `Diskaun ${disc}${code ? ` — Kod ${code}` : ''}`
    },
    card: {
      expired: 'Tamat Tempoh',
      evergreen: 'Baucar Kekal',
      thruDate: (d) => `Hingga ${d}`,
      expiresInDays: (n) => `Tamat dalam ${n} hari`,
      expiresTomorrow: 'Tamat esok',
      expiresTodayHours: (h) => `Tamat hari ini (${h}j)`,
      expiresToday: 'Tamat hari ini',
      newAccountsBanner: '🌟 Akaun Baharu Sahaja (Pesanan 1)',
      newUserTag: 'Pengguna Baharu',
      allShoppersBanner: '👥 Sah Untuk Semua Pembeli',
      allAccountsTag: 'Semua Akaun',
      welcomeTag: 'Selamat Datang',
      universalTag: 'Sejagat',
      modalNewTitle: '⚠️ PERHATIAN: Eksklusif Untuk Akaun Baharu',
      modalNewBody: 'Kod ini terhad kepada pesanan pertama anda sahaja. Akaun sedia ada akan ditolak semasa pembayaran.',
      modalAllTitle: '✓ Kupon Sejagat (Akaun Baharu & Sedia Ada)',
      modalAllBody: 'Anda boleh menggunakan kupon ini terus di troli sama ada anda pelanggan baharu atau sedia ada.'
    },
    section: {
      sectionHeading: 'Kupon Disahkan & Selamat Datang',
      activeLabel: 'aktif',
      filterAccountLabel: 'Tapis mengikut jenis akaun:',
      filterAll: 'Semua',
      filterRegular: '👥 Untuk Semua',
      filterNew: '🌟 Pengguna Baharu',
      jumpToCouponsBtn: (n) => `Lihat ${n} kupon aktif ↓`,
      searchDealsPlaceholder: 'Cari produk (GameSir, Aula F75, UGREEN, tetikus, papan kekunci...) atau kupon'
    }
  }
};

const CAMPAIGN_I18N = {
  en: {
    heading: 'Direct Campaigns & Promo Pages (No Code Needed)',
    subtitle: 'Click to open the official promo page directly — discount applies automatically.',
    activeLabel: 'active',
    noCodeBadge: 'No code required',
    ctaLabel: 'Open Campaign Offer',
    autoDiscountNote: 'Discount applied automatically on promo page',
    upToOff: (pct) => `Up to -${pct}%`
  },
  es: {
    heading: 'Campañas y Promociones Directas (Sin Código)',
    subtitle: 'Haz clic para ir directo a la página oficial de la oferta — el descuento se aplica solo.',
    activeLabel: 'activas',
    noCodeBadge: 'Sin código',
    ctaLabel: 'Ir a la Campaña',
    autoDiscountNote: 'Descuento aplicado automáticamente en la página',
    upToOff: (pct) => `Hasta -${pct}%`
  },
  de: {
    heading: 'Direkte Aktionen & Angebotsseiten (Ohne Code)',
    subtitle: 'Klicken Sie, um die offizielle Aktionsseite zu öffnen — der Rabatt gilt automatisch.',
    activeLabel: 'aktiv',
    noCodeBadge: 'Kein Code nötig',
    ctaLabel: 'Zur Aktion',
    autoDiscountNote: 'Rabatt wird automatisch auf der Aktionsseite angewendet',
    upToOff: (pct) => `Bis zu -${pct}%`
  },
  fr: {
    heading: 'Campagnes Directes & Pages Promo (Sans Code)',
    subtitle: 'Cliquez pour ouvrir la page promo officielle — la réduction s’applique automatiquement.',
    activeLabel: 'actives',
    noCodeBadge: 'Sans code requis',
    ctaLabel: 'Voir la Campagne',
    autoDiscountNote: 'Réduction appliquée automatiquement sur la page promo',
    upToOff: (pct) => `Jusqu'à -${pct}%`
  },
  pt: {
    heading: 'Campanhas Diretas & Páginas Promocionais (Sem Código)',
    subtitle: 'Clique para abrir a página oficial da oferta — o desconto é aplicado automaticamente.',
    activeLabel: 'ativas',
    noCodeBadge: 'Sem código',
    ctaLabel: 'Abrir Campanha',
    autoDiscountNote: 'Desconto aplicado automaticamente na página oficial',
    upToOff: (pct) => `Até -${pct}%`
  },
  it: {
    heading: 'Campagne Dirette & Pagine Promo (Senza Codice)',
    subtitle: 'Clicca per aprire subito la pagina promo ufficiale — lo sconto si applica in automatico.',
    activeLabel: 'attive',
    noCodeBadge: 'Senza codice',
    ctaLabel: 'Vai alla Campagna',
    autoDiscountNote: 'Sconto applicato automaticamente nella pagina',
    upToOff: (pct) => `Fino a -${pct}%`
  },
  nl: {
    heading: 'Directe Campagnes & Actiepagina’s (Zonder Code)',
    subtitle: 'Klik om direct de officiële actiepagina te openen — de korting wordt automatisch toegepast.',
    activeLabel: 'actief',
    noCodeBadge: 'Geen code nodig',
    ctaLabel: 'Naar de Campagne',
    autoDiscountNote: 'Korting wordt automatisch toegepast op de pagina',
    upToOff: (pct) => `Tot -${pct}%`
  },
  pl: {
    heading: 'Bezpośrednie Kampanie i Strony Promocji (Bez Kodu)',
    subtitle: 'Kliknij, aby przejść na oficjalną stronę promocji — rabat nalicza się automatycznie.',
    activeLabel: 'aktywne',
    noCodeBadge: 'Bez kodu',
    ctaLabel: 'Przejdź do Promocji',
    autoDiscountNote: 'Rabat naliczany automatycznie na stronie promocji',
    upToOff: (pct) => `Do -${pct}%`
  },
  ru: {
    heading: 'Прямые акции и промо-страницы (без промокода)',
    subtitle: 'Нажмите, чтобы перейти на официальную страницу акции — скидка применится автоматически.',
    activeLabel: 'активны',
    noCodeBadge: 'Без кода',
    ctaLabel: 'Перейти к акции',
    autoDiscountNote: 'Скидка применяется автоматически на странице акции',
    upToOff: (pct) => `До -${pct}%`
  },
  uk: {
    heading: 'Прямі кампанії та промо-сторінки (без промокоду)',
    subtitle: 'Натисніть, щоб відкрити офіційну сторінку акції — знижка застосується автоматично.',
    activeLabel: 'активні',
    noCodeBadge: 'Без коду',
    ctaLabel: 'Відкрити акцію',
    autoDiscountNote: 'Знижка застосовується автоматично на сторінці акції',
    upToOff: (pct) => `До -${pct}%`
  },
  ja: {
    heading: 'コード不要の公式キャンペーン＆特設ページ',
    subtitle: 'クリックすると公式プロモページが直接開き、割引が自動適用されます。',
    activeLabel: '件有効',
    noCodeBadge: 'コード不要',
    ctaLabel: 'キャンペーンを見る',
    autoDiscountNote: '特設ページで割引が自動適用されます',
    upToOff: (pct) => `最大 -${pct}%`
  },
  ko: {
    heading: '코드 불필요 공식 캠페인 및 프로모션 페이지',
    subtitle: '클릭하면 공식 프로모션 페이지로 바로 이동하며 할인이 자동 적용됩니다.',
    activeLabel: '개 진행 중',
    noCodeBadge: '코드 불필요',
    ctaLabel: '캠페인 바로가기',
    autoDiscountNote: '프로모션 페이지에서 할인이 자동 적용됩니다',
    upToOff: (pct) => `최대 -${pct}%`
  },
  zh: {
    heading: '直达官方活动与促销专场（无需优惠码）',
    subtitle: '点击直接前往官方活动页面，系统将自动应用折扣优惠。',
    activeLabel: '个进行中',
    noCodeBadge: '无需优惠码',
    ctaLabel: '前往活动专场',
    autoDiscountNote: '折扣将在活动页面自动生效',
    upToOff: (pct) => `最高 -${pct}%`
  },
  ar: {
    heading: 'الحملات المباشرة وصفحات العروض (بدون كود)',
    subtitle: 'انقر لفتح صفحة العرض الرسمية مباشرة — يتم تطبيق الخصم تلقائياً.',
    activeLabel: 'نشطة',
    noCodeBadge: 'بدون كود',
    ctaLabel: 'افتح العرض الآن',
    autoDiscountNote: 'يُطبّق الخصم تلقائياً في صفحة العرض',
    upToOff: (pct) => `حتى -${pct}%`
  },
  he: {
    heading: 'קמפיינים ישירים ועמודי מבצעים (ללא קוד)',
    subtitle: 'לחצו למעבר ישיר לעמוד המבצע הרשמי — ההנחה מוחלת אוטומטית.',
    activeLabel: 'פעילים',
    noCodeBadge: 'ללא צורך בקוד',
    ctaLabel: 'מעבר לקמפיין',
    autoDiscountNote: 'ההנחה חלה אוטומטית בעמוד המבצע',
    upToOff: (pct) => `עד -${pct}%`
  },
  tr: {
    heading: 'Doğrudan Kampanyalar ve Fırsat Sayfaları (Kodsuz)',
    subtitle: 'Resmi kampanya sayfasına gitmek için tıklayın — indirim otomatik uygulanır.',
    activeLabel: 'aktif',
    noCodeBadge: 'Kod gerekmez',
    ctaLabel: 'Kampanyaya Git',
    autoDiscountNote: 'İndirim kampanya sayfasında otomatik uygulanır',
    upToOff: (pct) => `%${pct}'e varan indirim`
  },
  sv: {
    heading: 'Direktkampanjer & Erbjudandesidor (Utan kod)',
    subtitle: 'Klicka för att öppna den officiella kampanjsidan direkt — rabatten dras automatiskt.',
    activeLabel: 'aktiva',
    noCodeBadge: 'Ingen kod krävs',
    ctaLabel: 'Öppna kampanjen',
    autoDiscountNote: 'Rabatten tillämpas automatiskt på kampanjsidan',
    upToOff: (pct) => `Upp till -${pct}%`
  },
  no: {
    heading: 'Direkte kampanjer og tilbudssider (Uten kode)',
    subtitle: 'Klikk for å åpne den offisielle kampanjesiden direkte — rabatten brukes automatisk.',
    activeLabel: 'aktive',
    noCodeBadge: 'Ingen kode nødvendig',
    ctaLabel: 'Gå til kampanjen',
    autoDiscountNote: 'Rabatt brukes automatisk på kampanjesiden',
    upToOff: (pct) => `Opptil -${pct}%`
  },
  da: {
    heading: 'Direkte kampagner & tilbudssider (Uden kode)',
    subtitle: 'Klik for at åbne den officielle kampagneside direkte — rabatten anvendes automatisk.',
    activeLabel: 'aktive',
    noCodeBadge: 'Ingen kode nødvendig',
    ctaLabel: 'Åbn kampagne',
    autoDiscountNote: 'Rabat anvendes automatisk på kampagnesiden',
    upToOff: (pct) => `Op til -${pct}%`
  },
  fi: {
    heading: 'Suorat kampanjat & tarjoussivut (Ilman koodia)',
    subtitle: 'Klikkaa avataksesi virallisen kampanjasivun — alennus aktivoituu automaattisesti.',
    activeLabel: 'aktiivista',
    noCodeBadge: 'Ei koodia tarvita',
    ctaLabel: 'Siirry kampanjaan',
    autoDiscountNote: 'Alennus aktivoituu automaattisesti kampanjasivulla',
    upToOff: (pct) => `Jopa -${pct}%`
  },
  el: {
    heading: 'Άμεσες Καμπάνιες & Σελίδες Προσφορών (Χωρίς Κωδικό)',
    subtitle: 'Κάντε κλικ για να ανοίξετε την επίσημη σελίδα προσφοράς — η έκπτωση εφαρμόζεται αυτόματα.',
    activeLabel: 'ενεργές',
    noCodeBadge: 'Χωρίς κωδικό',
    ctaLabel: 'Μετάβαση στην Καμπάνια',
    autoDiscountNote: 'Η έκπτωση εφαρμόζεται αυτόματα στη σελίδα προσφοράς',
    upToOff: (pct) => `Έως -${pct}%`
  },
  cs: {
    heading: 'Přímé kampaně a promo stránky (Bez kódu)',
    subtitle: 'Kliknutím otevřete oficiální stránku akce — sleva se započítá automaticky.',
    activeLabel: 'aktivní',
    noCodeBadge: 'Bez nutnosti kódu',
    ctaLabel: 'Otevřít kampaň',
    autoDiscountNote: 'Sleva se na stránce akce uplatní automaticky',
    upToOff: (pct) => `Až -${pct}%`
  },
  ro: {
    heading: 'Campanii Directe și Pagini Promoționale (Fără Cod)',
    subtitle: 'Apasă pentru a deschide pagina oficială a promoției — reducerea se aplică automat.',
    activeLabel: 'active',
    noCodeBadge: 'Fără cod necesar',
    ctaLabel: 'Deschide Campania',
    autoDiscountNote: 'Reducere aplicată automat pe pagina ofertei',
    upToOff: (pct) => `Până la -${pct}%`
  },
  hu: {
    heading: 'Közvetlen kampányok és akcióoldalak (Kód nélkül)',
    subtitle: 'Kattints a hivatalos akcióoldal megnyitásához — a kedvezmény automatikusan érvényesül.',
    activeLabel: 'aktív',
    noCodeBadge: 'Nem szükséges kód',
    ctaLabel: 'Kampány megnyitása',
    autoDiscountNote: 'A kedvezmény automatikusan érvényesül az oldalon',
    upToOff: (pct) => `Akár -${pct}%`
  },
  th: {
    heading: 'แคมเปญตรงและหน้าโปรโมชันทางการ (ไม่ต้องใช้โค้ด)',
    subtitle: 'คลิกเพื่อเปิดหน้าโปรโมชันทางการโดยตรง ระบบจะหักส่วนลดให้อัตโนมัติ',
    activeLabel: 'แคมเปญ',
    noCodeBadge: 'ไม่ต้องใช้โค้ด',
    ctaLabel: 'เปิดดูแคมเปญ',
    autoDiscountNote: 'ส่วนลดจะถูกใช้ให้อัตโนมัติบนหน้าโปรโมชัน',
    upToOff: (pct) => `ลดสูงสุด ${pct}%`
  },
  vi: {
    heading: 'Chiến dịch & Trang Ưu Đãi Trực Tiếp (Không Cần Mã)',
    subtitle: 'Nhấn để mở thẳng trang ưu đãi chính thức — giảm giá được áp dụng tự động.',
    activeLabel: 'đang mở',
    noCodeBadge: 'Không cần mã',
    ctaLabel: 'Mở Ưu Đãi Chiến Dịch',
    autoDiscountNote: 'Giảm giá được áp dụng tự động trên trang ưu đãi',
    upToOff: (pct) => `Giảm tới -${pct}%`
  },
  ms: {
    heading: 'Kempen Terus & Halaman Promosi Rasmi (Tanpa Kod)',
    subtitle: 'Klik untuk terus ke halaman promosi rasmi — diskaun digunakan secara automatik.',
    activeLabel: 'aktif',
    noCodeBadge: 'Tiada kod diperlukan',
    ctaLabel: 'Buka Tawaran Kempen',
    autoDiscountNote: 'Diskaun digunakan secara automatik di halaman promosi',
    upToOff: (pct) => `Sehingga -${pct}%`
  }
};

export function getCouponLabels(lang = 'en') {
  const base = COUPON_I18N[lang] || COUPON_I18N.en;
  return {
    ...base,
    campaigns: CAMPAIGN_I18N[lang] || CAMPAIGN_I18N.en
  };
}

export function stripPromoCodeFromText(text, code) {
  const raw = String(text || '').trim();
  const cleanCode = String(code || '').trim();
  if (!raw || !cleanCode || cleanCode === 'NO-CODE') return raw;
  const esc = cleanCode.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let cleaned = raw
    .replace(new RegExp(`\\s*[—–\\-|:]\\s*(?:c[oó]digo|code)\\s*:?\\s*${esc}\\b`, 'gi'), '')
    .replace(new RegExp(`\\(\\s*(?:c[oó]digo|code)?\\s*:?\\s*${esc}\\s*\\)`, 'gi'), '')
    .replace(new RegExp(`\\b(?:c[oó]digo|code)\\s*:?\\s*${esc}\\b`, 'gi'), '');
  if (cleanCode.length >= 4) {
    cleaned = cleaned.replace(new RegExp(`\\b${esc}\\b`, 'gi'), '');
  }
  return cleaned
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s—–\-:|]+|[\s—–\-:|]+$/g, '')
    .trim();
}

export function formatLocalizedCouponTitle(c, localeConfig, discountStr, minSpendStr) {
  const lang = localeConfig?.lang || 'en';
  if (c?.couponScope === 'campaign') {
    const campTitle = c?.title && typeof c.title === 'object'
      ? (c.title[lang] || c.title.en || c.title.es)
      : '';
    if (typeof campTitle === 'string' && campTitle.trim()) {
      return campTitle;
    }
  }
  if (c?.title && typeof c.title === 'object' && typeof c.title[lang] === 'string' && c.title[lang].trim()) {
    const sanitized = stripPromoCodeFromText(c.title[lang], c.code);
    if (sanitized) return sanitized;
  }
  const { req } = getCouponLabels(lang);
  const baseDiscount = c?.discountType === 'percent' ? `${c.discountValue}%` : discountStr;
  if (Number(c?.minSpend) > 0 && minSpendStr) {
    return req.titleWithMin(baseDiscount, minSpendStr, '');
  }
  return req.titleNoMin(baseDiscount, '');
}
