const names="Нұржан Айдос Айгүл Ерлан Нұргүл Бекзат Марат Данияр Аружан Санжар Асқар Руслан Әлия Талғат Дәурен Мәди Серік Арман Ләззат Ермек Жанар Алмас Сәуле Болат Динара Азамат Қайрат Олжас Мадина Әділ".split(" ")
const latin="Nurzhan Aidos Aigul Yerlan Nurgul Bekzat Marat Daniyar Aruzhan Sanzhar Askar Ruslan Aliya Talgat Dauren Madi Serik Arman Lazzat Yermek Zhanar Almas Saule Bolat Dinara Azamat Kairat Olzhas Madina Adil".split(" ")
const areas=["Әл-Фараби|Аль-Фараби|Al-Farabi","Қаратау|Каратау|Karatau","Абай|Абай|Abay","Еңбекші|Енбекши|Enbekshi","Тұран|Туран|Turan"]
const trades=[
"Электрик|Электрик|Electrician","Сантехник|Сантехник|Plumber","Әрлеуші|Отделочник|Decorator","Қазандық шебері|Мастер по котлам|Boiler technician","Интерьер дизайнері|Дизайнер интерьера|Interior designer","Кафельші|Плиточник|Tiler","Үй шебері|Мастер на час|Handyman","Жиһаз шебері|Мебельщик|Carpenter","Тазалық маманы|Клинер|Cleaner","Кондиционер шебері|Мастер по кондиционерам|AC technician"]
const cats=["Электр|Электрика|Electrical","Сантехника|Сантехника|Plumbing","Әрлеу|Отделка|Painting","Қазандық|Котлы|Boilers","Пәтер жөндеу|Ремонт квартир|Renovation","Кафель|Плитка|Tiling","Ұсақ жөндеу|Мелкий ремонт|Small jobs","Жиһаз|Мебель|Furniture","Тазалық|Уборка|Cleaning","Кондиционер|Кондиционеры|Cooling"]
const issues=["Жарық жанбай тұр|Не горит свет|The lights are out","Су ағып тұр|Протекает кран|I have a leak","Қабырғаны жаңарту керек|Нужно обновить стены|Refresh my walls","Үй жылымай тұр|Дома холодно|My heating is off","Пәтерді жаңартқым келеді|Хочу обновить квартиру|Renovate my flat","Кафель төсеу керек|Нужно уложить плитку|Lay new tiles","Сөре ілу керек|Нужно повесить полку|Hang a shelf","Жиһаз құрастыру керек|Нужно собрать мебель|Assemble furniture","Үйді тазарту керек|Нужна уборка|Clean my home","Кондиционер суытпайды|Кондиционер не охлаждает|My AC isn’t cooling"]
const work=[
"Розетка орнату, сым тарту, шам ілу|Монтаж розеток, проводки и светильников|Outlets, wiring and lighting",
"Кран ауыстыру, құбыр жөндеу|Замена кранов и ремонт труб|Tap replacement and pipe repairs",
"Қабырға бояу, сылақ жүргізу|Покраска стен и штукатурка|Wall painting and plastering",
"Қазандықты тексеру және жөндеу|Диагностика и ремонт котлов|Boiler checks and repairs",
"Пәтер жобасы, түс пен материал таңдау|Проект квартиры, подбор цветов и материалов|Room layouts, colours and materials",
"Жуынатын бөлмеге кафель төсеу|Укладка плитки в ванной|Bathroom wall and floor tiling",
"Сөре, айна және карниз ілу|Монтаж полок, зеркал и карнизов|Shelves, mirrors and curtain rails",
"Асүй жиһазын өлшеу және құрастыру|Замер и сборка кухонной мебели|Kitchen cabinet fitting and assembly",
"Жөндеуден кейін үй тазалау|Уборка после ремонта|Post-renovation cleaning",
"Кондиционер орнату және тазалау|Монтаж и чистка кондиционеров|AC installation and cleaning",
"Электр қалқанын жинау, автомат ауыстыру|Сборка щитов и замена автоматов|Panels and circuit breakers",
"Су ағуын тоқтату, сифон ауыстыру|Устранение течи и замена сифона|Leak repairs and sink traps",
"Тұсқағаз жапсыру, қабырға тегістеу|Поклейка обоев и выравнивание стен|Wallpapering and wall preparation",
"Жылыту жүйесін реттеу, сорғы ауыстыру|Настройка отопления и замена насоса|Heating system adjustments and pumps",
"Пәтерді толық жөндеу, еден төсеу|Ремонт квартиры под ключ и укладка пола|Full apartment renovation and flooring",
"Асүй қабырғасына мозаика төсеу|Монтаж мозаики на кухне|Kitchen splashbacks and mosaics",
"Есік тұтқасын, құлып пен топсаны ауыстыру|Замена ручек, замков и петель|Handles, locks and hinges",
"Шкаф пен сөрені тапсырыспен жасау|Шкафы и полки на заказ|Custom cabinets and shelves",
"Терезе жуу, асүйді мұқият тазалау|Мытьё окон и генеральная уборка кухни|Window washing and deep kitchen cleaning",
"Кондиционерді тексеру, сүзгіні ауыстыру|Диагностика кондиционера и замена фильтра|AC inspection and filter replacement",
"Жарық желісін тексеру, ажыратқыш орнату|Проверка освещения и монтаж выключателей|Lighting checks and switch fitting",
"Раковина орнату, кәріз құбырын тазалау|Монтаж раковин и прочистка канализации|Sink installation and drain cleaning",
"Төбе бояу, сәндік сылақ жағу|Покраска потолков и декоративная штукатурка|Ceiling painting and decorative plaster",
"Қазандыққа маусымдық қызмет көрсету|Сезонное обслуживание котлов|Seasonal boiler servicing",
"Жөндеу жоспары мен жиһаз сызбасын әзірлеу|План ремонта и расстановка мебели|Renovation plans and furniture layouts",
"Еденге керамогранит төсеу|Укладка керамогранита на пол|Porcelain floor tiles",
"Теледидар бекіту, ұсақ жөндеу|Крепление телевизоров и мелкий ремонт|TV mounting and minor repairs",
"Жиһазды жөндеу, тартпаларды реттеу|Ремонт мебели и регулировка ящиков|Furniture repairs and drawer adjustments",
"Пәтер мен балконды тазалау|Уборка квартиры и балкона|Apartment and balcony cleaning",
"Салқындату жүйесін жөндеу|Ремонт систем охлаждения|Cooling system repairs"]
const yrs=[8,12,6,14,9,7,11,5,6,9,7,13,5,12,8,6,15,9,8,7,6,11,9,15,8,7,9,11,5,10]
const labels={
city:"Шымкент|Шымкент|Shymkent",demo:"Үлгі|Демо|Demo",designs:"Макеттер|Макеты|Designs",all:"Барлығы|Все|All",skills:"Қызметтер|Услуги|Services",pros:"Мамандар|Мастера|Professionals",find:"Қандай қызмет керек?|Какая услуга нужна?|What do you need?",saved:"Таңдаулылар|Избранное|Favourites",more:"Тағы көрсету|Показать ещё|Show more",profile:"Профиль|Профиль|Profile",phone:"Қоңырау шалу|Позвонить|Call",help:"Үйге көмек|Помощь по дому|Home help",sort:"Тәжірибе|Стаж|Experience",defaultSort:"Әдеттегі рет|По умолчанию|Default order",back:"Артқа|Назад|Back",open:"Ашу|Открыть|Open",close:"Жабу|Закрыть|Close",clear:"Тазарту|Сбросить|Reset",share:"Бөлісу|Поделиться|Share",copied:"Көшірілді|Скопировано|Copied",
note:"Бұл демодағы адамдар, мекенжай мен байланыс деректері ойдан алынған. Портреттер жасанды интеллектпен жасалды.|Все анкеты, адрес и контакты вымышлены. Портреты созданы с помощью ИИ.|All profiles, addresses and contacts are fictional. Portraits are AI-generated.",
address:"Тәуке хан даңғылы, 24|проспект Тауке хана, 24|24 Tauke Khan Avenue",contact:"Байланыс|Контакты|Contact",test:"Бұл — макет. Қоңырау шалынбайды, хабарлама жіберілмейді.|Это макет. Звонок и отправка сообщений отключены.|This is a demo. Calls and messages are disabled.",
none:"Ешкім табылмады|Никого не нашли|No matches",noneFav:"Таңдаулылар тізімі бос|В избранном пока пусто|No favourites yet",hello:"Сәлеметсіз бе|Здравствуйте|Hello",request:"Үйге келіп, жұмыс құнын айтып бере аласыз ба?|Можете приехать и оценить стоимость работы?|Could you visit and quote for this job?",copy:"Мәтінді көшіру|Скопировать текст|Copy message",next:"Келесі|Далее|Next",prev:"Алдыңғы|Назад|Previous",topic:"Қандай мәселе бар?|Что случилось?|What’s wrong?",url:"Сайт әлі жарияланған жоқ. Сілтеме кейін қосылады.|Сайт ещё не опубликован. Ссылка появится позже.|The site has not been published yet. A link will be available later."
}
