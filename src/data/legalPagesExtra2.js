export function buildAdditionalLegalPagesPart2(OP, FULL_ADDRESS) {
  return {
    ru: {
      terms: {
        title: 'Условия использования и правила купонов',
        subtitle: `Условия доступа к каталогу ${OP.platformName} (${OP.website}), порядок применения промокодов и раскрытие партнерских ссылок.`,
        operatorCardTitle: 'Юридический оператор платформы',
        sections: [
          {
            heading: '1. Назначение и характер сервиса',
            paragraphs: [`${OP.platformName} (${OP.website}) — независимый информационный каталог купонов и обзоров скидок. Мы не являемся интернет-магазином, не продаем товары и не принимаем оплату.`]
          },
          {
            heading: '2. Действие промокодов и правила магазинов',
            paragraphs: ['Срок действия, минимальная сумма заказа, валюта, остаток активаций и региональные ограничения устанавливаются исключительно магазинами (включая AliExpress и Temu).']
          },
          {
            heading: '3. Раскрытие партнерских отношений (CPA)',
            paragraphs: ['Ссылки с атрибутом rel="noopener noreferrer sponsored" ведут через официальные сети Takeads, Admitad и AliExpress Portals. Мы можем получать комиссию за подходящие покупки без наценки для вас.']
          },
          {
            heading: '4. Интеллектуальная собственность и ответственность',
            paragraphs: ['Товарные знаки магазинов принадлежат их владельцам. Материалы проверяются редакцией, но итоговая цена фиксируется при оформлении заказа в магазине.']
          },
          {
            heading: '5. Изменение условий и контакты',
            paragraphs: [`Оператор: ${OP.name}, ${FULL_ADDRESS}. Контакты: ${OP.email} · ${OP.phone}. Обновлено: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'О платформе CuponesTech',
        subtitle: `Независимый международный каталог проверенных промокодов и руководств по покупкам в 66 странах и на 27 языках.`,
        operatorCardTitle: 'Редакция и оператор',
        sections: [
          {
            heading: '1. Кто мы',
            paragraphs: [`${OP.platformName} (${OP.website}) — редакционный проект под управлением ${OP.name}, помогающий покупателям находить реальные купоны с прозрачными условиями.`]
          },
          {
            heading: '2. Методология проверки купонов',
            paragraphs: ['Мы не публикуем вымышленные коды: каждая кампания проверяется по региону, минимальной сумме, валюте, сроку действия и каналу активации.']
          },
          {
            heading: '3. Редакционная независимость и прозрачность CPA',
            paragraphs: ['Платформа финансируется исключительно через партнерские сети Takeads, Admitad и AliExpress Portals без скрытых комиссий для пользователей.']
          },
          {
            heading: '4. Официальные реквизиты оператора',
            paragraphs: [`Ответственный оператор: ${OP.name}, ${FULL_ADDRESS}. Эл. почта: ${OP.email}, тел.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Контакты и запросы партнеров',
        subtitle: `Прямые каналы связи с ${OP.platformName} (${OP.website}) для юридических обращений, партнерств и сообщений о купонах.`,
        operatorCardTitle: 'Официальные контакты',
        sections: [
          {
            heading: '1. Официальные каналы связи',
            paragraphs: [`По любым вопросам обращайтесь к оператору платформы ${OP.name}:`],
            bullets: [`Эл. почта: ${OP.email}`, `Телефон: ${OP.phone}`, `Адрес: ${FULL_ADDRESS}`, `Веб-сайт: ${OP.website}`]
          },
          {
            heading: '2. Партнерские сети и аудиты соответствия',
            paragraphs: ['Для проверок и сотрудничества с сетями Takeads, Admitad, AliExpress Portals и магазинами пишите на указанный выше адрес электронной почты.']
          },
          {
            heading: '3. Сообщения об истекших купонах',
            paragraphs: ['Если код не сработал в корзине, укажите страну и код в письме — мы проверим и обновим публикацию.']
          },
          {
            heading: '4. Юридические запросы и GDPR/CCPA',
            paragraphs: [`Запросы по правам субъектов данных и уведомления об удалении ссылок рассматриваются через ${OP.email} в течение 24–72 рабочих часов.`]
          }
        ]
      }
    },

    uk: {
      terms: {
        title: 'Умови використання та правила купонів',
        subtitle: `Правила користування інформаційним порталом ${OP.platformName} (${OP.website}), умови промокодів та розкриття партнерських програм.`,
        operatorCardTitle: 'Юридичний оператор платформи',
        sections: [
          {
            heading: '1. Характер та обсяг сервісу',
            paragraphs: [`${OP.platformName} (${OP.website}) є незалежним каталогом знижок. Ми не є інтернет-магазином і не обробляємо замовлення чи оплату.`]
          },
          {
            heading: '2. Дія купонів та умови продавців',
            paragraphs: ['Мінімальна сума кошика, валюта, термін дії та регіональні правила визначаються виключно відповідними магазинами (AliExpress, Temu).']
          },
          {
            heading: '3. Розкриття партнерської співпраці',
            paragraphs: ['Вихідні посилання позначені rel="noopener noreferrer sponsored" і працюють через мережі Takeads, Admitad та AliExpress Portals без доплат для покупця.']
          },
          {
            heading: '4. Інтелектуальна власність та обмеження відповідальності',
            paragraphs: ['Торговельні марки магазинів належать їхнім правовласникам. Остаточні ціни підтверджуються під час оформлення замовлення у продавця.']
          },
          {
            heading: '5. Зміни умов та контакти',
            paragraphs: [`Оператор: ${OP.name}, ${FULL_ADDRESS}. Контакт: ${OP.email} · ${OP.phone}. Оновлено: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Про платформу CuponesTech',
        subtitle: `Незалежний міжнародний каталог перевірених промокодів та інструкцій для 66 країн і 27 мов.`,
        operatorCardTitle: 'Редакція та оператор',
        sections: [
          {
            heading: '1. Хто ми',
            paragraphs: [`${OP.platformName} (${OP.website}) — незалежний проєкт під управлінням ${OP.name}, створений для публікації перевірених промокодів.`]
          },
          {
            heading: '2. Методика перевірки знижок',
            paragraphs: ['Кожен купон перевіряється щодо підтримуваних країн, мінімальної суми кошика, терміну дії та каналу використання.']
          },
          {
            heading: '3. Прозорість партнерської монетизації',
            paragraphs: ['Платформа співпрацює з офіційними мережами Takeads, Admitad та AliExpress Portals без жодних додаткових витрат для користувачів.']
          },
          {
            heading: '4. Реквізити відповідального оператора',
            paragraphs: [`Оператор: ${OP.name}, ${FULL_ADDRESS}. Ел. пошта: ${OP.email}, тел.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Контакти та партнерські запити',
        subtitle: `Прямий зв’язок із ${OP.platformName} (${OP.website}) для партнерств, аудитів та звернень користувачів.`,
        operatorCardTitle: 'Офіційні контакти',
        sections: [
          {
            heading: '1. Офіційні канали зв’язку',
            paragraphs: [`Зв’язатися з оператором платформи ${OP.name} можна за такими даними:`],
            bullets: [`Ел. пошта: ${OP.email}`, `Телефон: ${OP.phone}`, `Адреса: ${FULL_ADDRESS}`, `Вебсайт: ${OP.website}`]
          },
          {
            heading: '2. Партнерські мережі та аудит',
            paragraphs: ['З питань інтеграцій із Takeads, Admitad, AliExpress Portals і магазинами пишіть на вказану електронну адресу.']
          },
          {
            heading: '3. Повідомлення про неробочі коди',
            paragraphs: ['Надішліть країну та промокод — наша команда оперативно оновить інформацію на сторінці.']
          },
          {
            heading: '4. Юридичні запити та GDPR/CCPA',
            paragraphs: [`Звернення щодо конфіденційності чи видалення контенту обробляються через ${OP.email} протягом 24–72 робочих годин.`]
          }
        ]
      }
    },

    ja: {
      terms: {
        title: '利用規約とクーポン利用条件',
        subtitle: `${OP.platformName}（${OP.website}）のサービス利用規約、クーポン適用条件、およびアフィリエイト開示事項です。`,
        operatorCardTitle: '運営者情報',
        sections: [
          {
            heading: '1. サービスの性質と範囲',
            paragraphs: [`${OP.platformName}（${OP.website}）は独立したクーポン情報ディレクトリです。当サイトは販売店ではなく、注文受付や決済処理は行いません。`]
          },
          {
            heading: '2. クーポンの有効性と店舗規約',
            paragraphs: ['割引率、最低購入金額、通貨、有効期限、対象地域は各提携ストア（AliExpress、Temu 等）の規約に準拠します。']
          },
          {
            heading: '3. アフィリエイト提携の開示',
            paragraphs: ['外部リンクは rel="noopener noreferrer sponsored" を付記し、Takeads、Admitad、AliExpress Portals を通じて提供されます。ユーザーに追加費用はかかりません。']
          },
          {
            heading: '4. 知的財産権および免責事項',
            paragraphs: ['第三者の商標は各権利者に帰属します。最終価格や割引適用は購入先ストアの決済画面でご確認ください。']
          },
          {
            heading: '5. 規約の改定とお問い合わせ',
            paragraphs: [`運営者: ${OP.name}、${FULL_ADDRESS}。連絡先: ${OP.email} / ${OP.phone}（最終更新: ${OP.lastUpdated}）。`]
          }
        ]
      },
      about: {
        title: 'CuponesTech について',
        subtitle: `66の国・地域と27言語に対応した、検証済みクーポンおよびお買い物ガイドの国際プラットフォームです。`,
        operatorCardTitle: '運営・編集体制',
        sections: [
          {
            heading: '1. 当プラットフォームの概要',
            paragraphs: [`${OP.platformName}（${OP.website}）は ${OP.name} が運営する情報サイトで、地域別の明確な条件付きクーポンを掲載しています。`]
          },
          {
            heading: '2. クーポン検証プロセス',
            paragraphs: ['架空のコードは掲載せず、対象国、最低利用額、有効期間、アプリ/Web条件を確認のうえ公開しています。']
          },
          {
            heading: '3. 編集の独立性と透明性',
            paragraphs: ['運営収益は Takeads、Admitad、AliExpress Portals などの公式アフィリエイトネットワークを通じて得ており、利用者の支払額が増えることはありません。']
          },
          {
            heading: '4. 公式運営者情報',
            paragraphs: [`運営責任者: ${OP.name}、所在地: ${FULL_ADDRESS}、メール: ${OP.email}、電話: ${OP.phone}。`]
          }
        ]
      },
      contact: {
        title: 'お問い合わせ・提携窓口',
        subtitle: `${OP.platformName}（${OP.website}）への法的確認、アフィリエイト提携、クーポン報告の公式窓口です。`,
        operatorCardTitle: '公式連絡先',
        sections: [
          {
            heading: '1. 公式連絡窓口',
            paragraphs: [`運営者 ${OP.name} への直接のご連絡先は以下のとおりです。`],
            bullets: [`メール: ${OP.email}`, `電話: ${OP.phone}`, `住所: ${FULL_ADDRESS}`, `Webサイト: ${OP.website}`]
          },
          {
            heading: '2. アフィリエイト・コンプライアンス対応',
            paragraphs: ['Takeads、Admitad、AliExpress Portals や出店パートナーからの審査・提携のお問い合わせに対応しています。']
          },
          {
            heading: '3. 期限切れクーポンのご報告',
            paragraphs: ['利用できないコードを見つけた場合は、対象国とコード名をお知らせください。速やかに更新いたします。']
          },
          {
            heading: '4. プライバシーおよび削除要請（GDPR/CCPA）',
            paragraphs: [`個人情報に関するご請求や権利侵害の申立ては ${OP.email} にて通常24〜72営業時間以内に対応します。`]
          }
        ]
      }
    },

    ko: {
      terms: {
        title: '이용약관 및 쿠폰 사용 규정',
        subtitle: `${OP.platformName}(${OP.website})의 서비스 이용약관, 할인 코드 적용 기준 및 제휴 공시 안내입니다.`,
        operatorCardTitle: '법적 운영자 정보',
        sections: [
          {
            heading: '1. 서비스 범위 및 성격',
            paragraphs: [`${OP.platformName}(${OP.website})은 독립적인 쿠폰 정보 안내 사이트이며 직접 상품을 판매하거나 결제를 처리하지 않습니다.`]
          },
          {
            heading: '2. 쿠폰 유효성 및 판매자 조건',
            paragraphs: ['최소 주문 금액, 통화, 유효 기간 및 국가별 적용 여부는 AliExpress, Temu 등 각 외부 판매자의 정책에 따릅니다.']
          },
          {
            heading: '3. 제휴 마케팅 공시',
            paragraphs: ['외부 링크에는 rel="noopener noreferrer sponsored"가 적용되며 Takeads, Admitad, AliExpress Portals를 통해 추가 비용 없이 연결됩니다.']
          },
          {
            heading: '4. 지식재산권 및 책임 제한',
            paragraphs: ['제3자 상표는 각 소유자에게 귀속되며 최종 결제 금액은 판매자 체크아웃 화면 기준입니다.']
          },
          {
            heading: '5. 약관 변경 및 연락처',
            paragraphs: [`운영자: ${OP.name}, ${FULL_ADDRESS}. 연락처: ${OP.email} · ${OP.phone}. 업데이트: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'CuponesTech 소개',
        subtitle: `전 세계 66개 지역과 27개 언어를 지원하는 검증된 프로모션 코드 및 쇼핑 가이드 플랫폼입니다.`,
        operatorCardTitle: '편집 및 운영 정보',
        sections: [
          {
            heading: '1. 플랫폼 소개',
            paragraphs: [`${OP.platformName}(${OP.website})은 ${OP.name}이 운영하는 독립 정보 디렉토리로 투명한 쿠폰 조건을 제공합니다.`]
          },
          {
            heading: '2. 쿠폰 검증 기준',
            paragraphs: ['허위 코드를 배제하고 국가, 최소 구매 금액, 유효 기간 및 사용 채널을 확인한 할인 정보만 게시합니다.']
          },
          {
            heading: '3. 독립성과 제휴 투명성',
            paragraphs: ['Takeads, Admitad, AliExpress Portals 공식 제휴 네트워크를 통해 운영되며 이용자에게 추가 비용이 발생하지 않습니다.']
          },
          {
            heading: '4. 운영자 공식 정보',
            paragraphs: [`책임자: ${OP.name}, 주소: ${FULL_ADDRESS}, 이메일: ${OP.email}, 전화: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: '문의 및 제휴 안내',
        subtitle: `${OP.platformName}(${OP.website})의 파트너십, 규정 준수 확인 및 쿠폰 오류 제보를 위한 공식 연락처입니다.`,
        operatorCardTitle: '공식 연락처',
        sections: [
          {
            heading: '1. 공식 연락 채널',
            paragraphs: [`운영자 ${OP.name}에게 직접 문의하실 수 있습니다:`],
            bullets: [`이메일: ${OP.email}`, `전화: ${OP.phone}`, `주소: ${FULL_ADDRESS}`, `웹사이트: ${OP.website}`]
          },
          {
            heading: '2. 제휴 네트워크 및 심사 문의',
            paragraphs: ['Takeads, Admitad, AliExpress Portals 및 입점 파트너 관련 문의는 위 이메일로 접수합니다.']
          },
          {
            heading: '3. 만료된 쿠폰 신고',
            paragraphs: ['작동하지 않는 코드를 발견하면 국가와 코드를 보내주시면 신속히 점검해 반영합니다.']
          },
          {
            heading: '4. 개인정보 및 삭제 요청 (GDPR/CCPA)',
            paragraphs: [`개인정보 권리 행사 및 게시 중단 요청은 ${OP.email}에서 영업일 기준 24~72시간 내 답변드립니다.`]
          }
        ]
      }
    },

    zh: {
      terms: {
        title: '服务条款与优惠券使用说明',
        subtitle: `说明 ${OP.platformName}（${OP.website}）的信息服务范围、优惠券适用规则及联盟合作披露。`,
        operatorCardTitle: '平台运营主体',
        sections: [
          {
            heading: '1. 服务性质与范围',
            paragraphs: [`${OP.platformName}（${OP.website}）是独立的信息类优惠券导航平台，非网上商城，不直接销售商品或处理付款。`]
          },
          {
            heading: '2. 优惠码有效性及商户规则',
            paragraphs: ['所有优惠码的适用国家、最低消费、货币与有效期均由 AliExpress、Temu 等外部商户自行决定。']
          },
          {
            heading: '3. 联盟合作披露',
            paragraphs: ['外链使用 rel="noopener noreferrer sponsored" 属性，接入 Takeads、Admitad 与 AliExpress Portals 等官方联盟网络，不会增加您的购买成本。']
          },
          {
            heading: '4. 知识产权与责任限制',
            paragraphs: ['第三方商标归各自权利人所有；最终结算价格以商户结账页面为准。']
          },
          {
            heading: '5. 条款更新与联系方式',
            paragraphs: [`运营者：${OP.name}，${FULL_ADDRESS}。联系：${OP.email} · ${OP.phone}（更新日期：${OP.lastUpdated}）。`]
          }
        ]
      },
      about: {
        title: '关于 CuponesTech',
        subtitle: `覆盖全球 66 个国家与地区、支持 27 种语言的独立优惠券验证与购物指南平台。`,
        operatorCardTitle: '编辑与运营信息',
        sections: [
          {
            heading: '1. 我们是谁',
            paragraphs: [`${OP.platformName}（${OP.website}）由 ${OP.name} 独立运营，致力于提供条件清晰、来源可查的优惠信息。`]
          },
          {
            heading: '2. 优惠券核验方法',
            paragraphs: ['我们拒绝虚构优惠码，仅展示核实过适用地区、门槛、有效期与使用渠道的折扣活动。']
          },
          {
            heading: '3. 独立性与联盟透明度',
            paragraphs: ['平台通过 Takeads、Admitad 与 AliExpress Portals 官方合作获取佣金以维持运营，用户无需支付额外费用。']
          },
          {
            heading: '4. 责任运营者信息',
            paragraphs: [`运营者：${OP.name}，地址：${FULL_ADDRESS}，邮箱：${OP.email}，电话：${OP.phone}。`]
          }
        ]
      },
      contact: {
        title: '联系我们与商务合作',
        subtitle: `${OP.platformName}（${OP.website}）用于合规审核、联盟合作及优惠纠错的官方联络渠道。`,
        operatorCardTitle: '官方联系方式',
        sections: [
          {
            heading: '1. 官方联系渠道',
            paragraphs: [`您可通过以下方式联系平台运营者 ${OP.name}：`],
            bullets: [`电子邮箱：${OP.email}`, `电话：${OP.phone}`, `地址：${FULL_ADDRESS}`, `网站：${OP.website}`]
          },
          {
            heading: '2. 联盟网络与合规审计',
            paragraphs: ['有关 Takeads、Admitad、AliExpress Portals 及商户合作的审核事宜，请直接发送邮件至上述邮箱。']
          },
          {
            heading: '3. 失效优惠码反馈',
            paragraphs: ['若发现优惠码失效，请附带国家与代码反馈给我们，我们会尽快核实更新。']
          },
          {
            heading: '4. 法律通知与 GDPR/CCPA 请求',
            paragraphs: [`隐私权利申请或下架通知请发送至 ${OP.email}，我们通常在 24–72 个工作小时内回复。`]
          }
        ]
      }
    },

    ar: {
      terms: {
        title: 'شروط الخدمة واستخدام الكوبونات',
        subtitle: `شروط استخدام منصة ${OP.platformName} (${OP.website}) وقواعد الكوبونات والإفصاح عن الروابط التابعة.`,
        operatorCardTitle: 'المشغّل القانوني للمنصة',
        sections: [
          {
            heading: '1. نطاق الخدمة وطبيعتها',
            paragraphs: [`${OP.platformName} (${OP.website}) دليل معلوماتي مستقل للكوبونات والعروض. لسنا متجراً إلكترونياً ولا نعالج الطلبات أو المدفوعات.`]
          },
          {
            heading: '2. صلاحية الكوبونات وشروط المتاجر',
            paragraphs: ['تخضع جميع الأكواد والحد الأدنى للطلب والعملة وفترة الصلاحية لشروط المتاجر الخارجية مثل AliExpress وTemu.']
          },
          {
            heading: '3. الإفصاح عن التسويق بالعمولة',
            paragraphs: ['تستخدم الروابط الصادرة السمة rel="noopener noreferrer sponsored" عبر شبكات Takeads وAdmitad وAliExpress Portals دون أي تكلفة إضافية على المستخدم.']
          },
          {
            heading: '4. الملكية الفكرية وحدود المسؤولية',
            paragraphs: ['تعود العلامات التجارية المذكورة لأصحابها، ويُعتمد السعر النهائي عند الدفع داخل موقع المتجر نفسه.']
          },
          {
            heading: '5. التعديلات ومعلومات التواصل',
            paragraphs: [`المشغّل: ${OP.name}، ${FULL_ADDRESS}. للتواصل: ${OP.email} · ${OP.phone}. آخر تحديث: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'حول منصة CuponesTech',
        subtitle: `دليل عالمي مستقل لأكواد الخصم الموثقة وأدلة التسوق عبر 66 سوقاً و27 لغة.`,
        operatorCardTitle: 'الهيئة التحريرية والمشغّل',
        sections: [
          {
            heading: '1. من نحن',
            paragraphs: [`${OP.platformName} (${OP.website}) منصة تحريرية يديرها ${OP.name} لتقديم عروض وكوبونات بشروط واضحة.`]
          },
          {
            heading: '2. منهجية التحقق من الكوبونات',
            paragraphs: ['نتجنب الأكواد الوهمية ونتحقق من الدولة المؤهلة والحد الأدنى للشراء وتاريخ الانتهاء قبل النشر.']
          },
          {
            heading: '3. الاستقلالية وشفافية الشراكات',
            paragraphs: ['نعمل عبر شبكات Takeads وAdmitad وAliExpress Portals بشفافية تامة ودون فرض أي رسوم على الزائر.']
          },
          {
            heading: '4. بيانات المشغّل الرسمي',
            paragraphs: [`المشغّل المسؤول: ${OP.name}، العنوان: ${FULL_ADDRESS}، البريد: ${OP.email}، الهاتف: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'اتصل بنا واستفسارات الشركاء',
        subtitle: `قنوات الاتصال الرسمية لمنصة ${OP.platformName} (${OP.website}) للاستفسارات القانونية والشراكات والإبلاغ عن الأكواد.`,
        operatorCardTitle: 'بيانات التواصل الرسمية',
        sections: [
          {
            heading: '1. قنوات التواصل الرسمية',
            paragraphs: [`يمكنكم التواصل مباشرة مع مشغّل المنصة ${OP.name} عبر:`],
            bullets: [`البريد الإلكتروني: ${OP.email}`, `الهاتف: ${OP.phone}`, `العنوان: ${FULL_ADDRESS}`, `الموقع: ${OP.website}`]
          },
          {
            heading: '2. شبكات التسويق ومراجعات الامتثال',
            paragraphs: ['لاستفسارات Takeads وAdmitad وAliExpress Portals والشراكات التجارية يرجى مراسلة البريد المذكور أعلاه.']
          },
          {
            heading: '3. الإبلاغ عن الكوبونات المنتهية',
            paragraphs: ['أرسل لنا الدولة والكود غير الفعّال وسنقوم بمراجعته وتحديث الصفحة فوراً.']
          },
          {
            heading: '4. الطلبات القانونية وحقوق GDPR/CCPA',
            paragraphs: [`تُعالج طلبات الخصوصية وإزالة الروابط عبر ${OP.email} خلال 24 إلى 72 ساعة عمل.`]
          }
        ]
      }
    },

    he: {
      terms: {
        title: 'תנאי שימוש וכללי קופונים',
        subtitle: `תנאי השימוש של ${OP.platformName} (${OP.website}), תוקף קודי הנחה וגילוי נאות על קישורי שותפים.`,
        operatorCardTitle: 'המפעיל המשפטי של הפלטפורמה',
        sections: [
          {
            heading: '1. מהות השירות והיקפו',
            paragraphs: [`${OP.platformName} (${OP.website}) היא ספריית קופונים עצמאית. איננו חנות מקוונת ואיננו מבצעים מכירות או תשלומים.`]
          },
          {
            heading: '2. תוקף קופונים ותנאי הסוחרים',
            paragraphs: ['סכום מינימום, מטבע, תוקף ומגבלות אזוריות נקבעים בלעדית על ידי החנויות החיצוניות (כגון AliExpress ו-Temu).']
          },
          {
            heading: '3. גילוי נאות על שותפים',
            paragraphs: ['קישורים יוצאים מסומנים בתג rel="noopener noreferrer sponsored" ופועלים דרך Takeads, Admitad ו-AliExpress Portals ללא עלות נוספת למשתמש.']
          },
          {
            heading: '4. קניין רוחני והגבלת אחריות',
            paragraphs: ['סימני מסחר שייכים לבעליהם; המחיר הסופי נקבע בעמוד התשלום של החנות.']
          },
          {
            heading: '5. עדכונים ויצירת קשר',
            paragraphs: [`מפעיל: ${OP.name}, ${FULL_ADDRESS}. קשר: ${OP.email} · ${OP.phone}. עדכון: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'אודות CuponesTech',
        subtitle: `פלטפורמה בינלאומית עצמאית לקופונים מאומתים ומדריכי קנייה ב-66 מדינות וב-27 שפות.`,
        operatorCardTitle: 'מערכת ומפעיל',
        sections: [
          {
            heading: '1. מי אנחנו',
            paragraphs: [`${OP.platformName} (${OP.website}) מופעלת עצמאית על ידי ${OP.name} להנגשת קופונים עם תנאים ברורים.`]
          },
          {
            heading: '2. שיטת אימות הקופונים',
            paragraphs: ['אנו מפרסמים רק קודים שנבדקו לפי מדינה, סף מינימום, תאריך תוקף וערוץ שימוש.']
          },
          {
            heading: '3. עצמאות עריכה ושקיפות CPA',
            paragraphs: ['האתר ממומן באמצעות רשתות Takeads, Admitad ו-AliExpress Portals ללא עלות נוספת לגולשים.']
          },
          {
            heading: '4. פרטי המפעיל הרשמיים',
            paragraphs: [`מפעיל אחראי: ${OP.name}, כתובת: ${FULL_ADDRESS}, דוא״ל: ${OP.email}, טלפון: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'צור קשר ופניות שותפים',
        subtitle: `ערוצי הקשר הרשמיים של ${OP.platformName} (${OP.website}) לבקשות משפטיות, שיתופי פעולה ודיווח על קודים.`,
        operatorCardTitle: 'פרטי התקשרות רשמיים',
        sections: [
          {
            heading: '1. ערוצי קשר רשמיים',
            paragraphs: [`ניתן לפנות ישירות למפעיל ${OP.name} בפרטים הבאים:`],
            bullets: [`דוא״ל: ${OP.email}`, `טלפון: ${OP.phone}`, `כתובת: ${FULL_ADDRESS}`, `אתר: ${OP.website}`]
          },
          {
            heading: '2. רשתות שותפים ובדיקות תאימות',
            paragraphs: ['לפניות מ-Takeads, Admitad, AliExpress Portals וחנויות שותפות כתבו לכתובת הדוא״ל למעלה.']
          },
          {
            heading: '3. דיווח על קוד שפג תוקפו',
            paragraphs: ['שלחו את שם המדינה והקוד ונעדכן את העמוד בהקדם.']
          },
          {
            heading: '4. בקשות משפטיות ו-GDPR/CCPA',
            paragraphs: [`פניות פרטיות או בקשות הסרה מטופלות דרך ${OP.email} תוך 24–72 שעות עסקים.`]
          }
        ]
      }
    },

    tr: {
      terms: {
        title: 'Kullanım Koşulları ve Kupon Kuralları',
        subtitle: `${OP.platformName} (${OP.website}) hizmet kapsamı, kupon geçerlilik koşulları ve satış ortaklığı bildirimi.`,
        operatorCardTitle: 'Yasal Platform İşletmecisi',
        sections: [
          {
            heading: '1. Hizmetin Kapsamı ve Niteliği',
            paragraphs: [`${OP.platformName} (${OP.website}) bağımsız bir kupon dizinidir; çevrimiçi mağaza değildir ve ödeme işlemi yapmaz.`]
          },
          {
            heading: '2. Kupon Geçerliliği ve Mağaza Şartları',
            paragraphs: ['Minimum sepet tutarı, para birimi, süre ve bölgesel koşullar tamamen AliExpress ve Temu gibi ilgili mağazalara bağlıdır.']
          },
          {
            heading: '3. Satış Ortaklığı Açıklaması',
            paragraphs: ['Giden bağlantılar rel="noopener noreferrer sponsored" içerir ve Takeads, Admitad ile AliExpress Portals üzerinden kullanıcıya ek maliyet olmadan çalışır.']
          },
          {
            heading: '4. Fikri Mülkiyet ve Sorumluluk Sınırı',
            paragraphs: ['Üçüncü taraf markalar sahiplerine aittir; nihai fiyat mağaza ödeme ekranında belirlenir.']
          },
          {
            heading: '5. Güncellemeler ve İletişim',
            paragraphs: [`İşletmeci: ${OP.name}, ${FULL_ADDRESS}. İletişim: ${OP.email} · ${OP.phone}. Güncelleme: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'CuponesTech Hakkında',
        subtitle: `66 ülke ve 27 dilde doğrulanmış promosyon kodları ve alışveriş rehberleri sunan bağımsız platform.`,
        operatorCardTitle: 'Editoryal Ekip ve İşletmeci',
        sections: [
          {
            heading: '1. Biz Kimiz',
            paragraphs: [`${OP.platformName} (${OP.website}), ${OP.name} tarafından şeffaf kupon koşulları sunmak amacıyla yönetilen bağımsız bir portaldır.`]
          },
          {
            heading: '2. Kupon Doğrulama Yöntemimiz',
            paragraphs: ['Sahte kod yayınlamayız; her kod ülke, alt limit, son kullanma tarihi ve kanal bakımından kontrol edilir.']
          },
          {
            heading: '3. Editoryal Bağımsızlık ve Şeffaflık',
            paragraphs: ['Gelirler Takeads, Admitad ve AliExpress Portals ağlarından sağlanır ve ziyaretçiye ek ücret yansımaz.']
          },
          {
            heading: '4. Resmi İşletmeci Bilgileri',
            paragraphs: [`Sorumlu işletmeci: ${OP.name}, Adres: ${FULL_ADDRESS}, E-posta: ${OP.email}, Tel: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'İletişim ve Ortaklık Başvuruları',
        subtitle: `${OP.platformName} (${OP.website}) için yasal talepler, iş ortaklıkları ve kupon bildirimleri resmi iletişim kanalları.`,
        operatorCardTitle: 'Resmi İletişim Kanalları',
        sections: [
          {
            heading: '1. Resmi İletişim Bilgileri',
            paragraphs: [`Platform işletmecisi ${OP.name} ile doğrudan iletişime geçebilirsiniz:`],
            bullets: [`E-posta: ${OP.email}`, `Telefon: ${OP.phone}`, `Adres: ${FULL_ADDRESS}`, `Web sitesi: ${OP.website}`]
          },
          {
            heading: '2. Satış Ortaklığı Ağları ve Denetimler',
            paragraphs: ['Takeads, Admitad, AliExpress Portals ve mağaza iş birlikleri için yukarıdaki e-posta adresine yazabilirsiniz.']
          },
          {
            heading: '3. Süresi Dolan Kupon Bildirimi',
            paragraphs: ['Çalışmayan bir kod gördüğünüzde ülkeyi ve kodu paylaşmanız yeterlidir; sayfa hızla güncellenir.']
          },
          {
            heading: '4. Yasal Talepler ve GDPR/CCPA',
            paragraphs: [`Gizlilik veya kaldırma talepleri ${OP.email} üzerinden 24–72 iş saati içinde yanıtlanır.`]
          }
        ]
      }
    },

    sv: {
      terms: {
        title: 'Användarvillkor & Kupongregler',
        subtitle: `Villkor för användning av ${OP.platformName} (${OP.website}), rabattkoders giltighet och affiliate-information.`,
        operatorCardTitle: 'Juridisk plattformsoperatör',
        sections: [
          {
            heading: '1. Tjänstens omfattning',
            paragraphs: [`${OP.platformName} (${OP.website}) är en oberoende informationskatalog. Vi är ingen webbutik och hanterar inga köp eller betalningar.`]
          },
          {
            heading: '2. Kupongernas giltighet och butiksvillkor',
            paragraphs: ['Minsta ordervärde, valuta, giltighetstid och regionala villkor bestäms helt av respektive handlare (t.ex. AliExpress och Temu).']
          },
          {
            heading: '3. Affiliate-upplysning',
            paragraphs: ['Utgående länkar använder rel="noopener noreferrer sponsored" via Takeads, Admitad och AliExpress Portals utan extra kostnad för dig.']
          },
          {
            heading: '4. Immateriella rättigheter & Ansvarsbegränsning',
            paragraphs: ['Tredjepartsvarumärken tillhör sina ägare; slutpriset bekräftas i butikens kassa.']
          },
          {
            heading: '5. Ändringar och kontakt',
            paragraphs: [`Operatör: ${OP.name}, ${FULL_ADDRESS}. Kontakt: ${OP.email} · ${OP.phone}. Uppdaterad: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Om CuponesTech',
        subtitle: `Oberoende internationell guide för verifierade rabattkoder och köptips i 66 länder på 27 språk.`,
        operatorCardTitle: 'Redaktion & Operatör',
        sections: [
          {
            heading: '1. Vilka vi är',
            paragraphs: [`${OP.platformName} (${OP.website}) drivs oberoende av ${OP.name} med fokus på tydliga och verifierade kampanjvillkor.`]
          },
          {
            heading: '2. Verifieringsmetodik',
            paragraphs: ['Vi kontrollerar landstöd, minimibelopp, giltighetsdatum och app/webb-krav innan en kod listas.']
          },
          {
            heading: '3. Oberoende & CPA-transparens',
            paragraphs: ['Plattformen finansieras via Takeads, Admitad och AliExpress Portals utan dolda avgifter för besökare.']
          },
          {
            heading: '4. Officiella operatörsuppgifter',
            paragraphs: [`Ansvarig operatör: ${OP.name}, Adress: ${FULL_ADDRESS}, E-post: ${OP.email}, Tel: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Kontakt & Partnerförfrågningar',
        subtitle: `Officiella kontaktvägar till ${OP.platformName} (${OP.website}) för juridiska frågor, partnerskap och felrapporter.`,
        operatorCardTitle: 'Officiella kontaktuppgifter',
        sections: [
          {
            heading: '1. Officiella kontaktkanaler',
            paragraphs: [`Kontakta plattformsoperatören ${OP.name} direkt via:`],
            bullets: [`E-post: ${OP.email}`, `Telefon: ${OP.phone}`, `Adress: ${FULL_ADDRESS}`, `Webbplats: ${OP.website}`]
          },
          {
            heading: '2. Affiliatenätverk & Efterlevnad',
            paragraphs: ['För ärenden rörande Takeads, Admitad, AliExpress Portals och butikssamarbeten, skriv till adressen ovan.']
          },
          {
            heading: '3. Rapportera utgångna koder',
            paragraphs: ['Ange land och kod via e-post så uppdaterar vi listan skyndsamt.']
          },
          {
            heading: '4. Juridiska ärenden & GDPR/CCPA',
            paragraphs: [`Integritets- och borttagningsförfrågningar besvaras via ${OP.email} inom 24–72 arbetstimmar.`]
          }
        ]
      }
    },

    no: {
      terms: {
        title: 'Bruksvilkår og kupongregler',
        subtitle: `Vilkår for bruk av ${OP.platformName} (${OP.website}), gyldighet for rabattkoder og opplysning om tilknyttede lenker.`,
        operatorCardTitle: 'Juridisk plattformoperatør',
        sections: [
          {
            heading: '1. Tjenestens omfang',
            paragraphs: [`${OP.platformName} (${OP.website}) er en uavhengig informasjonskatalog. Vi er ikke en nettbutikk og behandler ikke kjøp eller betaling.`]
          },
          {
            heading: '2. Kuponggyldighet og butikkvilkår',
            paragraphs: ['Minstekjøp, valuta, utløpsdato og regionale regler styres utelukkende av den enkelte forhandler (som AliExpress og Temu).']
          },
          {
            heading: '3. Erklæring om tilknyttede lenker',
            paragraphs: ['Utgående lenker benytter rel="noopener noreferrer sponsored" via Takeads, Admitad og AliExpress Portals uten ekstra kostnad for deg.']
          },
          {
            heading: '4. Immaterielle rettigheter og ansvarsbegrensning',
            paragraphs: ['Tredjeparts varemerker tilhører sine eiere; endelig pris vises i butikkens kasse.']
          },
          {
            heading: '5. Endringer og kontakt',
            paragraphs: [`Operatør: ${OP.name}, ${FULL_ADDRESS}. Kontakt: ${OP.email} · ${OP.phone}. Oppdatert: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Om CuponesTech',
        subtitle: `Uavhengig internasjonal plattform for verifiserte rabattkoder og kjøpeguider i 66 land på 27 språk.`,
        operatorCardTitle: 'Redaksjon og operatør',
        sections: [
          {
            heading: '1. Hvem vi er',
            paragraphs: [`${OP.platformName} (${OP.website}) drives uavhengig av ${OP.name} for å gi tydelig oversikt over reelle rabattkoder.`]
          },
          {
            heading: '2. Verifiseringsmetodikk',
            paragraphs: ['Vi kontrollerer land, minstekrav, gyldighetsperiode og kanal før en kampanje publiseres.']
          },
          {
            heading: '3. Redaksjonell uavhengighet og CPA-åpenhet',
            paragraphs: ['Driften støttes via Takeads, Admitad og AliExpress Portals uten ekstrakostnad for brukeren.']
          },
          {
            heading: '4. Offisielle operatøropplysninger',
            paragraphs: [`Ansvarlig operatør: ${OP.name}, Adresse: ${FULL_ADDRESS}, E-post: ${OP.email}, Tlf: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Kontakt og partnerhenvendelser',
        subtitle: `Offisielle kontaktkanaler til ${OP.platformName} (${OP.website}) for juridiske spørsmål, partnerskap og kodevarsler.`,
        operatorCardTitle: 'Offisiell kontaktinformasjon',
        sections: [
          {
            heading: '1. Offisielle kontaktkanaler',
            paragraphs: [`Ta direkte kontakt med plattformoperatør ${OP.name} via:`],
            bullets: [`E-post: ${OP.email}`, `Telefon: ${OP.phone}`, `Adresse: ${FULL_ADDRESS}`, `Nettsted: ${OP.website}`]
          },
          {
            heading: '2. Tilknyttede nettverk og samsvarskontroll',
            paragraphs: ['For henvendelser fra Takeads, Admitad, AliExpress Portals og samarbeidspartnere, skriv til e-postadressen over.']
          },
          {
            heading: '3. Rapporter utløpte koder',
            paragraphs: ['Oppgi land og rabattkode på e-post slik at vi kan oppdatere oppføringen raskt.']
          },
          {
            heading: '4. Juridiske henvendelser og GDPR/CCPA',
            paragraphs: [`Personvern- og fjerningsforespørsler via ${OP.email} besvares normalt innen 24–72 arbeidstimer.`]
          }
        ]
      }
    },

    da: {
      terms: {
        title: 'Brugervilkår & Kuponregler',
        subtitle: `Vilkår for brug af ${OP.platformName} (${OP.website}), rabakoders gyldighed og oplysning om affiliatelinks.`,
        operatorCardTitle: 'Juridisk platformsoperatør',
        sections: [
          {
            heading: '1. Tjenestens omfang',
            paragraphs: [`${OP.platformName} (${OP.website}) er et uafhængigt rabatkodekatalog. Vi er ikke en webshop og håndterer ikke ordrer eller betaling.`]
          },
          {
            heading: '2. Kuponers gyldighed & butiksvilkår',
            paragraphs: ['Minimumskøb, valuta, udløbsdato og regionale betingelser fastlægges af de enkelte butikker (som AliExpress og Temu).']
          },
          {
            heading: '3. Affiliate-oplysning',
            paragraphs: ['Udgående links bruger rel="noopener noreferrer sponsored" via Takeads, Admitad og AliExpress Portals uden meromkostning for dig.']
          },
          {
            heading: '4. Immaterielle rettigheder & Ansvarsfraskrivelse',
            paragraphs: ['Tredjepartsvaremærker tilhører deres respektive ejere; endelig pris vises ved betaling hos forhandleren.']
          },
          {
            heading: '5. Ændringer & Kontakt',
            paragraphs: [`Operatør: ${OP.name}, ${FULL_ADDRESS}. Kontakt: ${OP.email} · ${OP.phone}. Opdateret: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Om CuponesTech',
        subtitle: `Uafhængig international platform for verificerede rabatkoder og købsguides i 66 lande på 27 sprog.`,
        operatorCardTitle: 'Redaktion & Operatør',
        sections: [
          {
            heading: '1. Hvem vi er',
            paragraphs: [`${OP.platformName} (${OP.website}) drives uafhængigt af ${OP.name} med fokus på gennemsigtige rabatvilkår.`]
          },
          {
            heading: '2. Verifikationsmetode',
            paragraphs: ['Hver kode kontrolleres for landekrav, minimumskøb, udløbsvindue og app/web-kanal før offentliggørelse.']
          },
          {
            heading: '3. Redaktionel uafhængighed & CPA-gennemsigtighed',
            paragraphs: ['Platformen understøttes via Takeads, Admitad og AliExpress Portals uden ekstra omkostninger for brugere.']
          },
          {
            heading: '4. Officielle operatøroplysninger',
            paragraphs: [`Ansvarlig operatør: ${OP.name}, Adresse: ${FULL_ADDRESS}, E-mail: ${OP.email}, Tlf.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Kontakt & Partnerhenvendelser',
        subtitle: `Officielle kontaktkanaler til ${OP.platformName} (${OP.website}) for juridiske forespørgsler, partnerskaber og fejlrapporter.`,
        operatorCardTitle: 'Officielle kontaktoplysninger',
        sections: [
          {
            heading: '1. Officielle kontaktkanaler',
            paragraphs: [`Kontakt platformsoperatøren ${OP.name} direkte via:`],
            bullets: [`E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Adresse: ${FULL_ADDRESS}`, `Website: ${OP.website}`]
          },
          {
            heading: '2. Partnernetværk & Compliance',
            paragraphs: ['For spørgsmål fra Takeads, Admitad, AliExpress Portals og samarbejdspartnere, skriv til ovenstående e-mail.']
          },
          {
            heading: '3. Rapporter udløbne koder',
            paragraphs: ['Send land og rabatkode til os, så gennemgår og opdaterer vi siden hurtigt.']
          },
          {
            heading: '4. Juridiske anmodninger & GDPR/CCPA',
            paragraphs: [`Privatlivs- og fjernelsesanmodninger via ${OP.email} besvares normalt inden for 24–72 arbejdstimer.`]
          }
        ]
      }
    },

    fi: {
      terms: {
        title: 'Käyttöehdot ja kuponkisäännöt',
        subtitle: `Palvelun ${OP.platformName} (${OP.website}) käyttöehdot, alennuskoodien voimassaolo ja kumppanuusilmoitus.`,
        operatorCardTitle: 'Palvelun oikeudellinen ylläpitäjä',
        sections: [
          {
            heading: '1. Palvelun laajuus ja luonne',
            paragraphs: [`${OP.platformName} (${OP.website}) on riippumaton alennuskoodihakemisto. Emme ole verkkokauppa emmekä käsittele tilauksia tai maksuja.`]
          },
          {
            heading: '2. Kuponkien voimassaolo ja kauppaehdot',
            paragraphs: ['Vähimmäisostos, valuutta, voimassaoloaika ja alueelliset rajoitukset määräytyvät täysin kunkin kaupan (kuten AliExpress ja Temu) ehtojen mukaan.']
          },
          {
            heading: '3. Kumppanuusilmoitus',
            paragraphs: ['Ulkopuoliset linkit käyttävät rel="noopener noreferrer sponsored" -attribuuttia Takeads-, Admitad- ja AliExpress Portals -verkostojen kautta ilman lisäkuluja käyttäjälle.']
          },
          {
            heading: '4. Immateriaalioikeudet ja vastuunrajoitus',
            paragraphs: ['Tavaramerkkien oikeudet kuuluvat haltijoilleen; lopullinen hinta vahvistetaan kaupan kassalla.']
          },
          {
            heading: '5. Muutokset ja yhteystiedot',
            paragraphs: [`Ylläpitäjä: ${OP.name}, ${FULL_ADDRESS}. Yhteys: ${OP.email} · ${OP.phone}. Päivitetty: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Tietoa palvelusta CuponesTech',
        subtitle: `Riippumaton kansainvälinen alennuskoodien ja osto-oppaiden palvelu 66 maassa ja 27 kielellä.`,
        operatorCardTitle: 'Toimitus ja ylläpitäjä',
        sections: [
          {
            heading: '1. Keitä me olemme',
            paragraphs: [`${OP.platformName} (${OP.website}) on ${OP.name}:n ylläpitämä riippumaton sivusto, joka kokoaa selkein ehdoin toimivia etuja.`]
          },
          {
            heading: '2. Kuponkien tarkistusmenettely',
            paragraphs: ['Tarkistamme maakelpoisuuden, vähimmäisoston, voimassaoloajan ja kanavan ennen julkaisua.']
          },
          {
            heading: '3. Toimituksellinen riippumattomuus ja CPA-läpinäkyvyys',
            paragraphs: ['Palvelu rahoitetaan Takeads-, Admitad- ja AliExpress Portals -kumppanuuksilla ilman lisämaksua käyttäjille.']
          },
          {
            heading: '4. Viralliset ylläpitäjätiedot',
            paragraphs: [`Vastuullinen ylläpitäjä: ${OP.name}, Osoite: ${FULL_ADDRESS}, Sähköposti: ${OP.email}, Puh: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Yhteystiedot ja kumppanuudet',
        subtitle: `Viralliset yhteydenottokanavat palveluun ${OP.platformName} (${OP.website}) oikeudellisissa ja kumppanuusasioissa.`,
        operatorCardTitle: 'Viralliset yhteystiedot',
        sections: [
          {
            heading: '1. Viralliset yhteydenottokanavat',
            paragraphs: [`Ota suoraan yhteyttä ylläpitäjään ${OP.name}:`],
            bullets: [`Sähköposti: ${OP.email}`, `Puhelin: ${OP.phone}`, `Osoite: ${FULL_ADDRESS}`, `Verkkosivusto: ${OP.website}`]
          },
          {
            heading: '2. Kumppanuusverkostot ja vaatimustenmukaisuus',
            paragraphs: ['Takeads-, Admitad-, AliExpress Portals- ja kauppiasyhteistyötä koskevat asiat käsitellään yllä olevasta sähköpostista.']
          },
          {
            heading: '3. Ilmoita vanhentuneesta koodista',
            paragraphs: ['Lähetä maa ja toimimaton koodi sähköpostitse, niin päivitämme tiedot nopeasti.']
          },
          {
            heading: '4. Oikeudelliset pyynnöt ja GDPR/CCPA',
            paragraphs: [`Tietosuoja- ja poistopyynnöt osoitteeseen ${OP.email} käsitellään yleensä 24–72 arkipäivän tunnin kuluessa.`]
          }
        ]
      }
    },

    el: {
      terms: {
        title: 'Όροι Χρήσης & Κανόνες Κουπονιών',
        subtitle: `Όροι χρήσης της πλατφόρμας ${OP.platformName} (${OP.website}), εγκυρότητα κωδικών και γνωστοποίηση συνεργασιών.`,
        operatorCardTitle: 'Νόμιμος Διαχειριστής Πλατφόρμας',
        sections: [
          {
            heading: '1. Εύρος & Φύση της Υπηρεσίας',
            paragraphs: [`Το ${OP.platformName} (${OP.website}) είναι ανεξάρτητος κατάλογος κουπονιών. Δεν είμαστε ηλεκτρονικό κατάστημα και δεν διεκπεραιώνουμε πληρωμές.`]
          },
          {
            heading: '2. Ισχύς Κουπονιών & Όροι Εμπόρων',
            paragraphs: ['Το ελάχιστο ποσό, το νόμισμα, η διάρκεια και οι περιορισμοί χώρας ορίζονται αποκλειστικά από κάθε κατάστημα (όπως AliExpress και Temu).']
          },
          {
            heading: '3. Γνωστοποίηση Συνεργατών (Affiliate)',
            paragraphs: ['Οι εξερχόμενοι σύνδεσμοι φέρουν rel="noopener noreferrer sponsored" μέσω Takeads, Admitad και AliExpress Portals χωρίς επιπλέον χρέωση.']
          },
          {
            heading: '4. Πνευματική Ιδιοκτησία & Περιορισμός Ευθύνης',
            paragraphs: ['Τα εμπορικά σήματα ανήκουν στους κατόχους τους· η τελική τιμή επιβεβαιώνεται στο ταμείο του εμπόρου.']
          },
          {
            heading: '5. Τροποποιήσεις & Επικοινωνία',
            paragraphs: [`Διαχειριστής: ${OP.name}, ${FULL_ADDRESS}. Επικοινωνία: ${OP.email} · ${OP.phone}. Ενημέρωση: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'Σχετικά με το CuponesTech',
        subtitle: `Ανεξάρτητος διεθνής οδηγός επαληθευμένων κουπονιών και προσφορών σε 66 χώρες και 27 γλώσσες.`,
        operatorCardTitle: 'Συντακτική Ομάδα & Διαχειριστής',
        sections: [
          {
            heading: '1. Ποιοι Είμαστε',
            paragraphs: [`Το ${OP.platformName} (${OP.website}) λειτουργεί ανεξάρτητα υπό τον ${OP.name} για διαφανή ενημέρωση εκπτώσεων.`]
          },
          {
            heading: '2. Μεθοδολογία Επαλήθευσης',
            paragraphs: ['Ελέγχουμε τη χώρα, το ελάχιστο ποσό, την ημερομηνία λήξης και το κανάλι πριν από κάθε δημοσίευση.']
          },
          {
            heading: '3. Ανεξαρτησία & Διαφάνεια CPA',
            paragraphs: ['Η πλατφόρμα υποστηρίζεται μέσω Takeads, Admitad και AliExpress Portals χωρίς κόστος για τον χρήστη.']
          },
          {
            heading: '4. Επίσημα Στοιχεία Διαχειριστή',
            paragraphs: [`Υπεύθυνος: ${OP.name}, Διεύθυνση: ${FULL_ADDRESS}, Email: ${OP.email}, Τηλ.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Επικοινωνία & Συνεργασίες',
        subtitle: `Επίσημα κανάλια επικοινωνίας του ${OP.platformName} (${OP.website}) για νομικά θέματα, συνεργασίες και αναφορές κωδικών.`,
        operatorCardTitle: 'Επίσημα Στοιχεία Επικοινωνίας',
        sections: [
          {
            heading: '1. Επίσημα Κανάλια Επικοινωνίας',
            paragraphs: [`Επικοινωνήστε απευθείας με τον διαχειριστή ${OP.name}:`],
            bullets: [`Email: ${OP.email}`, `Τηλέφωνο: ${OP.phone}`, `Διεύθυνση: ${FULL_ADDRESS}`, `Ιστότοπος: ${OP.website}`]
          },
          {
            heading: '2. Δίκτυα Συνεργατών & Έλεγχοι',
            paragraphs: ['Για αιτήματα Takeads, Admitad, AliExpress Portals και εμπορικές συνεργασίες γράψτε στο παραπάνω email.']
          },
          {
            heading: '3. Αναφορά Ληγμένων Κωδικών',
            paragraphs: ['Στείλτε τη χώρα και τον κωδικό που δεν λειτουργεί ώστε να ενημερώσουμε άμεσα τη σελίδα.']
          },
          {
            heading: '4. Νομικά Αιτήματα & GDPR/CCPA',
            paragraphs: [`Αιτήματα απορρήτου ή αφαίρεσης περιεχομένου στο ${OP.email} απαντώνται συνήθως εντός 24–72 εργάσιμων ωρών.`]
          }
        ]
      }
    },

    cs: {
      terms: {
        title: 'Podmínky užívání a pravidla kupónů',
        subtitle: `Podmínky používání portálu ${OP.platformName} (${OP.website}), platnost slevových kódů a partnerské prohlášení.`,
        operatorCardTitle: 'Právní provozovatel platformy',
        sections: [
          {
            heading: '1. Rozsah a povaha služby',
            paragraphs: [`${OP.platformName} (${OP.website}) je nezávislý katalog kupónů. Nejsme internetový obchod a nezpracováváme objednávky ani platby.`]
          },
          {
            heading: '2. Platnost kupónů a podmínky obchodníků',
            paragraphs: ['Minimální hodnota košíku, měna, doba platnosti a regionální pravidla se řídí výhradně podmínkami obchodníků (AliExpress, Temu).']
          },
          {
            heading: '3. Affiliate prohlášení',
            paragraphs: ['Odchozí odkazy nesou rel="noopener noreferrer sponsored" a fungují přes Takeads, Admitad a AliExpress Portals bez navýšení ceny pro uživatele.']
          },
          {
            heading: '4. Duševní vlastnictví a omezení odpovědnosti',
            paragraphs: ['Ochranné známky třetích stran náleží jejich vlastníkům; konečná cena je potvrzena v pokladně obchodu.']
          },
          {
            heading: '5. Změny a kontakt',
            paragraphs: [`Provozovatel: ${OP.name}, ${FULL_ADDRESS}. Kontakt: ${OP.email} · ${OP.phone}. Aktualizováno: ${OP.lastUpdated}.`]
          }
        ]
      },
      about: {
        title: 'O platformě CuponesTech',
        subtitle: `Nezávislý mezinárodní katalog ověřených slevových kódů a nákupních průvodců v 66 zemích a 27 jazycích.`,
        operatorCardTitle: 'Redakce a provozovatel',
        sections: [
          {
            heading: '1. Kdo jsme',
            paragraphs: [`${OP.platformName} (${OP.website}) nezávisle provozuje ${OP.name} za účelem přehledné publikace ověřených slev.`]
          },
          {
            heading: '2. Metodika ověřování kupónů',
            paragraphs: ['Před zveřejněním kontrolujeme cílovou zemi, minimální útratu, platnost a kanál uplatnění.']
          },
          {
            heading: '3. Redakční nezávislost a transparentnost CPA',
            paragraphs: ['Provoz je financován prostřednictvím Takeads, Admitad a AliExpress Portals bez jakýchkoli poplatků pro návštěvníky.']
          },
          {
            heading: '4. Oficiální údaje provozovatele',
            paragraphs: [`Odpovědný provozovatel: ${OP.name}, Adresa: ${FULL_ADDRESS}, E-mail: ${OP.email}, Tel.: ${OP.phone}.`]
          }
        ]
      },
      contact: {
        title: 'Kontakt a partnerství',
        subtitle: `Oficiální kontaktní kanály ${OP.platformName} (${OP.website}) pro právní dotazy, spolupráci a hlášení kódů.`,
        operatorCardTitle: 'Oficiální kontaktní údaje',
        sections: [
          {
            heading: '1. Oficiální komunikační kanály',
            paragraphs: [`Provozovatele ${OP.name} můžete kontaktovat přímo na:`],
            bullets: [`E-mail: ${OP.email}`, `Telefon: ${OP.phone}`, `Adresa: ${FULL_ADDRESS}`, `Web: ${OP.website}`]
          },
          {
            heading: '2. Partnerské sítě a audity',
            paragraphs: ['Ohledně Takeads, Admitad, AliExpress Portals a obchodní spolupráce pište na výše uvedený e-mail.']
          },
          {
            heading: '3. Nahlášení neplatného kupónu',
            paragraphs: ['Uveďte zemi a kód v e-mailu a my záznam neprodleně prověříme a aktualizujeme.']
          },
          {
            heading: '4. Právní žádosti a GDPR/CCPA',
            paragraphs: [`Žádosti o ochranu údajů či odstranění odkazů vyřizujeme přes ${OP.email} obvykle do 24–72 pracovních hodin.`]
          }
        ]
      }
    }
  };
}
