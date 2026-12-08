export function buildExtraLegalTranslations(OP, FULL_ADDRESS) {
  return {
    ru: {
      uiLabels: { updated: 'Обновлено:', email: 'Эл. почта:', phone: 'Тел.:' },
      privacy: {
        title: 'Политика конфиденциальности и файлы cookie',
        subtitle: `Уведомление о конфиденциальности ${OP.platformName} (${OP.website}): технические журналы, партнерские ссылки (Takeads, Admitad, AliExpress Portals) и права пользователей по GDPR и CCPA.`,
        operatorCardTitle: 'Оператор данных и контакты',
        crossLinkLabel: 'Открыть Impressum (правовая информация)',
        sections: [
          {
            heading: '1. Оператор персональных данных',
            paragraphs: [`Оператором, ответственным за обработку технической и контактной информации на платформе ${OP.platformName} (${OP.website}), является ${OP.name}.`],
            bullets: [
              `Ответственное лицо: ${OP.name}`,
              `Адрес: ${FULL_ADDRESS}`,
              `Эл. почта: ${OP.email}`,
              `Телефон: ${OP.phone}`,
              `Веб-сайт: ${OP.website}`
            ]
          },
          {
            heading: '2. Собираемая информация и журналы сервера',
            paragraphs: [
              `${OP.platformName} — информационный агрегатор купонов и скидок. На сайте нет регистрации аккаунтов, прямых продаж и обработки платежей или банковских карт.`,
              'При посещении страниц хостинг-провайдер (Vercel Inc.) автоматически обрабатывает временные технические журналы для безопасности и доставки контента. Язык и страна определяются по URL или настройкам браузера.'
            ],
            bullets: [
              'Технические метаданные подключения: IP-адрес, User-Agent браузера, запрашиваемый URL, источник перехода и время запроса.',
              'Добровольные обращения: при отправке письма на наш адрес данные используются только для ответа на ваш запрос.'
            ]
          },
          {
            heading: '3. Файлы cookie и партнерские сети',
            paragraphs: [
              'Исходящие ссылки на купоны и товары используют атрибут rel="noopener noreferrer sponsored" и ведут через официальные партнерские сети: Takeads, Admitad и AliExpress Portals (включая AliExpress и Temu).',
              'Мы не используем навязчивые рекламные трекеры или принудительные перенаправления. При переходе по партнерской ссылке сеть (Takeads, Admitad, AliExpress Portals) или магазин может установить техническую cookie-метку для учета реферальной комиссии без доплат для вас.',
              'Вы можете ограничить или удалить файлы cookie в настройках браузера в любой момент.'
            ]
          },
          {
            heading: '4. Правовые основания (ст. 6 GDPR)',
            paragraphs: ['Когда применимо законодательство ЕС/ЕЭЗ (GDPR), обработка данных осуществляется на следующих основаниях:'],
            bullets: [
              'Законный интерес (ст. 6(1)(f) GDPR): обеспечение безопасности, защита от сбоев, локализация страниц и корректная партнерская атрибуция.',
              'Согласие или обращение пользователя (ст. 6(1)(a) и (b) GDPR): при добровольной переписке по электронной почте.'
            ]
          },
          {
            heading: '5. Внешние ссылки и магазины',
            paragraphs: ['При переходе с CuponesTech на сайты магазинов действуют политики конфиденциальности и правила cookie соответствующих продавцов.']
          },
          {
            heading: '6. Сроки хранения и передача данных',
            paragraphs: ['Мы не ведем базу профилей посетителей. Технические журналы автоматически удаляются по регламенту хостинга, а переписка хранится только в течение времени, необходимого для ответа.']
          },
          {
            heading: '7. Ваши права (GDPR и CCPA)',
            paragraphs: ['В зависимости от юрисдикции вы имеете право на доступ, исправление, удаление, ограничение обработки, переносимость данных, возражение и подачу жалобы в надзорный орган.'],
            bullets: [`Мы не продаем персональные данные. Для реализации прав пишите бесплатно на ${OP.email}.`]
          },
          {
            heading: '8. Обновления и связь',
            paragraphs: [`Последнее обновление: ${OP.lastUpdated}. Контакты: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Правовая информация)',
        subtitle: `Официальные сведения об издателе, контакты и партнерское раскрытие согласно § 5 DDG для ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'Владелец и оператор платформы',
        crossLinkLabel: 'Открыть политику конфиденциальности',
        sections: [
          {
            heading: '1. Сведения согласно § 5 DDG',
            paragraphs: [`Веб-сайт (${OP.website}) управляется как независимый редакционный каталог купонов и предложений:`],
            bullets: [
              `Оператор / владелец: ${OP.name}`,
              `Платформа: ${OP.platformName}`,
              `Адрес: ${OP.addressLine1}`,
              `Город / индекс / страна: ${OP.city}, ${OP.postalCode}, ${OP.country}`
            ]
          },
          {
            heading: '2. Контактная информация',
            paragraphs: ['По юридическим вопросам, проверкам соответствия и партнерству:'],
            bullets: [`Эл. почта: ${OP.email}`, `Телефон: ${OP.phone}`, `Веб-сайт: ${OP.website}`]
          },
          {
            heading: '3. Ответственность за контент (§ 18 Abs. 2 MStV)',
            paragraphs: [`Ответственный за редакционные материалы ${OP.platformName}: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Характер сервиса и партнерские ссылки',
            paragraphs: [
              `${OP.platformName} — информационный портал. Мы не являемся интернет-магазином, не продаем товары напрямую и не принимаем оплату.`,
              'Все партнерские ссылки помечены rel="noopener noreferrer sponsored" и работают через официальные сети Takeads, Admitad и AliExpress Portals без дополнительных расходов для покупателя.'
            ]
          },
          {
            heading: '5. Ответственность за материалы и внешние ссылки',
            paragraphs: ['Цены, наличие и правила применения промокодов определяются исключительно магазинами. При уведомлении о нарушении права мы незамедлительно удалим соответствующую ссылку.']
          },
          {
            heading: '6. Авторские права и товарные знаки',
            paragraphs: ['Упомянутые названия магазинов и бренды (AliExpress, Temu и др.) принадлежат их законным владельцам и используются только для идентификации.']
          },
          {
            heading: '7. Урегулирование споров',
            paragraphs: [`Мы не участвуем в процедурах потребительского арбитража. Прямая связь: ${OP.email}. Обновлено: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    uk: {
      uiLabels: { updated: 'Оновлено:', email: 'Ел. пошта:', phone: 'Тел.:' },
      privacy: {
        title: 'Політика конфіденційності та файли cookie',
        subtitle: `Повідомлення про конфіденційність ${OP.platformName} (${OP.website}): технічні журнали, партнерські посилання (Takeads, Admitad, AliExpress Portals) і права за GDPR та CCPA.`,
        operatorCardTitle: 'Оператор даних і контакти',
        crossLinkLabel: 'Відкрити Impressum (правова інформація)',
        sections: [
          {
            heading: '1. Контролер даних',
            paragraphs: [`Контролером, відповідальним за технічні та контактні дані на ${OP.platformName} (${OP.website}), є ${OP.name}.`],
            bullets: [`Відповідальна особа: ${OP.name}`, `Адреса: ${FULL_ADDRESS}`, `Ел. пошта: ${OP.email}`, `Телефон: ${OP.phone}`, `Вебсайт: ${OP.website}`]
          },
          {
            heading: '2. Які дані збираються та журнали сервера',
            paragraphs: [
              `${OP.platformName} — інформаційний каталог купонів і знижок. Ми не створюємо акаунти користувачів, не продаємо товари напряму й не обробляємо платежі.`,
              'Провайдер хостингу (Vercel Inc.) обробляє тимчасові серверні журнали (IP-адреса, User-Agent, URL, час запиту) виключно для безпеки та стабільної роботи сайту.'
            ],
            bullets: ['Добровільні звернення: у разі надсилання листа на наш email дані використовуються лише для відповіді.']
          },
          {
            heading: '3. Файли cookie та партнерські мережі',
            paragraphs: [
              'Вихідні партнерські посилання мають атрибут rel="noopener noreferrer sponsored" та ведуть через офіційні мережі Takeads, Admitad і AliExpress Portals (зокрема до AliExpress і Temu).',
              'Під час натискання посилання мережа або магазин може встановити технічне cookie для обліку реферальної винагороди без додаткових витрат для вас. Ви можете вимкнути cookie у браузері.'
            ]
          },
          {
            heading: '4. Правова підстава обробки (ст. 6 GDPR)',
            paragraphs: ['Обробка технічних запитів базується на законному інтересі (ст. 6(1)(f) GDPR) щодо безпеки, локалізації та партнерської атрибуції, а відповіді на листи — на ст. 6(1)(a) та (b) GDPR.']
          },
          {
            heading: '5. Посилання на сторонні магазини',
            paragraphs: ['Після переходу на сайти партнерських магазинів діють їхні власні політики конфіденційності та правила cookie.']
          },
          {
            heading: '6. Зберігання та передача даних',
            paragraphs: ['Ми не зберігаємо профілі відвідувачів. Журнали сервера ротуються автоматично провайдером хостингу, а електронні листи зберігаються лише на час опрацювання звернення.']
          },
          {
            heading: '7. Ваші права (GDPR та CCPA)',
            paragraphs: ['Ви маєте право на доступ, виправлення, видалення, обмеження обробки, перенесення даних, заперечення та подання скарги до наглядового органу.'],
            bullets: [`Ми не продаємо персональні дані. Звертайтеся безкоштовно на ${OP.email}.`]
          },
          {
            heading: '8. Оновлення та контакти',
            paragraphs: [`Останнє оновлення: ${OP.lastUpdated}. Контакти: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Правова інформація)',
        subtitle: `Офіційні реквізити видавця, контакти та розкриття партнерських програм згідно з § 5 DDG для ${OP.platformName}.`,
        operatorCardTitle: 'Власник і оператор платформи',
        crossLinkLabel: 'Переглянути Політику конфіденційності',
        sections: [
          {
            heading: '1. Відомості згідно з § 5 DDG',
            paragraphs: [`Цей вебсайт (${OP.website}) працює як незалежний інформаційний портал купонів:`],
            bullets: [`Оператор: ${OP.name}`, `Платформа: ${OP.platformName}`, `Адреса: ${OP.addressLine1}`, `Місто / індекс / країна: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. Контактна інформація',
            paragraphs: ['Для юридичних питань, аудитів і партнерств:'],
            bullets: [`Ел. пошта: ${OP.email}`, `Телефон: ${OP.phone}`, `Вебсайт: ${OP.website}`]
          },
          {
            heading: '3. Відповідальність за редакційний контент (§ 18 Abs. 2 MStV)',
            paragraphs: [`Відповідальна особа: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Сфера послуг і партнерське розкриття',
            paragraphs: [
              `${OP.platformName} не є інтернет-магазином і не обробляє замовлення чи платежі.`,
              'Усі комерційні посилання позначені rel="noopener noreferrer sponsored" та працюють через мережі Takeads, Admitad і AliExpress Portals без жодних доплат для користувача.'
            ]
          },
          {
            heading: '5. Відповідальність за контент і зовнішні посилання',
            paragraphs: ['Умови промокодів і ціни визначаються сторонніми магазинами. У разі повідомлення про порушення ми оперативно видалимо відповідне посилання.']
          },
          {
            heading: '6. Авторське право та торговельні марки',
            paragraphs: ['Назви магазинів і торговельні марки (AliExpress, Temu тощо) належать їхнім правовласникам.']
          },
          {
            heading: '7. Вирішення спорів',
            paragraphs: [`Ми не беремо участі в процедурах споживчого арбітражу. Контакт: ${OP.email}. Оновлено: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    ja: {
      uiLabels: { updated: '最終更新:', email: 'メール:', phone: '電話:' },
      privacy: {
        title: 'プライバシーポリシーとCookie指針',
        subtitle: `${OP.platformName}（${OP.website}）における技術データ、Cookie、アフィリエイトリンク（Takeads・Admitad・AliExpress Portals）、およびGDPR・CCPAに基づく権利について説明します。`,
        operatorCardTitle: '運営管理者・お問い合わせ先',
        crossLinkLabel: 'Impressum（法的表記）を見る',
        sections: [
          {
            heading: '1. データ管理者',
            paragraphs: [`${OP.platformName}（${OP.website}）の技術情報およびお問い合わせ情報の管理者は ${OP.name} です。`],
            bullets: [`責任者: ${OP.name}`, `所在地: ${FULL_ADDRESS}`, `メール: ${OP.email}`, `電話: ${OP.phone}`, `Webサイト: ${OP.website}`]
          },
          {
            heading: '2. 収集情報とサーバーログ',
            paragraphs: [
              `${OP.platformName}はクーポン・割引情報の案内サイトであり、会員登録、直接販売、クレジットカード等の決済処理は一切行いません。`,
              'ホスティング事業者（Vercel Inc.）は安全性と配信維持のため、IPアドレスやUser-Agentなどの一時的なサーバーログを自動的に処理します。'
            ],
            bullets: ['任意のお問い合わせ：メールでご連絡いただいた場合、返信対応の目的のみに情報を利用します。']
          },
          {
            heading: '3. Cookieおよびアフィリエイト提携ネットワーク',
            paragraphs: [
              '外部ショップへのリンクは rel="noopener noreferrer sponsored" 属性を付与し、Takeads、Admitad、AliExpress Portals などの公式アフィリエイトネットワーク経由で提供されています（対象ストア：AliExpress、Temu 等）。',
              'リンクをクリックした際、ネットワーク（Takeads、Admitad、AliExpress Portals）または提携ストアが成果計測用の技術Cookieを設定する場合がありますが、ユーザーへの追加費用は発生しません。ブラウザ設定でCookieを無効化・削除できます。'
            ]
          },
          {
            heading: '4. 処理の法的根拠（GDPR第6条）',
            paragraphs: ['正当な利益（GDPR第6条1項(f)）に基づきサイトのセキュリティ維持および適切な成果計測を行います。お問い合わせ対応は同条1項(a)・(b)に基づきます。']
          },
          {
            heading: '5. 第三者サイトへのリンク',
            paragraphs: ['リンク先の外部ストアでは各事業者のプライバシーポリシーが適用され、当サイトは管理責任を負いません。']
          },
          {
            heading: '6. データの保存期間と国際移転',
            paragraphs: ['当サイトは個人プロファイルのデータベースを保持しません。サーバーログはホスティング側の規定に従い自動ローテーションされます。']
          },
          {
            heading: '7. お客様の権利（GDPR・CCPA）',
            paragraphs: ['アクセス権、訂正権、削除権、処理制限権、データポータビリティ権、異議申立権、監督機関への苦情申立権を有します。'],
            bullets: [`個人情報の販売は行いません。権利行使のご連絡は ${OP.email} まで無料で行えます。`]
          },
          {
            heading: '8. 改定とお問い合わせ',
            paragraphs: [`最終更新日: ${OP.lastUpdated}。お問い合わせ: ${OP.email} / ${OP.phone}`]
          }
        ]
      },
      impressum: {
        title: 'Impressum（運営者情報・法的表記）',
        subtitle: `ドイツデジタルサービス法（§ 5 DDG）および国際透明性基準に基づく ${OP.platformName}（${OP.website}）の運営者情報です。`,
        operatorCardTitle: '運営者および法的責任者',
        crossLinkLabel: 'プライバシーポリシーを見る',
        sections: [
          {
            heading: '1. § 5 DDG に基づく運営者情報',
            paragraphs: [`本ウェブサイト（${OP.website}）の独立運営者情報は以下のとおりです。`],
            bullets: [`運営者氏名: ${OP.name}`, `サイト名: ${OP.platformName}`, `住所: ${OP.addressLine1}`, `都市・郵便番号・国: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. 連絡先情報',
            paragraphs: ['法的確認、コンプライアンス審査、提携に関するお問い合わせ先：'],
            bullets: [`メール: ${OP.email}`, `電話: ${OP.phone}`, `Webサイト: ${OP.website}`]
          },
          {
            heading: '3. 編集責任者（§ 18 Abs. 2 MStV）',
            paragraphs: [`${OP.platformName} の掲載内容責任者: ${OP.name}, ${FULL_ADDRESS}`]
          },
          {
            heading: '4. サービス範囲およびアフィリエイト開示',
            paragraphs: [
              `${OP.platformName}はオンラインストアではなく、注文受付や決済処理は行いません。`,
              '商用リンクには rel="noopener noreferrer sponsored" を付記し、Takeads、Admitad、AliExpress Portals を通じて提携しています。'
            ]
          },
          {
            heading: '5. コンテンツおよび外部リンクの免責',
            paragraphs: ['価格やクーポン適用条件は各ショップの基準に準じます。法令違反の通知を受けた場合、該当リンクを速やかに削除します。']
          },
          {
            heading: '6. 著作権・商標',
            paragraphs: ['AliExpress、Temu 等の名称・商標は各権利者に帰属します。']
          },
          {
            heading: '7. 紛争解決',
            paragraphs: [`消費者調停機関での紛争解決手続には参加いたしません。ご連絡先: ${OP.email}（更新日: ${OP.lastUpdated}）`]
          }
        ]
      }
    },

    ko: {
      uiLabels: { updated: '최종 업데이트:', email: '이메일:', phone: '전화:' },
      privacy: {
        title: '개인정보 처리방침 및 쿠키 정책',
        subtitle: `${OP.platformName}(${OP.website})의 기술 로그, 쿠키, 제휴 링크(Takeads, Admitad, AliExpress Portals) 및 GDPR·CCPA 권리를 안내합니다.`,
        operatorCardTitle: '개인정보 보호책임자 및 연락처',
        crossLinkLabel: 'Impressum(법적 고지) 보기',
        sections: [
          {
            heading: '1. 개인정보 처리 책임자',
            paragraphs: [`${OP.platformName}(${OP.website})의 기술 및 문의 정보 처리 책임자는 ${OP.name}입니다.`],
            bullets: [`책임자: ${OP.name}`, `주소: ${FULL_ADDRESS}`, `이메일: ${OP.email}`, `전화: ${OP.phone}`, `웹사이트: ${OP.website}`]
          },
          {
            heading: '2. 수집 정보 및 서버 로그',
            paragraphs: [
              `${OP.platformName}은 쿠폰 및 할인 정보 안내 플랫폼으로 회원가입, 직접 판매 또는 결제를 처리하지 않습니다.`,
              '호스팅 제공업체(Vercel Inc.)는 보안과 안정적인 서비스 제공을 위해 IP 주소, User-Agent 등 일시적 서버 로그만 자동 처리합니다.'
            ],
            bullets: ['자발적 문의: 이메일로 문의하신 경우 답변 처리를 위해서만 정보를 이용합니다.']
          },
          {
            heading: '3. 쿠키 및 제휴 마케팅 네트워크',
            paragraphs: [
              '외부 스토어 링크는 rel="noopener noreferrer sponsored" 속성을 사용하며 Takeads, Admitad, AliExpress Portals(AliExpress, Temu 포함) 등 공식 제휴 네트워크를 통해 연결됩니다.',
              '링크 클릭 시 네트워크 또는 판매자가 추가 비용 없이 추천 수수료를 귀속하기 위해 기술 쿠키를 설정할 수 있으며 브라우저 설정에서 차단할 수 있습니다.'
            ]
          },
          {
            heading: '4. 처리의 법적 근거 (GDPR 제6조)',
            paragraphs: ['사이트 보안 유지 및 비침해적 제휴 정산을 위한 정당한 이익(GDPR 제6조 1항(f)) 및 자발적 문의 응답(제6조 1항(a),(b))에 근거합니다.']
          },
          {
            heading: '5. 외부 링크 및 제3자 사이트',
            paragraphs: ['외부 판매자 웹사이트 이동 후에는 해당 사이트의 개인정보 및 쿠키 정책이 적용됩니다.']
          },
          {
            heading: '6. 데이터 보관 및 국외 이전',
            paragraphs: ['방문자 프로필 데이터베이스를 보유하지 않으며 서버 로그는 호스팅 보안 주기에 따라 자동 순환 삭제됩니다.']
          },
          {
            heading: '7. 이용자의 권리 (GDPR 및 CCPA)',
            paragraphs: ['열람, 정정, 삭제, 처리 제한, 이동권, 이의 제기 및 감독 기관 민원 제기 권리를 행사할 수 있습니다.'],
            bullets: [`당사는 개인정보를 판매하지 않습니다. 문의: ${OP.email}`]
          },
          {
            heading: '8. 정책 변경 및 문의',
            paragraphs: [`최종 수정일: ${OP.lastUpdated}. 연락처: ${OP.email} · ${OP.phone}`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (법적 고지)',
        subtitle: `독일 디지털서비스법(§ 5 DDG) 및 국제 투명성 기준에 따른 ${OP.platformName} 운영자 및 제휴 공시입니다.`,
        operatorCardTitle: '운영자 및 법적 책임자',
        crossLinkLabel: '개인정보 처리방침 보기',
        sections: [
          {
            heading: '1. § 5 DDG에 따른 운영자 정보',
            paragraphs: [`본 웹사이트(${OP.website})의 독립 운영자 정보는 다음과 같습니다:`],
            bullets: [`운영자: ${OP.name}`, `플랫폼: ${OP.platformName}`, `주소: ${OP.addressLine1}`, `도시 / 우편번호 / 국가: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. 연락처 정보',
            paragraphs: ['법적 문의, 규정 준수 심사 및 파트너십 연락처:'],
            bullets: [`이메일: ${OP.email}`, `전화: ${OP.phone}`, `웹사이트: ${OP.website}`]
          },
          {
            heading: '3. 편집 책임자 (§ 18 Abs. 2 MStV)',
            paragraphs: [`${OP.platformName} 콘텐츠 책임자: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. 서비스 범위 및 제휴 공시',
            paragraphs: [
              `${OP.platformName}은 온라인 쇼핑몰이 아니며 주문 또는 결제를 처리하지 않습니다.`,
              '외부 상업 링크에는 rel="noopener noreferrer sponsored"가 적용되며 Takeads, Admitad, AliExpress Portals 공식 제휴 네트워크를 이용합니다.'
            ]
          },
          {
            heading: '5. 콘텐츠 및 외부 링크 책임',
            paragraphs: ['최종 가격 및 쿠폰 조건은 각 판매자의 정책에 따르며, 법적 침해 통지 시 해당 링크를 즉시 제거합니다.']
          },
          {
            heading: '6. 저작권 및 상표',
            paragraphs: ['AliExpress, Temu 등 모든 제3자 상표는 각 소유자의 자산입니다.']
          },
          {
            heading: '7. 분쟁 해결',
            paragraphs: [`소비자 중재 위원회 절차에 참여하지 않습니다. 직접 문의: ${OP.email}. 업데이트: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    zh: {
      uiLabels: { updated: '最后更新：', email: '邮箱：', phone: '电话：' },
      privacy: {
        title: '隐私政策与 Cookie 合规声明',
        subtitle: `说明 ${OP.platformName}（${OP.website}）如何依据 GDPR 与 CCPA 处理技术日志、Cookie、联盟链接（Takeads、Admitad、AliExpress Portals）及用户权利。`,
        operatorCardTitle: '数据控制者与联系方式',
        crossLinkLabel: '查看 Impressum（法律声明）',
        sections: [
          {
            heading: '1. 数据控制者',
            paragraphs: [`负责处理 ${OP.platformName}（${OP.website}）技术与联系信息的数据控制者为 ${OP.name}。`],
            bullets: [`负责人：${OP.name}`, `地址：${FULL_ADDRESS}`, `电子邮箱：${OP.email}`, `电话：${OP.phone}`, `网站：${OP.website}`]
          },
          {
            heading: '2. 我们收集的信息与服务器日志',
            paragraphs: [
              `${OP.platformName} 为信息类优惠券导航平台，不提供用户注册账户，不直接销售商品，也不处理任何支付或银行卡信息。`,
              '访问页面时，托管服务商（Vercel Inc.）仅出于安全与内容分发目的自动处理临时技术日志（IP 地址、User-Agent、访问 URL 与时间戳）。'
            ],
            bullets: ['主动联系：若您发送电子邮件联系我们，我们仅将您的邮箱与内容用于回复您的咨询。']
          },
          {
            heading: '3. Cookie、联盟链接与合作网络',
            paragraphs: [
              '所有跳转优惠链接均带有 rel="noopener noreferrer sponsored" 属性，并接入官方联盟网络 Takeads、Admitad 与 AliExpress Portals（涵盖 AliExpress、Temu 等商户）。',
              '点击联盟链接时，联盟网络（如 Takeads、Admitad、AliExpress Portals）或目标商户可能会设置技术归因 Cookie，用于记录推荐来源，不会向您收取任何额外费用。您可随时在浏览器设置中屏蔽或删除 Cookie。'
            ]
          },
          {
            heading: '4. 处理的法律依据（GDPR 第 6 条）',
            paragraphs: ['我们依据合法利益（GDPR 第 6(1)(f) 条）保障网站安全与非侵入式联盟归因，并依据同意或沟通需求（第 6(1)(a)/(b) 条）处理您的邮件咨询。']
          },
          {
            heading: '5. 第三方链接与外部商户',
            paragraphs: ['离开 CuponesTech 后，适用目标商户网站自身的隐私与 Cookie 政策。']
          },
          {
            heading: '6. 数据保留与跨境传输',
            paragraphs: ['本站不保存访客个人档案数据库。服务器日志由托管商按安全周期自动轮换清除，邮件仅在解决咨询所需期间内保留。']
          },
          {
            heading: '7. 您的隐私权利（GDPR 与 CCPA）',
            paragraphs: ['您有权请求访问、更正、删除、限制处理、数据可携带、反对处理以及向监管机构投诉。'],
            bullets: [`我们不出售任何个人信息。如需免费行使上述权利，请联系 ${OP.email}。`]
          },
          {
            heading: '8. 政策更新与联系',
            paragraphs: [`最后更新日期：${OP.lastUpdated}。联系方式：${OP.email} · ${OP.phone}。`]
          }
        ]
      },
      impressum: {
        title: 'Impressum（法律声明）',
        subtitle: `依据德国《数字服务法》（§ 5 DDG）及国际透明度准则发布的 ${OP.platformName}（${OP.website}）运营者信息与联盟披露。`,
        operatorCardTitle: '运营者与法律负责人',
        crossLinkLabel: '查看隐私政策',
        sections: [
          {
            heading: '1. 依据 § 5 DDG 的运营者信息',
            paragraphs: [`本网站（${OP.website}）由以下独立运营者运营：`],
            bullets: [`运营者 / 法人代表：${OP.name}`, `平台名称：${OP.platformName}`, `街道地址：${OP.addressLine1}`, `城市 / 邮编 / 国家：${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. 联系方式',
            paragraphs: ['法律事务、合规审核与商务合作请联系：'],
            bullets: [`电子邮箱：${OP.email}`, `电话：${OP.phone}`, `网站：${OP.website}`]
          },
          {
            heading: '3. 内容编辑责任（§ 18 Abs. 2 MStV）',
            paragraphs: [`内容负责人：${OP.name}，${FULL_ADDRESS}。`]
          },
          {
            heading: '4. 服务范围与联盟披露',
            paragraphs: [
              `${OP.platformName} 为独立信息平台，非在线商城，不处理订单或收款。`,
              '所有外链均标注 rel="noopener noreferrer sponsored"，通过 Takeads、Admitad 和 AliExpress Portals 官方联盟网络合作，不会增加用户的任何购买成本。'
            ]
          },
          {
            heading: '5. 内容与外链责任',
            paragraphs: ['优惠规则与商品价格以对应商户页面为准。若收到合法侵权通知，我们将立即移除相关链接。']
          },
          {
            heading: '6. 版权与商标',
            paragraphs: ['AliExpress、Temu 等第三方商标归各自所有者所有，仅作说明性引用。']
          },
          {
            heading: '7. 争议解决',
            paragraphs: [`我们不参与消费者仲裁机构争议解决程序。直接联系：${OP.email}。更新日期：${OP.lastUpdated}。`]
          }
        ]
      }
    },

    ar: {
      uiLabels: { updated: 'آخر تحديث:', email: 'البريد الإلكتروني:', phone: 'الهاتف:' },
      privacy: {
        title: 'سياسة الخصوصية وملفات الارتباط',
        subtitle: `إشعار الخصوصية لمنصة ${OP.platformName} (${OP.website}) حول البيانات التقنية وملفات الارتباط وروابط التسويق بالعمولة (Takeads وAdmitad وAliExpress Portals) وحقوق GDPR وCCPA.`,
        operatorCardTitle: 'مسؤول البيانات ومعلومات الاتصال',
        crossLinkLabel: 'عرض الإشعار القانوني (Impressum)',
        sections: [
          {
            heading: '1. مراقب البيانات',
            paragraphs: [`الجهة المسؤولة عن معالجة البيانات التقنية وبيانات التواصل على ${OP.platformName} (${OP.website}) هي ${OP.name}.`],
            bullets: [`المسؤول: ${OP.name}`, `العنوان: ${FULL_ADDRESS}`, `البريد الإلكتروني: ${OP.email}`, `الهاتف: ${OP.phone}`, `الموقع: ${OP.website}`]
          },
          {
            heading: '2. المعلومات التي نجمعها وسجلات الخادم',
            paragraphs: [
              `${OP.platformName} دليل معلوماتي للكوبونات والعروض. لا نوفر حسابات مستخدمين ولا نبيع منتجات مباشرة ولا نعالج أي مدفوعات.`,
              'يعالج مزود الاستضافة (Vercel Inc.) سجلات تقنية مؤقتة (عنوان IP، متصفح المستخدم، الرابط، التوقيت) لضمان الأمان وتشغيل الخدمة فقط.'
            ],
            bullets: ['المراسلات الطوعية: عند مراسلتنا عبر البريد، نستخدم رسالتك للرد على استفسارك فقط.']
          },
          {
            heading: '3. ملفات الارتباط وشبكات التسويق بالعمولة',
            paragraphs: [
              'تستخدم الروابط الخارجية السمة rel="noopener noreferrer sponsored" وترتبط بشبكات التسويق الرسمية Takeads وAdmitad وAliExpress Portals (لمتاجر مثل AliExpress وTemu).',
              'عند النقر على رابط تابع، قد تضع الشبكة أو المتجر ملف ارتباط تقني لإسناد العمولة دون أي تكلفة إضافية عليك، ويمكنك تعطيل ملفات الارتباط من إعدادات متصفحك.'
            ]
          },
          {
            heading: '4. الأساس القانوني للمعالجة (المادة 6 GDPR)',
            paragraphs: ['نستند إلى المصلحة المشروعة (المادة 6(1)(f)) لأمن الموقع والإسناد غير التطفلي، والموافقة أو التواصل (المادة 6(1)(a) و(b)) عند مراسلتنا.']
          },
          {
            heading: '5. روابط الأطراف الثالثة',
            paragraphs: ['تخضع مواقع المتاجر الخارجية لسياسات الخصوصية الخاصة بها فور مغادرتك CuponesTech.']
          },
          {
            heading: '6. الاحتفاظ بالبيانات ونقلها دولياً',
            paragraphs: ['لا نحتفظ بقواعد بيانات لملفات الزوار، وتُحذف السجلات التقنية تلقائياً لدى مزود الاستضافة.']
          },
          {
            heading: '7. حقوق الخصوصية الخاصة بك (GDPR وCCPA)',
            paragraphs: ['يحق لك طلب الوصول إلى بياناتك أو تصحيحها أو حذفها أو تقييد معالجتها أو نقلها أو الاعتراض أو تقديم شكوى للجهة الرقابية.'],
            bullets: [`نحن لا نبيع البيانات الشخصية. لممارسة حقوقك مجاناً راسل: ${OP.email}.`]
          },
          {
            heading: '8. التحديثات والتواصل',
            paragraphs: [`آخر تحديث: ${OP.lastUpdated}. للتواصل: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (الإشعار القانوني)',
        subtitle: `بيانات الناشر القانونية ومعلومات التواصل والإفصاح عن التسويق بالعمولة وفق § 5 DDG لمنصة ${OP.platformName}.`,
        operatorCardTitle: 'المشغّل والمسؤول القانوني',
        crossLinkLabel: 'عرض سياسة الخصوصية',
        sections: [
          {
            heading: '1. المعلومات القانونية وفق § 5 DDG',
            paragraphs: [`يُدار هذا الموقع (${OP.website}) بشكل مستقل كدليل تحريري للكوبونات من قِبل:`],
            bullets: [`المشغّل: ${OP.name}`, `المنصة: ${OP.platformName}`, `العنوان: ${OP.addressLine1}`, `المدينة / الرمز البريدي / الدولة: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. معلومات الاتصال',
            paragraphs: ['للاستفسارات القانونية ومراجعات الامتثال والشراكات:'],
            bullets: [`البريد الإلكتروني: ${OP.email}`, `الهاتف: ${OP.phone}`, `الموقع: ${OP.website}`]
          },
          {
            heading: '3. المسؤولية التحريرية (§ 18 Abs. 2 MStV)',
            paragraphs: [`المسؤول عن المحتوى التحريري: ${OP.name}، ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. نطاق الخدمة والإفصاح عن العمولة',
            paragraphs: [
              `${OP.platformName} ليست متجراً إلكترونياً ولا تعالج طلبات الشراء أو المدفوعات.`,
              'تحمل الروابط التجارية السمة rel="noopener noreferrer sponsored" وتعمل عبر شبكات Takeads وAdmitad وAliExpress Portals دون أي تكلفة إضافية على المستخدم.'
            ]
          },
          {
            heading: '5. المسؤولية عن المحتوى والروابط الخارجية',
            paragraphs: ['الأسعار وشروط الكوبونات تخضع للمتاجر المعنية. سنزيل أي رابط مخالف فور إشعارنا.']
          },
          {
            heading: '6. حقوق النشر والعلامات التجارية',
            paragraphs: ['جميع العلامات التجارية المذكورة (مثل AliExpress وTemu) مملوكة لأصحابها.']
          },
          {
            heading: '7. تسوية النزاعات',
            paragraphs: [`لا نشارك في إجراءات التحكيم الاستهلاكي. التواصل المباشر: ${OP.email}. آخر تحديث: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    he: {
      uiLabels: { updated: 'עודכן לאחרונה:', email: 'דוא״ל:', phone: 'טלפון:' },
      privacy: {
        title: 'מדיניות פרטיות ועוגיות',
        subtitle: `הודעת פרטיות של ${OP.platformName} (${OP.website}) בנושא יומני שרת, עוגיות, קישורי שותפים (Takeads, Admitad, AliExpress Portals) וזכויות לפי GDPR ו-CCPA.`,
        operatorCardTitle: 'בעל השליטה במידע ויצירת קשר',
        crossLinkLabel: 'צפייה ב-Impressum (הודעה משפטית)',
        sections: [
          {
            heading: '1. בעל השליטה בנתונים',
            paragraphs: [`בעל השליטה האחראי על המידע הטכני ופרטי הקשר באתר ${OP.platformName} (${OP.website}) הוא ${OP.name}.`],
            bullets: [`אחראי: ${OP.name}`, `כתובת: ${FULL_ADDRESS}`, `דוא״ל: ${OP.email}`, `טלפון: ${OP.phone}`, `אתר: ${OP.website}`]
          },
          {
            heading: '2. המידע שאנו אוספים ויומני שרת',
            paragraphs: [
              `${OP.platformName} הוא אינדקס קופונים ומבצעים בלבד. איננו מפעילים חשבונות משתמש, איננו מוכרים מוצרים ישירות ואיננו מעבדים תשלומים.`,
              'ספק האחסון (Vercel Inc.) מעבד יומנים טכניים זמניים (IP, User-Agent, כתובת URL, חותמת זמן) לצורכי אבטחה ותפעול בלבד.'
            ],
            bullets: ['פניות יזומות: פנייה בדוא״ל תשמש אך ורק למענה לבקשתך.']
          },
          {
            heading: '3. עוגיות ורשתות שותפים',
            paragraphs: [
              'קישורים יוצאים מסומנים בתג rel="noopener noreferrer sponsored" ומקושרים לרשתות רשמיות כגון Takeads, Admitad ו-AliExpress Portals (כולל AliExpress ו-Temu).',
              'בעת לחיצה על קישור שותפים, הרשת או החנות עשויה להציב עוגיית שיוך טכנית ללא עלות נוספת עבורך. ניתן לחסום עוגיות דרך הגדרות הדפדפן.'
            ]
          },
          {
            heading: '4. בסיס חוקי לעיבוד (GDPR סעיף 6)',
            paragraphs: ['העיבוד מתבסס על אינטרס לגיטימי (סעיף 6(1)(f)) לאבטחת האתר ושיוך שותפים תקין, ועל הסכמה/תקשורת בפניות דוא״ל.']
          },
          {
            heading: '5. קישורים לאתרי צד שלישי',
            paragraphs: ['באתרי החנויות החיצוניות חלות מדיניות הפרטיות והעוגיות של אותן חנויות בלבד.']
          },
          {
            heading: '6. שמירת מידע והעברות בינלאומיות',
            paragraphs: ['איננו מנהלים מאגר פרופילי גולשים; יומני השרת נמחקים אוטומטית על ידי ספק האחסון.']
          },
          {
            heading: '7. זכויות הפרטיות שלך (GDPR ו-CCPA)',
            paragraphs: ['עומדות לך זכויות עיון, תיקון, מחיקה, הגבלת עיבוד, ניידות נתונים, התנגדות ופנייה לרשות המפקחת.'],
            bullets: [`איננו מוכרים מידע אישי. למימוש זכויות ללא עלות פנה אל ${OP.email}.`]
          },
          {
            heading: '8. עדכונים ויצירת קשר',
            paragraphs: [`עודכן לאחרונה: ${OP.lastUpdated}. קשר: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (הודעה משפטית)',
        subtitle: `פרטי מפרסם, יצירת קשר וגילוי נאות לפי § 5 DDG עבור ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'מפעיל ובעלים משפטי',
        crossLinkLabel: 'צפייה במדיניות הפרטיות',
        sections: [
          {
            heading: '1. מידע לפי § 5 DDG',
            paragraphs: [`אתר זה (${OP.website}) מופעל עצמאית כמדריך קופונים על ידי:`],
            bullets: [`מפעיל: ${OP.name}`, `פלטפורמה: ${OP.platformName}`, `כתובת: ${OP.addressLine1}`, `עיר / מיקוד / מדינה: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. פרטי התקשרות',
            paragraphs: ['לפניות משפטיות, ביקורת תאימות ושיתופי פעולה:'],
            bullets: [`דוא״ל: ${OP.email}`, `טלפון: ${OP.phone}`, `אתר: ${OP.website}`]
          },
          {
            heading: '3. אחריות עריכה (§ 18 Abs. 2 MStV)',
            paragraphs: [`אחראי לתוכן: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. היקף השירות וגילוי שותפים',
            paragraphs: [
              `${OP.platformName} אינה חנות מקוונת ואינה מעבדת הזמנות או תשלומים.`,
              'כל הקישורים המסחריים מסומנים ב-rel="noopener noreferrer sponsored" ופועלים דרך Takeads, Admitad ו-AliExpress Portals ללא עלות נוספת למשתמש.'
            ]
          },
          {
            heading: '5. אחריות לתוכן ולקישורים חיצוניים',
            paragraphs: ['מחירים ותנאי קופון נקבעים על ידי החנויות. קישור מפר יוסר מיידית עם קבלת הודעה.']
          },
          {
            heading: '6. זכויות יוצרים וסימני מסחר',
            paragraphs: ['שמות החנויות והמותגים (AliExpress, Temu וכו׳) שייכים לבעליהם החוקיים.']
          },
          {
            heading: '7. יישוב מחלוקות',
            paragraphs: [`איננו משתתפים בהליכי בוררות צרכנית. יצירת קשר: ${OP.email}. עדכון: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    tr: {
      uiLabels: { updated: 'Son güncelleme:', email: 'E-posta:', phone: 'Tel:' },
      privacy: {
        title: 'Gizlilik Politikası ve Çerez Uyumu',
        subtitle: `${OP.platformName} (${OP.website}) için teknik veriler, çerezler, Takeads / Admitad / AliExpress Portals bağlantıları ve GDPR/CCPA hakları hakkında bilgilendirme.`,
        operatorCardTitle: 'Veri Sorumlusu ve İletişim',
        crossLinkLabel: 'Impressum (Yasal Bildirim) Görüntüle',
        sections: [
          {
            heading: '1. Veri Sorumlusu',
            paragraphs: [`${OP.platformName} (${OP.website}) üzerindeki teknik ve iletişim verilerinden sorumlu veri sorumlusu ${OP.name}'dir.`],
            bullets: [`Sorumlu Kişi: ${OP.name}`, `Adres: ${FULL_ADDRESS}`, `E-posta: ${OP.email}`, `Telefon: ${OP.phone}`, `Web sitesi: ${OP.website}`]
          },
          {
            heading: '2. Toplanan Bilgiler ve Sunucu Günlükleri',
            paragraphs: [
              `${OP.platformName} yalnızca bilgilendirici bir kupon ve fırsat rehberidir; kullanıcı hesabı açmaz, doğrudan ürün satmaz ve ödeme işlemi gerçekleştirmez.`,
              'Barındırma sağlayıcımız (Vercel Inc.) güvenlik ve erişilebilirlik için yalnızca geçici teknik günlükleri (IP, User-Agent, URL, zaman damgası) işler.'
            ],
            bullets: ['Gönüllü iletişim: Bize e-posta gönderdiğinizde bilgileriniz yalnızca talebinizi yanıtlamak için kullanılır.']
          },
          {
            heading: '3. Çerezler ve Satış Ortaklığı Ağları',
            paragraphs: [
              'Giden kupon bağlantıları rel="noopener noreferrer sponsored" niteliğini taşır ve Takeads, Admitad ile AliExpress Portals (AliExpress ve Temu dahil) üzerinden resmi ortaklık programlarına yönlendirir.',
              'Bir ortaklık bağlantısına tıkladığınızda ağ veya mağaza, size ek maliyet yansıtmadan komisyon ataması için teknik bir çerez yerleştirebilir; tarayıcınızdan çerezleri yönetebilirsiniz.'
            ]
          },
          {
            heading: '4. İşlemenin Hukuki Dayanağı (GDPR Madde 6)',
            paragraphs: ['Site güvenliği ve müdahalesiz yönlendirme atfı için meşru menfaat (Madde 6(1)(f)), e-posta başvuruları için ise açık rıza/iletişim (Madde 6(1)(a),(b)) esas alınır.']
          },
          {
            heading: '5. Üçüncü Taraf Bağlantıları',
            paragraphs: ['Harici mağaza sitelerine geçtiğinizde ilgili satıcının kendi gizlilik ve çerez politikaları geçerlidir.']
          },
          {
            heading: '6. Veri Saklama ve Uluslararası Aktarım',
            paragraphs: ['Ziyaretçi profili veritabanı tutmuyoruz; teknik günlükler barındırma sağlayıcısı tarafından otomatik olarak silinir.']
          },
          {
            heading: '7. Gizlilik Haklarınız (GDPR ve CCPA)',
            paragraphs: ['Erişim, düzeltme, silme, işlemeyi kısıtlama, veri taşınabilirliği, itiraz ve denetim makamına şikâyet haklarına sahipsiniz.'],
            bullets: [`Kişisel verileri satmıyoruz. Haklarınızı ücretsiz kullanmak için ${OP.email} adresine yazın.`]
          },
          {
            heading: '8. Güncellemeler ve İletişim',
            paragraphs: [`Son güncelleme: ${OP.lastUpdated}. İletişim: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Yasal Bildirim)',
        subtitle: `${OP.platformName} (${OP.website}) için § 5 DDG uyarınca yayıncı kimliği, iletişim bilgileri ve satış ortaklığı açıklaması.`,
        operatorCardTitle: 'Yayıncı ve Yasal İşletmeci',
        crossLinkLabel: 'Gizlilik Politikasını Görüntüle',
        sections: [
          {
            heading: '1. § 5 DDG Uyarınca Bilgiler',
            paragraphs: [`Bu web sitesi (${OP.website}) bağımsız bir kupon dizini olarak aşağıda belirtilen kişi tarafından işletilmektedir:`],
            bullets: [`İşletmeci: ${OP.name}`, `Platform: ${OP.platformName}`, `Adres: ${OP.addressLine1}`, `Şehir / Posta Kodu / Ülke: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. İletişim Bilgileri',
            paragraphs: ['Yasal talepler, uyumluluk incelemeleri ve iş ortaklıkları için:'],
            bullets: [`E-posta: ${OP.email}`, `Telefon: ${OP.phone}`, `Web sitesi: ${OP.website}`]
          },
          {
            heading: '3. Editoryal Sorumluluk (§ 18 Abs. 2 MStV)',
            paragraphs: [`İçerik sorumlusu: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Hizmet Kapsamı ve Ortaklık Bildirimi',
            paragraphs: [
              `${OP.platformName} bir çevrimiçi mağaza değildir; sipariş veya ödeme almaz.`,
              'Ticari bağlantılar rel="noopener noreferrer sponsored" ile işaretlidir ve Takeads, Admitad ile AliExpress Portals ağları üzerinden çalışır.'
            ]
          },
          {
            heading: '5. İçerik ve Harici Bağlantı Sorumluluğu',
            paragraphs: ['Fiyatlar ve kupon koşulları ilgili mağazaya bağlıdır; hukuka aykırılık bildirildiğinde bağlantı derhal kaldırılır.']
          },
          {
            heading: '6. Telif Hakkı ve Ticari Markalar',
            paragraphs: ['AliExpress, Temu ve diğer marka adları ilgili hak sahiplerine aittir.']
          },
          {
            heading: '7. Uyuşmazlık Çözümü',
            paragraphs: [`Tüketici tahkim kurulları önündeki uyuşmazlık çözüm süreçlerine katılmıyoruz. İletişim: ${OP.email}. Güncelleme: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    sv: {
      uiLabels: { updated: 'Uppdaterad:', email: 'E-post:', phone: 'Tel:' },
      privacy: {
        title: 'Integritetspolicy & Cookie-efterlevnad',
        subtitle: `Information om hur ${OP.platformName} (${OP.website}) hanterar tekniska loggar, cookies, affiliatelänkar (Takeads, Admitad, AliExpress Portals) och rättigheter enligt GDPR/CCPA.`,
        operatorCardTitle: 'Personuppgiftsansvarig & Kontakt',
        crossLinkLabel: 'Visa Impressum (Juridisk information)',
        sections: [
          {
            heading: '1. Personuppgiftsansvarig',
            paragraphs: [`Ansvarig för behandling av tekniska uppgifter och kontaktuppgifter på ${OP.platformName} (${OP.website}) är ${OP.name}.`],
            bullets: [`Ansvarig: ${OP.name}`, `Adress: ${FULL_ADDRESS}`, `E-post: ${OP.email}`, `Telefon: ${OP.phone}`, `Webbplats: ${OP.website}`]
          },
          {
            heading: '2. Insamlad information & Serverloggar',
            paragraphs: [
              `${OP.platformName} är en informationsportal för rabattkoder. Vi erbjuder inga användarkonton, säljer inga varor direkt och hanterar inga betalningar.`,
              'Vår webbhost (Vercel Inc.) behandlar tillfälliga serverloggar (IP-adress, User-Agent, URL, tidsstämpel) enbart för säkerhet och leverans.'
            ],
            bullets: ['Frivillig e-postkontakt: används endast för att besvara ditt ärende.']
          },
          {
            heading: '3. Cookies & Affiliatenätverk',
            paragraphs: [
              'Utgående länkar använder attributet rel="noopener noreferrer sponsored" och kopplar till officiella affiliatenätverk som Takeads, Admitad och AliExpress Portals (inklusive AliExpress och Temu).',
              'När du klickar på en länk kan nätverket eller butiken sätta en teknisk cookie för provisionsspårning utan extra kostnad för dig. Du kan blockera cookies i webbläsaren.'
            ]
          },
          {
            heading: '4. Rättslig grund (GDPR art. 6)',
            paragraphs: ['Behandlingen baseras på berättigat intresse (art. 6.1 f GDPR) för driftsäkerhet och icke-påträngande affiliate-spårning samt samtycke/kontakt (art. 6.1 a/b) vid e-post.']
          },
          {
            heading: '5. Tredjepartslänkar',
            paragraphs: ['När du lämnar CuponesTech gäller respektive butiks egna integritets- och cookievillkor.']
          },
          {
            heading: '6. Lagring & Internationell överföring',
            paragraphs: ['Vi för ingen besökardatabas. Serverloggar roteras automatiskt av hostingleverantören.']
          },
          {
            heading: '7. Dina rättigheter (GDPR & CCPA)',
            paragraphs: ['Du har rätt till tillgång, rättelse, radering, begränsning, dataportabilitet, invändning och klagomål till tillsynsmyndighet.'],
            bullets: [`Vi säljer aldrig personuppgifter. Kontakta ${OP.email} kostnadsfritt.`]
          },
          {
            heading: '8. Uppdateringar & Kontakt',
            paragraphs: [`Senast uppdaterad: ${OP.lastUpdated}. Kontakt: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Juridisk information)',
        subtitle: `Uppgifter enligt § 5 DDG och internationell transparensstandard för ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'Utgivare & Juridisk operatör',
        crossLinkLabel: 'Visa Integritetspolicy',
        sections: [
          {
            heading: '1. Uppgifter enligt § 5 DDG',
            paragraphs: [`Denna webbplats (${OP.website}) drivs självständigt som rabattkodskatalog av:`],
            bullets: [`Operatör: ${OP.name}`, `Plattform: ${OP.platformName}`, `Adress: ${OP.addressLine1}`, `Stad / Postnummer / Land: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. Kontaktuppgifter',
            paragraphs: ['För juridiska förfrågningar, granskningar och partnerskap:'],
            bullets: [`E-post: ${OP.email}`, `Telefon: ${OP.phone}`, `Webbplats: ${OP.website}`]
          },
          {
            heading: '3. Redaktionellt ansvar (§ 18 Abs. 2 MStV)',
            paragraphs: [`Innehållsansvarig: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Tjänstens omfattning & Affiliate-information',
            paragraphs: [
              `${OP.platformName} är ingen nätbutik och behandlar inga köp eller betalningar.`,
              'Kommersiella länkar använder rel="noopener noreferrer sponsored" via Takeads, Admitad och AliExpress Portals utan extra kostnad för användaren.'
            ]
          },
          {
            heading: '5. Ansvar för innehåll & externa länkar',
            paragraphs: ['Priser och villkor styrs av respektive handlare. Vid anmälan om lagbrott tas berörd länk bort omgående.']
          },
          {
            heading: '6. Upphovsrätt & Varumärken',
            paragraphs: ['Nämnda varumärken (AliExpress, Temu m.fl.) tillhör sina respektive ägare.']
          },
          {
            heading: '7. Tvistlösning',
            paragraphs: [`Vi deltar inte i tvistlösningsförfaranden inför konsumentnämnd. Kontakt: ${OP.email}. Uppdaterad: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    no: {
      uiLabels: { updated: 'Oppdatert:', email: 'E-post:', phone: 'Tlf:' },
      privacy: {
        title: 'Personvernerklæring og informasjonskapsler',
        subtitle: `Personverninformasjon for ${OP.platformName} (${OP.website}) om tekniske logger, cookies, tilknyttede lenker (Takeads, Admitad, AliExpress Portals) og rettigheter etter GDPR/CCPA.`,
        operatorCardTitle: 'Behandlingsansvarlig og kontakt',
        crossLinkLabel: 'Vis Impressum (Juridisk informasjon)',
        sections: [
          {
            heading: '1. Behandlingsansvarlig',
            paragraphs: [`Ansvarlig for behandling av tekniske data og kontaktdata på ${OP.platformName} (${OP.website}) er ${OP.name}.`],
            bullets: [`Ansvarlig: ${OP.name}`, `Adresse: ${FULL_ADDRESS}`, `E-post: ${OP.email}`, `Telefon: ${OP.phone}`, `Nettsted: ${OP.website}`]
          },
          {
            heading: '2. Informasjon som samles inn og serverlogger',
            paragraphs: [
              `${OP.platformName} er en informasjonstjeneste for rabattkoder uten brukerkontoer, direktesalg eller betalingsbehandling.`,
              'Vår vertsleverandør (Vercel Inc.) behandler midlertidige serverlogger (IP, User-Agent, URL, tidsstempel) utelukkende for sikkerhet og drift.'
            ],
            bullets: ['Frivillige henvendelser via e-post brukes kun til å svare deg.']
          },
          {
            heading: '3. Informasjonskapsler og tilknyttede nettverk',
            paragraphs: [
              'Utgående lenker benytter rel="noopener noreferrer sponsored" og kobler til offisielle nettverk som Takeads, Admitad og AliExpress Portals (inkludert AliExpress og Temu).',
              'Ved klikk kan nettverket eller butikken sette en teknisk cookie for provisjonssporing uten ekstra kostnad for deg. Cookies kan blokkeres i nettleseren.'
            ]
          },
          {
            heading: '4. Rettslig grunnlag (GDPR art. 6)',
            paragraphs: ['Behandlingen bygger på berettiget interesse (art. 6(1)(f)) for sikkerhet og korrekt sporing, samt samtykke/henvendelse ved e-post.']
          },
          {
            heading: '5. Eksterne lenker og tredjeparter',
            paragraphs: ['Eksterne nettbutikker følger egne retningslinjer for personvern og informasjonskapsler.']
          },
          {
            heading: '6. Lagringstid og overføring',
            paragraphs: ['Vi lagrer ingen besøksprofiler. Serverlogger roteres automatisk av vertsleverandøren.']
          },
          {
            heading: '7. Dine personvernrettigheter (GDPR og CCPA)',
            paragraphs: ['Du har rett til innsyn, retting, sletting, begrensning, dataportabilitet, protest og klage til tilsynsmyndighet.'],
            bullets: [`Vi selger ikke personopplysninger. Kontakt ${OP.email} kostnadsfritt.`]
          },
          {
            heading: '8. Oppdateringer og kontakt',
            paragraphs: [`Sist oppdatert: ${OP.lastUpdated}. Kontakt: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Juridisk informasjon)',
        subtitle: `Lovpålagte utgiveropplysninger i henhold til § 5 DDG for ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'Utgiver og juridisk ansvarlig',
        crossLinkLabel: 'Vis Personvernerklæring',
        sections: [
          {
            heading: '1. Opplysninger i henhold til § 5 DDG',
            paragraphs: [`Dette nettstedet (${OP.website}) drives uavhengig av:`],
            bullets: [`Operatør: ${OP.name}`, `Plattform: ${OP.platformName}`, `Adresse: ${OP.addressLine1}`, `By / Postnummer / Land: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. Kontaktinformasjon',
            paragraphs: ['For juridiske henvendelser, samsvarskontroll og partnerskap:'],
            bullets: [`E-post: ${OP.email}`, `Telefon: ${OP.phone}`, `Nettsted: ${OP.website}`]
          },
          {
            heading: '3. Redaksjonelt ansvar (§ 18 Abs. 2 MStV)',
            paragraphs: [`Ansvarlig for innhold: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Tjenestens omfang og affiliate-erklæring',
            paragraphs: [
              `${OP.platformName} er ingen nettbutikk og behandler ikke bestillinger eller betalinger.`,
              'Kommersielle lenker er merket rel="noopener noreferrer sponsored" via Takeads, Admitad og AliExpress Portals uten ekstra kostnad for brukeren.'
            ]
          },
          {
            heading: '5. Ansvar for innhold og eksterne lenker',
            paragraphs: ['Priser og vilkår bestemmes av de enkelte butikkene. Ved varsel om lovbrudd fjernes lenken umiddelbart.']
          },
          {
            heading: '6. Opphavsrett og varemerker',
            paragraphs: ['Tredjeparts varemerker (AliExpress, Temu m.fl.) tilhører sine respektive eiere.']
          },
          {
            heading: '7. Tvisteløsning',
            paragraphs: [`Vi deltar ikke i tvisteløsning for forbrukerklagenemnd. Kontakt: ${OP.email}. Oppdatert: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    da: {
      uiLabels: { updated: 'Opdateret:', email: 'E-mail:', phone: 'Tlf.:' },
      privacy: {
        title: 'Privatlivspolitik & Cookie-overholdelse',
        subtitle: `Oplysning om hvordan ${OP.platformName} (${OP.website}) håndterer tekniske logs, cookies, affiliatelinks (Takeads, Admitad, AliExpress Portals) og rettigheder efter GDPR/CCPA.`,
        operatorCardTitle: 'Dataansvarlig & Kontakt',
        crossLinkLabel: 'Vis Impressum (Juridisk meddelelse)',
        sections: [
          {
            heading: '1. Dataansvarlig',
            paragraphs: [`Dataansvarlig for tekniske og kontaktoplysninger på ${OP.platformName} (${OP.website}) er ${OP.name}.`],
            bullets: [`Ansvarlig: ${OP.name}`, `Adresse: ${FULL_ADDRESS}`, `E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Website: ${OP.website}`]
          },
          {
            heading: '2. Indsamlede oplysninger & Serverlogs',
            paragraphs: [
              `${OP.platformName} er en uafhængig rabatkodeoversigt uden brugerkonti, direkte salg eller betalingshåndtering.`,
              'Vores hostingudbyder (Vercel Inc.) behandler midlertidige serverlogs (IP-adresse, User-Agent, URL, tidsstempel) alene til sikkerhed og drift.'
            ],
            bullets: ['Frivillig kontakt pr. e-mail bruges udelukkende til at besvare din henvendelse.']
          },
          {
            heading: '3. Cookies & Partnernetværk',
            paragraphs: [
              'Udgående links anvender rel="noopener noreferrer sponsored" og forbinder til officielle netværk som Takeads, Admitad og AliExpress Portals (herunder AliExpress og Temu).',
              'Ved klik kan netværket eller forhandleren sætte en teknisk cookie til kommissionssporing uden meromkostning for dig. Du kan blokere cookies i browseren.'
            ]
          },
          {
            heading: '4. Retsgrundlag (GDPR art. 6)',
            paragraphs: ['Behandlingen sker på baggrund af legitim interesse (art. 6(1)(f)) i sikker drift og korrekt henvisning samt samtykke/dialog ved e-mail.']
          },
          {
            heading: '5. Eksterne links & Forhandlere',
            paragraphs: ['Eksterne butikker er underlagt deres egne privatlivs- og cookiepolitikker.']
          },
          {
            heading: '6. Opbevaring & Internationale overførsler',
            paragraphs: ['Vi opbevarer ingen besøgsdatabaser. Serverlogs roteres automatisk af hostingudbyderen.']
          },
          {
            heading: '7. Dine rettigheder (GDPR & CCPA)',
            paragraphs: ['Du har ret til indsigt, berigtigelse, sletning, begrænsning, dataportabilitet, indsigelse og klage til tilsynsmyndighed.'],
            bullets: [`Vi sælger ikke personoplysninger. Kontakt ${OP.email} gratis.`]
          },
          {
            heading: '8. Opdateringer & Kontakt',
            paragraphs: [`Sidst opdateret: ${OP.lastUpdated}. Kontakt: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Juridisk meddelelse)',
        subtitle: `Lovpligtige udgiveroplysninger i henhold til § 5 DDG for ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'Udgiver & Juridisk ansvarlig',
        crossLinkLabel: 'Vis Privatlivspolitik',
        sections: [
          {
            heading: '1. Oplysninger i henhold til § 5 DDG',
            paragraphs: [`Denne hjemmeside (${OP.website}) drives uafhængigt af:`],
            bullets: [`Operatør: ${OP.name}`, `Platform: ${OP.platformName}`, `Adresse: ${OP.addressLine1}`, `By / Postnummer / Land: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. Kontaktoplysninger',
            paragraphs: ['Til juridiske henvendelser, compliance-kontrol og partnerskaber:'],
            bullets: [`E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Website: ${OP.website}`]
          },
          {
            heading: '3. Redaktionelt ansvar (§ 18 Abs. 2 MStV)',
            paragraphs: [`Ansvarlig for indhold: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Tjenestens omfang & Affiliate-erklæring',
            paragraphs: [
              `${OP.platformName} er ikke en webshop og behandler ikke ordrer eller betalinger.`,
              'Kommercielle links er mærket rel="noopener noreferrer sponsored" via Takeads, Admitad og AliExpress Portals uden ekstra omkostninger for brugeren.'
            ]
          },
          {
            heading: '5. Ansvar for indhold & eksterne links',
            paragraphs: ['Priser og kuponvilkår fastsættes af de enkelte butikker. Ved meddelelse om lovovertrædelse fjernes linket straks.']
          },
          {
            heading: '6. Ophavsret & Varemærker',
            paragraphs: ['Tredjepartsvaremærker (AliExpress, Temu m.fl.) tilhører deres respektive ejere.']
          },
          {
            heading: '7. Tvistbilæggelse',
            paragraphs: [`Vi deltager ikke i tvistbilæggelse ved forbrugerklagenævn. Kontakt: ${OP.email}. Opdateret: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    fi: {
      uiLabels: { updated: 'Päivitetty:', email: 'Sähköposti:', phone: 'Puh:' },
      privacy: {
        title: 'Tietosuojaseloste ja evästekäytäntö',
        subtitle: `Tietosuojailmoitus palvelulle ${OP.platformName} (${OP.website}): tekniset lokit, evästeet, kumppanuuslinkit (Takeads, Admitad, AliExpress Portals) ja GDPR/CCPA-oikeudet.`,
        operatorCardTitle: 'Rekisterinpitäjä ja yhteystiedot',
        crossLinkLabel: 'Näytä Impressum (Oikeudelliset tiedot)',
        sections: [
          {
            heading: '1. Rekisterinpitäjä',
            paragraphs: [`Teknisten ja yhteystietojen käsittelystä palvelussa ${OP.platformName} (${OP.website}) vastaa ${OP.name}.`],
            bullets: [`Vastuuhenkilö: ${OP.name}`, `Osoite: ${FULL_ADDRESS}`, `Sähköposti: ${OP.email}`, `Puhelin: ${OP.phone}`, `Verkkosivusto: ${OP.website}`]
          },
          {
            heading: '2. Kerättävät tiedot ja palvelinlokit',
            paragraphs: [
              `${OP.platformName} on alennuskoodihakemisto ilman käyttäjätilejä, suoramyyntiä tai maksunkäsittelyä.`,
              'Palveluntarjoajamme (Vercel Inc.) käsittelee väliaikaisia palvelinlokeja (IP, User-Agent, URL, aikaleima) ainoastaan tietoturvan ja toimivuuden varmistamiseksi.'
            ],
            bullets: ['Vapaaehtoiset sähköpostiyhteydenotot käsitellään vain kyselyyn vastaamiseksi.']
          },
          {
            heading: '3. Evästeet ja kumppanuusverkostot',
            paragraphs: [
              'Ulkopuoliset linkit käyttävät rel="noopener noreferrer sponsored" -attribuuttia ja yhdistävät virallisiin verkostoihin kuten Takeads, Admitad ja AliExpress Portals (mm. AliExpress ja Temu).',
              'Linkin klikkaus voi asettaa teknisen seurantaevästeen komission kohdentamiseksi ilman lisäkuluja sinulle. Voit estää evästeet selaimen asetuksista.'
            ]
          },
          {
            heading: '4. Käsittelyn oikeusperuste (GDPR 6 artikla)',
            paragraphs: ['Käsittely perustuu oikeutettuun etuun (6(1)(f) art.) tietoturvan ja asiallisen kumppanuusseurannan toteuttamiseksi sekä suostumukseen/yhteydenottoon sähköpostitse.']
          },
          {
            heading: '5. Kolmannen osapuolen linkit',
            paragraphs: ['Ulkoisilla kauppasivustoilla sovelletaan kunkin kauppiaan omaa tietosuoja- ja evästekäytäntöä.']
          },
          {
            heading: '6. Tietojen säilytys ja siirrot',
            paragraphs: ['Emme ylläpidä kävijäprofiilitietokantaa. Palvelinlokit kiertävät ja poistuvat automaattisesti hosting-palvelussa.']
          },
          {
            heading: '7. Oikeutesi (GDPR ja CCPA)',
            paragraphs: ['Sinulla on oikeus tarkastaa, oikaista, poistaa, rajoittaa, siirtää tietoja, vastustaa käsittelyä sekä tehdä valitus valvontaviranomaiselle.'],
            bullets: [`Emme myy henkilötietoja. Ota maksutta yhteyttä osoitteeseen ${OP.email}.`]
          },
          {
            heading: '8. Päivitykset ja yhteystiedot',
            paragraphs: [`Päivitetty: ${OP.lastUpdated}. Yhteystiedot: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Oikeudelliset tiedot)',
        subtitle: `§ 5 DDG -säädöksen mukaiset julkaisijatiedot ja kumppanuusilmoitus palvelulle ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'Julkaisija ja oikeudellinen ylläpitäjä',
        crossLinkLabel: 'Näytä Tietosuojaseloste',
        sections: [
          {
            heading: '1. § 5 DDG:n mukaiset tiedot',
            paragraphs: [`Tätä verkkosivustoa (${OP.website}) ylläpitää itsenäisesti:`],
            bullets: [`Ylläpitäjä: ${OP.name}`, `Palvelu: ${OP.platformName}`, `Osoite: ${OP.addressLine1}`, `Kaupunki / Postinumero / Maa: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. Yhteystiedot',
            paragraphs: ['Oikeudelliset tiedustelut, vaatimustenmukaisuus ja kumppanuudet:'],
            bullets: [`Sähköposti: ${OP.email}`, `Puhelin: ${OP.phone}`, `Verkkosivusto: ${OP.website}`]
          },
          {
            heading: '3. Toimituksellinen vastuu (§ 18 Abs. 2 MStV)',
            paragraphs: [`Sisällöstä vastaava: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Palvelun laajuus ja kumppanuusilmoitus',
            paragraphs: [
              `${OP.platformName} ei ole verkkokauppa eikä käsittele tilauksia tai maksuja.`,
              'Kaupalliset linkit on merkitty rel="noopener noreferrer sponsored" -attribuutilla verkostojen Takeads, Admitad ja AliExpress Portals kautta ilman lisäkuluja käyttäjälle.'
            ]
          },
          {
            heading: '5. Vastuu sisällöstä ja ulkoisista linkeistä',
            paragraphs: ['Hinnat ja koodien ehdot ovat kauppiaiden vastuulla. Lainvastaiset linkit poistetaan viipymättä ilmoituksen jälkeen.']
          },
          {
            heading: '6. Tekijänoikeudet ja tavaramerkit',
            paragraphs: ['Kolmansien osapuolten tavaramerkit (AliExpress, Temu ym.) kuuluvat omistajilleen.']
          },
          {
            heading: '7. Riidanratkaisu',
            paragraphs: [`Emme osallistu kuluttajariitalautakunnan menettelyihin. Yhteys: ${OP.email}. Päivitetty: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    el: {
      uiLabels: { updated: 'Ενημέρωση:', email: 'Email:', phone: 'Τηλ.:' },
      privacy: {
        title: 'Πολιτική Απορρήτου & Cookies',
        subtitle: `Ενημέρωση απορρήτου για το ${OP.platformName} (${OP.website}) σχετικά με τεχνικά αρχεία, cookies, συνδέσμους συνεργατών (Takeads, Admitad, AliExpress Portals) και δικαιώματα GDPR/CCPA.`,
        operatorCardTitle: 'Υπεύθυνος Επεξεργασίας & Επικοινωνία',
        crossLinkLabel: 'Προβολή Impressum (Νομική Σημείωση)',
        sections: [
          {
            heading: '1. Υπεύθυνος Επεξεργασίας',
            paragraphs: [`Υπεύθυνος επεξεργασίας για το ${OP.platformName} (${OP.website}) είναι ο ${OP.name}.`],
            bullets: [`Υπεύθυνος: ${OP.name}`, `Διεύθυνση: ${FULL_ADDRESS}`, `Email: ${OP.email}`, `Τηλέφωνο: ${OP.phone}`, `Ιστότοπος: ${OP.website}`]
          },
          {
            heading: '2. Πληροφορίες που Συλλέγουμε & Αρχεία Διακομιστή',
            paragraphs: [
              `Το ${OP.platformName} είναι ενημερωτικός κατάλογος κουπονιών χωρίς λογαριασμούς χρηστών, άμεσες πωλήσεις ή επεξεργασία πληρωμών.`,
              'Ο πάροχος φιλοξενίας (Vercel Inc.) επεξεργάζεται προσωρινά τεχνικά logs (IP, User-Agent, URL, ώρα) αποκλειστικά για ασφάλεια και λειτουργία.'
            ],
            bullets: ['Επικοινωνία μέσω email: χρησιμοποιείται μόνο για την απάντηση του αιτήματός σας.']
          },
          {
            heading: '3. Cookies & Δίκτυα Συνεργατών',
            paragraphs: [
              'Οι εξερχόμενοι σύνδεσμοι φέρουν rel="noopener noreferrer sponsored" και συνδέονται με επίσημα δίκτυα όπως Takeads, Admitad και AliExpress Portals (AliExpress, Temu).',
              'Κατά το κλικ, το δίκτυο ή το κατάστημα ενδέχεται να τοποθετήσει τεχνικό cookie απόδοσης προμήθειας χωρίς επιπλέον κόστος για εσάς. Μπορείτε να απενεργοποιήσετε τα cookies από το πρόγραμμα περιήγησης.'
            ]
          },
          {
            heading: '4. Νομική Βάση (Άρθρο 6 GDPR)',
            paragraphs: ['Βασιζόμαστε στο έννομο συμφέρον (άρθρο 6(1)(f)) για ασφάλεια και μη παρεμβατική απόδοση συνεργατών, και στη συγκατάθεση/επικοινωνία (άρθρο 6(1)(a),(b)) για email.']
          },
          {
            heading: '5. Σύνδεσμοι Τρίτων & Καταστήματα',
            paragraphs: ['Σε εξωτερικά καταστήματα ισχύουν οι δικές τους πολιτικές απορρήτου και cookies.']
          },
          {
            heading: '6. Διατήρηση Δεδομένων',
            paragraphs: ['Δεν διατηρούμε βάση προφίλ επισκεπτών. Τα τεχνικά αρχεία διαγράφονται αυτόματα από τον πάροχο φιλοξενίας.']
          },
          {
            heading: '7. Τα Δικαιώματά σας (GDPR & CCPA)',
            paragraphs: ['Έχετε δικαίωμα πρόσβασης, διόρθωσης, διαγραφής, περιορισμού, φορητότητας, εναντίωσης και καταγγελίας σε εποπτική αρχή.'],
            bullets: [`Δεν πωλούμε προσωπικά δεδομένα. Επικοινωνήστε δωρεάν στο ${OP.email}.`]
          },
          {
            heading: '8. Ενημερώσεις & Επικοινωνία',
            paragraphs: [`Τελευταία ενημέρωση: ${OP.lastUpdated}. Επικοινωνία: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Νομική Σημείωση)',
        subtitle: `Στοιχεία εκδότη και γνωστοποίηση συνεργασιών σύμφωνα με το § 5 DDG για το ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'Διαχειριστής & Νόμιμος Υπεύθυνος',
        crossLinkLabel: 'Προβολή Πολιτικής Απορρήτου',
        sections: [
          {
            heading: '1. Πληροφορίες κατά § 5 DDG',
            paragraphs: [`Ο ιστότοπος (${OP.website}) λειτουργεί ανεξάρτητα από:`],
            bullets: [`Διαχειριστής: ${OP.name}`, `Πλατφόρμα: ${OP.platformName}`, `Διεύθυνση: ${OP.addressLine1}`, `Πόλη / Τ.Κ. / Χώρα: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. Στοιχεία Επικοινωνίας',
            paragraphs: ['Για νομικά θέματα, ελέγχους συμμόρφωσης και συνεργασίες:'],
            bullets: [`Email: ${OP.email}`, `Τηλέφωνο: ${OP.phone}`, `Ιστότοπος: ${OP.website}`]
          },
          {
            heading: '3. Συντακτική Ευθύνη (§ 18 Abs. 2 MStV)',
            paragraphs: [`Υπεύθυνος περιεχομένου: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Εύρος Υπηρεσίας & Γνωστοποίηση Συνεργατών',
            paragraphs: [
              `Το ${OP.platformName} δεν είναι ηλεκτρονικό κατάστημα και δεν διεκπεραιώνει παραγγελίες ή πληρωμές.`,
              'Όλοι οι εμπορικοί σύνδεσμοι φέρουν rel="noopener noreferrer sponsored" μέσω των δικτύων Takeads, Admitad και AliExpress Portals χωρίς επιβάρυνση του χρήστη.'
            ]
          },
          {
            heading: '5. Ευθύνη Περιεχομένου & Εξωτερικών Συνδέσμων',
            paragraphs: ['Οι τιμές και οι όροι κουπονιών καθορίζονται από κάθε έμπορο. Τυχόν παράνομοι σύνδεσμοι αφαιρούνται άμεσα κατόπιν ειδοποίησης.']
          },
          {
            heading: '6. Πνευματικά Δικαιώματα & Εμπορικά Σήματα',
            paragraphs: ['Τα εμπορικά σήματα τρίτων (AliExpress, Temu κ.λπ.) ανήκουν στους νόμιμους δικαιούχους τους.']
          },
          {
            heading: '7. Επίλυση Διαφορών',
            paragraphs: [`Δεν συμμετέχουμε σε διαδικασίες διαιτησίας καταναλωτών. Επικοινωνία: ${OP.email}. Ενημέρωση: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    cs: {
      uiLabels: { updated: 'Aktualizováno:', email: 'E-mail:', phone: 'Tel.:' },
      privacy: {
        title: 'Zásady ochrany osobních údajů a cookies',
        subtitle: `Informace o zpracování technických protokolů, cookies, partnerských odkazů (Takeads, Admitad, AliExpress Portals) a právech dle GDPR/CCPA na ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'Správce údajů a kontakt',
        crossLinkLabel: 'Zobrazit Impressum (Právní údaje)',
        sections: [
          {
            heading: '1. Správce osobních údajů',
            paragraphs: [`Správcem technických a kontaktních údajů na ${OP.platformName} (${OP.website}) je ${OP.name}.`],
            bullets: [`Odpovědná osoba: ${OP.name}`, `Adresa: ${FULL_ADDRESS}`, `E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Web: ${OP.website}`]
          },
          {
            heading: '2. Shromažďované údaje a protokoly serveru',
            paragraphs: [
              `${OP.platformName} je informační katalog kupónů bez uživatelských účtů, přímého prodeje či zpracování plateb.`,
              'Náš poskytovatel hostingu (Vercel Inc.) zpracovává dočasné technické protokoly (IP adresa, User-Agent, URL, čas) výhradně pro bezpečnost a dostupnost webu.'
            ],
            bullets: ['Dobrovolná e-mailová komunikace slouží pouze k vyřízení vašeho dotazu.']
          },
          {
            heading: '3. Cookies a partnerské sítě',
            paragraphs: [
              'Odchozí odkazy používají atribut rel="noopener noreferrer sponsored" a vedou přes oficiální sítě Takeads, Admitad a AliExpress Portals (AliExpress, Temu).',
              'Po kliknutí může síť nebo obchodník uložit technické cookie pro přiřazení provize bez navýšení ceny pro vás. Cookies lze zablokovat v nastavení prohlížeče.'
            ]
          },
          {
            heading: '4. Právní základ zpracování (čl. 6 GDPR)',
            paragraphs: ['Opíráme se o oprávněný zájem (čl. 6 odst. 1 písm. f) GDPR) na zabezpečení webu a neinvazivní evidenci odkazů a o souhlas/vyřízení dotazu při e-mailu.']
          },
          {
            heading: '5. Odkazy třetích stran',
            paragraphs: ['Na webech externích prodejců platí jejich vlastní zásady ochrany soukromí a cookies.']
          },
          {
            heading: '6. Doba uchovávání údajů',
            paragraphs: ['Nevedeme databázi profilů návštěvníků. Serverové protokoly se automaticky promazávají u poskytovatele hostingu.']
          },
          {
            heading: '7. Vaše práva (GDPR a CCPA)',
            paragraphs: ['Máte právo na přístup, opravu, výmaz, omezení zpracování, přenositelnost, námitku i stížnost u dozorového úřadu.'],
            bullets: [`Osobní údaje neprodáváme. Kontaktujte nás bezplatně na ${OP.email}.`]
          },
          {
            heading: '8. Aktualizace a kontakt',
            paragraphs: [`Poslední aktualizace: ${OP.lastUpdated}. Kontakt: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Právní údaje)',
        subtitle: `Zákonné údaje provozovatele a prohlášení o partnerství dle § 5 DDG pro ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'Provozovatel a právní vlastník',
        crossLinkLabel: 'Zobrazit Zásady ochrany soukromí',
        sections: [
          {
            heading: '1. Údaje podle § 5 DDG',
            paragraphs: [`Tento web (${OP.website}) provozuje nezávisle:`],
            bullets: [`Provozovatel: ${OP.name}`, `Platforma: ${OP.platformName}`, `Adresa: ${OP.addressLine1}`, `Město / PSČ / Země: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. Kontaktní údaje',
            paragraphs: ['Pro právní dotazy, kontroly shody a partnerství:'],
            bullets: [`E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Web: ${OP.website}`]
          },
          {
            heading: '3. Redakční odpovědnost (§ 18 Abs. 2 MStV)',
            paragraphs: [`Odpovědná osoba za obsah: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Rozsah služeb a affiliate prohlášení',
            paragraphs: [
              `${OP.platformName} není e-shop a nezpracovává objednávky ani platby.`,
              'Obchodní odkazy mají rel="noopener noreferrer sponsored" a fungují přes oficiální sítě Takeads, Admitad a AliExpress Portals bez dalších nákladů pro uživatele.'
            ]
          },
          {
            heading: '5. Odpovědnost za obsah a externí odkazy',
            paragraphs: ['Ceny a podmínky kupónů určují příslušní obchodníci. Po oznámení porušení práva závadný odkaz neprodleně odstraníme.']
          },
          {
            heading: '6. Autorská práva a ochranné známky',
            paragraphs: ['Uvedené značky (AliExpress, Temu aj.) náleží jejich právoplatným vlastníkům.']
          },
          {
            heading: '7. Řešení sporů',
            paragraphs: [`Neúčastníme se mimosoudního spotřebitelského rozhodčího řízení. Kontakt: ${OP.email}. Aktualizováno: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    ro: {
      uiLabels: { updated: 'Actualizat:', email: 'E-mail:', phone: 'Tel.:' },
      privacy: {
        title: 'Politica de confidențialitate și cookie-uri',
        subtitle: `Informare GDPR și CCPA pentru ${OP.platformName} (${OP.website}) privind jurnalele tehnice, cookie-urile, linkurile de afiliere (Takeads, Admitad, AliExpress Portals) și drepturile utilizatorilor.`,
        operatorCardTitle: 'Operator de date și contact',
        crossLinkLabel: 'Vezi Impressum (Mențiuni legale)',
        sections: [
          {
            heading: '1. Operatorul de date',
            paragraphs: [`Operatorul responsabil pentru prelucrarea datelor tehnice și de contact pe ${OP.platformName} (${OP.website}) este ${OP.name}.`],
            bullets: [`Responsabil: ${OP.name}`, `Adresă: ${FULL_ADDRESS}`, `E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Site: ${OP.website}`]
          },
          {
            heading: '2. Informații colectate și jurnale de server',
            paragraphs: [
              `${OP.platformName} este un catalog informativ de cupoane fără conturi de utilizator, vânzări directe sau procesare de plăți.`,
              'Furnizorul de găzduire (Vercel Inc.) prelucrează temporar jurnale tehnice (IP, User-Agent, URL, marcaj temporal) exclusiv pentru securitate și livrare.'
            ],
            bullets: ['Mesajele trimise voluntar prin e-mail sunt folosite doar pentru a vă răspunde.']
          },
          {
            heading: '3. Cookie-uri și rețele de afiliere',
            paragraphs: [
              'Linkurile externe folosesc rel="noopener noreferrer sponsored" și conectează către rețele oficiale precum Takeads, Admitad și AliExpress Portals (AliExpress, Temu).',
              'La accesarea unui link, rețeaua sau comerciantul poate seta un cookie tehnic de atribuire fără costuri suplimentare pentru dumneavoastră. Cookie-urile pot fi dezactivate din browser.'
            ]
          },
          {
            heading: '4. Temeiul legal (Art. 6 GDPR)',
            paragraphs: ['Prelucrarea se bazează pe interesul legitim (art. 6(1)(f) GDPR) pentru securitate și atribuire neintruzivă, precum și pe consimțământ/solicitare la contactul prin e-mail.']
          },
          {
            heading: '5. Linkuri către terți',
            paragraphs: ['Site-urile comercianților externi aplică propriile politici de confidențialitate și cookie-uri.']
          },
          {
            heading: '6. Păstrarea datelor',
            paragraphs: ['Nu menținem baze de date cu profiluri ale vizitatorilor; jurnalele sunt rotite automat de furnizorul de hosting.']
          },
          {
            heading: '7. Drepturile dumneavoastră (GDPR și CCPA)',
            paragraphs: ['Aveți dreptul de acces, rectificare, ștergere, restricționare, portabilitate, opoziție și plângere la autoritatea de supraveghere.'],
            bullets: [`Nu vindem date personale. Contactați gratuit ${OP.email}.`]
          },
          {
            heading: '8. Actualizări și contact',
            paragraphs: [`Ultima actualizare: ${OP.lastUpdated}. Contact: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Mențiuni legale)',
        subtitle: `Datele editorului, informațiile de contact și divulgarea afilierii conform § 5 DDG pentru ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'Editor și operator legal',
        crossLinkLabel: 'Vezi Politica de confidențialitate',
        sections: [
          {
            heading: '1. Informații conform § 5 DDG',
            paragraphs: [`Acest site (${OP.website}) este operat independent de:`],
            bullets: [`Operator: ${OP.name}`, `Platformă: ${OP.platformName}`, `Adresă: ${OP.addressLine1}`, `Oraș / Cod poștal / Țară: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. Date de contact',
            paragraphs: ['Pentru solicitări legale, verificări de conformitate și parteneriate:'],
            bullets: [`E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Site: ${OP.website}`]
          },
          {
            heading: '3. Responsabilitate editorială (§ 18 Abs. 2 MStV)',
            paragraphs: [`Responsabil conținut: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Scopul serviciului și divulgare afiliere',
            paragraphs: [
              `${OP.platformName} nu este un magazin online și nu procesează comenzi sau plăți.`,
              'Linkurile comerciale sunt marcate rel="noopener noreferrer sponsored" și operează prin rețelele Takeads, Admitad și AliExpress Portals fără costuri suplimentare.'
            ]
          },
          {
            heading: '5. Răspunderea pentru conținut și linkuri externe',
            paragraphs: ['Prețurile și condițiile aparțin comercianților. Orice link reclamat pentru încălcări legale va fi eliminat imediat.']
          },
          {
            heading: '6. Drepturi de autor și mărci',
            paragraphs: ['Mărcile terților (AliExpress, Temu etc.) aparțin proprietarilor de drept.']
          },
          {
            heading: '7. Soluționarea litigiilor',
            paragraphs: [`Nu participăm la proceduri de arbitraj pentru consumatori. Contact: ${OP.email}. Actualizat: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    hu: {
      uiLabels: { updated: 'Frissítve:', email: 'E-mail:', phone: 'Tel.:' },
      privacy: {
        title: 'Adatvédelmi tájékoztató és cookie-k',
        subtitle: `Tájékoztató a ${OP.platformName} (${OP.website}) technikai naplóiról, sütijeiről, partnerhálózatairól (Takeads, Admitad, AliExpress Portals) és a GDPR/CCPA szerinti jogokról.`,
        operatorCardTitle: 'Adatkezelő és elérhetőség',
        crossLinkLabel: 'Impressum (Jogi nyilatkozat) megtekintése',
        sections: [
          {
            heading: '1. Adatkezelő',
            paragraphs: [`A ${OP.platformName} (${OP.website}) technikai és kapcsolatfelvételi adatainak kezelője ${OP.name}.`],
            bullets: [`Felelős személy: ${OP.name}`, `Cím: ${FULL_ADDRESS}`, `E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Weboldal: ${OP.website}`]
          },
          {
            heading: '2. Gyűjtött adatok és szervernaplók',
            paragraphs: [
              `A ${OP.platformName} független kuponportál: nem kínál felhasználói fiókokat, nem értékesít közvetlenül és nem kezel fizetéseket.`,
              'A tárhelyszolgáltató (Vercel Inc.) kizárólag biztonsági és üzemeltetési célból dolgoz fel átmeneti műszaki naplókat (IP-cím, User-Agent, URL, időbélyeg).'
            ],
            bullets: ['Önkéntes e-mailes megkeresés esetén az adatokat kizárólag a válaszadásra használjuk.']
          },
          {
            heading: '3. Cookie-k és partnerhálózatok',
            paragraphs: [
              'A kimenő linkek rel="noopener noreferrer sponsored" attribútummal rendelkeznek, és hivatalos hálózatokhoz kapcsolódnak (Takeads, Admitad, AliExpress Portals — pl. AliExpress, Temu).',
              'Kattintáskor a hálózat vagy a kereskedő technikai jutalék-hozzárendelő sütit helyezhet el az Ön többletköltsége nélkül. A sütik a böngészőben letilthatók.'
            ]
          },
          {
            heading: '4. Adatkezelés jogalapja (GDPR 6. cikk)',
            paragraphs: ['Jogos érdek (6. cikk (1) f)) a weboldal biztonságához és a nem tolakodó partneri elszámoláshoz, valamint hozzájárulás/megkeresés e-mail esetén.']
          },
          {
            heading: '5. Külső hivatkozások',
            paragraphs: ['A külső webáruházak oldalain azok saját adatvédelmi és cookie-szabályzata érvényes.']
          },
          {
            heading: '6. Adatmegőrzés',
            paragraphs: ['Nem vezetünk látogatói profiladatbázist; a szervernaplók a tárhelyszolgáltatónál automatikusan törlődnek.']
          },
          {
            heading: '7. Az Ön jogai (GDPR és CCPA)',
            paragraphs: ['Ön jogosult hozzáférést, helyesbítést, törlést, korlátozást, adathordozhatóságot kérni, tiltakozni és felügyeleti hatósághoz fordulni.'],
            bullets: [`Személyes adatokat nem értékesítünk. Kapcsolat: ${OP.email}.`]
          },
          {
            heading: '8. Frissítések és kapcsolat',
            paragraphs: [`Utolsó frissítés: ${OP.lastUpdated}. Kapcsolat: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Impresszum)',
        subtitle: `A § 5 DDG szerinti üzemeltetői adatok és partneri tájékoztató a ${OP.platformName} (${OP.website}) számára.`,
        operatorCardTitle: 'Üzemeltető és jogi felelős',
        crossLinkLabel: 'Adatvédelmi tájékoztató megtekintése',
        sections: [
          {
            heading: '1. Adatok a § 5 DDG alapján',
            paragraphs: [`Ezt a weboldalt (${OP.website}) önállóan üzemelteti:`],
            bullets: [`Üzemeltető: ${OP.name}`, `Platform: ${OP.platformName}`, `Cím: ${OP.addressLine1}`, `Város / Irányítószám / Ország: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. Elérhetőségek',
            paragraphs: ['Jogi megkeresésekhez, megfelelőségi ellenőrzéshez és partnerségekhez:'],
            bullets: [`E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Weboldal: ${OP.website}`]
          },
          {
            heading: '3. Szerkesztői felelősség (§ 18 Abs. 2 MStV)',
            paragraphs: [`Tartalomért felelős: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Szolgáltatási kör és partneri közlemény',
            paragraphs: [
              `A ${OP.platformName} nem webáruház, nem vesz fel rendeléseket és nem kezel fizetéseket.`,
              'A kereskedelmi linkek rel="noopener noreferrer sponsored" jelöléssel, a Takeads, Admitad és AliExpress Portals hálózatokon keresztül működnek.'
            ]
          },
          {
            heading: '5. Tartalmi és külső linkekért való felelősség',
            paragraphs: ['Az árak és kuponfeltételek a kereskedőktől függenek. Jogsértés jelzése esetén a linket haladéktalanul eltávolítjuk.']
          },
          {
            heading: '6. Szerzői jog és védjegyek',
            paragraphs: ['Az említett márkanevek (AliExpress, Temu stb.) jogos tulajdonosaik tulajdonát képezik.']
          },
          {
            heading: '7. Vitarendezés',
            paragraphs: [`Fogyasztói békéltető testületi eljárásban nem veszünk részt. Kapcsolat: ${OP.email}. Frissítve: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    th: {
      uiLabels: { updated: 'อัปเดตล่าสุด:', email: 'อีเมล:', phone: 'โทร:' },
      privacy: {
        title: 'นโยบายความเป็นส่วนตัวและคุกกี้',
        subtitle: `ประกาศความเป็นส่วนตัวของ ${OP.platformName} (${OP.website}) เกี่ยวกับบันทึกเซิร์ฟเวอร์ คุกกี้ ลิงก์พันธมิตร (Takeads, Admitad, AliExpress Portals) และสิทธิ์ตาม GDPR/CCPA`,
        operatorCardTitle: 'ผู้ควบคุมข้อมูลและช่องทางติดต่อ',
        crossLinkLabel: 'ดู Impressum (ข้อมูลทางกฎหมาย)',
        sections: [
          {
            heading: '1. ผู้ควบคุมข้อมูล',
            paragraphs: [`ผู้ควบคุมข้อมูลทางเทคนิคและการติดต่อสำหรับ ${OP.platformName} (${OP.website}) คือ ${OP.name}`],
            bullets: [`ผู้รับผิดชอบ: ${OP.name}`, `ที่อยู่: ${FULL_ADDRESS}`, `อีเมล: ${OP.email}`, `โทรศัพท์: ${OP.phone}`, `เว็บไซต์: ${OP.website}`]
          },
          {
            heading: '2. ข้อมูลที่เก็บรวบรวมและบันทึกเซิร์ฟเวอร์',
            paragraphs: [
              `${OP.platformName} เป็นเว็บไซต์รวบรวมคูปองส่วนลด ไม่มีระบบบัญชีผู้ใช้ ไม่ขายสินค้าโดยตรง และไม่ประมวลผลการชำระเงิน`,
              'ผู้ให้บริการโฮสติ้ง (Vercel Inc.) ประมวลผลบันทึกทางเทคนิคชั่วคราว (IP, User-Agent, URL, เวลา) เพื่อความปลอดภัยและการให้บริการเท่านั้น'
            ],
            bullets: ['การติดต่อทางอีเมลโดยสมัครใจจะใช้เพื่อตอบกลับคำถามของคุณเท่านั้น']
          },
          {
            heading: '3. คุกกี้และเครือข่ายพันธมิตร',
            paragraphs: [
              'ลิงก์ภายนอกใช้แอตทริบิวต์ rel="noopener noreferrer sponsored" เชื่อมต่อเครือข่ายอย่างเป็นทางการ เช่น Takeads, Admitad และ AliExpress Portals (รวมถึง AliExpress และ Temu)',
              'เมื่อคุณคลิกลิงก์ เครือข่ายหรือร้านค้าอาจตั้งค่าคุกกี้ทางเทคนิคเพื่อระบุค่าคอมมิชชันโดยไม่มีค่าใช้จ่ายเพิ่มเติม คุณสามารถปิดคุกกี้ได้ในการตั้งค่าเบราว์เซอร์'
            ]
          },
          {
            heading: '4. ฐานทางกฎหมาย (GDPR มาตรา 6)',
            paragraphs: ['อาศัยผลประโยชน์โดยชอบธรรม (มาตรา 6(1)(f)) เพื่อความปลอดภัยและการอ้างอิงพันธมิตร และความยินยอม/การติดต่อเมื่อส่งอีเมลถึงเรา']
          },
          {
            heading: '5. ลิงก์ไปยังบุคคลที่สาม',
            paragraphs: ['เมื่อออกจาก CuponesTech จะอยู่ภายใต้นโยบายความเป็นส่วนตัวและคุกกี้ของร้านค้านั้นๆ']
          },
          {
            heading: '6. การเก็บรักษาข้อมูล',
            paragraphs: ['เราไม่มีฐานข้อมูลโปรไฟล์ผู้เยี่ยมชม บันทึกเซิร์ฟเวอร์จะถูกลบหมุนเวียนอัตโนมัติโดยผู้ให้บริการโฮสติ้ง']
          },
          {
            heading: '7. สิทธิ์ของคุณ (GDPR และ CCPA)',
            paragraphs: ['คุณมีสิทธิ์ขอเข้าถึง แก้ไข ลบ จำกัดการใช้ โอนย้าย คัดค้าน และร้องเรียนต่อหน่วยงานกำกับดูแล'],
            bullets: [`เราไม่ขายข้อมูลส่วนบุคคล ติดต่อใช้สิทธิ์ได้ฟรีที่ ${OP.email}`]
          },
          {
            heading: '8. การอัปเดตและติดต่อ',
            paragraphs: [`อัปเดตล่าสุด: ${OP.lastUpdated} ติดต่อ: ${OP.email} · ${OP.phone}`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (ข้อมูลทางกฎหมาย)',
        subtitle: `ข้อมูลผู้เผยแพร่ การติดต่อ และการเปิดเผยพันธมิตรตาม § 5 DDG สำหรับ ${OP.platformName} (${OP.website})`,
        operatorCardTitle: 'ผู้ให้บริการและผู้รับผิดชอบทางกฎหมาย',
        crossLinkLabel: 'ดูนโยบายความเป็นส่วนตัว',
        sections: [
          {
            heading: '1. ข้อมูลตาม § 5 DDG',
            paragraphs: [`เว็บไซต์นี้ (${OP.website}) ดำเนินการอย่างอิสระโดย:`],
            bullets: [`ผู้ดำเนินการ: ${OP.name}`, `แพลตฟอร์ม: ${OP.platformName}`, `ที่อยู่: ${OP.addressLine1}`, `เมือง / รหัสไปรษณีย์ / ประเทศ: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. ข้อมูลติดต่อ',
            paragraphs: ['สำหรับเรื่องกฎหมาย การตรวจสอบการปฏิบัติตามกฎ และความร่วมมือ:'],
            bullets: [`อีเมล: ${OP.email}`, `โทรศัพท์: ${OP.phone}`, `เว็บไซต์: ${OP.website}`]
          },
          {
            heading: '3. ความรับผิดชอบด้านบรรณาธิการ (§ 18 Abs. 2 MStV)',
            paragraphs: [`ผู้รับผิดชอบเนื้อหา: ${OP.name}, ${FULL_ADDRESS}`]
          },
          {
            heading: '4. ขอบเขตบริการและการเปิดเผยพันธมิตร',
            paragraphs: [
              `${OP.platformName} ไม่ใช่ร้านค้าออนไลน์และไม่รับคำสั่งซื้อหรือชำระเงิน`,
              'ลิงก์เชิงพาณิชย์ระบุ rel="noopener noreferrer sponsored" ผ่านเครือข่าย Takeads, Admitad และ AliExpress Portals โดยไม่มีค่าใช้จ่ายเพิ่มสำหรับผู้ใช้'
            ]
          },
          {
            heading: '5. ความรับผิดชอบต่อเนื้อหาและลิงก์ภายนอก',
            paragraphs: ['ราคาและเงื่อนไขคูปองขึ้นอยู่กับร้านค้า หากได้รับแจ้งการละเมิดกฎหมายจะลบลิงก์ออกทันที']
          },
          {
            heading: '6. ลิขสิทธิ์และเครื่องหมายการค้า',
            paragraphs: ['ชื่อแบรนด์และร้านค้า (เช่น AliExpress, Temu) เป็นทรัพย์สินของเจ้าของสิทธิ์ที่เกี่ยวข้อง']
          },
          {
            heading: '7. การระงับข้อพิพาท',
            paragraphs: [`เราไม่เข้าร่วมกระบวนการอนุญาโตตุลาการผู้บริโภค ติดต่อโดยตรง: ${OP.email} อัปเดต: ${OP.lastUpdated}`]
          }
        ]
      }
    },

    vi: {
      uiLabels: { updated: 'Cập nhật:', email: 'Email:', phone: 'ĐT:' },
      privacy: {
        title: 'Chính sách bảo mật & Cookie',
        subtitle: `Thông báo quyền riêng tư cho ${OP.platformName} (${OP.website}) về nhật ký máy chủ, cookie, liên kết tiếp thị liên kết (Takeads, Admitad, AliExpress Portals) và quyền theo GDPR/CCPA.`,
        operatorCardTitle: 'Đơn vị kiểm soát dữ liệu & Liên hệ',
        crossLinkLabel: 'Xem Impressum (Thông báo pháp lý)',
        sections: [
          {
            heading: '1. Đơn vị kiểm soát dữ liệu',
            paragraphs: [`Cá nhân chịu trách nhiệm xử lý thông tin kỹ thuật và liên hệ trên ${OP.platformName} (${OP.website}) là ${OP.name}.`],
            bullets: [`Người phụ trách: ${OP.name}`, `Địa chỉ: ${FULL_ADDRESS}`, `Email: ${OP.email}`, `Điện thoại: ${OP.phone}`, `Trang web: ${OP.website}`]
          },
          {
            heading: '2. Thông tin thu thập & Nhật ký máy chủ',
            paragraphs: [
              `${OP.platformName} là trang tổng hợp mã giảm giá thông tin, không có tài khoản người dùng, không bán hàng trực tiếp và không xử lý thanh toán.`,
              'Nhà cung cấp lưu trữ (Vercel Inc.) chỉ xử lý nhật ký kỹ thuật tạm thời (IP, User-Agent, URL, thời gian) để đảm bảo an toàn và vận hành.'
            ],
            bullets: ['Liên hệ qua email tự nguyện chỉ được dùng để phản hồi yêu cầu của bạn.']
          },
          {
            heading: '3. Cookie & Mạng lưới tiếp thị liên kết',
            paragraphs: [
              'Các liên kết ngoài sử dụng thuộc tính rel="noopener noreferrer sponsored" và kết nối tới mạng lưới chính thức như Takeads, Admitad và AliExpress Portals (bao gồm AliExpress, Temu).',
              'Khi nhấp vào liên kết, mạng lưới hoặc cửa hàng có thể đặt cookie kỹ thuật để ghi nhận hoa hồng mà không phát sinh chi phí cho bạn. Bạn có thể chặn cookie trong trình duyệt.'
            ]
          },
          {
            heading: '4. Cơ sở pháp lý xử lý (Điều 6 GDPR)',
            paragraphs: ['Dựa trên lợi ích hợp pháp (Điều 6(1)(f) GDPR) để bảo mật và ghi nhận liên kết không xâm phạm, cùng sự đồng ý/trao đổi khi bạn gửi email.']
          },
          {
            heading: '5. Liên kết bên thứ ba',
            paragraphs: ['Khi rời CuponesTech, chính sách bảo mật và cookie của từng nhà bán lẻ bên ngoài sẽ được áp dụng.']
          },
          {
            heading: '6. Lưu trữ dữ liệu',
            paragraphs: ['Chúng tôi không lưu cơ sở dữ liệu hồ sơ khách truy cập; nhật ký máy chủ được hệ thống lưu trữ tự động xoay vòng xóa bỏ.']
          },
          {
            heading: '7. Quyền riêng tư của bạn (GDPR & CCPA)',
            paragraphs: ['Bạn có quyền truy cập, chỉnh sửa, xóa, hạn chế xử lý, chuyển dữ liệu, phản đối và khiếu nại lên cơ quan giám sát.'],
            bullets: [`Chúng tôi không bán dữ liệu cá nhân. Liên hệ miễn phí qua ${OP.email}.`]
          },
          {
            heading: '8. Cập nhật & Liên hệ',
            paragraphs: [`Cập nhật lần cuối: ${OP.lastUpdated}. Liên hệ: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Thông báo pháp lý)',
        subtitle: `Thông tin nhà xuất bản, liên hệ và công bố tiếp thị liên kết theo § 5 DDG cho ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'Đơn vị vận hành & Chủ sở hữu pháp lý',
        crossLinkLabel: 'Xem Chính sách bảo mật',
        sections: [
          {
            heading: '1. Thông tin theo § 5 DDG',
            paragraphs: [`Trang web này (${OP.website}) được vận hành độc lập bởi:`],
            bullets: [`Đơn vị vận hành: ${OP.name}`, `Nền tảng: ${OP.platformName}`, `Địa chỉ: ${OP.addressLine1}`, `Thành phố / Mã bưu chính / Quốc gia: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. Thông tin liên hệ',
            paragraphs: ['Đối với yêu cầu pháp lý, kiểm tra tuân thủ và hợp tác:'],
            bullets: [`Email: ${OP.email}`, `Điện thoại: ${OP.phone}`, `Trang web: ${OP.website}`]
          },
          {
            heading: '3. Trách nhiệm biên tập (§ 18 Abs. 2 MStV)',
            paragraphs: [`Người chịu trách nhiệm nội dung: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Phạm vi dịch vụ & Công bố liên kết',
            paragraphs: [
              `${OP.platformName} không phải cửa hàng trực tuyến và không xử lý đơn hàng hay thanh toán.`,
              'Mọi liên kết thương mại đều gắn rel="noopener noreferrer sponsored" qua các mạng lưới Takeads, Admitad và AliExpress Portals mà không tốn thêm phí cho người dùng.'
            ]
          },
          {
            heading: '5. Trách nhiệm nội dung & liên kết ngoài',
            paragraphs: ['Giá và điều kiện mã do từng nhà bán lẻ quy định. Liên kết vi phạm pháp luật sẽ bị gỡ ngay khi có thông báo.']
          },
          {
            heading: '6. Bản quyền & Nhãn hiệu',
            paragraphs: ['Tên thương hiệu bên thứ ba (AliExpress, Temu, v.v.) thuộc quyền sở hữu của chủ sở hữu tương ứng.']
          },
          {
            heading: '7. Giải quyết tranh chấp',
            paragraphs: [`Chúng tôi không tham gia quy trình trọng tài tiêu dùng. Liên hệ trực tiếp: ${OP.email}. Cập nhật: ${OP.lastUpdated}.`]
          }
        ]
      }
    },

    ms: {
      uiLabels: { updated: 'Dikemas kini:', email: 'E-mel:', phone: 'Tel:' },
      privacy: {
        title: 'Dasar Privasi & Pematuhan Kuki',
        subtitle: `Notis privasi untuk ${OP.platformName} (${OP.website}) mengenai log pelayan, kuki, pautan ahli gabungan (Takeads, Admitad, AliExpress Portals) dan hak GDPR/CCPA.`,
        operatorCardTitle: 'Pengawal Data & Hubungan',
        crossLinkLabel: 'Lihat Impressum (Notis Undang-undang)',
        sections: [
          {
            heading: '1. Pengawal Data',
            paragraphs: [`Pengawal data yang bertanggungjawab ke atas maklumat teknikal dan hubungan di ${OP.platformName} (${OP.website}) ialah ${OP.name}.`],
            bullets: [`Orang Bertanggungjawab: ${OP.name}`, `Alamat: ${FULL_ADDRESS}`, `E-mel: ${OP.email}`, `Telefon: ${OP.phone}`, `Laman Web: ${OP.website}`]
          },
          {
            heading: '2. Maklumat yang Dikumpul & Log Pelayan',
            paragraphs: [
              `${OP.platformName} ialah direktori kupon maklumat tanpa akaun pengguna, jualan langsung atau pemprosesan pembayaran.`,
              'Penyedia pengehosan kami (Vercel Inc.) memproses log teknikal sementara (IP, User-Agent, URL, cap masa) semata-mata untuk keselamatan dan penghantaran laman.'
            ],
            bullets: ['Komunikasi e-mel sukarela hanya digunakan untuk membalas pertanyaan anda.']
          },
          {
            heading: '3. Kuki & Rangkaian Ahli Gabungan',
            paragraphs: [
              'Pautan keluar menggunakan atribut rel="noopener noreferrer sponsored" dan bersambung ke rangkaian rasmi seperti Takeads, Admitad dan AliExpress Portals (termasuk AliExpress dan Temu).',
              'Apabila anda mengklik pautan, rangkaian atau kedai boleh menetapkan kuki atribusi teknikal tanpa kos tambahan kepada anda. Anda boleh menyekat kuki melalui pelayar web.'
            ]
          },
          {
            heading: '4. Asas Undang-undang (GDPR Perkara 6)',
            paragraphs: ['Pemprosesan berdasarkan kepentingan sah (Perkara 6(1)(f)) untuk keselamatan laman dan atribusi rujukan tidak mengganggu, serta persetujuan/komunikasi bagi e-mel.']
          },
          {
            heading: '5. Pautan Pihak Ketiga',
            paragraphs: ['Kedai luaran tertakluk kepada dasar privasi dan kuki masing-masing sebaik sahaja anda meninggalkan CuponesTech.']
          },
          {
            heading: '6. Penyimpanan Data',
            paragraphs: ['Kami tidak menyimpan pangkalan data profil pelawat; log pelayan diputar dan dipadam secara automatik oleh pengehosan.']
          },
          {
            heading: '7. Hak Privasi Anda (GDPR & CCPA)',
            paragraphs: ['Anda berhak meminta akses, pembetulan, pemadaman, sekatan, kemudahalihan data, bantahan dan aduan kepada pihak berkuasa penyeliaan.'],
            bullets: [`Kami tidak menjual data peribadi. Hubungi ${OP.email} secara percuma.`]
          },
          {
            heading: '8. Kemas Kini & Hubungan',
            paragraphs: [`Kemas kini terakhir: ${OP.lastUpdated}. Hubungi: ${OP.email} · ${OP.phone}.`]
          }
        ]
      },
      impressum: {
        title: 'Impressum (Notis Undang-undang)',
        subtitle: `Pengenalan penerbit berkanun, maklumat hubungan dan pendedahan ahli gabungan menurut § 5 DDG untuk ${OP.platformName} (${OP.website}).`,
        operatorCardTitle: 'Penerbit & Pengendali Undang-undang',
        crossLinkLabel: 'Lihat Dasar Privasi',
        sections: [
          {
            heading: '1. Maklumat Menurut § 5 DDG',
            paragraphs: [`Laman web ini (${OP.website}) dikendalikan secara bebas oleh:`],
            bullets: [`Pengendali: ${OP.name}`, `Platform: ${OP.platformName}`, `Alamat: ${OP.addressLine1}`, `Bandar / Poskod / Negara: ${OP.city}, ${OP.postalCode}, ${OP.country}`]
          },
          {
            heading: '2. Maklumat Hubungan',
            paragraphs: ['Untuk pertanyaan undang-undang, semakan pematuhan dan perkongsian:'],
            bullets: [`E-mel: ${OP.email}`, `Telefon: ${OP.phone}`, `Laman Web: ${OP.website}`]
          },
          {
            heading: '3. Tanggungjawab Editorial (§ 18 Abs. 2 MStV)',
            paragraphs: [`Bertanggungjawab terhadap kandungan: ${OP.name}, ${FULL_ADDRESS}.`]
          },
          {
            heading: '4. Skop Perkhidmatan & Pendedahan Gabungan',
            paragraphs: [
              `${OP.platformName} bukan kedai dalam talian dan tidak memproses pesanan atau pembayaran.`,
              'Semua pautan komersial bertanda rel="noopener noreferrer sponsored" melalui rangkaian Takeads, Admitad dan AliExpress Portals tanpa kos tambahan.'
            ]
          },
          {
            heading: '5. Liabiliti Kandungan & Pautan Luaran',
            paragraphs: ['Harga dan syarat kupon ditetapkan oleh peniaga berkaitan. Pautan yang melanggar undang-undang akan dikeluarkan serta-merta selepas makluman.']
          },
          {
            heading: '6. Hak Cipta & Tanda Dagangan',
            paragraphs: ['Nama jenama pihak ketiga (AliExpress, Temu dll.) adalah milik pemilik masing-masing.']
          },
          {
            heading: '7. Penyelesaian Pertikaian',
            paragraphs: [`Kami tidak menyertai prosiding timbang tara pengguna. Hubungi terus: ${OP.email}. Dikemas kini: ${OP.lastUpdated}.`]
          }
        ]
      }
    }
  };
}
