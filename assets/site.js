(() => {
  'use strict';

  const rentalUrl = 'https://goorentalcars.com/en/locations/madeira';
  const social = {
    telegram: 'https://t.me/d_g666',
    whatsapp: 'https://wa.me/380666947664',
    instagram: 'https://www.instagram.com/del.g.s',
    facebook: 'https://www.facebook.com/share/p/1H4JShnsSA/'
  };

  const copy = {
    uk: {
      common: {
        navHome: 'Головна', navJourneys: 'Подорожі', navExperiences: 'Враження', navCar: 'Оренда авто', navAbout: 'Про нас', navFaq: 'Питання', navContact: 'Контакти', primaryNav: 'Основна навігація', language: 'Мова',
        enquire: 'Запитати про тур', menuOpen: 'Відкрити меню', menuClose: 'Закрити меню', skip: 'Перейти до основного вмісту',
        brandDesc: 'Невеликі авторські подорожі, уважна організація та знайомство з Мадейрою через її краєвиди й місця.',
        footerExplore: 'Досліджуйте', footerContact: 'Зв’язатися', footerPartner: "Пропозиції авто на Мадейрі",
        footerRights: 'Усі права захищені.', privacy: 'Конфіденційність', externalNote: 'Зовнішній сервіс. Умови оренди визначає обрана прокатна компанія.',
        contactEmail: 'Електронна пошта', contactPhone: 'Телефон', askAvailability: 'Запитати актуальні дати й умови', readMore: 'Детальніше', bookViaTelegram: 'Написати у Telegram', bookViaWhatsApp: 'Написати у WhatsApp',
        currencyNote: 'Актуальну вартість та доступність підтверджуємо перед бронюванням.'
      },
      home: {
        eyebrow: 'Авторські подорожі · Мадейра', titleA: 'Мадейра —', titleB: 'острів, який відчувається.', lead: "Невеликі групи, продумані маршрути та турбота про деталі — для знайомства з Мадейрою у приємному ритмі.",
        exploreTours: 'Переглянути подорожі', exploreIsland: 'Відкрити Мадейру', imageCaption: 'Атлантичне узбережжя Мадейри',
        stripOne: 'Малі групи — до 6 гостей', stripTwo: 'Супровід українською, англійською та словацькою', stripThree: 'Маршрути островом із трансфером',
        introEyebrow: 'De’Lana Tour', introTitle: 'Подорожі з увагою до того, що справді важливо', introText: 'De’Lana Tour організовує знайомство з Мадейрою через її природу, узбережжя та місцеві міста. Ми допомагаємо поєднати маршрут, проживання й трансфери в одну зрозумілу подорож.',
        featureEyebrow: 'Наша подорож', featureTitle: 'Сім днів гармонії', featureText: 'Авторська програма на острові: чотири екскурсійні дні, проживання та супровід. Дати й умови на сайті не оновлюються автоматично — напишіть нам, щоб підтвердити наступний виїзд.',
        duration: '7 днів', fromPrice: 'Вартість — за запитом', featureDetails: 'Переглянути програму',
        reasonsEyebrow: 'Як ми подорожуємо', reasonsTitle: 'Організовано, особисто, без поспіху',
        reasonOneTitle: 'Невеликий формат', reasonOneText: 'У програмі туру зазначені групи до шести гостей. Склад наступної групи підтверджуємо окремо.',
        reasonTwoTitle: 'Зрозумілий супровід', reasonTwoText: 'Для туру вказані українська, англійська та словацька мови. Уточніть доступність потрібної мови перед бронюванням.',
        reasonThreeTitle: 'Продумані маршрути', reasonThreeText: 'Програма поєднує захід острова, східне узбережжя, гори та Фуншал.',
        reasonFourTitle: 'Турбота про логістику', reasonFourText: 'У програмі передбачені трансфери та підтримка під час подорожі. Деталі надаємо до підтвердження заявки.',
        islandEyebrow: 'Відкрийте острів', islandTitle: 'Зелені схили. Атлантичний обрій.', islandText: "Місця з програми De’Lana Tour і краєвиди, що створюють характер Мадейри.",
        expEyebrow: 'Враження', expTitle: 'Мадейра різна — і в цьому її чарівність', expText: 'Ці місця — ідеї для натхнення. Окремі відвідування залежать від маршруту, погоди й умов конкретної подорожі.',
        expOneTitle: 'Природа й стежки', expOneText: 'Левади, оглядові майданчики та гірські ландшафти. Рівень маршруту й доступність варто уточнювати для кожної поїздки.',
        expTwoTitle: 'Узбережжя й океан', expTwoText: 'Вулканічні береги, природні басейни та північні краєвиди. Купання й зупинки залежать від погоди.',
        expThreeTitle: 'Міста й місцева культура', expThreeText: 'Фуншал, Сантана, ринки, сади та невеликі містечка — острів відкривається не лише з дороги.',
        carEyebrow: "Мадейра · подорож із De’Lana Tour", carTitle: "Зручне доповнення до поїздок островом", carText: "Перегляньте авто на потрібні дати через GooRentalCars — для поїздок під час перебування на Мадейрі та до місць маршруту.", carCta: "Переглянути варіанти авто",
        reviewsEyebrow: 'Відгуки мандрівників', reviewsTitle: 'Слова тих, хто вже побував на острові', reviewsText: 'Перегляньте відгуки на Facebook. На сайті не показуємо непідтверджені цитати чи рейтинги.', reviewsCta: 'Відкрити Facebook',
        finalTitle: 'Мадейра починається з розмови', finalText: 'Розкажіть, коли хотіли б приїхати та який формат подорожі вам підходить. Ми відповімо й підтвердимо актуальні умови.', finalCta: 'Написати команді'
      },
      journeys: {
        eyebrow: 'Подорожі De’Lana Tour', title: 'Острів у продуманому ритмі', lead: 'Авторська семиденна програма Мадейрою. Дати, ціни та наявність місць потрібно підтвердити перед бронюванням.',
        tourTitle: 'Сім днів гармонії', tourText: 'Проживання, чотири екскурсії, супровід і трансфери — в одному маршруті знайомства з Мадейрою.',
        tourMeta: '7 днів · Малі групи · Українська / англійська / словацька', priceTitle: 'Вартість і дати', priceText: 'Попередні ціни та дати, опубліковані раніше, можуть бути неактуальними. Запитайте поточну пропозицію — підтвердимо письмово.',
        details: 'Програма й умови', inclusionsTitle: 'Що описано в програмі', inclusions: 'Проживання в апартаментах; чотири екскурсії; супровід гіда та підтримка; страхування на маршрутах наземних екскурсій. Точний склад пакета підтверджується до оплати.',
        bookingTitle: 'Заявка не є підтвердженим бронюванням', bookingText: 'Напишіть нам, щоб уточнити найближчі дати, ціну, доступність і умови. Місце закріплюється лише після узгодження та оформлення.',
        tailorTitle: 'Потрібен інший формат?', tailorText: "Обговорімо індивідуальну екскурсію або зміни до програми.", tailorCta: 'Обговорити запит'
      },
      trip: {
        eyebrow: 'Авторська програма · 7 днів', title: 'Сім днів гармонії', lead: 'Знайомство із західною та східною Мадейрою, гірськими панорамами, садами й атмосферою Фуншала.',
        overviewTitle: 'Про подорож', overviewText: 'Програма поєднує чотири екскурсійні дні з часом на прибуття, відпочинок і завершення подорожі. Групи — до шести гостей за описом туру. Локації та порядок можуть змінюватися через погоду й дорожні умови.',
        stayTitle: 'Проживання', stayText: 'У програмі зазначене проживання в комфортних апартаментах. Конкретний об’єкт і конфігурацію кімнат узгоджуємо окремо.',
        includedTitle: 'Заявлені складові', includedText: 'Чотири екскурсії, супровід гіда, підтримка під час подорожі та страхування на маршрутах наземних екскурсій. Деталі підтверджуються у пропозиції до бронювання.',
        datesTitle: 'Дати та вартість', datesText: 'Поточний розклад і ціна не публікуються автоматично. Попередні значення €790 за одномісне та €590 за двомісне розміщення потребують підтвердження. Запитайте актуальну пропозицію.',
        itineraryTitle: 'Програма за днями', itineraryIntro: 'План може коригуватися залежно від погоди та умов на острові.',
        day1Title: 'Прибуття на Мадейру', day1Text: 'Зустріч в аеропорту Cristiano Ronaldo та трансфер до апартаментів.',
        day2Title: 'Західна Мадейра · 09:00–17:00', day2Text: 'Виїзд із Фуншала. Ліс Фанал — стародавні лаврові дерева й прогулянка туманним лісом; за погодою локацію можуть перенести. Ilhéus da Ribeira da Janela — вулканічні скелі біля океану. Véu da Noiva — водоспад на північному узбережжі. Порту-Моніш — природні лавові басейни; купання залежить від погоди. Обід у місцевому ресторані. Понта-ду-Сол — якщо дозволить час. Повернення до Фуншала.',
        day3Title: 'Схід острова та узбережжя · 09:00–17:00', day3Text: 'Сантана — традиційні будиночки із солом’яними дахами; краєвид біля Quinta do Furão. Miradouro do Guindaste — панорама північного берега. Порту-да-Круш — океанське містечко та відвідування ромового заводу за програмою. Обід на північному сході. Prainha do Caniçal — можлива зупинка за часом і погодою. Ponta de São Lourenço — півострів «хвіст дракона». Повернення до Фуншала.',
        day4Title: 'Гірські панорами Мадейри', day4Text: 'Eira do Serrado — вид на долину та Curral das Freiras. Cabo Girão — оглядовий майданчик над Атлантикою. Cristo Rei — статуя над океаном. Вечеря в гірській колибі зазначена в програмі. Завершення на Pico do Arieiro (1818 м), якщо дозволять умови. Повернення до готелю.',
        day5Title: 'Фуншал і сади Монте', day5Text: 'Історичний центр Фуншала, архітектура, сади, ринки й вулиці міста. Далі — палац і ботанічний сад Монте. Спуск на плетених санях-тобоганах можливий за бажанням і оплачується окремо, якщо це підтверджує оператор. Повернення до готелю.',
        day6Title: 'Вільний день або програма-сюрприз', day6Text: 'Шостий день описаний як вільний або сюрприз від команди. Наповнення уточнюється перед поїздкою.',
        day7Title: 'Завершення подорожі', day7Text: 'Вільний час і підготовка до трансферу в аеропорт. Час виїзду узгоджується з рейсом.',
        faqTitle: 'Перед бронюванням', faqQ1: 'Чи ці дати актуальні?', faqA1: 'Актуальні дати та наявність місць підтверджує команда у відповіді на запит. Інформація на цій сторінці не є системою реального часу.',
        faqQ2: 'Чи входять авіаквитки та харчування?', faqA2: 'Ці позиції не вказані в описі програми. Попросіть повний перелік включень і додаткових витрат до оплати.',
        faqQ3: 'Чи це миттєве бронювання?', faqA3: 'Ні. Спершу команда має підтвердити дату, вільні місця, ціну та умови. Бронювання оформлюється окремо.'
      },
      experiences: {
        eyebrow: 'Ідеї для острова', title: 'Враження, з яких складається Мадейра', lead: 'Місця та заняття для натхнення. Це не перелік гарантованих або окремо заброньованих послуг De’Lana Tour.',
        note: 'Доступність локацій, погодні умови та формат відвідування можуть відрізнятися. Уточнюйте, що входить у конкретну подорож.',
        fanalTitle: 'Ліс Фанал', fanalText: 'Лавровий ліс на плато Паул-да-Серра. Туман і видимість змінюються протягом дня; маршрут залежить від погоди.',
        coastTitle: 'Порту-Моніш', coastText: 'Північне узбережжя та природні лавові басейни. Умови купання визначаються погодою й правилами місця.',
        eastTitle: 'Понта-де-Сан-Лоренсу', eastText: 'Сухі вулканічні схили й широкі океанські краєвиди на східному кінці острова.',
        cityTitle: 'Фуншал і Монте', cityText: 'Історичний центр, сади, ринок і пагорб Монте. Квитки та окремі розваги уточнюються на місці.',
        santanaTitle: 'Сантана', santanaText: 'Традиційні будинки та гірські краєвиди півночі Мадейри.',
        caboTitle: 'Cabo Girão', caboText: 'Високий морський урвищний берег і оглядовий майданчик над Атлантичним океаном.'},

      car: {
        eyebrow: "Авто для поїздки на Мадейру",
        title: "Зручне доповнення до вашої подорожі",
        lead: "Перегляньте авто на потрібні дати через GooRentalCars — для поїздок під час вашого перебування на острові, екскурсійних зупинок або повсякденних справ.",
        findCar: "Переглянути доступні авто",
        labelRoute: "Мадейра · подорож із De’Lana Tour",
        whyTitle: "Авто, що пасує вашим планам",
        whyOne: "Зручно дістатися до місця зустрічі чи зупинок екскурсії.",
        whyTwo: "Обрати комфортний варіант для родини або групи.",
        whyThree: "Додати до дня потрібний трансфер чи зупинку.",
        whyFour: "Знайти авто на додатковий день або для особистих справ.",
        labelExternal: "Автомобілі на Мадейрі",
        partnerTitle: "Перегляньте пропозиції GooRentalCars",
        partnerText: "Порівняйте моделі, ціни та умови для потрібних дат. У каталозі GooRentalCars відображається актуальна наявність і параметри конкретної пропозиції.",
        partnerCta: "Відкрити каталог авто",
        partnerLinkLabel: "Переглянути пропозиції авто на GooRentalCars",
        partnerDisclosure: "GooRentalCars — зовнішня платформа бронювання. Наявність, договір, оплата та умови оренди підтверджуються обраним прокатним оператором.",
        labelBooking: "Кілька простих кроків",
        stepsTitle: "Перевірте умови перед бронюванням",
        step1: "Відкрийте каталог авто на Мадейрі.",
        step2: "Вкажіть дати й місце отримання.",
        step3: "Порівняйте моделі, ціни та умови.",
        step4: "Підтвердіть бронювання на GooRentalCars.",
        termsText: "Наявність, депозит, страхування, вимоги до водія, місце видачі та повернення залежать від пропозиції. Перевірте повні умови до оплати.",
        faqTitle: "Оренда авто · запитання",
        faqHeading: "Що варто знати про авто",
        faq1q: "Чи входить оренда авто до туру De’Lana Tour?",
        faq1a: "Транспорт зазначений у програмі кожної подорожі. Якщо потрібне окреме авто, актуальні пропозиції та умови можна переглянути на GooRentalCars.",
        faq2q: "Хто надає автомобіль?",
        faq2a: "GooRentalCars показує пропозиції прокатних компаній. Договір оренди укладається з оператором, зазначеним в обраній пропозиції.",
        faq3q: "Чи потрібна кредитна картка або депозит?",
        faq3a: "Вимоги різняться залежно від оператора й обраних умов. Перевірте правила конкретної пропозиції до бронювання.",
        faq4q: "Чи входить страхування?",
        faq4a: "Покриття й винятки залежать від пропозиції. Ознайомтеся з описом страхування перед оплатою.",
        faq5q: "Де забирати та повертати авто?",
        faq5a: "Місце, час і процедура отримання та повернення вказані в умовах обраної пропозиції.",
        faq6q: "Чи можна скасувати бронювання?",
        faq6a: "Правила скасування відрізняються між пропозиціями. Перевірте їх до оплати.",
        contactEyebrow: "De’Lana Tour · планування поїздки",
        contactTitle: "Потрібна порада щодо транспорту?",
        contactText: "Напишіть команді, щоб обговорити екскурсії та транспорт, зазначений у програмі вашої подорожі.",
        contactCta: "Зв’язатися з De’Lana Tour"
      },
      about: {
        eyebrow: 'Про De’Lana Tour', title: 'Мадейра — ближче, коли подорож продумана', lead: "Ми допомагаємо познайомитися з островом через продумані маршрути та уважну організацію подорожі.",
        approachTitle: 'Особистий формат і увага до деталей', approachText: "De’Lana Tour — туристичний проєкт, зосереджений на Мадейрі. У програмі — невеликі групи, екскурсійні маршрути, супровід і трансфери. Ми не додаємо непідтверджені історії про нагороди, команду чи досвід.",
        factsTitle: 'Що зазначено в програмі', factOne: 'Групи до шести гостей', factTwo: 'Супровід українською, англійською або словацькою', factThree: 'Трансфери на маршрутах туру', factFour: "Проживання зазначене в програмі подорожі",
        finalTitle: 'Є запитання про формат подорожі?', finalCta: 'Зв’язатися з нами'
      },
      contact: {
        eyebrow: "Зв’язок із командою",
        title: "Розкажіть про свою подорож",
        lead: "Оберіть зручний канал зв’язку. Ми допоможемо з питаннями про подорожі De’Lana Tour, дати та актуальну наявність.",
        channelsTitle: "Напишіть нам",
        socialTitle: "Обирайте зручний спосіб зв’язку",
        socialLead: "Напишіть на платформі, якою користуєтеся найчастіше. Ми відповімо щодо подорожей De’Lana Tour.",
        telegramNote: "Запитання про подорожі й дати",
        whatsappNote: "Зручний спосіб обговорити ваші плани",
        instagramNote: "Мадейра, фото та новини",
        facebookNote: "Новини, фото й відгуки гостей",
        telegramAria: "Написати De’Lana Tour у Telegram",
        whatsappAria: "Написати De’Lana Tour у WhatsApp",
        instagramAria: "Відкрити Instagram De’Lana Tour",
        facebookAria: "Відкрити сторінку De’Lana Tour у Facebook",
        bookingNote: "Запит не є підтвердженим бронюванням. Дати, наявність, вартість та умови підтверджуються командою."
      },
      faq: {
        eyebrow: 'Підготовка до поїздки', title: 'Відповіді на поширені запитання', lead: 'Якщо не знайшли потрібної інформації — напишіть нам до бронювання.',
        q1: 'Як дістатися до Мадейри?', a1: 'У попередньому описі De’Lana Tour згадували допомогу з пошуком рейсів із Варшави, Кракова або Будапешта. Уточніть, чи доступна ця допомога на потрібні дати.',
        q2: 'Яка фізична підготовка потрібна?', a2: 'У попередньому описі маршрути визначені як середнього рівня, з прогулянками до 10 км. Складність залежить від конкретного дня; попросіть актуальний опис перед поїздкою.',
        q3: 'Що взяти з собою?', a3: 'У попередньому списку були трекінгове взуття, вітрівка, фліс, купальник, сонцезахисний крем та окуляри. Попросіть актуальний чекліст перед виїздом.',
        q4: 'Які умови оплати?', a4: 'На попередній версії сайту було зазначено передоплату 10% та оплату решти за два тижні до туру або готівкою на місці. Ці умови потребують підтвердження; актуальні правила надішлемо до бронювання.',
        q5: 'Чи потрібна віза?', a5: 'Візові правила залежать від громадянства, типу паспорта й тривалості поїздки та можуть змінюватися. Перевірте актуальні вимоги у компетентних органах перед подорожжю.',
        q6: 'Як підтверджується бронювання?', a6: 'Спершу команда підтверджує дату, наявність, ціну та умови. Після узгодження надаються договір і подальші кроки. Запит через сайт сам по собі не є бронюванням.',
        q7: "Чи можна орендувати авто для поїздок під час туру?", a7: "Так, можна переглянути окремі пропозиції GooRentalCars. Транспорт, який уже включений у програму De’Lana Tour, зазначається в описі конкретної подорожі.",
        q8: "Хто надає автомобіль і встановлює умови оренди?", a8: "GooRentalCars показує пропозиції прокатних компаній. Доступність, договір і правила оренди підтверджуються безпосередньо для обраної пропозиції."
      },
      privacy: {
        eyebrow: 'Юридична інформація', title: 'Конфіденційність', lead: "Як працюють посилання на контакти та зовнішні сервіси на цьому сайті.",
        h1: "Зв’язок із De’Lana Tour", p1: "Цей статичний сайт не збирає та не зберігає інформацію, яку ви вводите деінде. Якщо ви звертаєтеся до De’Lana Tour через соцмережу, месенджер або електронну пошту, повідомлення обробляється відповідною платформою за її правилами й політикою конфіденційності.",
        h2: "Зовнішні сервіси", p2: "Посилання на GooRentalCars, соцмережі та інші зовнішні сайти ведуть до сервісів третіх сторін. Цей сайт не контролює обробку персональних даних на них. Також сайт завантажує шрифти Google Fonts.",
        h3: 'Аналітика та cookies', p3: 'У поточній версії сайту не підключено аналітику, рекламні пікселі або необов’язкові cookies. Якщо це зміниться, політику потрібно оновити до запуску таких інструментів.',
        updated: "Перед використанням як юридичного документа цю сторінку потрібно переглянути й затвердити."
      }
    },
    en: {
      common: {
        navHome: 'Home', navJourneys: 'Journeys', navExperiences: 'Experiences', navCar: 'Car rental', navAbout: 'About', navFaq: 'FAQ', navContact: 'Contact', primaryNav: 'Main navigation', language: 'Language',
        enquire: 'Ask about a journey', menuOpen: 'Open menu', menuClose: 'Close menu', skip: 'Skip to main content',
        brandDesc: 'Small-group journeys, thoughtful planning and a closer look at Madeira through its landscapes and local places.',
        footerExplore: 'Explore', footerContact: 'Get in touch', footerPartner: "Car offers in Madeira",
        footerRights: 'All rights reserved.', privacy: 'Privacy', externalNote: 'External service. Rental terms are set by the selected rental company.',
        contactEmail: 'Email', contactPhone: 'Phone', askAvailability: 'Ask about current dates and terms', readMore: 'View details', bookViaTelegram: 'Message on Telegram', bookViaWhatsApp: 'Message on WhatsApp',
        currencyNote: 'Current price and availability are confirmed before booking.'
      },
      home: {
        eyebrow: 'Madeira journeys · thoughtfully arranged', titleA: 'Madeira —', titleB: 'an island to feel.', lead: "Small groups, thoughtful routes and care for the details — a considered introduction to Madeira.",
        exploreTours: 'Explore journeys', exploreIsland: 'Discover Madeira', imageCaption: 'Madeira’s Atlantic coast',
        stripOne: 'Small groups of up to 6 guests', stripTwo: 'Support in Ukrainian, English and Slovak', stripThree: 'Island routes with transfers',
        introEyebrow: 'De’Lana Tour', introTitle: 'Travel shaped around what matters', introText: 'De’Lana Tour arranges ways to discover Madeira through its nature, coastline and local towns. We help bring routes, accommodation and transfers together into one clear trip.',
        featureEyebrow: 'Our journey', featureTitle: 'Seven Days of Harmony', featureText: 'A Madeira programme with four excursion days, accommodation and support. Dates and terms are not updated automatically — contact us to confirm the next departure.',
        duration: '7 days', fromPrice: 'Price on request', featureDetails: 'View the itinerary',
        reasonsEyebrow: 'How we travel', reasonsTitle: 'Thoughtful planning, a personal pace',
        reasonOneTitle: 'Small-group format', reasonOneText: 'The programme describes groups of up to six guests. The next group size is confirmed individually.',
        reasonTwoTitle: 'Language support', reasonTwoText: 'Ukrainian, English and Slovak are listed for the programme. Ask which language is available before booking.',
        reasonThreeTitle: 'Considered routes', reasonThreeText: 'The programme brings together the west of the island, the eastern coast, mountains and Funchal.',
        reasonFourTitle: 'Practical planning', reasonFourText: 'Transfers and support are described as part of the trip. Details are provided before an enquiry is confirmed.',
        islandEyebrow: 'Discover the island', islandTitle: 'Green slopes. Atlantic horizons.', islandText: "Places from the De’Lana Tour programme and views that capture Madeira.",
        expEyebrow: 'Experiences', expTitle: 'Madeira has many sides', expText: 'These places are inspiration. Individual visits depend on the route, weather and arrangements for each trip.',
        expOneTitle: 'Nature and trails', expOneText: 'Levada walks, viewpoints and mountain scenery. Ask about the level and availability of a route for your dates.',
        expTwoTitle: 'Coast and ocean', expTwoText: 'Volcanic shores, natural pools and northern views. Swimming and stops depend on conditions.',
        expThreeTitle: 'Towns and local culture', expThreeText: 'Funchal, Santana, markets, gardens and small towns reveal more than the island’s roads.',
        carEyebrow: "Madeira · your De’Lana Tour trip", carTitle: "A useful extra for trips around the island", carText: "Browse cars for your dates through GooRentalCars — for trips during your Madeira stay or to places on your tour route.", carCta: "View car options",
        reviewsEyebrow: 'Traveller feedback', reviewsTitle: 'Hear from people who have visited', reviewsText: 'Browse feedback on Facebook. We do not display unverified quotations or ratings on this site.', reviewsCta: 'Visit Facebook',
        finalTitle: 'A Madeira trip starts with a conversation', finalText: 'Tell us when you hope to visit and what kind of trip you have in mind. We will reply with current terms and availability.', finalCta: 'Contact the team'
      },
      journeys: {
        eyebrow: 'De’Lana Tour journeys', title: 'A thoughtfully paced island stay', lead: 'A seven-day Madeira programme. Dates, prices and places must be confirmed before booking.',
        tourTitle: 'Seven Days of Harmony', tourText: 'Accommodation, four excursions, guide support and transfers in one introduction to Madeira.',
        tourMeta: '7 days · Small groups · Ukrainian / English / Slovak', priceTitle: 'Dates and price', priceText: 'Previously published dates and prices may be out of date. Ask for the current offer and we will confirm it in writing.',
        details: 'Itinerary and details', inclusionsTitle: 'Described in the programme', inclusions: 'Apartment accommodation; four excursions; guide support; insurance on land excursion routes. The exact package is confirmed before payment.',
        bookingTitle: 'An enquiry is not a confirmed booking', bookingText: 'Contact us to confirm upcoming dates, price, places and terms. A place is secured only after agreement and booking paperwork.',
        tailorTitle: 'Looking for something different?', tailorText: "Ask us about a private excursion or changes to the programme.", tailorCta: 'Discuss your plans'
      },
      trip: {
        eyebrow: 'Signature programme · 7 days', title: 'Seven Days of Harmony', lead: 'Discover Madeira’s western and eastern shores, mountain views, gardens and the atmosphere of Funchal.',
        overviewTitle: 'About the journey', overviewText: 'The programme combines four excursion days with time for arrival, rest and departure. Groups of up to six guests are listed in the tour description. Locations and order may change with weather and road conditions.',
        stayTitle: 'Accommodation', stayText: 'The programme mentions comfortable apartment accommodation. The specific property and room arrangement are confirmed separately.',
        includedTitle: 'Described inclusions', includedText: 'Four excursions, guide support, trip assistance and insurance on land excursion routes. Details are confirmed in the offer before booking.',
        datesTitle: 'Dates and price', datesText: 'The current schedule and price are not published automatically. Earlier figures of €790 for a single room and €590 for a shared room require confirmation. Ask for the current offer.',
        itineraryTitle: 'Day-by-day itinerary', itineraryIntro: 'The plan may change with weather and local conditions.',
        day1Title: 'Arrival in Madeira', day1Text: 'Meet at Cristiano Ronaldo Airport and transfer to the apartment.',
        day2Title: 'Western Madeira · 09:00–17:00', day2Text: 'Depart Funchal. Fanal Forest, with ancient laurel trees and a walk through the mist; weather may move this stop. Ilhéus da Ribeira da Janela, volcanic rocks by the ocean. Véu da Noiva, a coastal waterfall. Porto Moniz and its natural lava pools; swimming depends on conditions. Lunch at a local restaurant. Ponta do Sol if time allows. Return to Funchal.',
        day3Title: 'Eastern island and coast · 09:00–17:00', day3Text: 'Santana and its traditional thatched houses, with a viewpoint near Quinta do Furão. Miradouro do Guindaste above the north coast. Porto da Cruz and a visit to a rum distillery as described in the programme. Lunch in the northeast. Prainha do Caniçal if time and weather allow. Ponta de São Lourenço, the island’s dragon-tail peninsula. Return to Funchal.',
        day4Title: 'Mountain panoramas', day4Text: 'Eira do Serrado above the valley and Curral das Freiras. Cabo Girão above the Atlantic. Cristo Rei overlooking the ocean. The programme lists dinner at a mountain hut. Finish at Pico do Arieiro (1,818 m) if conditions allow. Return to the hotel.',
        day5Title: 'Funchal and Monte gardens', day5Text: 'Explore Funchal’s historic centre, architecture, gardens, market and streets. Then visit Monte Palace and its botanical garden. A wicker toboggan ride is optional and may be charged separately if confirmed by the operator. Return to the hotel.',
        day6Title: 'Free time or a surprise programme', day6Text: 'Day six is described as free time or a surprise from the team. The details are confirmed before the trip.',
        day7Title: 'Departure', day7Text: 'Free time and preparation for the airport transfer. Departure time is coordinated with your flight.',
        faqTitle: 'Before you book', faqQ1: 'Are these dates current?', faqA1: 'The team confirms current dates and places when you enquire. This page is not connected to a live availability system.',
        faqQ2: 'Are flights and meals included?', faqA2: 'These items are not listed in the programme description. Ask for a full list of inclusions and additional costs before paying.',
        faqQ3: 'Is this an instant booking?', faqA3: 'No. The team must first confirm the date, places, price and terms. Booking is completed separately.'
      },
      experiences: {
        eyebrow: 'Ideas for the island', title: 'Experiences that make Madeira', lead: 'Places and activities for inspiration. This is not a list of guaranteed or separately bookable De’Lana Tour services.',
        note: 'Access, weather and visit arrangements can vary. Ask what is included in a specific trip.',
        fanalTitle: 'Fanal Forest', fanalText: 'Laurel forest on the Paúl da Serra plateau. Mist and visibility change through the day; routes depend on conditions.',
        coastTitle: 'Porto Moniz', coastText: 'Northern coastline and natural lava pools. Swimming depends on weather and local rules.',
        eastTitle: 'Ponta de São Lourenço', eastText: 'Dry volcanic slopes and wide ocean views at Madeira’s eastern tip.',
        cityTitle: 'Funchal and Monte', cityText: 'Historic streets, gardens, the market and Monte hill. Tickets and optional activities should be checked locally.',
        santanaTitle: 'Santana', santanaText: 'Traditional houses and mountain scenery in the north of Madeira.',
        caboTitle: 'Cabo Girão', caboText: 'A high sea cliff and viewpoint above the Atlantic.'},

      car: {
        eyebrow: "Cars for your Madeira trip",
        title: "A useful extra for your time on the island",
        lead: "Browse cars for your dates through GooRentalCars — for an excursion stop, a trip during your stay, or everyday needs.",
        findCar: "View available cars",
        labelRoute: "Madeira · your De’Lana Tour trip",
        whyTitle: "Car options that fit your plans",
        whyOne: "Reach meeting points and excursion stops with ease.",
        whyTwo: "Choose a comfortable option for your group or family.",
        whyThree: "Add a transfer or stop that suits your schedule.",
        whyFour: "Find a vehicle for an extra day or practical needs.",
        labelExternal: "Car options · Madeira",
        partnerTitle: "See available cars with GooRentalCars",
        partnerText: "Browse car models, prices and conditions for your dates. The GooRentalCars catalogue shows current availability and lets you review each rental offer.",
        partnerCta: "Browse GooRentalCars cars",
        partnerLinkLabel: "Browse car offers on GooRentalCars",
        partnerDisclosure: "GooRentalCars is an external booking platform. Availability, contract, payment and rental terms are confirmed with the selected provider.",
        labelBooking: "A few simple steps",
        stepsTitle: "Check the details before booking",
        step1: "Open the Madeira car catalogue.",
        step2: "Enter your dates and pick-up point.",
        step3: "Compare models, prices and rental terms.",
        step4: "Confirm your booking through GooRentalCars.",
        termsText: "Availability, deposit, insurance, driver requirements, pick-up and return rules vary by offer. Check the full terms before payment.",
        faqTitle: "Car rental · questions",
        faqHeading: "What to know about car options",
        faq1q: "Is a rental car included in a De’Lana Tour?",
        faq1a: "Transport details are listed in each trip programme. If you need a separate vehicle, check current offers and terms on GooRentalCars.",
        faq2q: "Who provides the car?",
        faq2a: "GooRentalCars lists offers from rental providers. The rental agreement is made with the provider shown in the selected offer.",
        faq3q: "Do I need a credit card or deposit?",
        faq3a: "Requirements differ by provider and offer. Check the specific terms before booking.",
        faq4q: "Is insurance included?",
        faq4a: "Cover and exclusions depend on the offer. Read the insurance details before paying.",
        faq5q: "Where do I pick up and return the car?",
        faq5a: "Location, time and handover process are shown in the selected offer terms.",
        faq6q: "Can I cancel a booking?",
        faq6a: "Cancellation rules vary between offers. Check them before paying.",
        contactEyebrow: "De’Lana Tour · trip planning",
        contactTitle: "Need help with transport for your trip?",
        contactText: "Message our team to discuss your excursion plans and the transport details listed for your tour.",
        contactCta: "Contact De’Lana Tour"
      },
      about: {
        eyebrow: 'About De’Lana Tour', title: 'Madeira feels closer when the trip is well planned', lead: "We help visitors discover the island through considered routes and thoughtful trip planning.",
        approachTitle: 'A personal format, attention to detail', approachText: "De’Lana Tour is a travel project focused on Madeira. Its programme describes small groups, excursion routes, guide support and transfers. We do not add unverified stories about awards, staff or company history.",
        factsTitle: 'What the programme describes', factOne: 'Groups of up to six guests', factTwo: 'Support in Ukrainian, English or Slovak', factThree: 'Transfers on tour routes', factFour: "Accommodation listed in the trip programme",
        finalTitle: 'Questions about the journey?', finalCta: 'Get in touch'
      },
      contact: {
        eyebrow: "Talk to the team",
        title: "Tell us about your trip",
        lead: "Choose the channel that is most convenient for you. We can help with De’Lana Tour journey details, dates and current availability.",
        channelsTitle: "Contact channels",
        socialTitle: "We are here to help plan your Madeira trip",
        socialLead: "Message us on your preferred platform. We will reply with current information about De’Lana Tour journeys.",
        telegramNote: "Questions about trips and dates",
        whatsappNote: "A convenient way to discuss your plans",
        instagramNote: "Madeira moments and updates",
        facebookNote: "News, photos and guest feedback",
        telegramAria: "Contact De’Lana Tour on Telegram",
        whatsappAria: "Contact De’Lana Tour on WhatsApp",
        instagramAria: "Follow De’Lana Tour on Instagram",
        facebookAria: "Visit De’Lana Tour on Facebook",
        bookingNote: "An enquiry is not a confirmed booking. Dates, availability, price and terms are confirmed with the team."
      },
      faq: {
        eyebrow: 'Planning your trip', title: 'Frequently asked questions', lead: 'If you cannot find what you need, contact us before booking.',
        q1: 'How do I get to Madeira?', a1: 'An earlier De’Lana Tour description mentioned help finding flights from Warsaw, Kraków or Budapest. Ask whether this support is available for your dates.',
        q2: 'What level of fitness is needed?', a2: 'The earlier description called the routes moderate, with walks up to 10 km. Difficulty varies by day; ask for the current route details before travelling.',
        q3: 'What should I pack?', a3: 'The earlier list included hiking shoes, a windbreaker, fleece, swimwear, sunscreen and sunglasses. Ask for the current checklist before departure.',
        q4: 'What are the payment terms?', a4: 'The previous site stated a 10% deposit and the balance two weeks before the tour or in cash locally. These terms need confirmation; current rules will be sent before booking.',
        q5: 'Do I need a visa?', a5: 'Visa rules depend on nationality, passport type and length of stay and can change. Check current requirements with the relevant authorities before travelling.',
        q6: 'How is a booking confirmed?', a6: 'The team first confirms the date, availability, price and terms. A contract and next steps follow after agreement. A website enquiry is not itself a booking.',
        q7: "Can I rent a car for trips during my tour?", a7: "Yes. Separate offers are available through GooRentalCars. Transport included in a De’Lana Tour programme is listed in the details of each trip.",
        q8: "Who provides the car and sets the rental terms?", a8: "GooRentalCars lists offers from rental providers. Availability, the rental agreement and conditions are confirmed for the selected offer."
      },
      privacy: {
        eyebrow: 'Legal information', title: 'Privacy', lead: "How contact links and external services work on this website.",
        h1: "Contacting De’Lana Tour", p1: "This static website does not collect or store information you enter elsewhere. If you contact De’Lana Tour through a social network, messaging service or email, the selected service handles your message under its own terms and privacy policy.",
        h2: "External services", p2: "Links to GooRentalCars, social networks and other external websites open services operated by third parties. This website does not control their processing of personal information. The website also requests typefaces from Google Fonts.",
        h3: 'Analytics and cookies', p3: 'The current version of this website does not use analytics, advertising pixels or non-essential cookies. If that changes, this policy must be updated before those tools are enabled.',
        updated: "This page should be reviewed and approved before being treated as a legal document."
      }
    },
    sk: {
      common: {
        navHome: 'Domov', navJourneys: 'Zájazdy', navExperiences: 'Zážitky', navCar: 'Prenájom auta', navAbout: 'O nás', navFaq: 'Otázky', navContact: 'Kontakt', primaryNav: 'Hlavná navigácia', language: 'Jazyk',
        enquire: 'Opýtať sa na zájazd', menuOpen: 'Otvoriť menu', menuClose: 'Zavrieť menu', skip: 'Prejsť na hlavný obsah',
        brandDesc: 'Malé skupinové cesty, premyslená organizácia a bližšie spoznávanie Madeiry cez jej krajinu a miesta.',
        footerExplore: 'Objavujte', footerContact: 'Kontaktujte nás', footerPartner: "Ponuky áut na Madeire",
        footerRights: 'Všetky práva vyhradené.', privacy: 'Ochrana súkromia', externalNote: 'Externá služba. Podmienky prenájmu určuje vybraná požičovňa.',
        contactEmail: 'E-mail', contactPhone: 'Telefón', askAvailability: 'Opýtať sa na aktuálne termíny a podmienky', readMore: 'Zobraziť podrobnosti', bookViaTelegram: 'Napísať cez Telegram', bookViaWhatsApp: 'Napísať cez WhatsApp',
        currencyNote: 'Aktuálnu cenu a dostupnosť potvrdíme pred rezerváciou.'
      },
      home: {
        eyebrow: 'Autorské cesty · Madeira', titleA: 'Madeira —', titleB: 'ostrov, ktorý cítiť.', lead: "Malé skupiny, premyslené trasy a dôraz na detaily — aby ste Madeiru spoznali v príjemnom tempe.",
        exploreTours: 'Pozrieť zájazdy', exploreIsland: 'Objaviť Madeiru', imageCaption: 'Atlantické pobrežie Madeiry',
        stripOne: 'Malé skupiny do 6 hostí', stripTwo: 'Sprievod v ukrajinčine, angličtine a slovenčine', stripThree: 'Trasy po ostrove s transfermi',
        introEyebrow: 'De’Lana Tour', introTitle: 'Cestovanie s dôrazom na to podstatné', introText: 'De’Lana Tour organizuje spoznávanie Madeiry cez jej prírodu, pobrežie a miestne mestá. Pomáhame spojiť trasu, ubytovanie a transfery do jednej zrozumiteľnej cesty.',
        featureEyebrow: 'Naša cesta', featureTitle: 'Sedem dní harmónie', featureText: 'Program na Madeire so štyrmi výletmi, ubytovaním a sprievodom. Termíny a podmienky sa neaktualizujú automaticky — kontaktujte nás a overte si ďalší odchod.',
        duration: '7 dní', fromPrice: 'Cena na vyžiadanie', featureDetails: 'Pozrieť program',
        reasonsEyebrow: 'Ako cestujeme', reasonsTitle: 'Premyslená organizácia, osobný prístup',
        reasonOneTitle: 'Malá skupina', reasonOneText: 'Program uvádza skupiny do šiestich hostí. Veľkosť ďalšej skupiny potvrdíme individuálne.',
        reasonTwoTitle: 'Jazykový sprievod', reasonTwoText: 'V programe sú uvedené ukrajinčina, angličtina a slovenčina. Pred rezerváciou sa opýtajte na dostupnosť jazyka.',
        reasonThreeTitle: 'Premyslené trasy', reasonThreeText: 'Program spája západ ostrova, východné pobrežie, hory a Funchal.',
        reasonFourTitle: 'Praktická organizácia', reasonFourText: 'Súčasťou programu sú transfery a podpora počas cesty. Podrobnosti poskytneme pred potvrdením dopytu.',
        islandEyebrow: 'Objavte ostrov', islandTitle: 'Zelené svahy. Atlantický obzor.', islandText: "Miesta z programu De’Lana Tour a výhľady, ktoré tvoria charakter Madeiry.",
        expEyebrow: 'Zážitky', expTitle: 'Madeira má mnoho podôb', expText: 'Tieto miesta sú inšpiráciou. Návštevy závisia od trasy, počasia a podmienok konkrétnej cesty.',
        expOneTitle: 'Príroda a chodníky', expOneText: 'Levády, vyhliadky a horská krajina. Náročnosť a dostupnosť trasy si overte pre svoj termín.',
        expTwoTitle: 'Pobrežie a oceán', expTwoText: 'Sopečné pobrežie, prírodné bazény a výhľady na severe. Kúpanie a zastávky závisia od počasia.',
        expThreeTitle: 'Mestá a miestna kultúra', expThreeText: 'Funchal, Santana, trhy, záhrady a menšie mestečká odhaľujú viac než len cesty ostrova.',
        carEyebrow: "Madeira · cesta s De’Lana Tour", carTitle: "Pohodlný doplnok k výletom po ostrove", carText: "Pozrite si autá na požadovaný termín cez GooRentalCars — na cesty počas pobytu na Madeire aj k miestam na trase.", carCta: "Pozrieť ponuky áut",
        reviewsEyebrow: 'Skúsenosti cestovateľov', reviewsTitle: 'Vypočujte si ľudí, ktorí ostrov navštívili', reviewsText: 'Pozrite si hodnotenia na Facebooku. Na stránke nezverejňujeme neoverené citáty ani hodnotenia.', reviewsCta: 'Otvoriť Facebook',
        finalTitle: 'Cesta na Madeiru sa začína rozhovorom', finalText: 'Napíšte nám, kedy by ste chceli prísť a aký typ cesty hľadáte. Odpovieme a potvrdíme aktuálne podmienky.', finalCta: 'Napísať tímu'
      },
      journeys: {
        eyebrow: 'Cesty De’Lana Tour', title: 'Ostrov v premyslenom tempe', lead: 'Autorský sedemdňový program na Madeire. Termíny, ceny a voľné miesta si treba potvrdiť pred rezerváciou.',
        tourTitle: 'Sedem dní harmónie', tourText: 'Ubytovanie, štyri výlety, sprievod a transfery v jednom programe na spoznávanie Madeiry.',
        tourMeta: '7 dní · Malé skupiny · Ukrajinčina / angličtina / slovenčina', priceTitle: 'Termíny a cena', priceText: 'Termíny a ceny zverejnené v minulosti môžu byť neaktuálne. Opýtajte sa na aktuálnu ponuku a potvrdíme ju písomne.',
        details: 'Program a podrobnosti', inclusionsTitle: 'Čo je uvedené v programe', inclusions: 'Ubytovanie v apartmáne; štyri výlety; sprievod a podpora; poistenie na pozemných výletných trasách. Presný rozsah balíka sa potvrdzuje pred platbou.',
        bookingTitle: 'Dopyt nie je potvrdená rezervácia', bookingText: 'Kontaktujte nás a overte si najbližší termín, cenu, miesta a podmienky. Miesto je zaistené až po dohode a vybavení rezervácie.',
        tailorTitle: 'Hľadáte iný formát?', tailorText: "Preberme individuálny výlet alebo úpravu programu.", tailorCta: 'Porozprávať sa o plánoch'
      },
      trip: {
        eyebrow: 'Autorský program · 7 dní', title: 'Sedem dní harmónie', lead: 'Spoznajte západné a východné pobrežie Madeiry, horské výhľady, záhrady a atmosféru Funchalu.',
        overviewTitle: 'O ceste', overviewText: 'Program spája štyri výletné dni s časom na príchod, oddych a odchod. V popise zájazdu sú skupiny do šiestich hostí. Miesta a poradie sa môžu meniť podľa počasia a podmienok na cestách.',
        stayTitle: 'Ubytovanie', stayText: 'Program uvádza ubytovanie v komfortných apartmánoch. Konkrétne miesto a usporiadanie izieb sa dohodnú osobitne.',
        includedTitle: 'Uvádzané súčasti', includedText: 'Štyri výlety, sprievod, podpora počas cesty a poistenie na pozemných výletných trasách. Podrobnosti sa potvrdzujú v ponuke pred rezerváciou.',
        datesTitle: 'Termíny a cena', datesText: 'Aktuálny harmonogram a cena sa nezverejňujú automaticky. Predchádzajúce sumy €790 za samostatnú izbu a €590 za zdieľanú izbu si vyžadujú potvrdenie. Požiadajte o aktuálnu ponuku.',
        itineraryTitle: 'Program deň po dni', itineraryIntro: 'Plán sa môže meniť podľa počasia a miestnych podmienok.',
        day1Title: 'Príchod na Madeiru', day1Text: 'Privítanie na letisku Cristiano Ronaldo a transfer do apartmánov.',
        day2Title: 'Západná Madeira · 09:00–17:00', day2Text: 'Odchod z Funchalu. Les Fanal so starými vavrínmi a prechádzkou v hmle; počasie môže zmeniť poradie zastávok. Ilhéus da Ribeira da Janela, sopečné skaly pri oceáne. Véu da Noiva, pobrežný vodopád. Porto Moniz a prírodné lávové bazény; kúpanie závisí od podmienok. Obed v miestnej reštaurácii. Ponta do Sol, ak to čas dovolí. Návrat do Funchalu.',
        day3Title: 'Východ ostrova a pobrežie · 09:00–17:00', day3Text: 'Santana s tradičnými domami so slamenou strechou a vyhliadka pri Quinta do Furão. Miradouro do Guindaste nad severným pobrežím. Porto da Cruz a návšteva liehovaru rumu podľa programu. Obed na severovýchode. Prainha do Caniçal, ak to dovolí čas a počasie. Ponta de São Lourenço, polostrov v tvare dračieho chvosta. Návrat do Funchalu.',
        day4Title: 'Horské panorámy', day4Text: 'Eira do Serrado s výhľadom na údolie a Curral das Freiras. Cabo Girão nad Atlantikom. Cristo Rei s výhľadom na oceán. Program uvádza večeru v horskej chate. Záver na Pico do Arieiro (1 818 m), ak to podmienky dovolia. Návrat do hotela.',
        day5Title: 'Funchal a záhrady Monte', day5Text: 'Historické centrum Funchalu, architektúra, záhrady, trh a uličky. Potom návšteva paláca Monte a botanickej záhrady. Jazda na prútených saniach je voliteľná a môže byť spoplatnená osobitne, ak to potvrdí organizátor. Návrat do hotela.',
        day6Title: 'Voľný deň alebo program s prekvapením', day6Text: 'Šiesty deň je opísaný ako voľný alebo s prekvapením od tímu. Podrobnosti sa potvrdia pred cestou.',
        day7Title: 'Odchod', day7Text: 'Voľný čas a príprava na transfer na letisko. Čas odchodu sa dohodne podľa letu.',
        faqTitle: 'Pred rezerváciou', faqQ1: 'Sú tieto termíny aktuálne?', faqA1: 'Aktuálne termíny a voľné miesta tím potvrdí pri odpovedi na váš dopyt. Stránka nie je napojená na systém dostupnosti v reálnom čase.',
        faqQ2: 'Sú letenky a strava zahrnuté?', faqA2: 'Tieto položky v popise programu nie sú uvedené. Pred platbou si vyžiadajte úplný zoznam zahrnutých služieb a ďalších nákladov.',
        faqQ3: 'Je to okamžitá rezervácia?', faqA3: 'Nie. Tím musí najprv potvrdiť termín, miesta, cenu a podmienky. Rezervácia sa vybavuje osobitne.'
      },
      experiences: {
        eyebrow: 'Nápady na ostrove', title: 'Zážitky, z ktorých sa skladá Madeira', lead: 'Miesta a aktivity pre inšpiráciu. Nejde o zoznam garantovaných ani samostatne rezervovateľných služieb De’Lana Tour.',
        note: 'Prístup, počasie a podmienky návštevy sa môžu meniť. Overte si, čo zahŕňa konkrétna cesta.',
        fanalTitle: 'Les Fanal', fanalText: 'Vavrínový les na plošine Paúl da Serra. Hmla a viditeľnosť sa menia; trasa závisí od podmienok.',
        coastTitle: 'Porto Moniz', coastText: 'Severné pobrežie a prírodné lávové bazény. Kúpanie závisí od počasia a miestnych pravidiel.',
        eastTitle: 'Ponta de São Lourenço', eastText: 'Suché sopečné svahy a široké výhľady na oceán na východnom cípe Madeiry.',
        cityTitle: 'Funchal a Monte', cityText: 'Historické ulice, záhrady, trh a vrch Monte. Vstupenky a voliteľné aktivity si overte na mieste.',
        santanaTitle: 'Santana', santanaText: 'Tradičné domy a horská scenéria na severe Madeiry.',
        caboTitle: 'Cabo Girão', caboText: 'Vysoký morský útes a vyhliadka nad Atlantikom.'},

      car: {
        eyebrow: "Autá pre vašu cestu na Madeiru",
        title: "Praktický doplnok k vášmu pobytu",
        lead: "Pozrite si autá na požadovaný termín cez GooRentalCars — na zastávku počas výletu, cestu počas pobytu alebo každodenné potreby.",
        findCar: "Zobraziť dostupné autá",
        labelRoute: "Madeira · cesta s De’Lana Tour",
        whyTitle: "Auto, ktoré vyhovuje vašim plánom",
        whyOne: "Jednoduchší presun na miesto stretnutia alebo zastávku výletu.",
        whyTwo: "Pohodlná možnosť pre rodinu alebo skupinu.",
        whyThree: "Pridajte si transfer alebo zastávku podľa svojho programu.",
        whyFour: "Nájdite auto na ďalší deň alebo praktické potreby.",
        labelExternal: "Autá na Madeire",
        partnerTitle: "Pozrite si ponuky GooRentalCars",
        partnerText: "Porovnajte modely, ceny a podmienky pre požadovaný termín. Katalóg GooRentalCars zobrazuje aktuálnu dostupnosť a parametre ponúk.",
        partnerCta: "Otvoriť katalóg áut",
        partnerLinkLabel: "Pozrieť ponuky áut na GooRentalCars",
        partnerDisclosure: "GooRentalCars je externá rezervačná platforma. Dostupnosť, zmluvu, platbu a podmienky prenájmu potvrdzuje vybraný poskytovateľ.",
        labelBooking: "Niekoľko jednoduchých krokov",
        stepsTitle: "Pred rezerváciou si overte podmienky",
        step1: "Otvorte katalóg áut na Madeire.",
        step2: "Zadajte termín a miesto prevzatia.",
        step3: "Porovnajte modely, ceny a podmienky.",
        step4: "Dokončite rezerváciu cez GooRentalCars.",
        termsText: "Dostupnosť, záloha, poistenie, požiadavky na vodiča, prevzatie a vrátenie závisia od ponuky. Pred platbou si prečítajte úplné podmienky.",
        faqTitle: "Prenájom auta · otázky",
        faqHeading: "Čo vedieť o ponuke áut",
        faq1q: "Je prenájom auta súčasťou zájazdu De’Lana Tour?",
        faq1a: "Doprava je uvedená v programe každého zájazdu. Ak potrebujete samostatné auto, aktuálne ponuky a podmienky nájdete na GooRentalCars.",
        faq2q: "Kto poskytuje auto?",
        faq2a: "GooRentalCars zobrazuje ponuky požičovní. Zmluvu uzatvárate s poskytovateľom uvedeným vo vybranej ponuke.",
        faq3q: "Potrebujem kreditnú kartu alebo zálohu?",
        faq3a: "Požiadavky sa líšia podľa poskytovateľa a ponuky. Pred rezerváciou si prečítajte konkrétne podmienky.",
        faq4q: "Je poistenie zahrnuté?",
        faq4a: "Krytie a výnimky závisia od ponuky. Pred platbou si prečítajte podrobnosti o poistení.",
        faq5q: "Kde si auto prevezmem a vrátim?",
        faq5a: "Miesto, čas a postup odovzdania sú uvedené v podmienkach vybranej ponuky.",
        faq6q: "Môžem rezerváciu zrušiť?",
        faq6a: "Pravidlá zrušenia sa medzi ponukami líšia. Pred platbou si ich skontrolujte.",
        contactEyebrow: "De’Lana Tour · plánovanie cesty",
        contactTitle: "Potrebujete poradiť s dopravou?",
        contactText: "Napíšte nášmu tímu a preberieme výlety a dopravu uvedenú v programe vašej cesty.",
        contactCta: "Kontaktovať De’Lana Tour"
      },
      about: {
        eyebrow: 'O De’Lana Tour', title: 'Madeira je bližšie, keď je cesta premyslená', lead: "Pomáhame spoznávať ostrov cez premyslené trasy a starostlivú organizáciu cesty.",
        approachTitle: 'Osobný prístup a dôraz na detaily', approachText: "De’Lana Tour je cestovateľský projekt zameraný na Madeiru. Program opisuje malé skupiny, výletné trasy, sprievod a transfery. Neuvádzame neoverené príbehy o oceneniach, tíme ani skúsenostiach.",
        factsTitle: 'Čo uvádza program', factOne: 'Skupiny do šiestich hostí', factTwo: 'Sprievod v ukrajinčine, angličtine alebo slovenčine', factThree: 'Transfery na trasách zájazdu', factFour: "Ubytovanie uvedené v programe cesty",
        finalTitle: 'Máte otázky o ceste?', finalCta: 'Kontaktujte nás'
      },
      contact: {
        eyebrow: "Napíšte tímu",
        title: "Povedzte nám o svojej ceste",
        lead: "Vyberte si najpohodlnejší spôsob kontaktu. Radi pomôžeme s otázkami o cestách De’Lana Tour, termínoch a dostupnosti.",
        channelsTitle: "Kontaktné kanály",
        socialTitle: "Sme tu, aby sme vám pomohli s cestou na Madeiru",
        socialLead: "Napíšte nám cez platformu, ktorú uprednostňujete. Odpovieme vám o cestách De’Lana Tour.",
        telegramNote: "Otázky o cestách a termínoch",
        whatsappNote: "Pohodlne preberieme vaše plány",
        instagramNote: "Madeira, fotografie a novinky",
        facebookNote: "Novinky, fotografie a hodnotenia hostí",
        telegramAria: "Kontaktovať De’Lana Tour cez Telegram",
        whatsappAria: "Kontaktovať De’Lana Tour cez WhatsApp",
        instagramAria: "Otvoriť Instagram De’Lana Tour",
        facebookAria: "Otvoriť De’Lana Tour na Facebooku",
        bookingNote: "Dopyt nie je potvrdená rezervácia. Termín, dostupnosť, cena a podmienky potvrdí tím."
      },
      faq: {
        eyebrow: 'Plánovanie cesty', title: 'Časté otázky', lead: 'Ak ste nenašli potrebné informácie, kontaktujte nás pred rezerváciou.',
        q1: 'Ako sa dostanem na Madeiru?', a1: 'V staršom popise De’Lana Tour sa spomínala pomoc s hľadaním letov z Varšavy, Krakova alebo Budapešti. Overte si, či je táto pomoc dostupná pre váš termín.',
        q2: 'Aká fyzická kondícia je potrebná?', a2: 'Starší popis označoval trasy ako stredne náročné s prechádzkami do 10 km. Náročnosť sa líši podľa dňa; pred cestou si vyžiadajte aktuálne podrobnosti.',
        q3: 'Čo si mám zbaliť?', a3: 'V staršom zozname bola turistická obuv, vetrovka, flísová mikina, plavky, opaľovací krém a slnečné okuliare. Pred odchodom si vyžiadajte aktuálny zoznam.',
        q4: 'Aké sú platobné podmienky?', a4: 'Predchádzajúci web uvádzal zálohu 10 % a doplatok dva týždne pred zájazdom alebo v hotovosti na mieste. Podmienky treba potvrdiť; aktuálne pravidlá pošleme pred rezerváciou.',
        q5: 'Potrebujem víza?', a5: 'Vízové pravidlá závisia od občianstva, typu pasu a dĺžky pobytu a môžu sa meniť. Pred cestou si overte aktuálne požiadavky u príslušných orgánov.',
        q6: 'Ako sa potvrdzuje rezervácia?', a6: 'Tím najprv potvrdí termín, dostupnosť, cenu a podmienky. Po dohode nasleduje zmluva a ďalšie kroky. Dopyt cez web ešte nie je rezervácia.',
        q7: "Môžem si prenajať auto na cesty počas zájazdu?", a7: "Áno, samostatné ponuky nájdete na GooRentalCars. Doprava zahrnutá v programe De’Lana Tour je uvedená v opise konkrétnej cesty.",
        q8: "Kto poskytuje auto a určuje podmienky prenájmu?", a8: "GooRentalCars zobrazuje ponuky požičovní. Dostupnosť, zmluvu a podmienky potvrdzuje vybraný poskytovateľ."
      },
      privacy: {
        eyebrow: 'Právne informácie', title: 'Ochrana súkromia', lead: "Ako fungujú kontaktné odkazy a externé služby na tejto stránke.",
        h1: "Kontaktovanie De’Lana Tour", p1: "Táto statická stránka nezhromažďuje ani neukladá údaje, ktoré zadáte inde. Ak kontaktujete De’Lana Tour cez sociálnu sieť, správu alebo e-mail, správu spracúva príslušná platforma podľa vlastných podmienok a zásad ochrany súkromia.",
        h2: "Externé služby", p2: "Odkazy na GooRentalCars, sociálne siete a ďalšie weby vedú k službám tretích strán. Táto stránka nekontroluje spracovanie osobných údajov na týchto službách. Stránka tiež načítava písma Google Fonts.",
        h3: 'Analytika a cookies', p3: 'Aktuálna verzia stránky nepoužíva analytiku, reklamné pixely ani nepovinné cookies. Ak sa to zmení, zásady treba aktualizovať pred zapnutím týchto nástrojov.',
        updated: "Pred použitím ako právneho dokumentu treba túto stránku skontrolovať a schváliť."
      }
    }
  };

  Object.assign(copy.uk.car, {
    couponEyebrow: 'Подарунок від GooRentalCars',
    couponTitle: 'Знижка 30% на онлайн-оплату бронювання',
    couponText: 'Використайте код для онлайн-оплати наступного бронювання через GooRentalCars. Ним також можуть скористатися до 10 членів родини або друзів.',
    couponExpiry: 'Діє до 12 грудня 2027 року', couponCoverage: '43 країни · понад 1 700 локацій',
    couponDiscountNote: 'НА ОНЛАЙН-ОПЛАТУ', couponCodeLabel: 'Ваш промокод', couponCopy: 'Копіювати код', couponCopied: 'Код скопійовано', couponCopyFailed: 'Не вдалося скопіювати. Виділіть код вручну.', couponBook: 'Забронювати зі знижкою',
    couponOfferAria: 'Пропозиція GooRentalCars зі знижкою 30 відсотків', couponCopyAria: 'Скопіювати промокод GIFT-XS11M8'
  });
  Object.assign(copy.en.car, {
    couponEyebrow: 'A gift from GooRentalCars',
    couponTitle: '30% off the online payment of your next booking',
    couponText: 'Use this code for the online payment of your next GooRentalCars booking. Share it with up to 10 family members or friends.',
    couponExpiry: 'Valid until 12 December 2027', couponCoverage: '43 countries · 1,700+ locations',
    couponDiscountNote: 'OFF ONLINE PAYMENT', couponCodeLabel: 'Your promo code', couponCopy: 'Copy code', couponCopied: 'Code copied', couponCopyFailed: 'Could not copy. Please select the code manually.', couponBook: 'Book with this offer',
    couponOfferAria: 'GooRentalCars offer: 30% off online payment', couponCopyAria: 'Copy promo code GIFT-XS11M8'
  });
  Object.assign(copy.sk.car, {
    couponEyebrow: 'Darček od GooRentalCars',
    couponTitle: 'Zľava 30 % na online platbu ďalšej rezervácie',
    couponText: 'Použite kód pri online platbe za ďalšiu rezerváciu cez GooRentalCars. Zdieľať ho môžete až s 10 členmi rodiny alebo priateľmi.',
    couponExpiry: 'Platí do 12. decembra 2027', couponCoverage: '43 krajín · viac ako 1 700 pobočiek',
    couponDiscountNote: 'Z ONLINE PLATBY', couponCodeLabel: 'Váš promo kód', couponCopy: 'Kopírovať kód', couponCopied: 'Kód skopírovaný', couponCopyFailed: 'Kód sa nepodarilo skopírovať. Označte ho ručne.', couponBook: 'Rezervovať s touto ponukou',
    couponOfferAria: 'Ponuka GooRentalCars: zľava 30 % na online platbu', couponCopyAria: 'Skopírovať promo kód GIFT-XS11M8'
  });

  Object.assign(copy.uk.common, { tripFormat: 'Формат подорожей', altHero: 'Скелясте узбережжя та океан біля Мадейри', altMountain: 'Гірська панорама Мадейри крізь хмари', altCoast: 'Північне узбережжя Мадейри', altGroup: 'Мандрівники на узбережжі Мадейри', altStay: 'Будинки Мадейри над океанським узбережжям на заході сонця', terms: 'Умови бронювання', brandLogoAlt: 'Логотип De’Lana Tour — подорожі Мадейрою', footerTagline: 'Зроблено з душею для ваших подорожей.', partnerFooterLabel: 'GooRentalCars — зовнішня платформа порівняння авто' });
  Object.assign(copy.en.common, { tripFormat: 'Travel format', altHero: 'Rocky Madeira coastline and Atlantic Ocean', altMountain: 'Mountain panorama in Madeira above the clouds', altCoast: 'Madeira’s northern coastline', altGroup: 'Travellers on Madeira’s coast', altStay: 'Madeira homes above the coast at sunset', terms: 'Booking information', brandLogoAlt: 'De’Lana Tour logo — Madeira travel experiences', footerTagline: 'Made with heart for your travels.', partnerFooterLabel: 'GooRentalCars, external car comparison platform' });
  Object.assign(copy.sk.common, { tripFormat: 'Formát cestovania', altHero: 'Skalnaté pobrežie Madeiry a Atlantický oceán', altMountain: 'Horská panoráma Madeiry nad oblakmi', altCoast: 'Severné pobrežie Madeiry', altGroup: 'Cestovatelia na pobreží Madeiry', altStay: 'Domy na Madeire nad pobrežím pri západe slnka', terms: 'Informácie o rezervácii', brandLogoAlt: 'Logo De’Lana Tour — cestovateľské zážitky na Madeire', footerTagline: 'Tvorené s láskou pre vaše cesty.', partnerFooterLabel: 'GooRentalCars, externá platforma na porovnávanie áut' });
  copy.uk.notFound = { title: 'Сторінку не знайдено', body: 'Схоже, посилання застаріло. Поверніться на головну або перегляньте подорожі.', home: 'Головна', journeys: 'Подорожі' };
  copy.en.notFound = { title: 'Page not found', body: 'This link may be out of date. Return home or explore our journeys.', home: 'Home', journeys: 'Journeys' };
  copy.sk.notFound = { title: 'Stránka sa nenašla', body: 'Odkaz už nemusí byť aktuálny. Vráťte sa domov alebo si pozrite cesty.', home: 'Domov', journeys: 'Zájazdy' };
  Object.assign(copy.uk.home, { destinationOne: 'Понта-де-Сан-Лоренсу', destinationTwo: 'Північне узбережжя', destinationThree: 'Піку-ду-Аріейру', finalEyebrow: 'Ваша подорож Мадейрою', heroPartnerLabel: 'Авто на Мадейрі · GooRentalCars', heroPartnerAria: 'Переглянути пропозиції авто GooRentalCars на Мадейрі' });
  Object.assign(copy.en.home, { destinationOne: 'Ponta de São Lourenço', destinationTwo: 'Northern coast', destinationThree: 'Pico do Arieiro', finalEyebrow: 'Your Madeira trip', heroPartnerLabel: 'Cars for Madeira · GooRentalCars', heroPartnerAria: 'Browse GooRentalCars car offers in Madeira' });
  Object.assign(copy.sk.home, { destinationOne: 'Ponta de São Lourenço', destinationTwo: 'Severné pobrežie', destinationThree: 'Pico do Arieiro', finalEyebrow: 'Vaša cesta Madeirou', heroPartnerLabel: 'Autá na Madeire · GooRentalCars', heroPartnerAria: 'Pozrieť ponuky áut GooRentalCars na Madeire' });
  Object.assign(copy.uk.about, { approachEyebrow: 'Наш підхід', factsEyebrow: 'Факти з програми' });
  Object.assign(copy.en.about, { approachEyebrow: 'Our approach', factsEyebrow: 'Programme details' });
  Object.assign(copy.sk.about, { approachEyebrow: 'Náš prístup', factsEyebrow: 'Informácie z programu' });
  copy.uk.terms = { eyebrow: 'Умови подорожі', title: 'Підтверджуйте деталі до оплати', lead: 'Дати, ціни та умови туру можуть змінюватися. Запит не резервує місце.', h1: 'Що потрібно отримати письмово', p1: 'До передоплати попросіть актуальну пропозицію та договір із підтвердженою датою, кількістю гостей, вартістю, переліком включених послуг, умовами проживання, графіком платежів, правилами скасування та повернення коштів. Переконайтеся, що вам зрозумілі можливі додаткові витрати.', h2: 'Старі умови на попередній версії сайту', p2: 'Раніше сайт вказував передоплату 10% і оплату залишку за два тижні до туру або готівкою на місці, а також конкретні ціни та дати. Ці дані не показуються як актуальні й потребують підтвердження від De’Lana Tour перед використанням.', cta: 'Запитати актуальні умови' };
  copy.en.terms = { eyebrow: 'Trip terms', title: 'Confirm the details before paying', lead: 'Tour dates, prices and conditions may change. An enquiry does not reserve a place.', h1: 'Get these details in writing', p1: 'Before paying a deposit, ask for the current offer and contract with the confirmed date, party size, price, included services, accommodation arrangements, payment schedule, cancellation and refund terms. Make sure any additional costs are clear.', h2: 'Earlier terms on the previous site', p2: 'The earlier website stated a 10% deposit and the balance two weeks before the tour or in cash locally, along with specific prices and dates. These are not shown as current and need confirmation from De’Lana Tour before use.', cta: 'Ask about current terms' };
  copy.sk.terms = { eyebrow: 'Podmienky cesty', title: 'Pred platbou si potvrďte podrobnosti', lead: 'Termíny, ceny a podmienky sa môžu meniť. Dopyt nerezervuje miesto.', h1: 'Čo si vyžiadať písomne', p1: 'Pred zaplatením zálohy si vyžiadajte aktuálnu ponuku a zmluvu s potvrdeným termínom, počtom hostí, cenou, zahrnutými službami, ubytovaním, splátkovým kalendárom a pravidlami zrušenia a vrátenia peňazí. Uistite sa, že rozumiete prípadným ďalším nákladom.', h2: 'Staršie podmienky na predchádzajúcom webe', p2: 'Staršia verzia stránky uvádzala zálohu 10 % a doplatok dva týždne pred zájazdom alebo v hotovosti na mieste, ako aj konkrétne ceny a termíny. Tieto údaje sa nezobrazujú ako aktuálne a pred použitím ich musí De’Lana Tour potvrdiť.', cta: 'Opýtať sa na aktuálne podmienky' };

  copy.pt = JSON.parse(JSON.stringify(copy.en));
  Object.assign(copy.pt.common, {"navHome":"Início","navJourneys":"Viagens","navExperiences":"Experiências","navCar":"Aluguer de automóveis","navAbout":"Sobre","navFaq":"Perguntas","navContact":"Contactos","primaryNav":"Navegação principal","language":"Idioma","enquire":"Pergunte sobre uma viagem","menuOpen":"Abrir menu","menuClose":"Fechar menu","skip":"Saltar para o conteúdo principal","brandDesc":"Viagens em pequenos grupos, organização cuidada e uma forma mais próxima de conhecer as paisagens e os lugares da Madeira.","footerExplore":"Explore","footerContact":"Contactos","footerPartner":"Opções de automóveis na Madeira","footerRights":"Todos os direitos reservados.","privacy":"Privacidade","externalNote":"Serviço externo. As condições de aluguer são definidas pela empresa selecionada.","contactEmail":"E-mail","contactPhone":"Telefone","askAvailability":"Perguntar sobre datas e condições atuais","readMore":"Ver detalhes","bookViaTelegram":"Enviar mensagem pelo Telegram","bookViaWhatsApp":"Enviar mensagem pelo WhatsApp","currencyNote":"O preço e a disponibilidade atuais são confirmados antes da reserva.","tripFormat":"Formato da viagem","altHero":"Costa rochosa da Madeira e oceano Atlântico","altMountain":"Panorama montanhoso da Madeira acima das nuvens","altCoast":"Costa norte da Madeira","altGroup":"Viajantes na costa da Madeira","altStay":"Casas da Madeira sobre a costa ao pôr do sol","terms":"Informações de reserva","brandLogoAlt":"Logótipo De’Lana Tour — experiências de viagem na Madeira","footerTagline":"Feito com carinho para as suas viagens.","partnerFooterLabel":"GooRentalCars, plataforma externa de automóveis"});
  Object.assign(copy.pt.home, {"eyebrow":"Viagens na Madeira · organizadas com cuidado","titleA":"Madeira —","titleB":"uma ilha para sentir.","lead":"Pequenos grupos, percursos bem pensados e atenção aos detalhes — uma forma tranquila de conhecer a Madeira.","exploreTours":"Ver viagens","exploreIsland":"Descobrir a Madeira","imageCaption":"Costa atlântica da Madeira","stripOne":"Pequenos grupos até 6 pessoas","stripTwo":"Acompanhamento em ucraniano, inglês e eslovaco","stripThree":"Percursos na ilha com transferes","introEyebrow":"De’Lana Tour","introTitle":"Viagens pensadas em torno do que importa","introText":"A De’Lana Tour organiza experiências na Madeira através da natureza, da costa e das localidades da ilha. Reunimos percursos, alojamento e transferes numa viagem clara e bem planeada.","featureEyebrow":"A nossa viagem","featureTitle":"Sete Dias de Harmonia","featureText":"Um programa na Madeira com quatro dias de excursões, alojamento e acompanhamento. As datas e condições não são atualizadas automaticamente — contacte-nos para confirmar a próxima saída.","duration":"7 dias","fromPrice":"Preço sob consulta","featureDetails":"Ver o itinerário","reasonsEyebrow":"Como viajamos","reasonsTitle":"Organização cuidada, atenção pessoal","reasonOneTitle":"Grupos pequenos","reasonOneText":"O programa descreve grupos de até seis pessoas. A dimensão de cada grupo é confirmada individualmente.","reasonTwoTitle":"Apoio linguístico","reasonTwoText":"O programa indica acompanhamento em ucraniano, inglês e eslovaco. Confirme a língua disponível antes de reservar.","reasonThreeTitle":"Percursos pensados","reasonThreeText":"O programa combina o oeste da ilha, a costa leste, as montanhas e o Funchal.","reasonFourTitle":"Logística cuidada","reasonFourText":"O programa inclui transferes e apoio durante a viagem. Os detalhes são confirmados antes da reserva.","islandEyebrow":"Descubra a ilha","islandTitle":"Encostas verdes. Horizonte atlântico.","islandText":"Lugares do programa De’Lana Tour e paisagens que revelam o carácter da Madeira.","expEyebrow":"Experiências","expTitle":"A Madeira tem muitas facetas","expText":"Lugares inspiradores. As visitas dependem do percurso, do tempo e das condições de cada viagem.","expOneTitle":"Natureza e levadas","expOneText":"Levadas, miradouros e paisagens de montanha. Pergunte sobre o nível e a disponibilidade do percurso para as suas datas.","expTwoTitle":"Costa e oceano","expTwoText":"Costa vulcânica, piscinas naturais e vistas do norte. As paragens e os banhos dependem das condições.","expThreeTitle":"Localidades e cultura","expThreeText":"O Funchal, Santana, os mercados, os jardins e as pequenas localidades revelam a vida da ilha.","carEyebrow":"Automóveis para a viagem De’Lana Tour","carTitle":"Um complemento prático para os seus passeios","carText":"Veja automóveis disponíveis nas suas datas através da GooRentalCars — para deslocações durante a estadia e até aos locais do percurso.","carCta":"Ver opções de automóveis","reviewsEyebrow":"Opiniões de viajantes","reviewsTitle":"A experiência de quem já visitou a ilha","reviewsText":"Consulte as opiniões no Facebook. Não publicamos citações ou classificações sem confirmação.","reviewsCta":"Visitar o Facebook","finalTitle":"Uma viagem à Madeira começa com uma conversa","finalText":"Diga-nos quando gostaria de viajar e que tipo de experiência procura. Responderemos com as condições e a disponibilidade atuais.","finalCta":"Fale com a equipa","destinationOne":"Ponta de São Lourenço","destinationTwo":"Costa norte","destinationThree":"Pico do Arieiro","finalEyebrow":"A sua viagem pela ilha","heroPartnerLabel":"Automóveis · Madeira","heroPartnerAria":"Ver opções de automóveis GooRentalCars na Madeira"});
  Object.assign(copy.pt.journeys, {"eyebrow":"Viagens De’Lana Tour","title":"A ilha ao seu ritmo","lead":"Programa de sete dias na Madeira. As datas, os preços e a disponibilidade devem ser confirmados antes da reserva.","tourTitle":"Sete Dias de Harmonia","tourText":"Alojamento, quatro excursões, acompanhamento e transferes num programa de descoberta da Madeira.","tourMeta":"7 dias · Grupos pequenos · Ucraniano / inglês / eslovaco","priceTitle":"Datas e preço","priceText":"As datas e os preços publicados anteriormente podem estar desatualizados. Peça a oferta atual e confirmaremos por escrito.","details":"Itinerário e condições","inclusionsTitle":"Incluído no programa","inclusions":"Alojamento em apartamento; quatro excursões; acompanhamento do guia e apoio; seguro nos percursos terrestres. O pacote exato é confirmado antes do pagamento.","bookingTitle":"O pedido não é uma reserva confirmada","bookingText":"Contacte-nos para confirmar próximas datas, preço, disponibilidade e condições. O lugar só fica garantido após acordo e formalização da reserva.","tailorTitle":"Procura outro formato?","tailorText":"Fale connosco sobre uma excursão privada ou alterações ao programa.","tailorCta":"Fale connosco"});
  Object.assign(copy.pt.trip, {"eyebrow":"Programa especial · 7 dias","title":"Sete Dias de Harmonia","lead":"Descubra a costa oeste e leste da Madeira, as paisagens de montanha, os jardins e o ambiente do Funchal.","overviewTitle":"Sobre a viagem","overviewText":"O programa reúne quatro dias de excursões com tempo para chegada, descanso e partida. A descrição indica grupos até seis pessoas. Os locais e a ordem podem mudar devido ao tempo e às condições das estradas.","stayTitle":"Alojamento","stayText":"O programa prevê alojamento em apartamentos confortáveis. O alojamento específico e a distribuição dos quartos são confirmados separadamente.","includedTitle":"Elementos indicados","includedText":"Quatro excursões, acompanhamento do guia, apoio durante a viagem e seguro nos percursos terrestres. Os detalhes são confirmados na proposta antes da reserva.","datesTitle":"Datas e preço","datesText":"O calendário e o preço atuais não são publicados automaticamente. Os valores anteriores de 790 € para quarto individual e 590 € para quarto partilhado precisam de confirmação. Peça a oferta atual.","itineraryTitle":"Itinerário dia a dia","itineraryIntro":"O programa pode ser ajustado em função do tempo e das condições locais.","day1Title":"Chegada à Madeira","day1Text":"Encontro no Aeroporto Cristiano Ronaldo e transfer para o apartamento.","day2Title":"Madeira ocidental · 09:00–17:00","day2Text":"Saída do Funchal. Floresta do Fanal, com antigas árvores de loureiro e passeio entre o nevoeiro; a paragem pode mudar devido ao tempo. Ilhéus da Ribeira da Janela, rochas vulcânicas junto ao oceano. Véu da Noiva, cascata na costa norte. Porto Moniz e as piscinas naturais de lava; os banhos dependem das condições. Almoço num restaurante local. Ponta do Sol, se houver tempo. Regresso ao Funchal.","day3Title":"Leste da ilha e costa · 09:00–17:00","day3Text":"Santana e as suas casas tradicionais com telhados de colmo; miradouro perto da Quinta do Furão. Miradouro do Guindaste sobre a costa norte. Porto da Cruz e visita a uma destilaria de rum, conforme o programa. Almoço no nordeste. Prainha do Caniçal, se o tempo e as condições permitirem. Ponta de São Lourenço, a península em forma de cauda de dragão. Regresso ao Funchal.","day4Title":"Paisagens de montanha","day4Text":"Eira do Serrado sobre o vale e o Curral das Freiras. Cabo Girão sobre o Atlântico. Cristo Rei com vista para o oceano. O programa indica jantar numa cabana de montanha. Final no Pico do Arieiro (1 818 m), se as condições permitirem. Regresso ao hotel.","day5Title":"Funchal e jardins do Monte","day5Text":"Conheça o centro histórico do Funchal, a arquitetura, os jardins, o mercado e as ruas da cidade. Depois, visita ao Monte Palace e ao jardim botânico. A descida em carros de cesto é opcional e poderá ter um custo adicional, se confirmada pelo operador. Regresso ao hotel.","day6Title":"Tempo livre ou programa surpresa","day6Text":"O sexto dia está descrito como tempo livre ou uma surpresa da equipa. Os detalhes são confirmados antes da viagem.","day7Title":"Partida","day7Text":"Tempo livre e preparação para o transfer ao aeroporto. A hora de saída é coordenada com o voo.","faqTitle":"Antes de reservar","faqQ1":"Estas datas estão atualizadas?","faqA1":"A equipa confirma as datas e a disponibilidade atuais quando recebe o seu pedido. Esta página não está ligada a um sistema de disponibilidade em tempo real.","faqQ2":"Os voos e as refeições estão incluídos?","faqA2":"Estes elementos não estão indicados na descrição do programa. Peça a lista completa de inclusões e custos adicionais antes de pagar.","faqQ3":"A reserva é imediata?","faqA3":"Não. A equipa precisa primeiro de confirmar a data, a disponibilidade, o preço e as condições. A reserva é formalizada separadamente."});
  Object.assign(copy.pt.experiences, {"eyebrow":"Ideias para a ilha","title":"Experiências que revelam a Madeira","lead":"Lugares e atividades para inspirar. Esta página não apresenta serviços da De’Lana Tour como garantidos ou reserváveis separadamente.","note":"O acesso, o tempo e as condições de visita podem variar. Pergunte o que está incluído numa viagem específica.","fanalTitle":"Floresta do Fanal","fanalText":"Floresta de loureiros no planalto de Paúl da Serra. O nevoeiro e a visibilidade mudam ao longo do dia; os percursos dependem das condições.","coastTitle":"Porto Moniz","coastText":"Costa norte e piscinas naturais de lava. Os banhos dependem do tempo e das regras locais.","eastTitle":"Ponta de São Lourenço","eastText":"Encostas vulcânicas secas e amplas vistas para o oceano, no extremo leste da ilha.","cityTitle":"Funchal e Monte","cityText":"Centro histórico, jardins, mercado e colina do Monte. Os bilhetes e atividades opcionais devem ser confirmados no local.","santanaTitle":"Santana","santanaText":"Casas tradicionais e paisagens montanhosas no norte da Madeira.","caboTitle":"Cabo Girão","caboText":"Uma falésia alta e um miradouro sobre o oceano Atlântico."});
  Object.assign(copy.pt.car, {"eyebrow":"Automóveis para a sua viagem à Madeira","title":"Um complemento prático para a sua estadia","lead":"Veja automóveis disponíveis nas suas datas através da GooRentalCars — para uma paragem durante uma excursão, deslocações na ilha ou necessidades do dia a dia.","findCar":"Ver automóveis disponíveis","labelRoute":"Madeira · viagem De’Lana Tour","whyTitle":"Opções que se adaptam aos seus planos","whyOne":"Chegue facilmente aos pontos de encontro e às paragens das excursões.","whyTwo":"Escolha uma opção confortável para a família ou o grupo.","whyThree":"Acrescente um transfer ou uma paragem ao seu programa.","whyFour":"Encontre um automóvel para mais um dia ou para necessidades práticas.","labelExternal":"Automóveis · Madeira","partnerTitle":"Consulte as opções na GooRentalCars","partnerText":"Compare modelos, preços e condições para as datas pretendidas. O catálogo GooRentalCars apresenta a disponibilidade atual e os detalhes de cada oferta.","partnerCta":"Abrir catálogo de automóveis","partnerLinkLabel":"Consultar ofertas de automóveis na GooRentalCars","partnerDisclosure":"A GooRentalCars é uma plataforma externa de reservas. A disponibilidade, o contrato, o pagamento e as condições são confirmados com a empresa selecionada.","labelBooking":"Alguns passos simples","stepsTitle":"Confira os detalhes antes de reservar","step1":"Abra o catálogo de automóveis da Madeira.","step2":"Indique as datas e o local de recolha.","step3":"Compare modelos, preços e condições.","step4":"Confirme a reserva na GooRentalCars.","termsText":"A disponibilidade, a caução, o seguro, os requisitos do condutor, a recolha, a devolução e as regras de cancelamento variam consoante a oferta. Consulte todas as condições antes de pagar.","faqTitle":"Aluguer de automóveis · perguntas","faqHeading":"O que deve saber sobre os automóveis","faq1q":"O aluguer de automóvel está incluído numa viagem De’Lana Tour?","faq1a":"Os transportes estão descritos no programa de cada viagem. Se precisar de um automóvel adicional, consulte as ofertas e condições atuais na GooRentalCars.","faq2q":"Quem fornece o automóvel?","faq2a":"A GooRentalCars apresenta ofertas de empresas de aluguer. O contrato é celebrado com o fornecedor indicado na oferta selecionada.","faq3q":"Preciso de cartão de crédito ou caução?","faq3a":"Os requisitos variam consoante o fornecedor e a oferta. Consulte as condições específicas antes de reservar.","faq4q":"O seguro está incluído?","faq4a":"A cobertura e as exclusões dependem da oferta. Leia os detalhes do seguro antes de pagar.","faq5q":"Onde posso levantar e devolver o automóvel?","faq5a":"O local, a hora e o processo de entrega estão indicados nas condições da oferta selecionada.","faq6q":"Posso cancelar uma reserva?","faq6a":"As regras de cancelamento variam entre ofertas. Consulte-as antes de pagar.","contactEyebrow":"De’Lana Tour · planeamento da viagem","contactTitle":"Precisa de ajuda com o transporte?","contactText":"Escreva à nossa equipa para conversar sobre as excursões e os transportes indicados no programa da sua viagem.","contactCta":"Contactar a De’Lana Tour","couponEyebrow":"Uma oferta da GooRentalCars","couponTitle":"30% de desconto no pagamento online da próxima reserva","couponText":"Use este código no pagamento online da sua próxima reserva na GooRentalCars. Partilhe-o com até 10 familiares ou amigos.","couponDiscountNote":"NO PAGAMENTO ONLINE","couponExpiry":"Válido até 12 de dezembro de 2027","couponCoverage":"43 países · mais de 1 700 locais","couponCodeLabel":"O seu código promocional","couponCopy":"Copiar código","couponCopied":"Código copiado","couponCopyFailed":"Não foi possível copiar. Selecione o código manualmente.","couponBook":"Reservar com esta oferta","couponOfferAria":"Oferta GooRentalCars: 30% de desconto no pagamento online","couponCopyAria":"Copiar o código GIFT-XS11M8"});
  Object.assign(copy.pt.about, {"eyebrow":"Sobre a De’Lana Tour","title":"A Madeira fica mais próxima quando a viagem é bem pensada","lead":"Ajudamos a descobrir a ilha com percursos bem pensados e uma organização atenta.","approachEyebrow":"A nossa abordagem","approachTitle":"Atenção pessoal e cuidado com os detalhes","approachText":"A De’Lana Tour é um projeto de viagens dedicado à Madeira. O programa descreve grupos pequenos, percursos de excursão, acompanhamento e transferes. Não acrescentamos histórias não confirmadas sobre prémios, equipa ou experiência.","factsEyebrow":"Detalhes do programa","factsTitle":"O que o programa inclui","factOne":"Grupos até seis pessoas","factTwo":"Acompanhamento em ucraniano, inglês ou eslovaco","factThree":"Transferes nos percursos da viagem","factFour":"Alojamento indicado no programa da viagem","finalTitle":"Tem perguntas sobre a viagem?","finalCta":"Fale connosco"});
  Object.assign(copy.pt.contact, {"eyebrow":"Fale com a equipa","title":"Conte-nos sobre a sua viagem","lead":"Escolha o canal mais conveniente. Podemos ajudar com os detalhes das viagens De’Lana Tour, datas e disponibilidade atual.","channelsTitle":"Canais de contacto","socialTitle":"Estamos aqui para ajudar a planear a sua viagem","socialLead":"Escreva-nos na plataforma que preferir. Responderemos com informações atuais sobre as viagens De’Lana Tour.","telegramNote":"Perguntas sobre viagens e datas","whatsappNote":"Uma forma prática de falar dos seus planos","instagramNote":"Momentos na Madeira e novidades","facebookNote":"Notícias, fotografias e opiniões de viajantes","telegramAria":"Contactar a De’Lana Tour pelo Telegram","whatsappAria":"Contactar a De’Lana Tour pelo WhatsApp","instagramAria":"Seguir a De’Lana Tour no Instagram","facebookAria":"Visitar a De’Lana Tour no Facebook","bookingNote":"Um pedido não é uma reserva confirmada. A equipa confirma as datas, a disponibilidade, o preço e as condições."});
  Object.assign(copy.pt.faq, {"eyebrow":"Preparação da viagem","title":"Perguntas frequentes","lead":"Se não encontrar a informação de que precisa, contacte-nos antes de reservar.","q1":"Como chegar à Madeira?","a1":"Uma descrição anterior da De’Lana Tour mencionava ajuda a encontrar voos a partir de Varsóvia, Cracóvia ou Budapeste. Pergunte se esse apoio está disponível nas suas datas.","q2":"Que nível de condição física é necessário?","a2":"A descrição anterior classificava os percursos como moderados, com caminhadas até 10 km. A dificuldade varia de dia para dia; peça os detalhes atuais antes da viagem.","q3":"O que devo levar?","a3":"A lista anterior incluía calçado de caminhada, corta-vento, camisola polar, fato de banho, protetor solar e óculos de sol. Peça a lista atualizada antes da partida.","q4":"Quais são as condições de pagamento?","a4":"O site anterior indicava um sinal de 10% e o pagamento restante duas semanas antes da viagem ou em dinheiro no local. Estas condições precisam de confirmação; as regras atuais serão enviadas antes da reserva.","q5":"Preciso de visto?","a5":"As regras de visto dependem da nacionalidade, do passaporte e da duração da estadia, e podem mudar. Confirme os requisitos atuais junto das autoridades competentes.","q6":"Como se confirma uma reserva?","a6":"A equipa confirma primeiro a data, a disponibilidade, o preço e as condições. Depois do acordo, envia o contrato e os passos seguintes. Um pedido pelo site ainda não é uma reserva.","q7":"Posso alugar um automóvel para as deslocações durante a viagem?","a7":"Sim. Pode consultar ofertas separadas na GooRentalCars. Os transportes incluídos no programa De’Lana Tour estão indicados nos detalhes de cada viagem.","q8":"Quem fornece o automóvel e define as condições de aluguer?","a8":"A GooRentalCars apresenta ofertas de empresas de aluguer. A disponibilidade, o contrato e as regras são confirmados para a oferta selecionada."});
  Object.assign(copy.pt.privacy, {"eyebrow":"Informação legal","title":"Privacidade","lead":"Como funcionam os contactos e os serviços externos neste site.","h1":"Contactar a De’Lana Tour","p1":"Este site estático não recolhe nem guarda informações que introduza noutros serviços. Se contactar a De’Lana Tour através de uma rede social, serviço de mensagens ou e-mail, a plataforma selecionada trata a mensagem segundo os seus próprios termos e política de privacidade.","h2":"Serviços externos","p2":"As ligações para GooRentalCars, redes sociais e outros sites abrem serviços de terceiros. Este site não controla o tratamento de dados pessoais nesses serviços. O site também solicita tipos de letra ao Google Fonts.","h3":"Análise e cookies","p3":"A versão atual do site não utiliza ferramentas de análise, píxeis publicitários nem cookies não essenciais. Se isso mudar, esta política deve ser atualizada antes de ativar essas ferramentas.","updated":"Esta página deve ser revista e aprovada antes de ser considerada um documento legal."});
  Object.assign(copy.pt.terms, {"eyebrow":"Condições da viagem","title":"Confirme os detalhes antes de pagar","lead":"As datas, os preços e as condições podem mudar. Um pedido não reserva um lugar.","h1":"Peça estes detalhes por escrito","p1":"Antes de pagar um sinal, peça a proposta atual e o contrato com a data confirmada, o número de participantes, o preço, os serviços incluídos, o alojamento, o calendário de pagamentos e as regras de cancelamento e reembolso. Confirme também quaisquer custos adicionais.","h2":"Condições publicadas anteriormente","p2":"O site anterior indicava um sinal de 10% e o pagamento restante duas semanas antes da viagem ou em dinheiro no local, além de preços e datas específicos. Estes dados não são apresentados como atuais e precisam de confirmação da De’Lana Tour.","cta":"Perguntar pelas condições atuais"});
  Object.assign(copy.pt.notFound, {"title":"Página não encontrada","body":"Esta ligação pode estar desatualizada. Volte ao início ou consulte as viagens.","home":"Início","journeys":"Viagens"});

  const pagesPt = {
  "home": [
    "De’Lana Tour — Madeira, uma ilha para sentir",
    "Viagens na Madeira em pequenos grupos, com percursos bem pensados e atenção aos detalhes."
  ],
  "journeys": [
    "Viagens na Madeira — De’Lana Tour",
    "Programa de sete dias na Madeira. Consulte as datas, o preço e as condições atuais."
  ],
  "trip": [
    "Sete Dias de Harmonia — Itinerário | De’Lana Tour",
    "Itinerário da viagem de sete dias à Madeira, alojamento e informações de reserva."
  ],
  "experiences": [
    "Experiências na Madeira — De’Lana Tour",
    "Ideias para descobrir a natureza, a costa e as localidades da Madeira."
  ],
  "car": [
    "Aluguer de automóveis na Madeira — De’Lana Tour",
    "Consulte opções de automóveis para a sua viagem à Madeira através da GooRentalCars."
  ],
  "about": [
    "Sobre a De’Lana Tour — viagens à Madeira",
    "Conheça a abordagem da De’Lana Tour às viagens organizadas na Madeira."
  ],
  "contact": [
    "Contactos De’Lana Tour — viagens na Madeira",
    "Contacte a De’Lana Tour sobre viagens, excursões, datas e condições atuais."
  ],
  "faq": [
    "Perguntas frequentes sobre a Madeira — De’Lana Tour",
    "Respostas sobre o programa, a preparação e a reserva de uma viagem à Madeira."
  ],
  "privacy": [
    "Privacidade — De’Lana Tour",
    "Informações sobre contactos e serviços externos no site da De’Lana Tour."
  ],
  "terms": [
    "Condições da viagem — De’Lana Tour",
    "O que deve confirmar por escrito antes de reservar e pagar uma viagem."
  ],
  "notFound": [
    "Página não encontrada — De’Lana Tour",
    "Página não encontrada."
  ]
};

  const pages = {
    home: { title: ['De’Lana Tour — Мадейра, яку відчуваєш', 'De’Lana Tour — Madeira, an island to feel', 'De’Lana Tour — Madeira, ostrov, ktorý cítiť'], description: ['Малі групи, продумані маршрути й турбота про деталі. Відкрийте Мадейру з De’Lana Tour.', 'Small-group Madeira journeys with thoughtful routes and personal care. Discover the island with De’Lana Tour.', 'Malé skupiny a premyslené cesty na Madeire. Objavte ostrov s De’Lana Tour.'] },
    journeys: { title: ['Подорожі на Мадейру — De’Lana Tour', 'Madeira Journeys — De’Lana Tour', 'Zájazdy na Madeiru — De’Lana Tour'], description: ['Авторські семиденні подорожі Мадейрою. Уточніть актуальні дати, ціну та умови.', 'A seven-day Madeira programme. Ask about current dates, price and booking terms.', 'Autorský sedemdňový program na Madeire. Overte si termín, cenu a podmienky.'] },
    trip: { title: ['Сім днів гармонії — програма подорожі', 'Seven Days of Harmony — Itinerary', 'Sedem dní harmónie — program'], description: ['Повна програма семиденної подорожі Мадейрою, проживання, включення та важлива інформація.', 'The full seven-day Madeira itinerary, accommodation details and booking information.', 'Podrobný program sedemdňovej cesty po Madeire a informácie o rezervácii.'] },
    experiences: { title: ['Враження та місця Мадейри — De’Lana Tour', 'Madeira Experiences and Places — De’Lana Tour', 'Zážitky a miesta Madeiry — De’Lana Tour'], description: ['Ідеї для знайомства з природою, узбережжям і містами Мадейри.', 'Ideas for discovering Madeira’s landscapes, coastline and towns.', 'Nápady na spoznávanie prírody, pobrežia a miest Madeiry.'] },
    car: { title: ['Оренда авто на Мадейрі — De’Lana Tour', 'Car Rental in Madeira — De’Lana Tour', 'Prenájom auta na Madeire — De’Lana Tour'], description: ['Пропозиції авто для вашої подорожі Мадейрою через GooRentalCars.', 'Car offers for your Madeira trip through GooRentalCars.', 'Ponuky áut pre vašu cestu na Madeiru cez GooRentalCars.'] },
    about: { title: ['Про De’Lana Tour — подорожі на Мадейру', 'About De’Lana Tour — Madeira journeys', 'O De’Lana Tour — cesty na Madeiru'], description: ['Дізнайтеся про підхід De’Lana Tour до авторських подорожей Мадейрою.', 'Learn about De’Lana Tour’s approach to curated journeys in Madeira.', 'Spoznajte prístup De’Lana Tour k autorským cestám na Madeire.'] },
    contact: { title: ['Контакти De’Lana Tour — запит про подорож', 'Contact De’Lana Tour — Madeira enquiry', 'Kontakt De’Lana Tour — dopyt na cestu'], description: ['Зв’яжіться з De’Lana Tour, щоб уточнити актуальні дати, ціни й умови подорожі.', 'Contact De’Lana Tour to ask about current trip dates, prices and terms.', 'Kontaktujte De’Lana Tour a overte si aktuálne termíny, ceny a podmienky.'] },
    faq: { title: ['Запитання про подорожі на Мадейру — De’Lana Tour', 'Madeira Travel FAQ — De’Lana Tour', 'Otázky o cestovaní na Madeiru — De’Lana Tour'], description: ['Відповіді про програму, підготовку, оплату та бронювання туру на Мадейру.', 'Answers about the programme, preparation, payment and Madeira tour enquiries.', 'Odpovede o programe, príprave, platbe a rezervácii cesty na Madeiru.'] },
    privacy: { title: ['Конфіденційність — De’Lana Tour', 'Privacy — De’Lana Tour', 'Ochrana súkromia — De’Lana Tour'], description: ['Як працюють контакти через соцмережі та посилання на зовнішні сайти.', 'How contact links and external services work on the De’Lana Tour website.', 'Ako fungujú kontaktné odkazy a externé služby na stránke De’Lana Tour.'] },
    terms: { title: ['Умови подорожі — De’Lana Tour', 'Journey terms — De’Lana Tour', 'Podmienky cesty — De’Lana Tour'], description: ['Що потрібно підтвердити письмово до бронювання та оплати подорожі.', 'What to confirm in writing before booking and paying for a journey.', 'Čo si písomne potvrdiť pred rezerváciou a platbou za cestu.'] },
    notFound: { title: ['Сторінку не знайдено — De’Lana Tour', 'Page not found — De’Lana Tour', 'Stránka sa nenašla — De’Lana Tour'], description: ['Сторінку не знайдено.', 'Page not found.', 'Stránka sa nenašla.'] }
  };

  const languageOptions = [
    { code: 'en', label: 'EN', name: 'English', tag: 'en-US' },
    { code: 'pt', label: 'PT', name: 'Português', tag: 'pt-PT' },
    { code: 'sk', label: 'SK', name: 'Slovenčina', tag: 'sk' },
    { code: 'uk', label: 'UA', name: 'Українська', tag: 'uk-UA' }
  ];
  const baseNav = [
    ['navHome', '/', 'home'], ['navJourneys', '/journeys/', 'journeys'], ['navExperiences', '/experiences/', 'experiences'],
    ['navCar', '/car-rental/', 'car'], ['navAbout', '/about/', 'about'], ['navFaq', '/faq/', 'faq'], ['navContact', '/contact/', 'contact']
  ];
  const page = document.body.dataset.page || 'home';
  let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('delana_lang_v2') || 'en';
  if (lang === 'ua') lang = 'uk';
  if (!copy[lang]) lang = 'en';

  const headerMount = document.querySelector('[data-site-header]');
  const footerMount = document.querySelector('[data-site-footer]');
  const nav = baseNav.map(([key, href, id]) => `<a href="${href}" data-t="common.${key}"${page === id ? ' aria-current="page"' : ''}></a>`).join('');
  const langs = languageOptions.map(({ code, label, name, tag }) => `<button type="button" data-lang="${code}" aria-label="${name}" title="${name}" aria-pressed="false" lang="${tag}">${label}</button>`).join('');

  if (headerMount) {
    headerMount.innerHTML = `<a class="skip-link" href="#main" data-t="common.skip"></a>
      <header class="site-header"><div class="container header-inner">
        <a class="brand" href="/" data-t-aria="common.brandLogoAlt" aria-label="De’Lana Tour"><img class="brand-logo" src="/assets/images/delana-tour-logo.png" alt="De’Lana Tour" data-t-alt="common.brandLogoAlt" width="900" height="237"></a>
        <nav class="main-nav" id="mainNav" data-t-aria="common.primaryNav" aria-label="Primary navigation">${nav}</nav>
        <div class="header-actions"><div class="language-switch" data-t-aria="common.language" aria-label="Language">${langs}</div><a class="button header-cta" href="/contact/" data-t="common.enquire"></a><button type="button" class="menu-toggle" aria-controls="mainNav" aria-expanded="false" data-t-aria="common.menuOpen" aria-label="Open menu"><span aria-hidden="true">☰</span></button></div>
      </div></header>`;
  }

  if (footerMount) {
    footerMount.innerHTML = `<footer class="site-footer"><div class="container">
      <div class="footer-grid">
        <div class="footer-brand"><a class="brand" href="/" data-t-aria="common.brandLogoAlt" aria-label="De’Lana Tour"><img class="brand-logo brand-logo--footer" src="/assets/images/delana-tour-logo.png" alt="De’Lana Tour" data-t-alt="common.brandLogoAlt" width="900" height="237"></a><p class="footer-tagline" data-t="common.footerTagline"></p><p class="footer-copy" data-t="common.brandDesc"></p></div>
        <div><h2 class="footer-heading" data-t="common.footerExplore"></h2><nav class="footer-links" aria-label="Footer">${nav}</nav></div>
        <div><h2 class="footer-heading" data-t="common.footerContact"></h2><div class="footer-contact"><a href="mailto:tourdelana@gmail.com">tourdelana@gmail.com</a><a href="tel:+380666947664">+38 066 694 76 64</a><a href="${social.telegram}" target="_blank" rel="noopener noreferrer">Telegram</a><a href="${social.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="${social.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a><a href="${social.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a></div></div>
        <div class="footer-partner"><h2 class="footer-heading">GooRentalCars</h2><p class="footer-copy" data-t="common.footerPartner"></p><a class="footer-partner-logo" href="${rentalUrl}" target="_blank" rel="noopener noreferrer" data-t-aria="common.partnerFooterLabel" aria-label="GooRentalCars, external car comparison platform"><img src="/assets/images/goorentalcars-logo.svg" alt="" aria-hidden="true" width="300" height="44" loading="lazy"></a><p class="partner-note" data-t="common.externalNote"></p></div>
      </div>
      <div class="footer-bottom"><span>© <span data-year></span> De’Lana Tour. <span data-t="common.footerRights"></span></span><span><a href="/privacy/" data-t="common.privacy"></a> · <a href="/terms/" data-t="common.terms"></a></span><span>Madeira, Portugal</span></div>
    </div></footer>`;
  }

  function getText(key) {
    const [scope, name] = key.split('.');
    return copy[lang]?.[scope]?.[name];
  }

  function setLang(next, updateUrl = true) {
    if (!copy[next]) return;
    lang = next;
    document.documentElement.lang = { uk: 'uk-UA', en: 'en-US', pt: 'pt-PT', sk: 'sk' }[lang];
    document.querySelectorAll('[data-t]').forEach((el) => {
      const value = getText(el.dataset.t);
      if (value !== undefined) el.textContent = value;
    });
    document.querySelectorAll('[data-t-aria]').forEach((el) => {
      const value = getText(el.dataset.tAria);
      if (value) el.setAttribute('aria-label', value);
    });
    document.querySelectorAll('[data-t-alt]').forEach((el) => {
      const value = getText(el.dataset.tAlt);
      if (value) el.setAttribute('alt', value);
    });
    document.querySelectorAll('[data-lang]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
    const index = lang === 'uk' ? 0 : lang === 'sk' ? 2 : 1;
    const meta = lang === 'pt' ? (pagesPt[page] || pagesPt.home) : (pages[page] || pages.home);
    const title = lang === 'pt' ? meta[0] : meta.title[index];
    const description = lang === 'pt' ? meta[1] : meta.description[index];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', { uk: 'uk_UA', en: 'en_US', pt: 'pt_PT', sk: 'sk_SK' }[lang]);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = location.origin + location.pathname + (lang === 'en' ? '' : `?lang=${lang}`);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical?.href || location.href);
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => {
      const hreflang = link.hreflang.toLowerCase();
      const code = hreflang === 'x-default' ? 'en' : hreflang.startsWith('pt') ? 'pt' : hreflang.slice(0, 2);
      link.href = location.origin + location.pathname + (code === 'en' ? '' : `?lang=${code}`);
    });
    document.querySelectorAll('a[href^="/"]').forEach((link) => {
      const target = new URL(link.href, location.origin);
      if (lang === 'en') target.searchParams.delete('lang'); else target.searchParams.set('lang', lang);
      link.href = target.pathname + target.search;
    });
    document.querySelector('[data-year]')?.replaceChildren(String(new Date().getFullYear()));
    if (updateUrl) {
      const url = new URL(location.href);
      if (lang === 'en') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
      history.replaceState({}, '', url);
    }
    try { localStorage.setItem('delana_lang_v2', lang); } catch { /* Storage may be disabled. */ }
  }

  document.addEventListener('click', async (event) => {
    const languageButton = event.target.closest('[data-lang]');
    if (languageButton) setLang(languageButton.dataset.lang);
    const copyCouponButton = event.target.closest('[data-copy-coupon]');
    if (copyCouponButton) {
      const code = document.getElementById('coupon-code')?.textContent?.trim();
      const feedback = document.querySelector('[data-coupon-feedback]');
      if (code && feedback) {
        let copied = false;
        if (navigator.clipboard?.writeText) {
          try { await navigator.clipboard.writeText(code); copied = true; } catch { /* Try the local copy fallback. */ }
        }
        if (!copied) {
          const field = document.createElement('textarea');
          field.value = code;
          field.setAttribute('readonly', '');
          field.style.position = 'fixed';
          field.style.opacity = '0';
          document.body.append(field);
          field.select();
          try { copied = document.execCommand('copy'); } catch { copied = false; }
          field.remove();
        }
        feedback.textContent = getText(copied ? 'car.couponCopied' : 'car.couponCopyFailed') || (copied ? 'Code copied' : 'Could not copy the code');
      }
    }
    const toggle = event.target.closest('.menu-toggle');
    if (toggle) {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      const navElement = document.getElementById('mainNav');
      navElement?.classList.toggle('is-open', !isOpen);
      const label = getText(isOpen ? 'common.menuOpen' : 'common.menuClose');
      if (label) toggle.setAttribute('aria-label', label);
    }
    if (event.target.closest('.main-nav a')) {
      document.getElementById('mainNav')?.classList.remove('is-open');
      document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
    }
  });


  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
  setLang(lang, false);

})();
