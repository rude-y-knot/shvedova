export type ProgramCategory = 'all' | 'courses' | 'social' | 'business';

export interface ProgramItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProgramCategory, 'all'>;
  categoryLabel: string;
  format: string;
  duration: string;
  shortDescription: string;
  highlights: string[];
  image: string;
  imagePosition?: string;
}

export interface GalleryMediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  caption: string;
  aspect: 'portrait' | 'landscape';
}

export interface TestimonialItem {
  id: string;
  author: string;
  context: string;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'speech-stage-1',
    index: '01',
    title: 'Курс по речи · I ступень',
    category: 'courses',
    categoryLabel: 'Авторский курс',
    format: 'Индивидуально · Онлайн',
    duration: '8 занятий',
    shortDescription:
      'Постановка свободного, красивого голоса и уверенной дикции с индивидуальным разбором.',
    highlights: [
      'Развитие артикуляции и дикции',
      'Постановка дыхания и речи',
      'Снятие телесных зажимов',
      'Работа со страхом публичных выступлений',
    ],
    image: '/media/program-speech-1.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'speech-stage-2',
    index: '02',
    title: 'Курс по речи · II ступень',
    category: 'courses',
    categoryLabel: 'Авторский курс',
    format: 'Группа · Очно',
    duration: '8 занятий',
    shortDescription:
      'Убедительная аргументация, ведение сложных переговоров и свобода в живой дискуссии.',
    highlights: [
      'Искусство ведения переговоров',
      'Работа с возражениями',
      'Убеждение и аргументация',
      'Групповые дискуссии и дебаты',
    ],
    image: '/media/program-speech-2.png',
    imagePosition: 'object-top',
  },
  {
    id: 'business-etiquette',
    index: '03',
    title: 'Курс по деловому этикету',
    category: 'courses',
    categoryLabel: 'Авторский курс',
    format: 'Онлайн / очно',
    duration: '5 занятий',
    shortDescription:
      'Безупречный деловой протокол для встреч, переговоров, корпоративной среды и переписки.',
    highlights: [
      'Встреча деловых партнёров',
      'Сервировка кофе-брейка',
      'Виды дресс-кода',
      'Этикет рабочей переписки',
    ],
    image: '/media/program-business.png',
    imagePosition: 'object-center',
  },
  {
    id: 'mk-theater',
    index: '04',
    title: 'Театральный этикет',
    category: 'social',
    categoryLabel: 'Мастер-класс',
    format: 'Лекция и практика',
    duration: '1 встреча',
    shortDescription:
      'Узнайте, как правильно вести себя в театре: от выбора гардероба до аплодисментов. Разберём дресс-код, рассадку и негласные правила зрительского поведения.',
    highlights: [
      'Театральный дресс-код и выбор аксессуаров',
      'Правила прохода к месту и рассадки в ложе и партере',
      'Этикет антракта, буфета и аплодисментов',
    ],
    image: '/media/mk-theater.png',
    imagePosition: 'object-top',
  },
  {
    id: 'mk-gloves',
    index: '05',
    title: 'Перчаточный этикет',
    category: 'social',
    categoryLabel: 'Мастер-класс',
    format: 'Лекция и практика',
    duration: '1 встреча',
    shortDescription:
      'Погрузитесь в аристократическую традицию ношения перчаток. Поймёте, когда их надевают, снимают и какие модели уместны в современном мире.',
    highlights: [
      'История и эстетика перчаточного этикета',
      'Рукопожатия, приветствия и трапеза в перчатках',
      'Подбор длины и материала под формат события',
    ],
    image: '/media/mk-gloves.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'mk-public-speaking',
    index: '06',
    title: 'Публичные выступления',
    category: 'business',
    categoryLabel: 'Мастер-класс',
    format: 'Практикум',
    duration: '1 встреча',
    shortDescription:
      'Преодолейте страх сцены и научитесь удерживать внимание зала. Отработаете чёткую дикцию, грамотную структуру речи и уверенную подачу материала.',
    highlights: [
      'Управление волнением перед выходом на публику',
      'Композиция выступления и контакт с аудиторией',
      'Интонация, паузы и уверенный язык тела',
    ],
    image: '/media/mk-public-speaking.png',
    imagePosition: 'object-top',
  },
  {
    id: 'mk-jewelry',
    index: '07',
    title: 'Ювелирный этикет',
    category: 'social',
    categoryLabel: 'Мастер-класс',
    format: 'Лекция',
    duration: '1 встреча',
    shortDescription:
      'Научитесь сочетать украшения со стилем, временем суток и поводом. Разберёте табу, бренды, исторические кейсы и правила дарения драгоценностей.',
    highlights: [
      'Дневной и вечерний ювелирный гардероб',
      'Сочетание металлов, камней и делового костюма',
      'Протокол и тонкости преподнесения украшений в дар',
    ],
    image: '/media/mk-jewelry.png',
    imagePosition: 'object-top',
  },
  {
    id: 'mk-small-talk',
    index: '08',
    title: 'Искусство Small Talk',
    category: 'business',
    categoryLabel: 'Мастер-класс',
    format: 'Практикум',
    duration: '1 встреча',
    shortDescription:
      'Освойте лёгкую светскую беседу без неловких пауз. Научитесь начинать разговор, поддерживать тему и оставлять приятное впечатление в любой компании.',
    highlights: [
      'Безопасные и располагающие темы для знакомства',
      'Вход в беседу и деликатный выход из разговора',
      'Светский и деловой нетворкинг без напряжения',
    ],
    image: '/media/mk-small-talk.png',
    imagePosition: 'object-center',
  },
  {
    id: 'mk-english-tea',
    index: '09',
    title: 'Английское чаепитие',
    category: 'social',
    categoryLabel: 'Мастер-класс',
    format: 'Церемония и практика',
    duration: '1 встреча',
    shortDescription:
      'Воссоздайте атмосферу истинно британской церемонии — от сервировки до этикета гостя. Узнаете про «пятичасовой чай», сэндвичи и сосредоточие манер.',
    highlights: [
      'Сервировка классического Five O’Clock Tea',
      'Порядок подачи сконов, сэндвичей и десертов',
      'Изящное обращение с чайной парой и салфеткой',
    ],
    image: '/media/mk-english-tea.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'mk-table',
    index: '10',
    title: 'Столовый этикет',
    category: 'business',
    categoryLabel: 'Мастер-класс',
    format: 'Практика в ресторане',
    duration: '1 встреча',
    shortDescription:
      'Идеальное поведение за столом в ресторане и в гостях. Освоите приборы, посадку, общение с персоналом и сложные блюда без стресса.',
    highlights: [
      'Последовательность и язык столовых приборов',
      'Посадка, работа с полотняной салфеткой и бокалами',
      'Уверенное поведение на деловых обедах и приёмах',
    ],
    image: '/media/mk-table.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'mk-russian-tea',
    index: '11',
    title: 'Русское чаепитие',
    category: 'social',
    categoryLabel: 'Мастер-класс',
    format: 'Церемония и лекция',
    duration: '1 встреча',
    shortDescription:
      'Вернётесь к традициям русского застолья с самоваром, баранками и вареньем. Узнаете про чайную иерархию, крепость заварки и неспешные разговоры по душам.',
    highlights: [
      'Культура русского самоварного чаепития',
      'Правила подачи сладостей, варенья и выпечки',
      'Гостеприимство и традиции душевной беседы',
    ],
    image: '/media/mk-russian-tea.png',
    imagePosition: 'object-top',
  },
  {
    id: 'mk-floral',
    index: '12',
    title: 'Цветочный этикет',
    category: 'social',
    categoryLabel: 'Мастер-класс',
    format: 'Лекция и практика',
    duration: '1 встреча',
    shortDescription:
      'Узнаете язык цветов, которые помогают выразить чувства и настроение без слов. Количество цветов в букете в разных странах и выбор протокольного букета для мужчин или бизнес-партнёров.',
    highlights: [
      'Символика оттенков и состава букета',
      'Культурные различия в количестве цветов',
      'Деловой и протокольный цветочный этикет',
    ],
    image: '/media/mk-floral.jpg',
    imagePosition: 'object-top',
  },
];

export const GALLERY_ITEMS: GalleryMediaItem[] = [
  {
    id: 'gal-1',
    type: 'image',
    src: '/media/gallery-1.jpg',
    caption: 'Светский мастер-класс и разбор тонкостей этикета',
    aspect: 'portrait',
  },
  {
    id: 'gal-2',
    type: 'image',
    src: '/media/gallery-2.jpg',
    caption: 'Постановка голоса, осанки и уверенного жеста',
    aspect: 'portrait',
  },
  {
    id: 'gal-3',
    type: 'image',
    src: '/media/gallery-3.jpg',
    caption: 'Атмосфера камерных встреч Академии',
    aspect: 'portrait',
  },
  {
    id: 'gal-4',
    type: 'image',
    src: '/media/gallery-4.jpg',
    caption: 'Практикум по самопрезентации и речевому имиджу',
    aspect: 'portrait',
  },
  {
    id: 'gal-5',
    type: 'image',
    src: '/media/gallery-5.jpg',
    caption: 'Церемония чаепития и эстетика деталей',
    aspect: 'portrait',
  },
  {
    id: 'gal-6',
    type: 'image',
    src: '/media/quote-portrait.jpg',
    caption: 'Анастасия Шведова — основатель Академии речи и этикета',
    aspect: 'portrait',
  },
];

export const HERO_VIDEOS = [
  {
    id: 'reel-1',
    title: 'Речь и присутствие',
    src: '/media/hero-video-1.mp4',
  },
  {
    id: 'reel-2',
    title: 'Этикет и пластика',
    src: '/media/hero-video-2.mp4',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    author: 'Екатерина',
    context: 'Мастер-класс по театральному и перчаточному этикету',
    text: 'Особенную радость доставил мастер-класс по театральному и перчаточному этикету от специалиста Анастасии Шведовой, где наша коллега Елизавета с вдохновением погрузилась в тонкости грациозности, утончённости и правильных жестов — по-настоящему ощутила искусство обаяния и уверенности в каждой детали.',
  },
  {
    id: 'rev-2',
    author: 'Олег',
    context: 'Корпоративное мероприятие и авторский квест',
    text: 'Хочу выразить огромную благодарность Анастасии за проведение нашего корпоратива. Всё было просто великолепно! Мои коллеги были в восторге от проведённого Вами квеста. Вы нам задали ритм своим прекрасным пением и очаровательной красотой! Мы Вам бесконечно благодарны.',
  },
  {
    id: 'rev-3',
    author: 'Мария',
    context: 'Светский и деловой этикет, самопрезентация',
    text: 'Благодарю Анастасию, которая щедро делится очень важной экспертизой: тонкостями светского и делового этикета, за ценные практические рекомендации по самопрезентации в разных ситуациях.',
  },
  {
    id: 'rev-4',
    author: 'Валентина',
    context: 'Торжественный вечер и вокальное сопровождение',
    text: 'Анастасия, добрый день! Всё прошло прекрасно, спасибо Вам огромное! Голос у Вас замечательный, всем гостям тоже всё понравилось!',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Подойдут ли ваши курсы, если у меня нет подготовки?',
    answer:
      'Да. Все программы рассчитаны как для начинающих, так и на тех, кто уже имеет опыт публичных выступлений или работы в бизнес-среде. Мы адаптируем подачу материала под уровень группы и помогаем каждому участнику комфортно развиваться в своём темпе.',
  },
  {
    id: 'faq-2',
    question: 'В каком формате проходят занятия?',
    answer:
      'На курсе по речи обратную связь получает каждый участник группы, предусмотрены творческие домашние задания. В программе по этикету заложено много практики через моделирование реальных светских и деловых ситуаций.',
  },
  {
    id: 'faq-3',
    question: 'Можно ли записаться на индивидуальное обучение?',
    answer:
      'Да. Помимо групповых программ доступны индивидуальные консультации и персональное сопровождение. Такой формат особенно подходит для подготовки к важным выступлениям, переговорам, собеседованиям или публичным мероприятиям.',
  },
  {
    id: 'faq-4',
    question: 'Как выбрать программу, которая подойдёт именно мне?',
    answer:
      'Если вы сомневаетесь в выборе, оставьте заявку на сайте. Мы проведём короткую консультацию, уточним ваш запрос и поможем подобрать программу, которая лучше всего соответствует вашим целям.',
  },
];

export const CONTACT_INFO = {
  phones: ['+7 921 991 4416', '+7 963 246 2803'],
  email: 'Academy-Shvedova@mail.ru',
  telegramUrl: 'https://t.me/Anastasia_Shvedova_art',
  maxUrl: 'https://max.ru/u/f9LHodD0cOI_uO70MHv_vxD4jFynpgXNaXq8i1bG_reIoWZtXqWhmlBSa_I',
  legalName: 'Шведова Анастасия Олеговна',
  legalStatus: 'Самозанятая (плательщик налога на профессиональный доход)',
  inn: '615431486108',
};
