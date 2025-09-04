import type { Level } from './types';

export const LEVELS: Level[] = [
  { 
    id: '1', 
    title: 'Arabic Letters',
    lessons: [
      { id: '1-1', title: 'The Alphabet', type: 'alphabet' },
      { id: '1-2', title: 'Jumbled Alphabet', type: 'jumbled' },
      { id: '1-3', title: 'Letter Positions', type: 'positions' },
      { id: '1-4', title: 'Letter Position Practice', type: 'positions-practice' },
    ],
    quiz: [
      {
        question: "What is the first letter of the Arabic alphabet?",
        options: ["ب (Ba)", "ا (Alif)", "ت (Ta)"],
        correct_answer_index: 1,
        explanation: "'ا' (Alif) is the very first letter. Great start!"
      },
      {
        question: "Which letter looks like a boat with one dot below?",
        options: ["ت (Ta)", "ث (Tha)", "ب (Ba)"],
        correct_answer_index: 2,
        explanation: "Excellent! 'ب' (Ba) is the letter that looks like a boat with one dot underneath."
      },
      {
        question: "Which of these letters does NOT connect to the letter after it?",
        options: ["ج (Jim)", "ل (Lam)", "د (Dal)"],
        correct_answer_index: 2,
        explanation: "That's right! 'د' (Dal) is one of the 'naughty' letters that doesn't connect to the next one."
      }
    ]
  },
  { 
    id: '2', 
    title: 'Stacked Letters',
    lessons: [
      { id: '2-1', title: 'Different Letter Shapes', type: 'different-shapes' },
      { id: '2-2', title: 'Stacked Letters', type: 'stacked-letters' },
      { id: '2-3', title: 'Connecting Letters', type: 'connecting-letters' },
      { id: '2-4', title: 'Practice Time', type: 'stacked-letters-practice' },
    ],
    quiz: [
      {
        question: "Which letter is 'Taa Marbuta', which only appears at the end of a word?",
        options: ["ت", "ط", "ة"],
        correct_answer_index: 2,
        explanation: "Correct! 'ة' (Taa Marbuta) is a special form of 'Ta' found only at the end of words."
      },
      {
        question: "When letters are stacked, like in 'بخ', which letter is pronounced first?",
        options: ["The bottom letter (خ)", "The top letter (ب)", "It can be either"],
        correct_answer_index: 1,
        explanation: "You got it! You always read the top letter first, so 'بخ' is 'Ba' then 'Kha'."
      },
      {
        question: "What two letters make the special connection 'لا'?",
        options: ["ل + ا", "ا + ك", "ل + ك"],
        correct_answer_index: 0,
        explanation: "Perfect! 'ل' (Laam) and 'ا' (Alif) combine to make the special 'لا' shape."
      }
    ]
  },
  { 
    id: '3', 
    title: 'The Three Main Harakahs',
    lessons: [
      { id: '3-1', title: 'Fathah', type: 'fathah' },
      { id: '3-2', title: 'Fathah Practice', type: 'fathah-practice' },
      { id: '3-3', title: 'Reading Practice', type: 'reading-practice' },
      { id: '3-4', title: 'Kasrah', type: 'kasrah' },
      { id: '3-5', title: 'Kasrah Letter Practice', type: 'kasrah-alphabet-practice' },
      { id: '3-6', title: 'Kasrah Practice', type: 'kasrah-practice' },
      { id: '3-7', title: 'Dammah', type: 'dammah' },
      { id: '3-8', title: 'Dammah Practice', type: 'dammah-practice' },
      { id: '3-9', title: 'Dammah Word Practice', type: 'dammah-word-practice' },
      { id: '3-10', title: 'Harakah Practice', type: 'harakah-practice' },
      { id: '3-11', title: 'More Harakah Practice', type: 'more-harakah-practice' },
    ],
    quiz: [
      {
        question: "What sound does the Fathah (ـَ) make?",
        options: ["'ee' sound", "'oo' sound", "'a' sound"],
        correct_answer_index: 2,
        explanation: "Yes! Fathah is the line on top of a letter and it makes an 'a' sound, like in 'Ba' (بَ)."
      },
      {
        question: "Where do you find a Kasrah (ـِ)?",
        options: ["Below the letter", "Above the letter", "Inside the letter"],
        correct_answer_index: 0,
        explanation: "That's right! The Kasrah is always found below the letter and makes an 'e' sound."
      },
      {
        question: "Which of these words has a Dammah (ـُ)?",
        options: ["بَيْتِ (bayti)", "كُتُبٌ (kutubun)", "قَلَمَ (qalama)"],
        correct_answer_index: 1,
        explanation: "Awesome! 'كُتُبٌ' has two Dammahs, which make the 'u' sound."
      }
    ]
  },
  { 
    id: '4', 
    title: 'Pronunciation Nuances',
    lessons: [
      { id: '4-1', title: 'Similar Sounds', type: 'similar-sounds' },
      { id: '4-2', title: 'Similar Sounds Practice', type: 'similar-sounds-practice' },
      { id: '4-3', title: 'More Similar Sounds Practice', type: 'more-similar-sounds-practice' },
      { id: '4-4', title: 'Tanween', type: 'placeholder' }
    ],
    quiz: []
  },
  { 
    id: '5', 
    title: 'Sukoon',
    lessons: [{ id: '5-1', title: 'Sukoon', type: 'placeholder' }],
    quiz: []
  },
  { 
    id: '6', 
    title: 'Stretching Sounds',
    lessons: [{ id: '6-1', title: 'Stretching Sounds', type: 'placeholder' }],
    quiz: []
  },
  { 
    id: '7', 
    title: 'Leen',
    lessons: [{ id: '7-1', title: 'Leen', type: 'placeholder' }],
    quiz: []
  },
  { 
    id: '8', 
    title: 'Shaddah',
    lessons: [{ id: '8-1', title: 'Shaddah', type: 'placeholder' }],
    quiz: []
  },
  { 
    id: '9', 
    title: 'Hamzatul-Wasl & Silent Sounds',
    lessons: [{ id: '9-1', title: 'Hamzatul-Wasl & Silent Sounds', type: 'placeholder' }],
    quiz: []
  },
  { 
    id: '10', 
    title: 'Quick-Start Tajweed',
    lessons: [{ id: '10-1', title: 'Quick-Start Tajweed', type: 'placeholder' }],
    quiz: []
  },
  { 
    id: '11', 
    title: 'Reciting Quran',
    lessons: [{ id: '11-1', title: 'Reciting Quran', type: 'placeholder' }],
    quiz: []
  },
];

export const ARABIC_ALPHABET = [
  { arabic: 'ا', name: 'Alif', example: { arabic: 'أَسَد', transliteration: 'asad', translation: 'lion' } },
  { arabic: 'ب', name: 'Ba', example: { arabic: 'بَيْت', transliteration: 'bayt', translation: 'house' } },
  { arabic: 'ت', name: 'Ta', example: { arabic: 'تُفَّاح', transliteration: 'tuffah', translation: 'apple' } },
  { arabic: 'ث', name: 'Tha', example: { arabic: 'ثَعْلَب', transliteration: 'tha\'lab', translation: 'fox' } },
  { arabic: 'ج', name: 'Jim', example: { arabic: 'جَمَل', transliteration: 'jamal', translation: 'camel' } },
  { arabic: 'ح', name: 'Ha', example: { arabic: 'حِصَان', transliteration: 'hisan', translation: 'horse' } },
  { arabic: 'خ', name: 'Kha', example: { arabic: 'خَرُوف', transliteration: 'kharuf', translation: 'sheep' } },
  { arabic: 'د', name: 'Dal', example: { arabic: 'دَجَاجَة', transliteration: 'dajaja', translation: 'chicken' } },
  { arabic: 'ذ', name: 'Dhal', example: { arabic: 'ذِئْب', transliteration: 'dhi\'b', translation: 'wolf' } },
  { arabic: 'ر', name: 'Ra', example: { arabic: 'رَجُل', transliteration: 'rajul', translation: 'man' } },
  { arabic: 'ز', name: 'Zay', example: { arabic: 'زَرَافَة', transliteration: 'zarafa', translation: 'giraffe' } },
  { arabic: 'س', name: 'Sin', example: { arabic: 'سَمَكَة', transliteration: 'samaka', translation: 'fish' } },
  { arabic: 'ش', name: 'Shin', example: { arabic: 'شَمْس', transliteration: 'shams', translation: 'sun' } },
  { arabic: 'ص', name: 'Sad', example: { arabic: 'صَارُوخ', transliteration: 'sarukh', translation: 'rocket' } },
  { arabic: 'ض', name: 'Dad', example: { arabic: 'ضِفْدَع', transliteration: 'difda', translation: 'frog' } },
  { arabic: 'ط', name: 'Ta\'', example: { arabic: 'طَائِرَة', transliteration: 'ta\'ira', translation: 'airplane' } },
  { arabic: 'ظ', name: 'Dha\'', example: { arabic: 'ظَرْف', transliteration: 'dharf', translation: 'envelope' } },
  { arabic: 'ع', name: '\'Ayn', example: { arabic: 'عَيْن', transliteration: '\'ayn', translation: 'eye' } },
  { arabic: 'غ', name: 'Ghayn', example: { arabic: 'غَيْمَة', transliteration: 'ghayma', translation: 'cloud' } },
  { arabic: 'ف', name: 'Fa', example: { arabic: 'فِيل', transliteration: 'fil', translation: 'elephant' } },
  { arabic: 'ق', name: 'Qaf', example: { arabic: 'قَمَر', transliteration: 'qamar', translation: 'moon' } },
  { arabic: 'ك', name: 'Kaf', example: { arabic: 'كَلْب', transliteration: 'kalb', translation: 'dog' } },
  { arabic: 'ل', name: 'Lam', example: { arabic: 'لَيْمُون', transliteration: 'laymun', translation: 'lemon' } },
  { arabic: 'م', name: 'Mim', example: { arabic: 'مَوْز', transliteration: 'mawz', translation: 'banana' } },
  { arabic: 'ن', name: 'Nun', example: { arabic: 'نَجْمَة', transliteration: 'najma', translation: 'star' } },
  { arabic: 'ه', name: 'Ha\'', example: { arabic: 'هَرَم', transliteration: 'haram', translation: 'pyramid' } },
  { arabic: 'و', name: 'Waw', example: { arabic: 'وَرْدَة', transliteration: 'warda', translation: 'rose' } },
  { arabic: 'ي', name: 'Ya', example: { arabic: 'يَد', transliteration: 'yad', translation: 'hand' } },
];

export const LETTER_POSITIONS = [
  { letter: 'ا', forms: { alone: 'ا', beginning: 'ا', middle: 'ـا', end: 'ـا' } },
  { letter: 'ب', forms: { alone: 'ب', beginning: 'بـ', middle: 'ـبـ', end: 'ـب' } },
  { letter: 'ت', forms: { alone: 'ت', beginning: 'تـ', middle: 'ـتـ', end: 'ـت' } },
  { letter: 'ث', forms: { alone: 'ث', beginning: 'ثـ', middle: 'ـثـ', end: 'ـث' } },
  { letter: 'ج', forms: { alone: 'ج', beginning: 'جـ', middle: 'ـجـ', end: 'ـج' } },
  { letter: 'ح', forms: { alone: 'ح', beginning: 'حـ', middle: 'ـحـ', end: 'ـح' } },
  { letter: 'خ', forms: { alone: 'خ', beginning: 'خـ', middle: 'ـخـ', end: 'ـخ' } },
  { letter: 'د', forms: { alone: 'د', beginning: 'د', middle: 'ـد', end: 'ـد' } },
  { letter: 'ذ', forms: { alone: 'ذ', beginning: 'ذ', middle: 'ـذ', end: 'ـذ' } },
  { letter: 'ر', forms: { alone: 'ر', beginning: 'ر', middle: 'ـر', end: 'ـر' } },
  { letter: 'ز', forms: { alone: 'ز', beginning: 'ز', middle: 'ـز', end: 'ـز' } },
  { letter: 'س', forms: { alone: 'س', beginning: 'سـ', middle: 'ـسـ', end: 'ـس' } },
  { letter: 'ش', forms: { alone: 'ش', beginning: 'شـ', middle: 'ـشـ', end: 'ـش' } },
  { letter: 'ص', forms: { alone: 'ص', beginning: 'صـ', middle: 'ـصـ', end: 'ـص' } },
  { letter: 'ض', forms: { alone: 'ض', beginning: 'ضـ', middle: 'ـضـ', end: 'ـض' } },
  { letter: 'ط', forms: { alone: 'ط', beginning: 'طـ', middle: 'ـطـ', end: 'ـط' } },
  { letter: 'ظ', forms: { alone: 'ظ', beginning: 'ظـ', middle: 'ـظـ', end: 'ـظ' } },
  { letter: 'ع', forms: { alone: 'ع', beginning: 'عـ', middle: 'ـعـ', end: 'ـع' } },
  { letter: 'غ', forms: { alone: 'غ', beginning: 'غـ', middle: 'ـغـ', end: 'ـغ' } },
  { letter: 'ف', forms: { alone: 'ف', beginning: 'فـ', middle: 'ـفـ', end: 'ـف' } },
  { letter: 'ق', forms: { alone: 'ق', beginning: 'قـ', middle: 'ـقـ', end: 'ـق' } },
  { letter: 'ك', forms: { alone: 'ك', beginning: 'كـ', middle: 'ـكـ', end: 'ـك' } },
  { letter: 'ل', forms: { alone: 'ل', beginning: 'لـ', middle: 'ـلـ', end: 'ـل' } },
  { letter: 'م', forms: { alone: 'م', beginning: 'مـ', middle: 'ـمـ', end: 'ـم' } },
  { letter: 'ن', forms: { alone: 'ن', beginning: 'نـ', middle: 'ـنـ', end: 'ـن' } },
  { letter: 'ه', forms: { alone: 'ه', beginning: 'هـ', middle: 'ـهـ', end: 'ـه' } },
  { letter: 'و', forms: { alone: 'و', beginning: 'و', middle: 'ـو', end: 'ـو' } },
  { letter: 'ي', forms: { alone: 'ي', beginning: 'يـ', middle: 'ـيـ', end: 'ـي' } },
  { letter: 'ء', forms: { alone: 'ء', beginning: 'ء', middle: 'ء', end: 'ء' } },
];

export const PRACTICE_WORDS_BY_LENGTH: { [key: string]: string[] } = {
    'Two-Letter Words': ['تم', 'جل', 'حج', 'مد', 'غم', 'صب', 'لم', 'بك', 'بس', 'تر', 'ير', 'خط', 'سد', 'شر', 'عذ', 'قل', 'كن', 'خذ', 'لك', 'هل'],
    'Three-Letter Words': ['وجد', 'داعى', 'بئس', 'تزد', 'سقط', 'شيخ', 'ورث', 'فرض', 'أذن', 'رزق', 'تضع', 'شرح', 'وهب', 'قدر'],
    'Four-Letter Words': ['عدلك', 'سمعك', 'سألك', 'كشطت', 'أحسن', 'أحبك', 'رفعه', 'قتلت', 'تنفس', 'زوجت', 'عسعس', 'ويهب', 'نشاء', 'فلما', 'يغفر', 'يبلغ', 'قريش', 'ببعض', 'محيص', 'غليظ', 'برزخ', 'عميق'],
    'Five-Letter Words': ['سنسمه', 'بعضهم', 'تدركه', 'كأنهم', 'نتقبل', 'فعليه', 'فأصلح', 'ذريتي', 'يسلكه', 'فعلتم', 'فرعون', 'ويقوم'],
    'Six-Letter Words': ['يقولون', 'وللذين', 'قلوبهم', 'فيضعفه', 'لنخرجن', 'ستدعون', 'لعذابهم', 'أظفركم', 'ليظهره', 'ورضوان', 'ورسوله', 'وليخزي']
};

export const DIFFERENT_LETTER_SHAPES_DATA = {
    title: 'Different Letter Shapes',
    arabicTitle: 'أشكال الحروف',
    mainIcon: 'ة',
    explanations: [
        {
            title: 'Taa Marbuta',
            shapes: ['ة', 'ـة'],
            description: "This letter is called 'taa marbuta' and only appears at the end of a word. It sounds just like a normal ت."
        },
        {
            title: 'Alif with Hamza Above',
            example: 'أ ؤ ئ',
            description: "If the letter ء appears above the letters و, ا, or ى, it is still read as a ء."
        }
    ],
    shapeComparisons: [
        { letter: 'ر', shape: 'ر' },
        { letter: 'ز', shape: 'ز' },
        { letter: 'ك', shape: 'ك' },
        { letter: 'م', shape: 'مـ' },
        { letter: 'ه', shape: 'ـهـ' },
    ],
    wordGrids: [
      { words: ['سنة', 'ذرة', 'مرة'] },
      { words: ['ملة', 'ذلة', 'حطة'] },
      { words: ['مدة', 'شدة', 'مائة'] },
      { words: ['غبرة', 'حسنة', 'قيامة'] },
      { words: ['ظمأ', 'لؤلؤ', 'قرئ'], separator: true },
      { words: ['شرب', 'أعز', 'رزق'], separator: true },
      { words: ['أمر', 'كفر', 'همزة'] },
      { words: ['كان', 'لكم', 'وكل'], separator: true },
      { words: ['هم', 'مما', 'فمن'], separator: true },
      { words: ['لهم', 'مهما', 'عنهم'] },
    ]
};

export const STACKED_LETTERS_DATA = {
  title: 'Stacked Letters',
  arabicTitle: 'الحروف المركبة',
  mainIcon: 'ج',
  intro: "Let's learn how to spot letters when they are stacked on top of one another.",
  mainExplanation: {
    title: 'In these types of stacks,',
    description: 'The dots on the right side belongs to the top letter regardless if the dot is on the top or bottom.',
    thenSay: '...then say this',
    thenDescription: 'The dots on the left side belong to the bottom letter regardless if the dot is on the top or bottom.'
  },
  sections: [
    {
      type: 'stacking-group',
      formulas: [
        { result: 'تج', parts: ['ت', '+', 'ج'] },
        { result: 'بخ', parts: ['ب', '+', 'خ'] }
      ],
      grids: [
        {
          words: ['بج', 'بح', 'بخ', 'تج', 'تح', 'تخ', 'ثج', 'ثح', 'ثخ', 'نج', 'نح', 'نخ', 'يج', 'يح', 'يخ']
        },
        {
          words: ['مج', 'لح', 'فج', 'عج', 'صح', 'بح']
        }
      ]
    },
    {
      type: 'stacking-group',
      title: 'Stacking م',
      formulas: [
        { result: 'مم', parts: ['م', '+', 'م'] },
        { result: 'لم', parts: ['ل', '+', 'م'] }
      ],
      grids: [
        {
          words: ['جم', 'مي', 'ثم', 'مما', 'مي', 'مح']
        }
      ]
    }
  ]
};

export const CONNECTING_LETTERS_DATA = {
  title: 'Connecting Letters',
  arabicTitle: 'توصيل الحروف',
  mainIcon: 'لا',
  intro: "Some letters connect in special ways. Let's look at some common connections!",
  sections: [
    {
      title: 'Stacking ي (Yaa)',
      type: 'stacking-group',
      formulas: [
        { result: 'في', parts: ['ي', '+', 'ف'] },
        { result: 'عي', parts: ['ي', '+', 'ع'] },
        { result: 'بي', parts: ['ي', '+', 'ب'] },
        { result: 'تي', parts: ['ي', '+', 'ت'] },
      ],
      grids: [
        {
          words: ['بي', 'تي', 'ني', 'طى', 'فى', 'كى', 'جي', 'حى', 'خى', 'لى', 'مى', 'هى', 'ثى', 'يى', 'ى', 'عى', 'ضى', 'شى']
        }
      ]
    },
    {
      title: 'Stacking ل (Laam)',
      type: 'stacking-group',
      formulas: [
        { result: 'له', parts: ['ه', '+', 'ل'] },
      ],
      grids: [
        {
          words: ['لها', 'لما', 'لى', 'له', 'لم', 'لج']
        }
      ]
    },
    {
      title: 'Connecting ل (Laam) & ا (Alif)',
      type: 'connecting-group',
      formulas: [
        { result: 'لا', parts: ['ا', '+', 'ل'] },
      ],
      grids: [
        {
          words: ['لأ', 'لآ', 'لا']
        }
      ]
    },
    {
      title: 'Connecting ل (Laam) & ك (Kaaf)',
      type: 'connecting-group',
      formulas: [
        { result: 'كل', parts: ['ل', '+', 'ك'] },
      ],
      grids: [
        {
          words: ['كل', 'كلا', 'كلى']
        }
      ]
    }
  ]
};

export const STACKED_LETTERS_PRACTICE_DATA = {
  title: 'Practice Time',
  arabicTitle: 'وقت التمرين',
  mainIcon: '📖',
  intro: 'Let\'s practice reading words with stacked and connected letters. Read each word carefully!',
  wordGrids: [
    {
      words: ['لله', 'بين', 'ممن', 'مرض', 'على', 'لح', 'كبر', 'بها', 'رمى', 'كفى', 'بغى', 'لفى', 'يحى', 'لكل', 'تحت', 'نخل']
    },
    {
      words: ['حجر', 'صحف', 'محمد', 'كلام', 'حرما', 'مجيد', 'يجحد', 'قوى']
    },
    {
      words: ['يخرج', 'يجعل', 'نجوى', 'يحيم', 'التى', 'رحمة', 'الهوى', 'لكيلا']
    },
    {
      words: ['فتبين', 'ولأجر', 'لأجده', 'عجولا', 'يجتبى', 'مخلقة', 'يخفون', 'نحسات']
    }
  ]
};

export const FATHAH_LESSON_DATA = {
  title: 'Fathah',
  arabicTitle: 'فَتْحَة',
  mainIcon: 'بَ',
  intro: "Let's learn about the Fathah! It's a small diagonal line above a letter that makes an 'a' sound.",
  explanations: [
    {
      arabic: 'بَ',
      english: "This is a fathah.",
      description: "It's the small diagonal line on top."
    },
    {
      arabic: 'تَ',
      english: "It only appears above a letter.",
      description: "You'll never find it anywhere else!"
    },
    {
      arabic: 'كَ',
      english: "Fathah adds an 'a' sound.",
      description: "So 'ب' (B) becomes 'Ba', and 'ت' (T) becomes 'Ta'."
    }
  ]
};

export const FATHAH_PRACTICE_DATA = [
  'أَ', 'بَ', 'تَ', 'ثَ', 'جَ', 'حَ', 'خَ', 'دَ', 'ذَ', 'رَ',
  'زَ', 'سَ', 'شَ', 'صَ', 'ضَ', 'طَ', 'ظَ', 'عَ', 'غَ', 'فَ',
  'قَ', 'كَ', 'لَ', 'مَ', 'نَ', 'هَ', 'وَ', 'يَ'
];

export const READING_PRACTICE_DATA = {
  title: 'Reading Practice',
  arabicTitle: 'تمرين القراءة',
  mainIcon: '📖',
  intro: "Let's practice reading some words. Pay close attention to the harakah on each letter!",
  wordGrids: [
    {
      words: ['أَمَرَ', 'بَلَغَ', 'ثَمَرَ', 'نَبَذَ', 'حَسَدَ', 'ذَكَرَ', 'عَدَلَ', 'قَمَرَ', 'كَسَبَ', 'وَجَدَ', 'خَرَجَ', 'شَكَرَ']
    },
    {
      words: ['جَعَلَ', 'خَسَفَ', 'وَزَرَ', 'حَكَمَ', 'ظَهَرَ', 'مَرَجَ', 'دَرَأَ', 'كَتَمَ', 'كَفَرَ', 'جَمَعَ', 'عَبَسَ', 'صَدَقَ']
    },
    {
      words: ['فَفَسَقَ', 'فَوَقَعَ', 'مَنَعَكَ', 'وَجَدَكَ', 'فَبَعَثَ', 'لَبَرَزَ']
    }
  ]
};

export const KASRAH_LESSON_DATA = {
  title: 'Kasrah',
  arabicTitle: 'كَسْرَة',
  mainIcon: 'لِ',
  intro: "Now let's learn about the Kasrah! It's a small diagonal line below a letter that makes an 'e' sound.",
  explanations: [
    {
      arabic: 'لِ',
      english: "This is a kasrah.",
      description: "It's the small diagonal line underneath."
    },
    {
      arabic: 'ذِ',
      english: "It only appears below a letter.",
      description: "You'll always find it on the bottom!"
    },
    {
      arabic: 'مِ',
      english: "Kasrah adds an 'e' sound.",
      description: "So 'م' (M) becomes 'Me', and 'ب' (B) becomes 'Be'."
    }
  ]
};

export const KASRAH_PRACTICE_DATA = {
  title: 'Kasrah Practice',
  arabicTitle: 'تمرين الكسرة',
  mainIcon: '📖',
  intro: "Time to practice reading words with the Kasrah sound. Read each word carefully!",
  wordGrids: [
    {
      words: ['أَذِنَ', 'طَفِقَ', 'إِرَمَ', 'خَشِىَ', 'سَخِرَ', 'شَرِبَ', 'أَبَتِ', 'بَلَدِ', 'مَلِكِ', 'خَطِبَ', 'إِبِلِ', 'كَبِرَ']
    },
    {
      words: ['عَلِمَ', 'يَلِجَ', 'بَرِقَ', 'خَسِرَ', 'مَعِىَ', 'بَقِىَ', 'شِيَةٍ', 'حَمِدَ', 'سَفِهَ', 'غَسِقٍ', 'وَسِعَ', 'تَجِدَ']
    },
    {
      words: ['بِيَدِكَ', 'كَمَثَلِ', 'وَعَمِلَ', 'رَجِلِكَ', 'فَصَعِقَ', 'خَزِنَةِ']
    }
  ]
};

export const KASRAH_ALPHABET_PRACTICE_DATA = [
  'إِ', 'بِ', 'تِ', 'ثِ', 'جِ', 'حِ', 'خِ', 'دِ', 'ذِ', 'رِ',
  'زِ', 'سِ', 'شِ', 'صِ', 'ضِ', 'طِ', 'ظِ', 'عِ', 'غِ', 'فِ',
  'قِ', 'كِ', 'لِ', 'مِ', 'نِ', 'هِ', 'وِ', 'يِ'
];

export const DAMMAH_LESSON_DATA = {
  title: 'Dammah',
  arabicTitle: 'ضَمَّة',
  mainIcon: 'رُ',
  intro: "Let's learn about the Dammah! It's a small symbol above a letter that makes an 'u' sound.",
  explanations: [
    {
      arabic: 'لُ',
      english: "This is a dammah.",
      description: "It's the small 'و' like symbol on top."
    },
    {
      arabic: 'سُ',
      english: "It only appears above a letter.",
      description: "You'll never find it on the bottom!"
    },
    {
      arabic: 'رُ',
      english: "Dammah adds an 'u' sound.",
      description: "So 'ر' (R) becomes 'Ru', and 'ب' (B) becomes 'Bu'."
    }
  ]
};

export const DAMMAH_PRACTICE_DATA = [
  'أُ', 'بُ', 'تُ', 'ثُ', 'جُ', 'حُ', 'خُ', 'دُ', 'ذُ', 'رُ',
  'زُ', 'سُ', 'شُ', 'صُ', 'ضُ', 'طُ', 'ظُ', 'عُ', 'غُ', 'فُ',
  'قُ', 'كُ', 'لُ', 'مُ', 'نُ', 'هُ', 'وُ', 'يُ'
];

export const DAMMAH_WORD_PRACTICE_DATA = {
  title: 'Dammah Word Practice',
  arabicTitle: 'تمرين الضمة بالكلمات',
  mainIcon: '📖',
  intro: "Let's practice reading words with Dammah, Kasrah, and Fathah sounds combined. Sound out each word!",
  wordGrids: [
    {
      words: ['جَعَلَ', 'خُلِقَ', 'ذُكِرَ', 'سُئِلَ', 'ظُلِمَ', 'مُنِعَ', 'حُبِكَ', 'ضُرِبَ', 'أُذِنَ', 'رُبِعَ', 'أُعِظَ', 'تَزِرُ']
    },
    {
      words: ['يَرِثُ', 'تَضَعُ', 'لُعِنَ', 'خُبُثَ', 'صُحُفِ', 'تَجِدُ', 'قُدِرَ', 'يَهَبُ', 'نُبِذَ', 'وَهُوَ', 'فَلَهُ', 'رُسُلُ']
    },
    {
      words: ['وُضِعَ', 'عَضُدَكَ', 'يَعِدُكَ', 'لِأَجِدَ', 'عُنُقَكَ', 'يَعِظُكُمُ']
    }
  ]
};

export const HARAKAH_PRACTICE_DATA = {
  title: 'Harakah Practice',
  arabicTitle: 'تمرين الحركات',
  mainIcon: '🔄',
  intro: "Let's review everything we've learned about Fathah, Kasrah, and Dammah. Read each word carefully!",
  wordGrids: [
    {
      words: ['هُوَ', 'لَكَ', 'هِىَ', 'بِكَ', 'تَرَ', 'لِمَ', 'مَعَ', 'مِنْ', 'لَكَ', 'بِكَ', 'نَكَ', 'قُلْ']
    },
    {
      words: ['رَضِىَ', 'سَمِعَ', 'نُفِخَ', 'غُفِرَ', 'غُشِىَ', 'تَرِدُ', 'لَبِثَ', 'نَظَرَ', 'لَقِىَ', 'بُغِىَ', 'تَبِعَ', 'سَبَبُ']
    }
  ]
};

export const MORE_HARAKAH_PRACTICE_DATA = {
  title: 'More Harakah Practice',
  arabicTitle: 'تمرين إضافي للحركات',
  mainIcon: '📋',
  intro: "Let's do one more round of practice to become masters of the Harakahs! Read each word aloud.",
  wordGrids: [
    {
      words: ['حَمَلَ', 'وَلَدَ', 'شَهِدَ', 'فَرَضَ', 'مَثَلَ', 'بِهِمُ', 'دُعِىَ', 'وَلِىَ', 'كَتَبَ', 'حَضَرَ', 'عَبَدَ', 'فَتَحَ']
    },
    {
      words: ['نَسِىَ', 'وَهَىَ', 'فَهَىَ', 'كَرِهَ', 'نَكِرَ', 'بَخِلَ', 'سَمِعَكَ', 'وَزَهَقَ', 'لِأَحَدٍ', 'لِذَهَبٍ', 'بُورِقَ', 'بِقَدَرٍ']
    },
    {
      words: ['سَأَلَكَ', 'فَسَجَدَ', 'تَبِعَكَ', 'فَصَرَفَ', 'أُبِعَثَ', 'رُفِعَهُ', 'بِبَدَنِكَ', 'فَعَدَلَكَ', 'رَزَقَكُمُ', 'فَبَصَرُكَ', 'نَصَرَكُمُ', 'أَفَأَمِنَ']
    }
  ]
};

export const SIMILAR_SOUNDS_LESSON_DATA = {
  title: 'Similar Sounds',
  arabicTitle: 'أصوات متشابهة',
  mainIcon: 'ع',
  intro: "Let's read and compare the similar sounds below and recognise the differences between them.",
  letterGroups: ['أَ عَ', 'س ص', 'ت ط', 'ه ح']
};

export const SIMILAR_SOUNDS_PRACTICE_DATA = {
  title: 'Similar Sounds Practice',
  arabicTitle: 'تمرين الأصوات المتشابهة',
  mainIcon: '🔊',
  intro: "Let's practice pronouncing the similar sounds with different vowels. Read each pair aloud and notice the subtle differences.",
  pairs: [
    { fathah: 'أَ عَ', kasrah: 'إِ عِ', dammah: 'أُ عُ' },
    { fathah: 'تَ طَ', kasrah: 'تِ طِ', dammah: 'تُ طُ' },
    { fathah: 'ثَ سَ', kasrah: 'ثِ سِ', dammah: 'ثُ سُ' },
    { fathah: 'دَ ضَ', kasrah: 'دِ ضِ', dammah: 'دُ ضُ' },
    { fathah: 'ذَ ظَ', kasrah: 'ذِ ظِ', dammah: 'ذُ ظُ' },
    { fathah: 'ذَ زَ', kasrah: 'ذِ زِ', dammah: 'ذُ زُ' },
    { fathah: 'دَ ثَ', kasrah: 'دِ ثِ', dammah: 'دُ ثُ' },
  ]
};

export const MORE_SIMILAR_SOUNDS_PRACTICE_DATA = {
  title: 'More Similar Sounds Practice',
  arabicTitle: 'تمرين إضافي للأصوات المتشابهة',
  mainIcon: '🔊',
  intro: "Let's continue practicing the similar sounds with different vowels. Read each pair aloud and master the differences.",
  pairs: [
    { fathah: 'زَ ظَ', kasrah: 'زِ ظِ', dammah: 'زُ ظُ' },
    { fathah: 'سَ صَ', kasrah: 'سِ صِ', dammah: 'سُ صُ' },
    { fathah: 'ضَ ظَ', kasrah: 'ضِ ظِ', dammah: 'ضُ ظُ' },
    { fathah: 'غَ خَ', kasrah: 'غِ خِ', dammah: 'غُ خُ' },
    { fathah: 'فَ ثَ', kasrah: 'فِ ثِ', dammah: 'فُ ثُ' },
    { fathah: 'كَ قَ', kasrah: 'كِ قِ', dammah: 'كُ قُ' },
    { fathah: 'هَ حَ', kasrah: 'هِ حِ', dammah: 'هُ حُ' },
  ]
};