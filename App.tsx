import React, { useState, useRef, useEffect } from 'react';
import {
  BookOpen,
  FileText,
  Sparkles,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Download,
  Printer,
  Filter,
  Search,
  Upload,
  Layers,
  CheckCircle2,
  BrainCircuit,
  FolderPlus,
  ChevronLeft,
  ChevronDown,
  Edit3,
  X,
  FileDown,
  Award,
  ListTree,
  PanelRightClose,
  PanelRightOpen,
  Sun,
  Moon,
  Undo2,
  Redo2,
  Settings,
  KeyRound,
  Palette,
  Cpu,
  Eye,
  EyeOff,
  RotateCcw,
  Wifi
} from 'lucide-react';

// کلید API به صورت خودکار در زمان اجرا توسط محیط تزریق می‌شود یا از بخش تنظیمات وارد می‌گردد
const apiKey = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) ? String(import.meta.env.VITE_GEMINI_API_KEY) : "";

// سرفصل‌های کامل کتاب فارسی (ادبیات) پایه‌های دهم، یازدهم و دوازدهم
const ADABIYAT_CHAPTERS = {
  دهم: [
    { chapter: 'فصل اول: ستایش و ادبیات تعلیمی', subtopics: ['ستایش: چشمه آفرینش', 'درس ۱: پروردگارا (مناجات‌نامه)', 'درس ۲: آیین زندگی (قابوس‌نامه)', 'درس ۳: هم‌نشین نیک (بوستان سعدی)'] },
    { chapter: 'فصل دوم: ادبیات سفر و زندگی', subtopics: ['درس ۴: سفر به بصره (سفرنامه ناصرخسرو)', 'درس ۵: از پاریز تا پاریس (باستانی پاریزی)', 'درس ۶: مهر و وفا (مثنوی معنوی)'] },
    { chapter: 'فصل سوم: ادبیات غنایی', subtopics: ['درس ۷: جمال و کمال (حافظ)', 'درس ۸: دلیر مردان (شاهنامه فردوسی)', 'درس ۹: در کوچه‌سار شب (هوشنگ ابتهاج)'] },
    { chapter: 'فصل چهارم: ادبیات پایداری', subtopics: ['درس ۱۰: خاک آزادگان (قیصر امین‌پور)', 'درس ۱۱: بیداد ظالمان (پروین اعتصامی)', 'درس ۱۲: پیامبر رحمت (شهید مطهری)'] },
    { chapter: 'فصل پنجم: ادبیات انقلاب اسلامی', subtopics: ['درس ۱۳: حماسه‌سرایان (سید حسن حسینی)', 'درس ۱۴: در امواج سند (مهدی اخوان ثالث)'] },
    { chapter: 'فصل ششم: ادبیات حماسی', subtopics: ['درس ۱۵: رستم و سهراب (شاهنامه فردوسی)', 'درس ۱۶: گردآفرید (شاهنامه فردوسی)'] },
    { chapter: 'فصل هفتم: ادبیات داستانی', subtopics: ['درس ۱۷: کباب غاز (محمدعلی جمال‌زاده)', 'درس ۱۸: کلاس نقاشی (جلال آل‌احمد)'] },
    { chapter: 'فصل هشتم: ادبیات جهان و نیایش', subtopics: ['درس ۱۹: طوطی و بازرگان (مولوی)', 'درس ۲۰: در جست‌وجوی حقیقت (ویکتور هوگو)', 'نیایش: ای نام تو بهترین سرآغاز'] }
  ],
  یازدهم: [
    { chapter: 'فصل اول: ستایش و ادبیات تعلیمی', subtopics: ['ستایش: به نام خداوند جان و خرد', 'درس ۱: الهی و مخلصانه (خواجه عبدالله انصاری)', 'درس ۲: در کوی عاشقان (سعدی)', 'درس ۳: کارنامه بزرگمهر (تاریخ بیهقی)'] },
    { chapter: 'فصل دوم: ادبیات سفر و زندگی', subtopics: ['درس ۴: در وصف بهار (منوچهری دامغانی)', 'درس ۵: بهار عمر (فرخی سیستانی)', 'درس ۶: تندیس فداکاری (سفرنامه)'] },
    { chapter: 'فصل سوم: ادبیات غنایی', subtopics: ['درس ۷: پرتو عشق (حافظ)', 'درس ۸: شوریدگی (مولوی)', 'درس ۹: باغ بی‌برگی (مهدی اخوان ثالث)'] },
    { chapter: 'فصل چهارم: ادبیات پایداری', subtopics: ['درس ۱۰: یادکرد یاران (سلمان هراتی)', 'درس ۱۱: کاروان شهید (مهرداد اوستا)', 'درس ۱۲: سرود آزادگی (فرخی یزدی)'] },
    { chapter: 'فصل پنجم: ادبیات انقلاب اسلامی', subtopics: ['درس ۱۳: شکوه ایثار (طاهره صفارزاده)', 'درس ۱۴: خط خون (سید علی موسوی گرمارودی)'] },
    { chapter: 'فصل ششم: ادبیات حماسی', subtopics: ['درس ۱۵: نبرد رستم و اشکبوس (شاهنامه فردوسی)', 'درس ۱۶: گذر سیاوش از آتش (شاهنامه فردوسی)'] },
    { chapter: 'فصل هفتم: ادبیات داستانی', subtopics: ['درس ۱۷: پیدایش و تحول داستان (نقد ادبی)', 'درس ۱۸: از غبار تا باران (داستان معاصر)'] },
    { chapter: 'فصل هشتم: ادبیات جهان و نیایش', subtopics: ['درس ۱۹: دریای کرانه ناپدید (رابیندرانات تاگور)', 'درس ۲۰: بازگشت به خویشتن (تولستوی)', 'نیایش: الهی سینه‌ای ده آتش‌افروز'] }
  ],
  دوازدهم: [
    { chapter: 'فصل اول: ستایش و ادبیات تعلیمی', subtopics: ['ستایش: به نام کردگار هفت افلاک', 'درس ۱: شکر نعمت (بوستان سعدی)', 'درس ۲: مست و هشیار (پروین اعتصامی)', 'درس ۳: آزادی (ملک‌الشعرای بهار)'] },
    { chapter: 'فصل دوم: ادبیات سفر و زندگی', subtopics: ['درس ۴: دشت شقایق‌ها (سهراب سپهری)', 'درس ۵: دماوندیه (ملک‌الشعرای بهار)', 'درس ۶: در حقیقت عشق (شیخ شهاب‌الدین سهروردی)'] },
    { chapter: 'فصل سوم: ادبیات غنایی', subtopics: ['درس ۷: در مکتب حقایق (حافظ)', 'درس ۸: از پاریز تا پاریس و یاد یاران (گلستان سعدی)', 'درس ۹: کویر (دکتر علی شریعتی)'] },
    { chapter: 'فصل چهارم: ادبیات پایداری', subtopics: ['درس ۱۰: خنده‌زار صبح (قیصر امین‌پور)', 'درس ۱۱: خوان هشتم (مهدی اخوان ثالث)', 'درس ۱۲: در راه وطن (عارف قزوینی)'] },
    { chapter: 'فصل پنجم: ادبیات انقلاب اسلامی', subtopics: ['درس ۱۳: سپیده دم (حمید سبزواری)', 'درس ۱۴: پرنده و پرواز (نصرالله مردانی)'] },
    { chapter: 'فصل ششم: ادبیات حماسی', subtopics: ['درس ۱۵: هفت‌خان رستم (شاهنامه فردوسی)', 'درس ۱۶: رستم و اسفندیار (شاهنامه فردوسی)'] },
    { chapter: 'فصل هفتم: ادبیات داستانی', subtopics: ['درس ۱۷: خسی در میقات (جلال آل‌احمد)', 'درس ۱۸: پاییز در زندان (سیمین دانشور)'] },
    { chapter: 'فصل هشتم: ادبیات جهان و نیایش', subtopics: ['درس ۱۹: پیری و جوانی (سعدی و ادبیات تطبیقی)', 'درس ۲۰: عصر ما (شکسپیر و ادبیات جهان)', 'نیایش: یا رب تو چنان کن که پریشان نشوم'] }
  ]
};

// ساختار استاندارد پایه‌ها، رشته‌ها، دروس، فصل‌ها و زیرموضوع‌های کتاب‌های درسی
const CURRICULUM_DATA = {
  دهم: {
    تجربی: {
      زیست: [
        {
          chapter: 'فصل ۱: دنیای زنده',
          subtopics: ['گفتار ۱: زیست‌شناسی چیست؟', 'گفتار ۲: گستره حیات', 'گفتار ۳: یاخته و بافت در بدن انسان']
        },
        {
          chapter: 'فصل ۲: گوارش و جذب مواد',
          subtopics: ['گفتار ۱: یاخته و بافت در لوله گوارش', 'گفتار ۲: جذب مواد و تنظیم فعالیت دستگاه گوارش', 'گفتار ۳: تنوع گوارش در جانداران']
        },
        {
          chapter: 'فصل ۳: تبادلات گازی',
          subtopics: ['گفتار ۱: سازوکار دستگاه تنفس در انسان', 'گفتار ۲: تهویه ششی', 'گفتار ۳: تنوع تبادلات گازی']
        },
        {
          chapter: 'فصل ۴: گردش مواد در بدن',
          subtopics: ['گفتار ۱: قلب', 'گفتار ۲: رگ‌ها', 'گفتار ۳: خون', 'گفتار ۴: تنوع گردش مواد در جانداران']
        },
        {
          chapter: 'فصل ۵: تنظیم اسمزی و دفع مواد زائد',
          subtopics: ['گفتار ۱: هم‌ایستایی و کلیه‌ها', 'گفتار ۲: فرایند تشکیل ادرار و تخلیه آن', 'گفتار ۳: تنوع دفع و تنظیم اسمزی در جانداران']
        },
        {
          chapter: 'فصل ۶: از یاخته تا گیاه',
          subtopics: ['گفتار ۱: ویژگی‌های یاخته گیاهی', 'گفتار ۲: سامانه بافتی', 'گفتار ۳: ساختار گیاهان']
        },
        {
          chapter: 'فصل ۷: جذب و انتقال مواد در گیاهان',
          subtopics: ['گفتار ۱: تغذیه گیاهی', 'گفتار ۲: جانداران مؤثر در تغذیه گیاهی', 'گفتار ۳: انتقال مواد در گیاهان']
        }
      ],
      ریاضی: [
        { chapter: 'فصل ۱: مجموعه، الگو و دنباله', subtopics: ['درس ۱: مجموعه‌های متناهی و نامتناهی', 'درس ۲: متمم یک مجموعه', 'درس ۳: الگو و دنباله', 'درس ۴: دنباله حسابی و هندسی'] },
        { chapter: 'فصل ۲: مثلثات', subtopics: ['درس ۱: نسبت‌های مثلثاتی', 'درس ۲: دایره مثلثاتی', 'درس ۳: روابط بین نسبت‌های مثلثاتی'] },
        { chapter: 'فصل ۳: توان‌های گویا و عبارت‌های جبری', subtopics: ['درس ۱: ریشه و توان', 'درس ۲: توان‌های گویا', 'درس ۳: عبارت‌های جبری'] },
        { chapter: 'فصل ۴: معادله‌ها و نامعادله‌ها', subtopics: ['درس ۱: معادله درجه دوم و روش‌های حل آن', 'درس ۲: سهمی', 'درس ۳: تعیین علامت و نامعادله'] },
        { chapter: 'فصل ۵: تابع', subtopics: ['درس ۱: مفهوم تابع و بازنمایی‌های آن', 'درس ۲: دامنه و برد توابع', 'درس ۳: انواع تابع'] },
        { chapter: 'فصل ۶: شمارش، بدون شمردن', subtopics: ['درس ۱: شمارش', 'درس ۲: جایگشت', 'درس ۳: ترکیب'] },
        { chapter: 'فصل ۷: آمار و احتمال', subtopics: ['درس ۱: احتمال یا اندازه‌گیری شانس', 'درس ۲: مقدمه‌ای بر علم آمار'] }
      ],
      شیمی: [
        { chapter: 'فصل ۱: کیهان زادگاه الفبای هستی', subtopics: ['بخش ۱: عناصر و ایزوتوپ‌ها', 'بخش ۲: جرم اتمی میانگین و مول', 'بخش ۳: نور و آرایش الکترونی'] },
        { chapter: 'فصل ۲: ردپای گازها در زندگی', subtopics: ['بخش ۱: هواکره و گازهای تشکیل‌دهنده', 'بخش ۲: استوکیومتری واکنش‌ها', 'بخش ۳: اثر گلخانه‌ای'] },
        { chapter: 'فصل ۳: آب، آهنگ زندگی', subtopics: ['بخش ۱: مولکول‌های قطبی و پیوند هیدروژنی', 'بخش ۲: انحلال‌پذیری و غلظت محلول‌ها'] }
      ],
      فیزیک: [
        { chapter: 'فصل ۱: فیزیک و اندازه‌گیری', subtopics: ['درس ۱: فیزیک دانش بنیادی', 'درس ۲: اندازه‌گیری و کمیت‌های فیزیکی', 'درس ۳: چگالی'] },
        { chapter: 'فصل ۲: ویژگی‌های فیزیکی مواد', subtopics: ['درس ۱: حالت‌های ماده و نیروهای بین مولکولی', 'درس ۲: فشار در شاره‌ها', 'درس ۳: اصل برنولی'] },
        { chapter: 'فصل ۳: کار، انرژی و توان', subtopics: ['درس ۱: کار و انرژی جنبشی', 'درس ۲: انرژی پتانسیل و پایستگی انرژی مکانیکی', 'درس ۳: توان و بازده'] },
        { chapter: 'فصل ۴: دما و گرما', subtopics: ['درس ۱: دما و دماسنجی', 'درس ۲: انبساط گرمایی', 'درس ۳: گرما و تغییر حالت‌های ماده'] }
      ],
      ادبیات: ADABIYAT_CHAPTERS['دهم'],
      دینی: [
        { chapter: 'بخش اول: اندیشه اسلامی', subtopics: ['درس ۱: هدف زندگی', 'درس ۲: پر پرواز', 'درس ۳: پنجره‌ای به روشنایی'] },
        { chapter: 'بخش دوم: در مسیر بندگی', subtopics: ['درس ۵: بازگشت', 'درس ۶: یگانه بی‌همتا'] },
        { chapter: 'بخش سوم: آینده روشن', subtopics: ['درس ۹: پیوند مقدس', 'درس ۱۰: در انتظار ظهور'] }
      ],
      عربی: [
        { chapter: 'بخش اول: درس ۱ تا ۴', subtopics: ['درس ۱: ترجمه و افعال ماضی و مضارع', 'درس ۲: انواع جمع و مثنی', 'درس ۳: قواعد فعل امر و نهی', 'درس ۴: حروف مشبهة بالفعل'] },
        { chapter: 'بخش دوم: درس ۵ تا ۸', subtopics: ['درس ۵: اسم فاعل و اسم مفعول', 'درس ۶: صیغه مبالغه و اسم تفضیل', 'درس ۷: ترجمه متون'] }
      ],
      زبان: [
        { chapter: 'Lesson 1: Saving Nature', subtopics: ['Vocabulary & Reading', 'Grammar: Future Tense (will / be going to)'] },
        { chapter: 'Lesson 2: Wonders of Creation', subtopics: ['Vocabulary & Reading', 'Grammar: Adjectives (Comparative & Superlative)'] },
        { chapter: 'Lesson 3: The Value of Knowledge', subtopics: ['Vocabulary & Reading', 'Grammar: Past Progressive'] },
        { chapter: 'Lesson 4: Traveling the World', subtopics: ['Vocabulary & Reading', 'Grammar: Modals (can, may, must, should)'] }
      ]
    },
    ریاضی: {
      ریاضی: [
        { chapter: 'فصل ۱: مجموعه، الگو و دنباله', subtopics: ['درس ۱: مجموعه‌های متناهی و نامتناهی', 'درس ۲: متمم یک مجموعه', 'درس ۳: دنباله حسابی و هندسی'] },
        { chapter: 'فصل ۲: مثلثات', subtopics: ['درس ۱: نسبت‌های مثلثاتی', 'درس ۲: دایره مثلثاتی'] },
        { chapter: 'فصل ۳: توان‌های گویا و عبارت‌های جبری', subtopics: ['درس ۱: ریشه و توان', 'درس ۲: عبارت‌های جبری'] },
        { chapter: 'فصل ۴: معادله‌ها و نامعادله‌ها', subtopics: ['درس ۱: معادله درجه دوم', 'درس ۲: تعیین علامت'] },
        { chapter: 'فصل ۵: تابع', subtopics: ['درس ۱: مفهوم تابع', 'درس ۲: دامنه و برد'] },
        { chapter: 'فصل ۶: شمارش، بدون شمردن', subtopics: ['درس ۱: جایگشت', 'درس ۲: ترکیب'] },
        { chapter: 'فصل ۷: آمار و احتمال', subtopics: ['درس ۱: احتمال', 'درس ۲: آمار توصیفی'] }
      ],
      فیزیک: [
        { chapter: 'فصل ۱: فیزیک و اندازه‌گیری', subtopics: ['درس ۱: اندازه‌گیری و یکاها', 'درس ۲: چگالی'] },
        { chapter: 'فصل ۲: ویژگی‌های فیزیکی مواد', subtopics: ['درس ۱: فشار در شاره‌ها', 'درس ۲: اصل برنولی'] },
        { chapter: 'فصل ۳: کار، انرژی و توان', subtopics: ['درس ۱: کار و انرژی جنبشی', 'درس ۲: پایستگی انرژی'] },
        { chapter: 'فصل ۴: دما و گرما', subtopics: ['درس ۱: انبساط گرمایی', 'درس ۲: گرما و تغییر حالت'] },
        { chapter: 'فصل ۵: ترمودینامیک', subtopics: ['درس ۱: قانون اول ترمودینامیک', 'درس ۲: ماشین‌های گرمایی و چرخه کارنو'] }
      ],
      شیمی: [
        { chapter: 'فصل ۱: کیهان زادگاه الفبای هستی', subtopics: ['بخش ۱: عناصر و ایزوتوپ‌ها', 'بخش ۲: آرایش الکترونی'] },
        { chapter: 'فصل ۲: ردپای گازها در زندگی', subtopics: ['بخش ۱: هواکره', 'بخش ۲: استوکیومتری'] },
        { chapter: 'فصل ۳: آب، آهنگ زندگی', subtopics: ['بخش ۱: پیوند هیدروژنی', 'بخش ۲: غلظت محلول‌ها'] }
      ],
      ادبیات: ADABIYAT_CHAPTERS['دهم'],
      دینی: [
        { chapter: 'بخش اول: اندیشه اسلامی', subtopics: ['درس ۱: هدف زندگی', 'درس ۲: پر پرواز'] },
        { chapter: 'بخش دوم: در مسیر بندگی', subtopics: ['درس ۳: بازگشت', 'درس ۴: یگانه بی‌همتا'] }
      ],
      عربی: [
        { chapter: 'بخش اول: درس ۱ تا ۴', subtopics: ['درس ۱: افعال ماضی و مضارع', 'درس ۲: فعل امر و نهی'] },
        { chapter: 'بخش دوم: درس ۵ تا ۸', subtopics: ['درس ۳: اسم فاعل و مفعول', 'درس ۴: اسم تفضیل'] }
      ],
      زبان: [
        { chapter: 'Lesson 1: Saving Nature', subtopics: ['Vocabulary', 'Future Tense'] },
        { chapter: 'Lesson 2: Wonders of Creation', subtopics: ['Vocabulary', 'Adjectives'] }
      ]
    },
    انسانی: {
      ریاضی: [
        { chapter: 'فصل ۱: عبارت‌های جبری', subtopics: ['درس ۱: اتحادها و تجزیه', 'درس ۲: عبارت‌های گویا'] },
        { chapter: 'فصل ۲: معادله درجه دوم', subtopics: ['درس ۱: حل معادله درجه دوم', 'درس ۲: کاربرد معادله درجه دوم'] },
        { chapter: 'فصل ۳: تابع', subtopics: ['درس ۱: آشنایی با مفهوم تابع', 'درس ۲: دامنه و برد تابع'] },
        { chapter: 'فصل ۴: کار با داده‌های آماری', subtopics: ['درس ۱: گردآوری داده‌ها', 'درس ۲: معیارهای گرایش به مرکز'] }
      ],
      ادبیات: ADABIYAT_CHAPTERS['دهم'],
      دینی: [
        { chapter: 'بخش اول: اندیشه اسلامی', subtopics: ['درس ۱: هدف زندگی', 'درس ۲: پر پرواز'] },
        { chapter: 'بخش دوم: در مسیر بندگی', subtopics: ['درس ۳: بازگشت'] }
      ],
      عربی: [
        { chapter: 'بخش اول: قواعد اختصاصی', subtopics: ['درس ۱: انواع معرفه و نکره', 'درس ۲: مبتدا و خبر'] },
        { chapter: 'بخش دوم: تحلیل صرفی', subtopics: ['درس ۳: اعلال و قواعد اسم‌ها'] }
      ],
      زبان: [
        { chapter: 'Lesson 1: Saving Nature', subtopics: ['Vocabulary', 'Future Tense'] },
        { chapter: 'Lesson 2: Wonders of Creation', subtopics: ['Vocabulary', 'Adjectives'] }
      ]
    }
  },
  یازدهم: {
    تجربی: {
      زیست: [
        { chapter: 'فصل ۱: تنظیم عصبی', subtopics: ['گفتار ۱: یاخته‌های بافت عصبی', 'گفتار ۲: ساختار دستگاه عصبی'] },
        { chapter: 'فصل ۲: حواس', subtopics: ['گفتار ۱: گیرنده‌های حسی', 'گفتار ۲: حواس ویژه', 'گفتار ۳: گیرنده‌های حسی جانوران'] },
        { chapter: 'فصل ۳: دستگاه حرکتی', subtopics: ['گفتار ۱: استخوان‌ها و اسکلت', 'گفتار ۲: ماهیچه و حرکت'] },
        { chapter: 'فصل ۴: تنظیم شیمیایی', subtopics: ['گفتار ۱: ارتباط شیمیایی', 'گفتار ۲: غده‌های درون‌ریز'] },
        { chapter: 'فصل ۵: ایمنی', subtopics: ['گفتار ۱: نخستین خط دفاعی', 'گفتار ۲: دومین خط دفاعی', 'گفتار ۳: سومین خط دفاعی'] },
        { chapter: 'فصل ۶: تقسیم یاخته', subtopics: ['گفتار ۱: فام‌تن', 'گفتار ۲: رشتمان (میتوز)', 'گفتار ۳: کاستمان (میوز) و تولیدمثل جنسی'] },
        { chapter: 'فصل ۷: تولیدمثل', subtopics: ['گفتار ۱: دستگاه تولیدمثل در مرد', 'گفتار ۲: دستگاه تولیدمثل در زن', 'گفتار ۳: رشد و نمو جنین'] },
        { chapter: 'فصل ۸: تولیدمثل نهاندانگان', subtopics: ['گفتار ۱: تولیدمثل غیرجنسی', 'گفتار ۲: تولیدمثل جنسی'] },
        { chapter: 'فصل ۹: پاسخ گیاهان به محرک‌ها', subtopics: ['گفتار ۱: تنظیم‌کننده‌های رشد در گیاهان', 'گفتار ۲: پاسخ به محیط'] }
      ],
      ریاضی: [
        { chapter: 'فصل ۱: هندسه تحلیلی و جبر', subtopics: ['درس ۱: هندسه تحلیلی', 'درس ۲: معادله درجه دوم و تابع درجه ۲'] },
        { chapter: 'فصل ۲: هندسه', subtopics: ['درس ۱: ترسیم‌های هندسی', 'درس ۲: استدلال و قضیه تالس'] },
        { chapter: 'فصل ۳: تابع', subtopics: ['درس ۱: آشنایی با برخی توابع', 'درس ۲: وارون یک تابع', 'درس ۳: اعمال جبری روی توابع'] },
        { chapter: 'فصل ۴: مثلثات', subtopics: ['درس ۱: رادیان و دایره مثلثاتی', 'درس ۲: روابط مثلثاتی'] },
        { chapter: 'فصل ۵: توابع نمایی و لگاریتمی', subtopics: ['درس ۱: تابع نمایی', 'درس ۲: تابع لگاریتمی'] },
        { chapter: 'فصل ۶: حد و پیوستگی', subtopics: ['درس ۱: مفهوم حد', 'درس ۲: محاسبه حد', 'درس ۳: پیوستگی'] },
        { chapter: 'فصل ۷: آمار و احتمال', subtopics: ['درس ۱: احتمال شرطی و پیشامدهای مستقل'] }
      ],
      شیمی: [
        { chapter: 'فصل ۱: قدر هدایای زمینی را بدانیم', subtopics: ['بخش ۱: جدول تناوبی و شعاع اتمی', 'بخش ۲: آلکان‌ها و هیدروکربن‌ها'] },
        { chapter: 'فصل ۲: در پی غذای سالم', subtopics: ['بخش ۱: گرماشیمی و آنتالپی', 'بخش ۲: سینتیک و سرعت واکنش‌ها'] },
        { chapter: 'فصل ۳: پوشاک نیازی پایان ناپذیر', subtopics: ['بخش ۱: درشت‌مولکول‌ها و پلیمرها', 'بخش ۲: الیاف طبیعی و ساختگی'] }
      ],
      فیزیک: [
        { chapter: 'فصل ۱: الکتریسیته ساکن', subtopics: ['درس ۱: بار الکتریکی و قانون کولن', 'درس ۲: میدان الکتریکی', 'درس ۳: پتانسیل الکتریکی و خازن'] },
        { chapter: 'فصل ۲: جریان الکتریکی و مدارهای جریان مستقیم', subtopics: ['درس ۱: جریان و مقاومت الکتریکی', 'درس ۲: نیروی محرکه و مدارهای تک‌حلقه'] },
        { chapter: 'فصل ۳: مغناطیس و القای الکترومغناطیسی', subtopics: ['درس ۱: مغناطیس و میدان مغناطیسی', 'درس ۲: القای الکترومغناطیسی و قانون لنز'] }
      ],
      ادبیات: ADABIYAT_CHAPTERS['یازدهم'],
      دینی: [
        { chapter: 'بخش اول: هدایت الهی', subtopics: ['درس ۱: هدایت هستی', 'درس ۲: تداوم هدایت'] },
        { chapter: 'بخش دوم: در مسیر اخلاق اسلامی', subtopics: ['درس ۵: عزت نفس'] }
      ],
      عربی: [
        { chapter: 'بخش اول: اسلوب شرط و حروف مشبهة', subtopics: ['درس ۱: ادوات شرط', 'درس ۲: حروف مشبهة بالفعل'] },
        { chapter: 'بخش دوم: لای نفی جنس و مجهول', subtopics: ['درس ۳: لای نفی جنس', 'درس ۴: فعل مجهول'] }
      ],
      زبان: [
        { chapter: 'Lesson 1: Understanding People', subtopics: ['Vocabulary', 'Grammar: Quantifiers'] },
        { chapter: 'Lesson 2: A Healthy Lifestyle', subtopics: ['Vocabulary', 'Grammar: Present Perfect'] },
        { chapter: 'Lesson 3: Art and Culture', subtopics: ['Vocabulary', 'Grammar: Passive Voice'] }
      ]
    },
    ریاضی: {
      ریاضی: [
        { chapter: 'فصل ۱: هندسه تحلیلی و جبر', subtopics: ['درس ۱: هندسه تحلیلی', 'درس ۲: معادله درجه دوم'] },
        { chapter: 'فصل ۲: هندسه', subtopics: ['درس ۱: قضیه تالس', 'درس ۲: تشابه مثلث‌ها'] },
        { chapter: 'فصل ۳: تابع', subtopics: ['درس ۱: وارون تابع', 'درس ۲: ترکیب توابع'] },
        { chapter: 'فصل ۴: مثلثات', subtopics: ['درس ۱: رادیان', 'درس ۲: معادلات مثلثاتی'] },
        { chapter: 'فصل ۵: توابع نمایی و لگاریتمی', subtopics: ['درس ۱: تابع نمایی', 'درس ۲: لگاریتم'] },
        { chapter: 'فصل ۶: حد و پیوستگی', subtopics: ['درس ۱: محاسبه حد', 'درس ۲: پیوستگی'] }
      ],
      فیزیک: [
        { chapter: 'فصل ۱: الکتریسیته ساکن', subtopics: ['درس ۱: قانون کولن', 'درس ۲: خازن‌ها'] },
        { chapter: 'فصل ۲: جریان الکتریکی', subtopics: ['درس ۱: مقاومت و مدار', 'درس ۲: توان الکتریکی'] },
        { chapter: 'فصل ۳: مغناطیس', subtopics: ['درس ۱: نیروی مغناطیسی', 'درس ۲: میدان مغناطیسی سیم حامل جریان'] },
        { chapter: 'فصل ۴: القای الکترومغناطیسی', subtopics: ['درس ۱: قانون فاراده و لنز', 'درس ۲: جریان متناوب'] }
      ],
      شیمی: [
        { chapter: 'فصل ۱: قدر هدایای زمینی را بدانیم', subtopics: ['بخش ۱: شعاع اتمی', 'بخش ۲: آلکان‌ها'] },
        { chapter: 'فصل ۲: در پی غذای سالم', subtopics: ['بخش ۱: آنتالپی', 'بخش ۲: سرعت واکنش'] },
        { chapter: 'فصل ۳: پوشاک نیازی پایان ناپذیر', subtopics: ['بخش ۱: پلیمرها'] }
      ],
      ادبیات: ADABIYAT_CHAPTERS['یازدهم'],
      دینی: [{ chapter: 'بخش اول: هدایت الهی', subtopics: ['درس ۱: هدایت هستی'] }],
      عربی: [{ chapter: 'بخش اول: اسلوب شرط', subtopics: ['درس ۱: ادوات شرط'] }],
      زبان: [{ chapter: 'Lesson 1: Understanding People', subtopics: ['Quantifiers'] }]
    },
    انسانی: {
      ریاضی: [
        { chapter: 'فصل ۱: آشنایی با منطق و استدلال', subtopics: ['درس ۱: گزاره‌ها و ترکیب گزاره‌ها', 'درس ۲: استدلال ریاضی'] },
        { chapter: 'فصل ۲: تابع', subtopics: ['درس ۱: توابع ثابت، همانی و چندضابطه‌ای'] },
        { chapter: 'فصل ۳: آمار', subtopics: ['درس ۱: شاخص‌های آماری'] }
      ],
      ادبیات: ADABIYAT_CHAPTERS['یازدهم'],
      دینی: [{ chapter: 'بخش اول: هدایت الهی', subtopics: ['درس ۱: هدایت هستی'] }],
      عربی: [{ chapter: 'بخش اول: قواعد اختصاصی', subtopics: ['درس ۱: حروف مشبهة بالفعل'] }],
      زبان: [{ chapter: 'Lesson 1: Understanding People', subtopics: ['Quantifiers'] }]
    }
  },
  دوازدهم: {
    تجربی: {
      زیست: [
        { chapter: 'فصل ۱: مولکول‌های اطلاعاتی', subtopics: ['گفتار ۱: نوکلئیک اسیدها', 'گفتار ۲: همانندسازی دنا', 'گفتار ۳: پروتئین‌ها'] },
        { chapter: 'فصل ۲: جریان اطلاعات در یاخته', subtopics: ['گفتار ۱: رونویسی', 'گفتار ۲: به سوی پروتئین', 'گفتار ۳: تنظیم بیان ژن'] },
        { chapter: 'فصل ۳: انتقال اطلاعات در نسل‌ها', subtopics: ['گفتار ۱: مفاهیم پایه', 'گفتار ۲: انواع صفات'] },
        { chapter: 'فصل ۴: تغییر در اطلاعات وراثتی', subtopics: ['گفتار ۱: تغییر در ماده وراثتی جانداران', 'گفتار ۲: تغییر در جمعیت‌ها', 'گفتار ۳: تغییر در گونه‌ها'] },
        { chapter: 'فصل ۵: از ماده به انرژی', subtopics: ['گفتار ۱: تأمین انرژی', 'گفتار ۲: اکسایش بیشتر', 'گفتار ۳: زیستن مستقل از اکسیژن'] },
        { chapter: 'فصل ۶: از انرژی به ماده', subtopics: ['گفتار ۱: فتوسنتز: تبدیل انرژی نور به انرژی شیمیایی', 'گفتار ۲: واکنش‌های مستقل از نور', 'گفتار ۳: فتوسنتز در شرایط دشوار'] },
        { chapter: 'فصل ۷: فناوری‌های نوین زیستی', subtopics: ['گفتار ۱: زیست‌فناوری و مهندسی ژنتیک', 'گفتار ۲: کاربردهای زیست‌فناوری'] },
        { chapter: 'فصل ۸: رفتارهای جانوران', subtopics: ['گفتار ۱: اساس رفتار', 'گفتار ۲: انتخاب طبیعی و رفتار', 'گفتار ۳: ارتباط و زندگی گروهی'] }
      ],
      ریاضی: [
        { chapter: 'فصل ۱: تابع', subtopics: ['درس ۱: توابع چندجمله‌ای و گویا', 'درس ۲: ترکیب و وارون تابع'] },
        { chapter: 'فصل ۲: مثلثات', subtopics: ['درس ۱: تناوب و تانژانت', 'درس ۲: معادلات مثلثاتی'] },
        { chapter: 'فصل ۳: حد بی‌نهایت و حد در بی‌نهایت', subtopics: ['درس ۱: حد بی‌نهایت', 'درس ۲: حد در بی‌نهایت'] },
        { chapter: 'فصل ۴: مشتق', subtopics: ['درس ۱: آشنایی با مفهوم مشتق', 'درس ۲: مشتق‌پذیری و پیوستگی', 'درس ۳: قواعد مشتق‌گیری'] },
        { chapter: 'فصل ۵: کاربرد مشتق', subtopics: ['درس ۱: اکسترمم‌های تابع', 'درس ۲: بهینه‌سازی'] },
        { chapter: 'فصل ۶: هندسه', subtopics: ['درس ۱: دایره', 'درس ۲: بیضی'] },
        { chapter: 'فصل ۷: احتمال', subtopics: ['درس ۱: قانون احتمال کل و بیز'] }
      ],
      شیمی: [
        { chapter: 'فصل ۱: مولکول‌ها در خدمت تندرستی', subtopics: ['بخش ۱: پاک‌کننده‌ها و صابون‌ها', 'بخش ۲: اسیدها و بازها و pH'] },
        { chapter: 'فصل ۲: آسایش و رفاه در سایه شیمی', subtopics: ['بخش ۱: الکتروشیمی و سلول‌های گالوانی', 'بخش ۲: سلول‌های الکترولیتی و خوردگی'] },
        { chapter: 'فصل ۳: شیمی جلوه‌ای از هنر، زیبایی و ماندگاری', subtopics: ['بخش ۱: جامدهای یونی، مولکولی، کووالانسی و فلزی'] },
        { chapter: 'فصل ۴: شیمی، راهی به سوی آینده‌ای روشن‌تر', subtopics: ['بخش ۱: تعادل‌های شیمیایی و اصل لوشاتلیه', 'بخش ۲: فناوری تولید آمونیاک و متانول'] }
      ],
      فیزیک: [
        { chapter: 'فصل ۱: حرکت بر خط راست', subtopics: ['درس ۱: شناخت حرکت', 'درس ۲: حرکت با سرعت ثابت', 'درس ۳: حرکت با شتاب ثابت'] },
        { chapter: 'فصل ۲: دینامیک و حرکت دایره‌ای', subtopics: ['درس ۱: قوانین حرکت نیوتن', 'درس ۲: نیروهای ویژه (اصطکاک، کشسانی، گرانش)', 'درس ۳: حرکت دایره‌ای یکنواخت'] },
        { chapter: 'فصل ۳: نوسان و موج', subtopics: ['درس ۱: حرکت هماهنگ ساده', 'درس ۲: موج و انواع آن', 'درس ۳: بازتاب، شکست و پراش موج'] },
        { chapter: 'فصل ۴: آشنایی با فیزیک اتمی و هسته‌ای', subtopics: ['درس ۱: پدیده فوتوالکتریک و طیف اتمی', 'درس ۲: ساختار هسته و واپاشی پرتوزا'] }
      ],
      ادبیات: ADABIYAT_CHAPTERS['دوازدهم'],
      دینی: [{ chapter: 'بخش اول: تفکر و اندیشه', subtopics: ['درس ۱: هستی‌بخشی', 'درس ۲: یگانگی'] }],
      عربی: [{ chapter: 'بخش اول: قواعد تکمیلی', subtopics: ['درس ۱: حروف مشبهة و لای نفی جنس', 'درس ۲: حال و تمییز', 'درس ۳: مستثنی'] }],
      زبان: [{ chapter: 'Lesson 1: Sense of Appreciation', subtopics: ['Tag Questions', 'Passive Voice'] }]
    },
    ریاضی: {
      ریاضی: [
        { chapter: 'فصل ۱: تابع', subtopics: ['درس ۱: ترکیب توابع', 'درس ۲: تابع وارون'] },
        { chapter: 'فصل ۲: مثلثات', subtopics: ['درس ۱: معادلات مثلثاتی'] },
        { chapter: 'فصل ۳: حد بی‌نهایت و حد در بی‌نهایت', subtopics: ['درس ۱: مجانب‌های افقی و قائم'] },
        { chapter: 'فصل ۴: مشتق', subtopics: ['درس ۱: قواعد مشتق‌گیری', 'درس ۲: مشتق توابع مرکب'] },
        { chapter: 'فصل ۵: کاربرد مشتق', subtopics: ['درس ۱: اکسترمم نسبی و مطلق', 'درس ۲: تقعر و نقطه عطف'] },
        { chapter: 'فصل ۶: انتگرال و کاربردهای آن', subtopics: ['درس ۱: انتگرال نامعین', 'درس ۲: انتگرال معین و محاسبه مساحت'] },
        { chapter: 'فصل ۷: مقاطع مخروطی', subtopics: ['درس ۱: دایره', 'درس ۲: سهمی و بیضی'] }
      ],
      فیزیک: [
        { chapter: 'فصل ۱: حرکت بر خط راست', subtopics: ['درس ۱: حرکت با شتاب ثابت', 'درس ۲: سقوط آزاد'] },
        { chapter: 'فصل ۲: دینامیک', subtopics: ['درس ۱: قوانین نیوتن', 'درس ۲: تکانه و قانون دوم نیوتن'] },
        { chapter: 'فصل ۳: نوسان و موج', subtopics: ['درس ۱: حرکت هماهنگ ساده', 'درس ۲: موج مکانیکی'] },
        { chapter: 'فصل ۴: برهم‌کنش‌های موج', subtopics: ['درس ۱: شکست و بازتاب موج', 'درس ۲: تداخل امواج'] },
        { chapter: 'فصل ۵: آشنایی با فیزیک اتمی', subtopics: ['درس ۱: فوتوالکتریک', 'درس ۲: مدل اتمی بور'] },
        { chapter: 'فصل ۶: آشنایی با فیزیک هسته‌ای', subtopics: ['درس ۱: واپاشی هسته‌ای و نیمه‌عمر'] }
      ],
      شیمی: [
        { chapter: 'فصل ۱: مولکول‌ها در خدمت تندرستی', subtopics: ['بخش ۱: اسیدها و بازها'] },
        { chapter: 'فصل ۲: آسایش و رفاه در سایه شیمی', subtopics: ['بخش ۱: الکتروشیمی'] },
        { chapter: 'فصل ۳: شیمی جلوه‌ای از هنر، زیبایی و ماندگاری', subtopics: ['بخش ۱: انواع جامدها'] },
        { chapter: 'فصل ۴: شیمی، راهی به سوی آینده‌ای روشن‌تر', subtopics: ['بخش ۱: تعادل‌های شیمیایی'] }
      ],
      ادبیات: ADABIYAT_CHAPTERS['دوازدهم'],
      دینی: [{ chapter: 'بخش اول: تفکر و اندیشه', subtopics: ['درس ۱: هستی‌بخشی'] }],
      عربی: [{ chapter: 'بخش اول: قواعد تکمیلی', subtopics: ['درس ۱: حال و تمییز'] }],
      زبان: [{ chapter: 'Lesson 1: Sense of Appreciation', subtopics: ['Tag Questions'] }]
    },
    انسانی: {
      ریاضی: [
        { chapter: 'فصل ۱: آمار و احتمال', subtopics: ['درس ۱: شمارش و احتمال', 'درس ۲: چرخه آمار در حل مسائل'] },
        { chapter: 'فصل ۲: الگوهای خطی', subtopics: ['درس ۱: مدل‌سازی و دنباله حسابی'] },
        { chapter: 'فصل ۳: الگوهای غیرخطی', subtopics: ['درس ۱: دنباله هندسی و تابع نمایی'] }
      ],
      ادبیات: ADABIYAT_CHAPTERS['دوازدهم'],
      دینی: [{ chapter: 'بخش اول: تفکر و اندیشه', subtopics: ['درس ۱: هستی‌بخشی'] }],
      عربی: [{ chapter: 'بخش اول: قواعد تکمیلی', subtopics: ['درس ۱: ترجمه و قواعد اختصاصی'] }],
      زبان: [{ chapter: 'Lesson 1: Sense of Appreciation', subtopics: ['Tag Questions'] }]
    }
  }
};

const GRADES_LIST = ['دهم', 'یازدهم', 'دوازدهم'];
const MAJORS_LIST = ['تجربی', 'ریاضی', 'انسانی'];
const ALL_SUBJECTS_ORDER = ['زیست', 'ریاضی', 'شیمی', 'فیزیک', 'ادبیات', 'دینی', 'عربی', 'زبان'];

// بخش‌بندی منظم منابع بانک سوال (با ترتیب دلخواه و پیشوند «آزمون» در ابتدای نام منابع آزمونی)
const QUESTION_BANK_SOURCES = [
  'همه منابع (قاطی)',
  'آزمون قلمچی',
  'آزمون ماز',
  'آزمون کنکور',
  'آزمون خیلی سبز',
  'آزمون آرمان',
  'آزمون زیستاز',
  'تشریحی نهایی'
];

// ساخت مباحث اولیه (شامل فصل و زیرموضوع‌ها) از روی ساختار برنامه درسی
const buildInitialTopics = () => {
  const list = [];
  let counter = 1;
  GRADES_LIST.forEach((grade) => {
    MAJORS_LIST.forEach((major) => {
      const subjectsObj = CURRICULUM_DATA[grade]?.[major] || {};
      Object.keys(subjectsObj).forEach((subject) => {
        subjectsObj[subject].forEach((chapObj) => {
          list.push({
            id: `t_${counter++}`,
            grade,
            major,
            subject,
            topic: chapObj.chapter,
            subtopics: [...chapObj.subtopics]
          });
        });
      });
    });
  });
  return list;
};

const INITIAL_TOPICS = buildInitialTopics();

const INITIAL_QUESTIONS = [
  {
    id: 'q1',
    questionType: 'تستی',
    text: 'کدام یک از موارد زیر از ویژگی‌های مشترک همه جانداران محسوب می‌شود که در فصل اول زیست دهم بررسی شده است؟',
    options: [
      'داشتن هسته سازمان‌یافته و غشادار',
      'نظم و ترتیب، هم‌ایستایی و پاسخ به محیط',
      'توانایی انجام فتوسنتز در حضور نور خورشید',
      'داشتن دستگاه گردش مواد بسته'
    ],
    correctOption: 1,
    difficulty: 'آسان',
    grade: 'دهم',
    major: 'تجربی',
    subject: 'زیست',
    topic: 'فصل ۱: دنیای زنده',
    subtopic: 'گفتار ۱: زیست‌شناسی چیست؟',
    explanation: 'همه جانداران دارای هفت ویژگی مشترک از جمله نظم و ترتیب، هم‌ایستایی، رشد و نمو و پاسخ به محیط هستند.',
    source: 'آزمون قلمچی'
  },
  {
    id: 'q2',
    questionType: 'تستی',
    text: 'اگر تابع f(x) = (x² - 4) / (x - 2) باشد، مقدار حد این تابع هنگامی که x به سمت 2 میل می‌کند کدام است؟',
    options: ['صفر', '2', '4', 'تعریف نشده است'],
    correctOption: 2,
    difficulty: 'آسان',
    grade: 'دوازدهم',
    major: 'تجربی',
    subject: 'ریاضی',
    topic: 'فصل ۳: حد بی‌نهایت و حد در بی‌نهایت',
    subtopic: 'درس ۱: حد بی‌نهایت',
    explanation: 'با تجزیه صورت به (x-2)(x+2) و ساده کردن با مخرج، حاصل برابر 2 + 2 = 4 می‌شود.',
    source: 'آزمون ماز'
  },
  {
    id: 'q3',
    questionType: 'تستی',
    text: 'متحرکی روی خط راست با شتاب ثابت 2 متر بر مجذور ثانیه از حال سکون شروع به حرکت می‌کند. جابجایی آن در ثانیه چهارم حرکت چند متر است؟',
    options: ['7 متر', '9 متر', '16 متر', '8 متر'],
    correctOption: 0,
    difficulty: 'متوسط',
    grade: 'دوازدهم',
    major: 'تجربی',
    subject: 'فیزیک',
    topic: 'فصل ۱: حرکت بر خط راست',
    subtopic: 'درس ۳: حرکت با شتاب ثابت',
    explanation: 'جابجایی در ثانیه nام برابر است با: Δx = a(n - 0.5) که برای n=4 و a=2 برابر 2 × 3.5 = 7 متر می‌شود.',
    source: 'آزمون کنکور'
  },
  {
    id: 'q4',
    questionType: 'تشریحی',
    text: 'نقش هیپوتالاموس را در تنظیم دمای بدن و احساس گرسنگی و تشنگی توضیح دهید.',
    options: [],
    correctOption: 0,
    difficulty: 'آسان',
    grade: 'یازدهم',
    major: 'تجربی',
    subject: 'زیست',
    topic: 'فصل ۱: تنظیم عصبی',
    subtopic: 'گفتار ۲: ساختار دستگاه عصبی',
    explanation: 'هیپوتالاموس با دریافت پیام‌های حسی و عصبی، دمای بدن، احساس گرسنگی و تشنگی را در محدوده هم‌ایستایی تنظیم می‌کند.',
    source: 'تشریحی نهایی'
  },
  {
    id: 'q5',
    questionType: 'تستی',
    text: 'در بررسی ساختار غشای یاخته، کدام ویژگی برای پروتئین‌های سراسری غشا در فصل اول زیست دهم درست است؟',
    options: [
      'همگی به صورت کانال‌های باز در تمام طول عمر یاخته فعالیت می‌کنند',
      'برخی در انتقال مواد نقش دارند و در دو سمت غشا بخش‌های آبدوست دارند',
      'فقط در سطح خارجی غشا قرار می‌گیرند و به کربوهیدرات متصل نیستند',
      'هیچ نقشی در ارتباط یاخته با محیط اطراف ندارند'
    ],
    correctOption: 1,
    difficulty: 'متوسط',
    grade: 'دهم',
    major: 'تجربی',
    subject: 'زیست',
    topic: 'فصل ۱: دنیای زنده',
    subtopic: 'گفتار ۳: یاخته و بافت در بدن انسان',
    explanation: 'پروتئین‌های سراسری در سراسر دولایه فسفولیپیدی قرار دارند و در انتقال مواد یا شناسایی نقش ایفا می‌کنند.',
    source: 'آزمون خیلی سبز'
  },
  {
    id: 'q6',
    questionType: 'تستی',
    text: 'کدام عبارت درباره گلسنگ‌ها در گستره حیات زیست دهم صحیح است؟',
    options: [
      'همواره از همزیستی قارچ و گیاه آوندی تشکیل می‌شوند',
      'در شرایط سخت محیطی نیز می‌توانند مستقر شوند و به فرسایش سنگ کمک کنند',
      'فاقد هرگونه یاخته فتوسنتزکننده هستند',
      'تنها در آب‌های شیرین عمیق رشد می‌کنند'
    ],
    correctOption: 1,
    difficulty: 'سخت',
    grade: 'دهم',
    major: 'تجربی',
    subject: 'زیست',
    topic: 'فصل ۱: دنیای زنده',
    subtopic: 'گفتار ۲: گستره حیات',
    explanation: 'گلسنگ‌ها از همزیستی قارچ و جلبک یا سیانوباکتری پدید می‌آیند و در شرایط دشوار به خاک‌سازی کمک می‌کنند.',
    source: 'آزمون قلمچی'
  }
];

// تابع فراخوانی هوش مصنوعی Gemini با مکانیزم تلاش مجدد و پشتیبانی از کلید API، مدل و دمای سفارشی کاربر
async function callGeminiWithRetry(payload, maxRetries = 3, runtimeConfig = {}) {
  const effectiveKey =
    typeof runtimeConfig?.customApiKey === 'string' && runtimeConfig.customApiKey.trim()
      ? runtimeConfig.customApiKey.trim()
      : apiKey;
  const effectiveModel =
    typeof runtimeConfig?.aiModel === 'string' && runtimeConfig.aiModel.trim()
      ? runtimeConfig.aiModel.trim()
      : 'gemini-3-flash-preview';
  const effectiveTemperature =
    typeof runtimeConfig?.aiTemperature === 'number'
      ? runtimeConfig.aiTemperature
      : undefined;

  const finalPayload =
    effectiveTemperature !== undefined
      ? {
          ...payload,
          generationConfig: {
            ...(payload.generationConfig || {}),
            temperature: effectiveTemperature
          }
        }
      : payload;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${effectiveModel}:generateContent?key=${effectiveKey}`;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalPayload)
      });
      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`API Error (${response.status}): ${errText}`);
      }
      return await response.json();
    } catch (error) {
      if (attempt === maxRetries - 1) throw error;
      await new Promise((res) => setTimeout(res, 1000 * Math.pow(2, attempt)));
    }
  }
}

export default function App() {
  // تب فعال برنامه
  const [activeTab, setActiveTab] = useState('bank');
  // حالت روز و شب (پیش‌فرض: روز)
  const [isDarkMode, setIsDarkMode] = useState(false);
  // وضعیت باز یا بسته بودن منوی کشویی سمت راست (در حالت عادی باز است)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // داده‌های اصلی سامانه
  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [topics, setTopics] = useState(INITIAL_TOPICS);
  const [selectedQuestionIds, setSelectedQuestionIds] = useState(['q1', 'q2']);

  // بانک آزمون‌های ساخته‌شده توسط کاربر
  const [savedExams, setSavedExams] = useState([
    {
      id: 'exam_1',
      title: 'آزمون مباحث پایه زیست و ریاضی',
      createdAt: '۱۴۰۳/۰۹/۱۸',
      examType: 'تشخیصی و تمرینی',
      grade: 'دهم',
      major: 'تجربی',
      subjects: ['زیست', 'ریاضی'],
      subject: 'زیست',
      questionFormat: 'تستی',
      topicsSummary: 'فصل ۱: دنیای زنده',
      questionIds: ['q1']
    }
  ]);
  const [activeExamId, setActiveExamId] = useState(null);
  const [draftExamQuestionIds, setDraftExamQuestionIds] = useState([]);
  const [examPickerSubjectFilter, setExamPickerSubjectFilter] = useState('همه سوالات');
  const [examPickerDifficultyFilter, setExamPickerDifficultyFilter] = useState('همه');
  const [examPickerSelectedTopics, setExamPickerSelectedTopics] = useState([]);
  const [showExamPickerTopicDropdown, setShowExamPickerTopicDropdown] = useState(false);
  const [selectedExportExamId, setSelectedExportExamId] = useState('exam_1');

  // مودال ساخت یا ویرایش کارت آزمون
  const [showCreateExamModal, setShowCreateExamModal] = useState(false);
  const [editingExamId, setEditingExamId] = useState(null);
  const [newExamForm, setNewExamForm] = useState({
    title: '',
    examType: 'آزمون مبحثی',
    questionFormat: 'تستی',
    grade: 'دهم',
    major: 'تجربی',
    subjects: ['زیست']
  });

  // stateهای فیلتر و جستجو در بانک تست
  const [filterGrade, setFilterGrade] = useState('همه');
  const [filterMajor, setFilterMajor] = useState('همه');
  const [filterSubject, setFilterSubject] = useState('همه');
  const [filterQuestionType, setFilterQuestionType] = useState('همه');
  const [filterSelectedTopics, setFilterSelectedTopics] = useState([]);
  const [filterDifficulty, setFilterDifficulty] = useState('همه');
  const [filterBankSourceMode, setFilterBankSourceMode] = useState('all');
  const [filterSelectedBankSources, setFilterSelectedBankSources] = useState([]);
  const [draftBankSources, setDraftBankSources] = useState([]);
  const [showBankSourcePicker, setShowBankSourcePicker] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showTopicPickerDropdown, setShowTopicPickerDropdown] = useState(false);
  const [expandedFilterChapters, setExpandedFilterChapters] = useState({});
  const [openExplanationIds, setOpenExplanationIds] = useState([]);

  const toggleExplanationVisibility = (questionId) => {
    setOpenExplanationIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  // stateهای مودال افزودن دستی سوال
  const [showAddQuestionModal, setShowAddQuestionModal] = useState(false);
  const [newQ, setNewQ] = useState({
    questionType: 'تستی',
    source: 'آزمون قلمچی',
    text: '',
    opt0: '',
    opt1: '',
    opt2: '',
    opt3: '',
    correctOption: 0,
    difficulty: 'متوسط',
    grade: 'دهم',
    major: 'تجربی',
    subject: 'زیست',
    topic: 'فصل ۱: دنیای زنده',
    subtopic: 'گفتار ۱: زیست‌شناسی چیست؟',
    explanation: ''
  });

  // stateهای بخش استخراج از PDF / تصویر و طراحی آزمون با هوش مصنوعی
  const fileInputRef = useRef(null);
  const standalonePdfInputRef = useRef(null);
  const [standalonePdfFile, setStandalonePdfFile] = useState(null);
  const [standalonePdfBase64, setStandalonePdfBase64] = useState('');
  const [standaloneUploadProgress, setStandaloneUploadProgress] = useState(0);
  const [isStandaloneUploading, setIsStandaloneUploading] = useState(false);
  const [isExtractingStandalone, setIsExtractingStandalone] = useState(false);
  const [standaloneQuestions, setStandaloneQuestions] = useState([]);
  const [addedStandaloneIds, setAddedStandaloneIds] = useState([]);
  const [selectedStandaloneIds, setSelectedStandaloneIds] = useState([]);
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfSourceMode, setPdfSourceMode] = useState(
    'تشخیص خودکار از متن سوال (با منبع پیش‌فرض)'
  );
  const [pdfDefaultSource, setPdfDefaultSource] = useState('آزمون قلمچی');
  const [pdfUploadHistory, setPdfUploadHistory] = useState([
    {
      id: 'hist_sample_1',
      fileName: 'آزمون_جامع_قلمچی_دهم.pdf',
      uploadedAt: '۱۴۰۳/۰۹/۲۰',
      examDate: '۱۸ آبان ۱۴۰۳',
      source: 'آزمون قلمچی',
      extractedCount: 12
    }
  ]);
  const [sourceTemplateMemory, setSourceTemplateMemory] = useState({
    'آزمون قلمچی': {
      sampleCount: 1,
      layoutPatterns: [
        'سوالات در دفترچه ابتدایی یا میانی و پاسخنامه تشریحی همراه با کادرهای «بررسی سایر گزینه‌ها» و «نکته کلیدی» در بخش پایانی دفترچه پاسخ قرار می‌گیرند.',
        'شماره سوال در پاسخنامه معمولاً با شماره همان سوال در دفترچه یکسان است و ممکن است در صفحات انتهایی (مثلاً صفحات پایانی PDF) آمده باشد.'
      ]
    },
    'آزمون ماز': {
      sampleCount: 1,
      layoutPatterns: [
        'سوالات دارای برچسب یا کد آزمون ماز هستند و پاسخنامه تشریحی شامل تحلیل گزینه‌ها و دام‌های آموزشی در بخش پاسخنامه فایل قرار دارد.',
        'شماره سوال در پاسخنامه با شماره سوال متناظر در دفترچه سوالات مطابقت دارد و ممکن است در صفحات انتهایی فایل باشد.'
      ]
    },
    'آزمون کنکور': {
      sampleCount: 1,
      layoutPatterns: [
        'دفترچه سوالات استاندارد سراسری با شماره‌گذاری پیوسته دروس و پاسخنامه تشریحی تفصیلی در انتهای دفترچه یا فایل قرار می‌گیرد.',
        'پاسخ هر سوال با استدلال کامل، حل مرحله‌به‌مرحله و بررسی سایر گزینه‌ها بدون افتادن هیچ کلمه‌ای استخراج می‌شود.'
      ]
    },
    'آزمون خیلی سبز': {
      sampleCount: 1,
      layoutPatterns: [
        'سوالات آموزشی و تستی همراه با پاسخنامه درس‌نامه‌محور، بررسی تک‌تک گزینه‌ها و نکات تستی در بخش پاسخنامه قرار دارند.',
        'پاسخنامه متناظر با هر شماره سوال در صفحات انتهایی یا بخش پاسخنامه به صورت کامل و کلمه‌به‌کلمه استخراج می‌شود.'
      ]
    },
    'آزمون آرمان': {
      sampleCount: 1,
      layoutPatterns: [
        'سوالات آزمون و پاسخنامه تشریحی همراه با نکات کلیدی و راه‌حل تشریحی در بخش پاسخنامه فایل تنظیم شده‌اند.',
        'شماره هر سوال با پاسخنامه متناظرش در صفحات پاسخنامه تطبیق داده شده و متن کامل آن ثبت می‌شود.'
      ]
    },
    'آزمون زیستاز': {
      sampleCount: 1,
      layoutPatterns: [
        'سوالات تخصصی و مفهومی همراه با پاسخنامه تشریحی دقیق، بررسی گزینه‌ها و نکات ترکیبی در بخش پاسخنامه قرار دارند.',
        'پاسخنامه متناظر با هر شماره سوال (حتی در صفحات پایانی فایل) بدون خلاصه‌سازی و بدون حذف کلمات نوشته می‌شود.'
      ]
    },
    'تشریحی نهایی': {
      sampleCount: 1,
      layoutPatterns: [
        'سوالات تشریحی امتحانات نهایی با بارم‌بندی و پاسخنامه تشریحی گام‌به‌گام و کامل در بخش پاسخنامه قرار دارند.',
        'متن کامل پاسخ تشریحی هر سوال مطابق شماره سوال بدون افتادن حتی یک کلمه استخراج می‌شود.'
      ]
    }
  });
  const [pdfGrade, setPdfGrade] = useState('دهم');
  const [pdfMajor, setPdfMajor] = useState('تجربی');
  const [pdfSubject, setPdfSubject] = useState('زیست');
  const [pdfSubjectMode, setPdfSubjectMode] = useState('تک‌درس');
  const [pdfSelectedSubjects, setPdfSelectedSubjects] = useState(['زیست']);
  const [pdfTopic, setPdfTopic] = useState('فصل ۱: دنیای زنده');
  const [pdfSubtopic, setPdfSubtopic] = useState('');
  const [pdfFileUploadProgress, setPdfFileUploadProgress] = useState(0);
  const [isUploadingPdfFile, setIsUploadingPdfFile] = useState(false);
  const [pdfUploadedBase64, setPdfUploadedBase64] = useState('');
  const [isExtractingPDF, setIsExtractingPDF] = useState(false);
  const [extractedPreview, setExtractedPreview] = useState([]);

  const [aiGrade, setAiGrade] = useState('دهم');
  const [aiMajor, setAiMajor] = useState('تجربی');
  const [aiSubject, setAiSubject] = useState('زیست');
  const [aiSelectedTopics, setAiSelectedTopics] = useState(['فصل ۱: دنیای زنده']);
  const [expandedAiChapters, setExpandedAiChapters] = useState({});
  const [aiDifficulty, setAiDifficulty] = useState('ترکیبی (آسان، متوسط، سخت)');
  const [aiCount, setAiCount] = useState(3);
  const [aiNotes, setAiNotes] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  // stateهای بخش خروجی Word و PDF و مدیریت زیرموضوع‌ها
  const [examTitle, setExamTitle] = useState('آزمون جامع و مبحثی');
  const [examSubtitle, setExamSubtitle] = useState('طراحی‌شده با سامانه مشاور هوشمند و بانک تست');
  const [exportSection, setExportSection] = useState('exam');
  const [addingSubtopicToId, setAddingSubtopicToId] = useState(null);
  const [newSubtopicText, setNewSubtopicText] = useState('');

  // stateهای مدیریت پایه‌ها و مباحث
  const [newTopicGrade, setNewTopicGrade] = useState('دهم');
  const [newTopicMajor, setNewTopicMajor] = useState('تجربی');
  const [newTopicSubject, setNewTopicSubject] = useState('زیست');
  const [newTopicName, setNewTopicName] = useState('');
  const [newSubtopicInitial, setNewSubtopicInitial] = useState('');
  const [manageGradeFilter, setManageGradeFilter] = useState('دهم');
  const [manageMajorFilter, setManageMajorFilter] = useState('تجربی');
  const [manageSubjectFilter, setManageSubjectFilter] = useState('زیست');
  const [expandedManageChapters, setExpandedManageChapters] = useState({});

  // stateهای بخش «تیپ تست»
  const [tipGrade, setTipGrade] = useState('دهم');
  const [tipMajor, setTipMajor] = useState('تجربی');
  const [tipSelectedSubject, setTipSelectedSubject] = useState(null);
  const [tipExpandedChapters, setTipExpandedChapters] = useState({});
  const [tipSelectedSubtopicKey, setTipSelectedSubtopicKey] = useState(null);
  const [tipSubtopicsMap, setTipSubtopicsMap] = useState({
    'دهم||تجربی||زیست||فصل ۱: دنیای زنده||گفتار ۱: زیست‌شناسی چیست؟': [
      'تیپ تست ویژگی‌های مشترک جانداران',
      'تیپ تست حوزه‌های علوم زیستی'
    ],
    'دهم||تجربی||زیست||فصل ۱: دنیای زنده||گفتار ۲: گستره حیات': [
      'تیپ تست سلسله‌مراتب حیات و گلسنگ'
    ],
    'دوازدهم||تجربی||ریاضی||فصل ۳: حد بی‌نهایت و حد در بی‌نهایت||درس ۱: حد بی‌نهایت': [
      'تیپ تست رفع ابهام صفر صفر و بی‌نهایت منهای بی‌نهایت'
    ]
  });
  const [tipAddingForKey, setTipAddingForKey] = useState(null);
  const [tipNewSubtopicTitle, setTipNewSubtopicTitle] = useState('');
  const [tipAssignedQuestions, setTipAssignedQuestions] = useState({
    'دهم||تجربی||زیست||فصل ۱: دنیای زنده||گفتار ۱: زیست‌شناسی چیست؟||تیپ تست ویژگی‌های مشترک جانداران': [
      'q1'
    ],
    'دهم||تجربی||زیست||فصل ۱: دنیای زنده||گفتار ۲: گستره حیات||تیپ تست سلسله‌مراتب حیات و گلسنگ': [
      'q6'
    ],
    'دوازدهم||تجربی||ریاضی||فصل ۳: حد بی‌نهایت و حد در بی‌نهایت||درس ۱: حد بی‌نهایت||تیپ تست رفع ابهام صفر صفر و بی‌نهایت منهای بی‌نهایت': [
      'q2'
    ]
  });
  const [showTipBankPickerModal, setShowTipBankPickerModal] = useState(false);
  const [tipBankPickerSearch, setTipBankPickerSearch] = useState('');

  // stateهای پنجره «تیپ تست» روی هر سوال در بانک سوال
  const [quickTipModalQuestion, setQuickTipModalQuestion] = useState(null);
  const [quickTipGrade, setQuickTipGrade] = useState('دهم');
  const [quickTipMajor, setQuickTipMajor] = useState('تجربی');
  const [quickTipSubject, setQuickTipSubject] = useState('زیست');
  const [quickTipChapter, setQuickTipChapter] = useState('');
  const [quickTipSubchapter, setQuickTipSubchapter] = useState('');
  const [quickTipTopic, setQuickTipTopic] = useState('');
  const [quickTipNewTopicInput, setQuickTipNewTopicInput] = useState('');
  const [showQuickTipAddTopic, setShowQuickTipAddTopic] = useState(false);

  // دریافت لیست اشیاء فصل (همراه با زیرموضوع‌ها) فقط برای پایه، رشته و درس مشخص
  const getChapterObjectsFor = (grade, major, subject) => {
    const filtered = topics.filter(
      (t) =>
        (grade === 'همه' || t.grade === grade) &&
        (major === 'همه' || t.major === major) &&
        (subject === 'همه' || t.subject === subject)
    );
    const map = new Map();
    filtered.forEach((item) => {
      if (!map.has(item.topic)) {
        map.set(item.topic, {
          id: item.id,
          topic: item.topic,
          subtopics: [...(item.subtopics || [])],
          grade: item.grade,
          major: item.major,
          subject: item.subject
        });
      } else {
        const existing = map.get(item.topic);
        existing.subtopics = [
          ...new Set([...existing.subtopics, ...(item.subtopics || [])])
        ];
      }
    });
    return Array.from(map.values());
  };

  const getTopicsFor = (grade, major, subject) => {
    return getChapterObjectsFor(grade, major, subject).map((c) => c.topic);
  };

  const getSubtopicsFor = (grade, major, subject, chapterName) => {
    const found = getChapterObjectsFor(grade, major, subject).find(
      (c) => c.topic === chapterName
    );
    return found ? found.subtopics : [];
  };

  // دریافت لیست دروس مجاز بر اساس پایه و رشته تحصیلی با حفظ ترتیب استاندارد
  const getSubjectsFor = (grade, major) => {
    const gradeObj = CURRICULUM_DATA[grade] || {};
    const subjectsObj =
      gradeObj[major] ||
      Object.values(gradeObj)[0] ||
      {};
    const availableKeys = Object.keys(subjectsObj);
    const ordered = ALL_SUBJECTS_ORDER.filter((s) => availableKeys.includes(s));
    const extras = availableKeys.filter((s) => !ALL_SUBJECTS_ORDER.includes(s));
    const result = [...ordered, ...extras];
    return result.length > 0 ? result : ALL_SUBJECTS_ORDER;
  };

  const openQuickTipForQuestion = (q) => {
    const g = q.grade || 'دهم';
    const m = q.major || 'تجربی';
    const subjs = getSubjectsFor(g, m);
    const s = q.subject && subjs.includes(q.subject) ? q.subject : subjs[0] || 'زیست';
    const chaps = getChapterObjectsFor(g, m, s);
    const chap =
      q.topic && chaps.some((c) => c.topic === q.topic)
        ? q.topic
        : chaps[0]?.topic || '';
    const chapObj = chaps.find((c) => c.topic === chap);
    const subchaps = chapObj?.subtopics || [];
    const subchap =
      q.subtopic && subchaps.includes(q.subtopic)
        ? q.subtopic
        : subchaps[0] || `درس/گفتار ${chap}`;
    const lessonKey = `${g}||${m}||${s}||${chap}||${subchap}`;
    const existingTopics =
      Object.prototype.hasOwnProperty.call(tipSubtopicsMap, lessonKey) &&
      Array.isArray(tipSubtopicsMap[lessonKey])
        ? tipSubtopicsMap[lessonKey]
        : [`تیپ تست عمومی ${subchap}`];

    setQuickTipModalQuestion(q);
    setQuickTipGrade(g);
    setQuickTipMajor(m);
    setQuickTipSubject(s);
    setQuickTipChapter(chap);
    setQuickTipSubchapter(subchap);
    setQuickTipTopic(existingTopics[0] || '');
    setQuickTipNewTopicInput('');
    setShowQuickTipAddTopic(false);
  };

  const getQuickTipTopicsList = () => {
    if (!quickTipChapter || !quickTipSubchapter) return [];
    const lessonKey = `${quickTipGrade}||${quickTipMajor}||${quickTipSubject}||${quickTipChapter}||${quickTipSubchapter}`;
    if (
      Object.prototype.hasOwnProperty.call(tipSubtopicsMap, lessonKey) &&
      Array.isArray(tipSubtopicsMap[lessonKey])
    ) {
      return tipSubtopicsMap[lessonKey];
    }
    return [`تیپ تست عمومی ${quickTipSubchapter}`];
  };

  // stateهای بخش «تنظیمات»
  const [settingsSubTab, setSettingsSubTab] = useState('api');
  const [customApiKeyInput, setCustomApiKeyInput] = useState('');
  const [savedCustomApiKey, setSavedCustomApiKey] = useState('');
  const [showApiKeyValue, setShowApiKeyValue] = useState(false);
  const [isTestingApi, setIsTestingApi] = useState(false);
  const [apiConnectionStatus, setApiConnectionStatus] = useState('idle');
  const [aiModel, setAiModel] = useState('gemini-3-flash-preview');
  const [aiTemperature, setAiTemperature] = useState(0.35);
  const [aiMaxRetries, setAiMaxRetries] = useState(3);
  const [aiStrictAnswerSheetMode, setAiStrictAnswerSheetMode] = useState(true);
  const [aiAutoDetectExamDate, setAiAutoDetectExamDate] = useState(true);
  const [aiExplanationStyle, setAiExplanationStyle] = useState('جامع و مرحله‌به‌مرحله');
  const [accentTheme, setAccentTheme] = useState('indigo');
  const [uiDensity, setUiDensity] = useState('comfortable');
  const [uiFontScale, setUiFontScale] = useState('normal');
  const [showSidebarBadges, setShowSidebarBadges] = useState(true);

  const getActiveAiRuntimeConfig = () => ({
    customApiKey: savedCustomApiKey || customApiKeyInput,
    aiModel,
    aiTemperature
  });

  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  };

  const handleSaveApiSettings = (e) => {
    e.preventDefault();
    setSavedCustomApiKey(customApiKeyInput.trim());
    setApiConnectionStatus('idle');
    showToast('تنظیمات کلید API و اتصال هوش مصنوعی ذخیره شد.');
  };

  const handleTestApiConnection = async () => {
    setIsTestingApi(true);
    setApiConnectionStatus('idle');
    try {
      const testPayload = {
        contents: [{ parts: [{ text: 'پاسخ کوتاه بده: آماده است؟' }] }]
      };
      await callGeminiWithRetry(testPayload, 2, getActiveAiRuntimeConfig());
      setApiConnectionStatus('connected');
      showToast('اتصال به سرویس هوش مصنوعی با موفقیت برقرار شد.');
    } catch (error) {
      setApiConnectionStatus('error');
      showToast(error?.message || 'خطا در برقراری ارتباط با API.', 'error');
    } finally {
      setIsTestingApi(false);
    }
  };

  const handleResetVisualSettings = () => {
    setIsDarkMode(false);
    setAccentTheme('indigo');
    setUiDensity('comfortable');
    setUiFontScale('normal');
    setShowSidebarBadges(true);
    showToast('تنظیمات ظاهری به حالت پیش‌فرض بازگشت.', 'info');
  };

  // تاریخچه Undo و Redo برای وضعیت‌های کلیدی برنامه
  const [historyStack, setHistoryStack] = useState({ past: [], future: [] });
  const isApplyingHistoryRef = useRef(false);
  const lastSnapshotJsonRef = useRef('');

  useEffect(() => {
    const snapshot = {
      questions,
      topics,
      selectedQuestionIds,
      savedExams,
      draftExamQuestionIds
    };
    const serialized = JSON.stringify(snapshot);
    if (!lastSnapshotJsonRef.current) {
      lastSnapshotJsonRef.current = serialized;
      return;
    }
    if (isApplyingHistoryRef.current) {
      isApplyingHistoryRef.current = false;
      lastSnapshotJsonRef.current = serialized;
      return;
    }
    if (serialized !== lastSnapshotJsonRef.current) {
      const prevSnap = JSON.parse(lastSnapshotJsonRef.current);
      lastSnapshotJsonRef.current = serialized;
      setHistoryStack((h) => ({
        past: [...h.past.slice(-29), prevSnap],
        future: []
      }));
    }
  }, [questions, topics, selectedQuestionIds, savedExams, draftExamQuestionIds]);

  const handleUndo = () => {
    if (historyStack.past.length === 0) return;
    const currentSnap = {
      questions,
      topics,
      selectedQuestionIds,
      savedExams,
      draftExamQuestionIds
    };
    const previousSnap = historyStack.past[historyStack.past.length - 1];
    isApplyingHistoryRef.current = true;
    lastSnapshotJsonRef.current = JSON.stringify(previousSnap);
    setQuestions(previousSnap.questions);
    setTopics(previousSnap.topics);
    setSelectedQuestionIds(previousSnap.selectedQuestionIds);
    setSavedExams(previousSnap.savedExams);
    setDraftExamQuestionIds(previousSnap.draftExamQuestionIds);
    setHistoryStack((h) => ({
      past: h.past.slice(0, -1),
      future: [currentSnap, ...h.future.slice(0, 29)]
    }));
    showToast('تغییر قبلی بازگردانده شد (Undo).', 'info');
  };

  const handleRedo = () => {
    if (historyStack.future.length === 0) return;
    const currentSnap = {
      questions,
      topics,
      selectedQuestionIds,
      savedExams,
      draftExamQuestionIds
    };
    const nextSnap = historyStack.future[0];
    isApplyingHistoryRef.current = true;
    lastSnapshotJsonRef.current = JSON.stringify(nextSnap);
    setQuestions(nextSnap.questions);
    setTopics(nextSnap.topics);
    setSelectedQuestionIds(nextSnap.selectedQuestionIds);
    setSavedExams(nextSnap.savedExams);
    setDraftExamQuestionIds(nextSnap.draftExamQuestionIds);
    setHistoryStack((h) => ({
      past: [...h.past.slice(-29), currentSnap],
      future: h.future.slice(1)
    }));
    showToast('تغییر مجدداً اعمال شد (Redo).', 'info');
  };

  // تبدیل فایل انتخاب‌شده به رشته Base64 برای ارسال به مدل چندوجهی Gemini همراه با درصد پیشرفت آپلود
  const fileToBase64 = (file, onProgress) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onprogress = (event) => {
        if (event.lengthComputable && typeof onProgress === 'function') {
          const percent = Math.min(99, Math.round((event.loaded / event.total) * 100));
          onProgress(percent);
        }
      };
      reader.onload = () => {
        if (typeof onProgress === 'function') onProgress(100);
        const result = String(reader.result || '');
        const base64Part = result.includes(',') ? result.split(',')[1] : result;
        resolve(base64Part);
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });

  // طراحی آزمون با هوش مصنوعی (Gemini API) بر اساس فصل‌ها و زیرموضوع‌های انتخاب‌شده
  const handleGenerateAIExam = async (e) => {
    e.preventDefault();
    if (!aiSubject.trim() || aiSelectedTopics.length === 0) {
      showToast('لطفاً درس و حداقل یک فصل یا زیرموضوع را انتخاب کنید.', 'error');
      return;
    }

    setIsGeneratingAI(true);
    try {
      const topicsText = aiSelectedTopics
        .map((k) => (k.includes('||') ? k.split('||').join(' - ') : k))
        .join(' ، ');

      const prompt = `تو یک طراح آزمون حرفه‌ای کنکور و امتحانات در ایران هستی.
لطفاً ${aiCount} سوال چهارگزینه‌ای استاندارد و باکیفیت برای پایه ${aiGrade}، رشته ${aiMajor}، درس ${aiSubject} و مباحث [${topicsText}] طراحی کن.
سطح دشواری: ${aiDifficulty}.
${aiNotes ? `توضیحات تکمیلی کاربر: ${aiNotes}` : ''}
خروجی را دقیقاً به صورت آرایه‌ای از اشیاء JSON برگردان.`;

      const payload = {
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                text: { type: 'STRING' },
                options: {
                  type: 'ARRAY',
                  items: { type: 'STRING' }
                },
                correctOption: { type: 'INTEGER' },
                difficulty: { type: 'STRING' },
                topic: { type: 'STRING' },
                explanation: { type: 'STRING' }
              },
              required: ['text', 'options', 'correctOption', 'difficulty']
            }
          }
        }
      };

      const data = await callGeminiWithRetry(payload, aiMaxRetries, getActiveAiRuntimeConfig());
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error('پاسخی از هوش مصنوعی دریافت نشد.');

      const parsed = JSON.parse(rawText);
      const firstTopicLabel = aiSelectedTopics[0]?.includes('||')
        ? aiSelectedTopics[0].split('||')[0]
        : aiSelectedTopics[0] || 'عمومی';

      const generatedList = parsed.map((item, idx) => ({
        id: 'ai_' + Date.now() + '_' + idx,
        questionType: 'تستی',
        text: item.text,
        options: item.options?.slice(0, 4) || ['گزینه ۱', 'گزینه ۲', 'گزینه ۳', 'گزینه ۴'],
        correctOption:
          typeof item.correctOption === 'number' &&
          item.correctOption >= 0 &&
          item.correctOption <= 3
            ? item.correctOption
            : 0,
        difficulty: ['آسان', 'متوسط', 'سخت'].includes(item.difficulty)
          ? item.difficulty
          : 'متوسط',
        grade: aiGrade,
        major: aiMajor,
        subject: aiSubject,
        topic: item.topic || firstTopicLabel,
        subtopic: '',
        explanation: item.explanation || 'طراحی‌شده توسط هوش مصنوعی.',
        source: 'آزمون کنکور'
      }));

      setQuestions((prev) => [...generatedList, ...prev]);
      setSelectedQuestionIds((prev) => [...generatedList.map((q) => q.id), ...prev]);
      showToast(`${generatedList.length} سوال با هوش مصنوعی طراحی و به بانک اضافه شد.`);
      setActiveTab('bank');
    } catch (error) {
      showToast(error?.message || 'خطا در طراحی آزمون با هوش مصنوعی.', 'error');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  // انتخاب فایل PDF یا تصویر و نمایش درصد پیشرفت آپلود پیش از استخراج با AI
  const handleSelectPdfFile = async (e) => {
    const selectedFile = e.target.files?.[0] || null;
    if (!selectedFile) {
      setPdfFile(null);
      setPdfUploadedBase64('');
      setPdfFileUploadProgress(0);
      setIsUploadingPdfFile(false);
      return;
    }

    setPdfFile(selectedFile);
    setPdfUploadedBase64('');
    setExtractedPreview([]);
    setIsUploadingPdfFile(true);
    setPdfFileUploadProgress(5);

    try {
      const base64 = await fileToBase64(selectedFile, (pct) => {
        setPdfFileUploadProgress(pct);
      });
      setPdfUploadedBase64(base64);
      setPdfFileUploadProgress(100);
      setPdfUploadHistory((prev) => [
        {
          id: 'hist_' + Date.now(),
          fileName: selectedFile.name,
          uploadedAt: new Date().toLocaleDateString('fa-IR'),
          examDate: '',
          source: pdfDefaultSource,
          extractedCount: 0
        },
        ...prev
      ]);
      showToast('آپلود فایل PDF تکمیل شد (۱۰۰٪)؛ اکنون دکمه استخراج سوالات با AI را بزنید.');
    } catch (_) {
      setPdfFileUploadProgress(0);
      showToast('خطا در بارگذاری فایل انتخاب‌شده.', 'error');
    } finally {
      setIsUploadingPdfFile(false);
    }
  };

  // انتخاب فایل PDF صرفاً برای بخش «استخراج سوال به تنهایی» با نوار پیشرفت تکمیل آپلود
  const handleSelectStandalonePdf = async (e) => {
    const selectedFile = e.target.files?.[0] || null;
    if (!selectedFile) {
      setStandalonePdfFile(null);
      setStandalonePdfBase64('');
      setStandaloneUploadProgress(0);
      setIsStandaloneUploading(false);
      setStandaloneQuestions([]);
      return;
    }

    setStandalonePdfFile(selectedFile);
    setStandalonePdfBase64('');
    setStandaloneQuestions([]);
    setSelectedStandaloneIds([]);
    setIsStandaloneUploading(true);
    setStandaloneUploadProgress(5);

    try {
      const base64 = await fileToBase64(selectedFile, (pct) => {
        setStandaloneUploadProgress(pct);
      });
      setStandalonePdfBase64(base64);
      setStandaloneUploadProgress(100);
      showToast('آپلود PDF کامل شد (۱۰۰٪)؛ گزینه استخراج سوالات آماده است.');
    } catch (_) {
      setStandaloneUploadProgress(0);
      showToast('خطا در بارگذاری فایل PDF.', 'error');
    } finally {
      setIsStandaloneUploading(false);
    }
  };

  // استخراج همه سوالات موجود در PDF بدون قید درس خاص با تشخیص نوع سوال و سطح سختی
  const handleExtractStandaloneQuestions = async (e) => {
    e.preventDefault();
    if (!standalonePdfFile) {
      showToast('لطفاً ابتدا یک فایل PDF بارگذاری کنید.', 'error');
      return;
    }
    if (isStandaloneUploading || standaloneUploadProgress < 100) {
      showToast('لطفاً صبر کنید تا آپلود PDF به صورت کامل (۱۰۰٪) انجام شود.', 'info');
      return;
    }

    setIsExtractingStandalone(true);
    setStandaloneQuestions([]);
    setSelectedStandaloneIds([]);
    try {
      const base64Data = standalonePdfBase64 || (await fileToBase64(standalonePdfFile));
      const mimeType = standalonePdfFile.type || 'application/pdf';

      const prompt = `این یک فایل PDF است که شامل سوالات مختلف (بدون محدودیت درس خاص؛ مثلاً زیست، ریاضی، شیمی، فیزیک، ادبیات یا هر درس دیگر) می‌باشد.
تمام سوالات داخل فایل را از ابتدا تا انتها استخراج کن.
برای هر سوال:
۱. متن کامل و دقیق سوال (text) را بنویس.
۲. نوع سوال (questionType) را تشخیص بده: "تستی" یا "تشریحی".
۳. سطح سختی سوال (difficulty) را تشخیص بده: یکی از "آسان"، "متوسط" یا "سخت".
۴. اگر سوال تستی است، گزینه‌ها (options) و شماره گزینه صحیح (correctOption از ۰ تا ۳) را بنویس؛ اگر تشریحی است، options را آرایه خالی بگذار.
۵. اگر پاسخ تشریحی در فایل وجود دارد، در explanation بنویس.
۶. درس مرتبط با سوال (subject) را در صورت امکان تشخیص بده (مثلاً زیست، ریاضی، شیمی، فیزیک، ادبیات، دینی، عربی، زبان یا عمومی).`;

      const payload = {
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType,
                  data: base64Data
                }
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                text: { type: 'STRING' },
                questionType: { type: 'STRING' },
                difficulty: { type: 'STRING' },
                options: {
                  type: 'ARRAY',
                  items: { type: 'STRING' }
                },
                correctOption: { type: 'INTEGER' },
                explanation: { type: 'STRING' },
                subject: { type: 'STRING' }
              },
              required: ['text', 'questionType', 'difficulty']
            }
          }
        }
      };

      const data = await callGeminiWithRetry(payload, aiMaxRetries, getActiveAiRuntimeConfig());
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error('سوالی از فایل PDF استخراج نشد.');

      const parsed = JSON.parse(rawText);
      const items = parsed.map((item, idx) => {
        const detectedType = item.questionType === 'تشریحی' ? 'تشریحی' : 'تستی';
        const detectedDiff = ['آسان', 'متوسط', 'سخت'].includes(item.difficulty)
          ? item.difficulty
          : 'متوسط';
        const rawSubj = String(item.subject || '').trim();
        const resolvedSubj = ALL_SUBJECTS_ORDER.includes(rawSubj)
          ? rawSubj
          : ALL_SUBJECTS_ORDER.find((s) => rawSubj.includes(s)) || 'زیست';
        const firstChap = getChapterObjectsFor('دهم', 'تجربی', resolvedSubj)[0];

        return {
          id: 'solo_' + Date.now() + '_' + idx,
          questionType: detectedType,
          difficulty: detectedDiff,
          text: item.text,
          options:
            detectedType === 'تستی'
              ? Array.isArray(item.options) && item.options.length > 0
                ? item.options.slice(0, 4)
                : ['گزینه ۱', 'گزینه ۲', 'گزینه ۳', 'گزینه ۴']
              : [],
          correctOption:
            typeof item.correctOption === 'number' &&
            item.correctOption >= 0 &&
            item.correctOption <= 3
              ? item.correctOption
              : 0,
          explanation: item.explanation || '',
          grade: 'دهم',
          major: 'تجربی',
          subject: resolvedSubj,
          topic: firstChap?.topic || 'فصل ۱',
          subtopic: firstChap?.subtopics?.[0] || '',
          source: 'آزمون قلمچی'
        };
      });

      setStandaloneQuestions(items);
      showToast(`${items.length} سوال از فایل PDF استخراج شد.`);
    } catch (error) {
      showToast(error?.message || 'خطا در استخراج سوالات از PDF.', 'error');
    } finally {
      setIsExtractingStandalone(false);
    }
  };

  // افزودن یک سوال استخراج‌شده به بانک سوال اصلی
  const handleAddStandaloneQuestionToBank = (qItem) => {
    const bankQuestion = {
      ...qItem,
      id: 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      explanation: qItem.explanation || 'استخراج‌شده از بخش استخراج سوال.'
    };
    setQuestions((prev) => [bankQuestion, ...prev]);
    setSelectedQuestionIds((prev) => [bankQuestion.id, ...prev]);
    setAddedStandaloneIds((prev) => [...prev, qItem.id]);
    setSelectedStandaloneIds((prev) => prev.filter((id) => id !== qItem.id));
    showToast('سوال به بانک سوال اضافه شد.');
  };

  const toggleSelectStandaloneQuestion = (qId) => {
    setSelectedStandaloneIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const handleAddSelectedStandaloneQuestions = () => {
    const targets = standaloneQuestions.filter(
      (item) => selectedStandaloneIds.includes(item.id) && !addedStandaloneIds.includes(item.id)
    );
    if (targets.length <= 1) return;

    const createdList = targets.map((qItem, idx) => ({
      ...qItem,
      id: 'q_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 5),
      explanation: qItem.explanation || 'استخراج‌شده از بخش استخراج سوال.'
    }));

    setQuestions((prev) => [...createdList, ...prev]);
    setSelectedQuestionIds((prev) => [...createdList.map((q) => q.id), ...prev]);
    setAddedStandaloneIds((prev) => [...prev, ...targets.map((t) => t.id)]);
    setSelectedStandaloneIds([]);
    showToast(`${createdList.length} سوال انتخاب‌شده به بانک سوال اضافه شدند.`);
  };

  // خروجی گرفتن به صورت فایل Word (.doc) برای بخش انتخاب‌شده
  const handleExportWord = (section = exportSection) => {
    const targetExam = savedExams.find((ex) => ex.id === selectedExportExamId);
    const activeIds =
      activeTab === 'export' && targetExam ? targetExam.questionIds : selectedQuestionIds;
    const activeTitle =
      activeTab === 'export' && targetExam ? targetExam.title : examTitle;

    const selectedList = activeIds
      .map((id) => questions.find((q) => q.id === id))
      .filter(Boolean);
    if (selectedList.length === 0) {
      showToast('هیچ سوالی برای خروجی ورد انتخاب نشده است!', 'error');
      return;
    }

    const sectionTitle =
      section === 'key'
        ? `کلید سوالات — ${activeTitle}`
        : section === 'answer_sheet'
        ? `پاسخنامه تشریحی — ${activeTitle}`
        : activeTitle;

    let contentHtml = '';
    if (section === 'exam') {
      contentHtml = selectedList
        .map((q, idx) => {
          const isDescriptive = (q.questionType || 'تستی') === 'تشریحی';
          return `
          <div style="margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid #e2e8f0;">
            <p style="font-weight:bold;margin:0 0 6px 0;">${idx + 1}- ${q.text}</p>
            ${
              isDescriptive
                ? `<div style="height:64px;border-bottom:1px dashed #94a3b8;margin:8px 12px 4px;"></div>`
                : `
                  <p style="margin:2px 12px;">۱) ${q.options[0] || ''}</p>
                  <p style="margin:2px 12px;">۲) ${q.options[1] || ''}</p>
                  <p style="margin:2px 12px;">۳) ${q.options[2] || ''}</p>
                  <p style="margin:2px 12px;">۴) ${q.options[3] || ''}</p>
                `
            }
          </div>
        `;
        })
        .join('');
    } else if (section === 'key') {
      contentHtml = selectedList
        .map((q, idx) => {
          const isDescriptive = (q.questionType || 'تستی') === 'تشریحی';
          return `
          <p style="margin:4px 0;"><strong>سوال ${idx + 1}:</strong> ${
            isDescriptive ? 'سوال تشریحی' : `گزینه ${q.correctOption + 1}`
          }</p>
        `;
        })
        .join('');
    } else {
      contentHtml = selectedList
        .map((q, idx) => {
          const isDescriptive = (q.questionType || 'تستی') === 'تشریحی';
          return `
          <div style="margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid #e2e8f0;">
            <p style="font-weight:bold;margin:0;">سوال ${idx + 1}: ${
            isDescriptive ? 'پاسخ تشریحی' : `گزینه ${q.correctOption + 1}`
          }</p>
            ${q.explanation ? `<p style="margin:4px 8px 0 0;color:#334155;">${q.explanation}</p>` : ''}
          </div>
        `;
        })
        .join('');
    }

    const wordHtml = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8" /><title>${sectionTitle}</title></head>
      <body dir="rtl" style="font-family:Tahoma,Arial,sans-serif;text-align:right;line-height:1.8;">
        <h2 style="text-align:center;margin-bottom:4px;">${sectionTitle}</h2>
        <p style="text-align:center;color:#475569;margin-top:0;">${examSubtitle}</p>
        <hr />
        ${contentHtml}
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', wordHtml], {
      type: 'application/msword;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${sectionTitle}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    showToast('فایل ورد (.doc) با موفقیت دانلود شد.');
  };

  // خروجی گرفتن به صورت PDF / چاپ برای بخش انتخاب‌شده فعلی
  const handlePrintPDF = () => {
    const targetExam = savedExams.find((ex) => ex.id === selectedExportExamId);
    const activeIds =
      activeTab === 'export' && targetExam ? targetExam.questionIds : selectedQuestionIds;
    const activeTitle =
      activeTab === 'export' && targetExam ? targetExam.title : examTitle;

    const selectedList = activeIds
      .map((id) => questions.find((q) => q.id === id))
      .filter(Boolean);
    if (selectedList.length === 0) {
      showToast('هیچ سوالی برای چاپ یا PDF انتخاب نشده است!', 'error');
      return;
    }

    const sectionHeading =
      exportSection === 'key'
        ? `کلید سوالات — ${activeTitle}`
        : exportSection === 'answer_sheet'
        ? `پاسخنامه تشریحی — ${activeTitle}`
        : activeTitle;

    let bodyHtml = '';
    if (exportSection === 'exam') {
      bodyHtml = selectedList
        .map((q, idx) => {
          const isDescriptive = (q.questionType || 'تستی') === 'تشریحی';
          return `
          <div class="q-box">
            <div class="q-text">${idx + 1}- ${q.text}</div>
            ${
              isDescriptive
                ? `<div style="height:64px;border-bottom:1px dashed #94a3b8;margin:8px 12px 4px;"></div>`
                : `<div class="opts">
                    <div>۱) ${q.options[0] || ''}</div>
                    <div>۲) ${q.options[1] || ''}</div>
                    <div>۳) ${q.options[2] || ''}</div>
                    <div>۴) ${q.options[3] || ''}</div>
                  </div>`
            }
          </div>
        `;
        })
        .join('');
    } else if (exportSection === 'key') {
      bodyHtml = `<div class="key-grid">${selectedList
        .map((q, idx) => {
          const isDescriptive = (q.questionType || 'تستی') === 'تشریحی';
          return `
          <div class="key-card">
            <span>سوال ${idx + 1}</span>
            <strong>${isDescriptive ? 'تشریحی' : `گزینه ${q.correctOption + 1}`}</strong>
          </div>
        `;
        })
        .join('')}</div>`;
    } else {
      bodyHtml = selectedList
        .map((q, idx) => {
          const isDescriptive = (q.questionType || 'تستی') === 'تشریحی';
          return `
          <div class="ans-box">
            <div class="ans-title">سوال ${idx + 1}: ${
            isDescriptive ? 'پاسخ تشریحی' : `گزینه ${q.correctOption + 1}`
          }</div>
            ${q.explanation ? `<div class="ans-desc">${q.explanation}</div>` : ''}
          </div>
        `;
        })
        .join('');
    }

    const fullDoc = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="utf-8" />
  <title>${sectionHeading}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: Tahoma, Arial, sans-serif;
      direction: rtl;
      text-align: right;
      margin: 24px;
      color: #0f172a;
      line-height: 1.8;
    }
    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #f1f5f9;
      padding: 10px 16px;
      border-radius: 10px;
      margin-bottom: 20px;
      border: 1px solid #cbd5e1;
    }
    .print-btn {
      background: #4f46e5;
      color: #fff;
      border: none;
      padding: 8px 16px;
      border-radius: 8px;
      font-weight: bold;
      cursor: pointer;
      font-family: inherit;
    }
    .header {
      text-align: center;
      border-bottom: 2px solid #0f172a;
      padding-bottom: 12px;
      margin-bottom: 18px;
    }
    .header h1 { margin: 0; font-size: 20px; }
    .header p { margin: 6px 0 0; color: #475569; font-size: 13px; }
    .meta-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      font-size: 12px;
      margin-top: 12px;
      padding-top: 10px;
      border-top: 1px solid #e2e8f0;
      text-align: right;
    }
    .q-box {
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 12px;
      margin-bottom: 14px;
      page-break-inside: avoid;
    }
    .q-text { font-weight: bold; font-size: 14px; margin-bottom: 8px; }
    .opts {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 6px 16px;
      padding-right: 12px;
      font-size: 13px;
    }
    .key-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }
    .key-card {
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 10px;
      display: flex;
      justify-content: space-between;
      background: #f8fafc;
      font-size: 13px;
    }
    .ans-box {
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 10px;
      margin-bottom: 12px;
    }
    .ans-title { font-weight: bold; font-size: 13px; }
    .ans-desc { font-size: 12.5px; color: #334155; margin-top: 4px; }
    @media print {
      .top-bar { display: none !important; }
      body { margin: 0; }
    }
  </style>
</head>
<body>
  <div class="top-bar">
    <span style="font-size: 12px; font-weight: bold;">برای ذخیره به صورت PDF، دکمه چاپ را بزنید و گزینه «Save as PDF» را انتخاب کنید.</span>
    <button class="print-btn" onclick="window.print()">چاپ / ذخیره PDF</button>
  </div>
  <div class="header">
    <h1>${sectionHeading}</h1>
    <p>${examSubtitle}</p>
    <div class="meta-row">
      <div>نام و نام خانوادگی: ..........................</div>
      <div>پایه / رشته: ..........................</div>
      <div>تعداد سوالات: ${selectedList.length} سوال</div>
    </div>
  </div>
  ${bodyHtml}
</body>
</html>`;

    try {
      const printWin = window.open('', '_blank');
      if (printWin && printWin.document) {
        printWin.document.open();
        printWin.document.write(fullDoc);
        printWin.document.close();
        setTimeout(() => {
          try {
            printWin.focus();
            printWin.print();
          } catch (_) {}
        }, 250);
        showToast('برگه آماده چاپ / ذخیره PDF باز شد.');
        return;
      }
    } catch (_) {}

    const blob = new Blob([fullDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    showToast('فایل برگه آماده چاپ باز یا دانلود شد.');
  };

  // تابع کمکی برای تیک زدن / برداشتن تیک فصل و زیرموضوع‌های آن در آرایه انتخاب‌های چندتایی
  const toggleHierarchicalSelection = (currentList, chapterObj, subtopicName = null) => {
    const chapKey = chapterObj.topic;
    const subs = chapterObj.subtopics || [];

    if (!subtopicName) {
      const isChapterChecked = currentList.includes(chapKey);
      const withoutChapterAndSubs = currentList.filter(
        (k) => k !== chapKey && !k.startsWith(`${chapKey}||`)
      );
      if (isChapterChecked) {
        return withoutChapterAndSubs;
      } else {
        const subKeys = subs.map((s) => `${chapKey}||${s}`);
        return [...withoutChapterAndSubs, chapKey, ...subKeys];
      }
    } else {
      const subKey = `${chapKey}||${subtopicName}`;
      const isSubChecked = currentList.includes(subKey);
      let nextList;
      if (isSubChecked) {
        nextList = currentList.filter((k) => k !== subKey && k !== chapKey);
      } else {
        nextList = [...currentList, subKey];
        const allSubsChecked =
          subs.length > 0 && subs.every((s) => nextList.includes(`${chapKey}||${s}`));
        if (allSubsChecked && !nextList.includes(chapKey)) {
          nextList.push(chapKey);
        }
      }
      return nextList;
    }
  };

  // تیک زدن یا برداشتن تیک یک سوال
  const toggleSelectQuestion = (id) => {
    setSelectedQuestionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // تغییر سطح دشواری یک سوال در بانک
  const handleChangeDifficulty = (id, newDiff) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, difficulty: newDiff } : q))
    );
    showToast(`سطح سوال به «${newDiff}» تغییر یافت.`);
  };

  // حذف سوال از بانک
  const handleDeleteQuestion = (id) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    setSelectedQuestionIds((prev) => prev.filter((item) => item !== id));
    showToast('سوال از بانک سوال حذف شد.', 'info');
  };

  // حذف گروهی سوالات انتخاب‌شده با تیک
  const handleDeleteSelectedQuestions = () => {
    if (selectedQuestionIds.length < 2) return;
    const countToDelete = selectedQuestionIds.length;
    setQuestions((prev) => prev.filter((q) => !selectedQuestionIds.includes(q.id)));
    setSelectedQuestionIds([]);
    showToast(`${countToDelete} سوال انتخاب‌شده از بانک سوال حذف شدند.`, 'info');
  };

  // افزودن دستی سوال جدید
  const handleAddManualQuestion = (e) => {
    e.preventDefault();
    const isDescriptive = newQ.questionType === 'تشریحی';
    if (!newQ.text.trim() || (!isDescriptive && (!newQ.opt0.trim() || !newQ.opt1.trim()))) {
      showToast(
        isDescriptive
          ? 'لطفاً متن سوال تشریحی را وارد کنید.'
          : 'لطفاً متن سوال و حداقل دو گزینه را وارد کنید.',
        'error'
      );
      return;
    }

    const created = {
      id: 'q_' + Date.now(),
      questionType: newQ.questionType,
      source: newQ.source || 'آزمون قلمچی',
      text: newQ.text,
      options: isDescriptive
        ? []
        : [newQ.opt0, newQ.opt1, newQ.opt2 || '---', newQ.opt3 || '---'],
      correctOption: Number(newQ.correctOption),
      difficulty: newQ.difficulty,
      grade: newQ.grade,
      major: newQ.major,
      subject: newQ.subject,
      topic: newQ.topic,
      subtopic: newQ.subtopic || '',
      explanation: newQ.explanation || 'پاسخ تشریحی ثبت نشده است.'
    };

    setQuestions((prev) => [created, ...prev]);
    setSelectedQuestionIds((prev) => [created.id, ...prev]);
    ensureTopicExists(newQ.grade, newQ.major, newQ.subject, newQ.topic, newQ.subtopic);
    setShowAddQuestionModal(false);
    setNewQ({
      questionType: 'تستی',
      source: 'آزمون قلمچی',
      text: '',
      opt0: '',
      opt1: '',
      opt2: '',
      opt3: '',
      correctOption: 0,
      difficulty: 'متوسط',
      grade: 'دهم',
      major: 'تجربی',
      subject: 'زیست',
      topic: 'فصل ۱: دنیای زنده',
      subtopic: 'گفتار ۱: زیست‌شناسی چیست؟',
      explanation: ''
    });
    showToast('سوال جدید به بانک اضافه و تیک زده شد.');
  };

  // اطمینان از وجود مبحث و زیرموضوع در لیست درختی
  const ensureTopicExists = (grade, major, subject, topic, subtopic = '') => {
    if (!grade || !major || !subject || !topic) return;
    setTopics((prev) => {
      const idx = prev.findIndex(
        (t) =>
          t.grade === grade &&
          t.major === major &&
          t.subject === subject &&
          t.topic === topic
      );
      if (idx === -1) {
        return [
          ...prev,
          {
            id: 't_' + Date.now() + Math.random(),
            grade,
            major,
            subject,
            topic,
            subtopics: subtopic ? [subtopic] : []
          }
        ];
      } else if (subtopic && !prev[idx].subtopics?.includes(subtopic)) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          subtopics: [...(updated[idx].subtopics || []), subtopic]
        };
        return updated;
      }
      return prev;
    });
  };

  // افزودن مبحث (فصل) جدید همراه با زیرموضوع اختیاری
  const handleAddTopic = (e) => {
    e.preventDefault();
    if (!newTopicSubject.trim() || !newTopicName.trim()) {
      showToast('نام درس و فصل را وارد کنید.', 'error');
      return;
    }
    ensureTopicExists(
      newTopicGrade,
      newTopicMajor,
      newTopicSubject.trim(),
      newTopicName.trim(),
      newSubtopicInitial.trim()
    );
    setNewTopicName('');
    setNewSubtopicInitial('');
    showToast('فصل جدید به مباحث همین پایه و رشته اضافه شد.');
  };

  // افزودن زیرموضوع جدید به یک فصل موجود
  const handleAddSubtopicToChapter = (topicId) => {
    if (!newSubtopicText.trim()) return;
    setTopics((prev) =>
      prev.map((t) => {
        if (t.id !== topicId) return t;
        const currentSubs = t.subtopics || [];
        if (currentSubs.includes(newSubtopicText.trim())) return t;
        return { ...t, subtopics: [...currentSubs, newSubtopicText.trim()] };
      })
    );
    setNewSubtopicText('');
    setAddingSubtopicToId(null);
    showToast('زیرموضوع جدید به این فصل اضافه شد.');
  };

  // حذف یک زیرموضوع خاص از فصل
  const handleDeleteSubtopic = (topicId, subName) => {
    setTopics((prev) =>
      prev.map((t) =>
        t.id === topicId
          ? { ...t, subtopics: (t.subtopics || []).filter((s) => s !== subName) }
          : t
      )
    );
    showToast('زیرموضوع حذف شد.', 'info');
  };

  // حذف مبحث
  const handleDeleteTopic = (id) => {
    setTopics((prev) => prev.filter((t) => t.id !== id));
    showToast('فصل حذف شد.', 'info');
  };

  // تبدیل نام منبع استخراج‌شده یا انتخابی به یکی از بخش‌های استاندارد بانک سوال
  const normalizeQuestionBankSource = (rawLabel, fallbackSource) => {
    const clean = String(rawLabel || '').trim();
    const matchedExact = QUESTION_BANK_SOURCES.find(
      (src) => src !== 'همه منابع (قاطی)' && clean === src
    );
    if (matchedExact) return matchedExact;

    const lowerOrFa = clean.toLowerCase();
    if (lowerOrFa.includes('ماز')) return 'آزمون ماز';
    if (lowerOrFa.includes('قلمچی') || lowerOrFa.includes('قلم چی')) return 'آزمون قلمچی';
    if (lowerOrFa.includes('کنکور') || lowerOrFa.includes('سراسری')) return 'آزمون کنکور';
    if (lowerOrFa.includes('خیلی سبز') || lowerOrFa.includes('خیلی‌سبز')) return 'آزمون خیلی سبز';
    if (lowerOrFa.includes('آرمان')) return 'آزمون آرمان';
    if (lowerOrFa.includes('زیستاز')) return 'آزمون زیستاز';
    if (lowerOrFa.includes('تشریحی') || lowerOrFa.includes('نهایی')) return 'تشریحی نهایی';

    return fallbackSource || 'آزمون قلمچی';
  };

  // استخراج دونه به دونه سوالات از فایل PDF یا تصویر با Gemini Multimodal
  const handleExtractFromPDF = async (e) => {
    e.preventDefault();
    if (!pdfFile) {
      showToast('لطفاً ابتدا یک فایل PDF یا تصویر برگه سوال انتخاب کنید.', 'error');
      return;
    }
    if (isUploadingPdfFile || pdfFileUploadProgress < 100) {
      showToast('لطفاً صبر کنید تا آپلود فایل به ۱۰۰٪ برسد.', 'info');
      return;
    }

    setIsExtractingPDF(true);
    setExtractedPreview([]);
    try {
      const base64Data = pdfUploadedBase64 || (await fileToBase64(pdfFile));
      const mimeType = pdfFile.type || 'application/pdf';

      const sourceInstruction =
        pdfSourceMode === 'یک منبع ثابت برای کل فایل'
          ? `تمامی سوالات این فایل را به منبع «${pdfDefaultSource}» نسبت بده و در فیلد detectedSource دقیقاً «${pdfDefaultSource}» بنویس.`
          : `برای هر سوال، نام یا برچسب آزمون/منبع نوشته‌شده کنار آن سوال یا در همان بخش را در فیلد detectedSource بنویس (مثلاً اگر کنار سوال نوشته شده «ماز ۱۸ آبان» همان را بنویس و اگر کنار سوال دیگر نوشته شده «قلمچی دوازدهم» همان را بنویس؛ اگر هیچ برچسبی کنار سوال نبود، از منبع پیش‌فرض «${pdfDefaultSource}» استفاده کن).`;

      const subjectInstruction =
        pdfSubjectMode === 'تک‌درس'
          ? `همه سوالات مربوط به درس «${pdfSubject}» هستند و در فیلد detectedSubject مقدار «${pdfSubject}» قرار بده.`
          : pdfSubjectMode === 'چنددرس'
          ? `هر سوال را به یکی از دروس انتخاب‌شده [${pdfSelectedSubjects.join('، ')}] نسبت بده و نام دقیق همان درس را در فیلد detectedSubject بنویس.`
          : `هر سوال را بر اساس محتوای علمی آن تشخیص بده که مربوط به کدام درس است (مثلاً زیست، ریاضی، شیمی، فیزیک، ادبیات، دینی، عربی یا زبان) و نام همان درس را در فیلد detectedSubject بنویس.`;

      const activeSourceForTemplate =
        pdfSourceMode === 'یک منبع ثابت برای کل فایل'
          ? pdfDefaultSource
          : pdfDefaultSource || 'آزمون قلمچی';
      const learnedTemplate = sourceTemplateMemory[activeSourceForTemplate];
      const templateMemoryInstruction = learnedTemplate
        ? `
حافظه یادگیری قالب «${activeSourceForTemplate}» (تعداد دفعات آشنایی: ${
            learnedTemplate.sampleCount || 1
          } بار):
${(learnedTemplate.layoutPatterns || []).map((p) => `- ${p}`).join('\n')}
با توجه به آشنایی قبلی با قالب «${activeSourceForTemplate}»، محل پاسخ تشریحی هر سوال را در صفحات پاسخنامه حتی اگر در صفحات پایانی فایل باشد دقیقاً پیدا کن و کل متن پاسخنامه آن سوال را بدون خلاصه‌سازی و بدون افتادن حتی یک کلمه کامل بنویس.`
        : `
با توجه به ساختار قالب «${activeSourceForTemplate}»، محل پاسخ تشریحی هر سوال را در صفحات پاسخنامه حتی اگر در صفحات پایانی فایل باشد دقیقاً پیدا کن و کل متن پاسخنامه آن سوال را بدون خلاصه‌سازی و بدون افتادن حتی یک کلمه کامل بنویس.`;

      const prompt = `تو یک سیستم هوشمند استخراج و تطبیق سوالات آزمون با پاسخنامه انتهای فایل هستی.
این فایل (PDF یا تصویر) ممکن است در صفحات ابتدایی یا میانی شامل سوالات باشد و در صفحات انتهایی (مثلاً صفحه ۴۰ یا بخش پاسخنامه تشریحی آخر فایل) پاسخنامه تشریحی همان سوالات را داشته باشد.
${templateMemoryInstruction}
لطفاً تمام صفحات فایل را از ابتدا تا انتها به دقت بررسی کن:
۱. هر سوال (مثلاً سوالات ۱ تا ۲۰ زیست‌شناسی یا سایر دروس) را با شماره و صورت دقیق سوال و گزینه‌هایش استخراج کن.
۲. پاسخنامه تشریحی متناظر با همان شماره سوال را در بخش پاسخنامه فایل (حتی اگر در صفحات آخر باشد) پیدا کن و متن پاسخنامه را کامل، جامع، دقیق و کلمه‌به‌کلمه بدون حذف یا خلاصه‌سازی و بدون افتادن حتی یک کلمه در فیلد explanation قرار بده.
${sourceInstruction}
${subjectInstruction}
همچنین با تحلیل علمی هر سوال، سطح سختی آن را تخمین بزن و یکی از مقادیر "آسان"، "متوسط" یا "سخت" را پیشنهاد بده. اگر پاسخ صحیح در پاسخنامه یا متن مشخص است، شماره گزینه صحیح (0 تا 3) را بنویس.`;

      const payload = {
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: mimeType,
                  data: base64Data
                }
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                text: { type: 'STRING' },
                options: {
                  type: 'ARRAY',
                  items: { type: 'STRING' }
                },
                correctOption: { type: 'INTEGER' },
                difficulty: { type: 'STRING' },
                explanation: { type: 'STRING' },
                detectedSource: { type: 'STRING' },
                detectedSubject: { type: 'STRING' }
              },
              required: ['text', 'options', 'difficulty']
            }
          }
        }
      };

      const data = await callGeminiWithRetry(payload, aiMaxRetries, getActiveAiRuntimeConfig());
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error('متنی از فایل استخراج نشد.');

      const parsed = JSON.parse(rawText);
      const aiDetectedDate =
        parsed.find((item) => item?.detectedExamDate && String(item.detectedExamDate).trim())
          ?.detectedExamDate || '';
      const validSubjectsForGradeMajor = getSubjectsFor(pdfGrade, pdfMajor);
      const fallbackSubject =
        pdfSubjectMode === 'چنددرس' && pdfSelectedSubjects.length > 0
          ? pdfSelectedSubjects[0]
          : pdfSubject;

      const resolveDetectedSubject = (rawSubj) => {
        if (pdfSubjectMode === 'تک‌درس') return pdfSubject;
        const cleanSubj = String(rawSubj || '').trim();
        if (pdfSubjectMode === 'چنددرس') {
          if (pdfSelectedSubjects.includes(cleanSubj)) return cleanSubj;
          const foundInMulti = pdfSelectedSubjects.find((s) => cleanSubj.includes(s));
          return foundInMulti || fallbackSubject;
        }
        if (validSubjectsForGradeMajor.includes(cleanSubj)) return cleanSubj;
        const foundInAll = validSubjectsForGradeMajor.find((s) => cleanSubj.includes(s));
        return foundInAll || pdfSubject;
      };

      const prepared = parsed.map((item, idx) => {
        const rawBadge =
          pdfSourceMode === 'یک منبع ثابت برای کل فایل'
            ? pdfDefaultSource
            : item.detectedSource || pdfDefaultSource;
        const mappedBankSource = normalizeQuestionBankSource(rawBadge, pdfDefaultSource);
        const mappedSubject = resolveDetectedSubject(item.detectedSubject);

        return {
          id: 'pdf_' + Date.now() + '_' + idx,
          text: item.text,
          options: item.options?.slice(0, 4) || ['گزینه ۱', 'گزینه ۲', 'گزینه ۳', 'گزینه ۴'],
          correctOption: typeof item.correctOption === 'number' ? item.correctOption : 0,
          difficulty: ['آسان', 'متوسط', 'سخت'].includes(item.difficulty)
            ? item.difficulty
            : 'متوسط',
          grade: pdfGrade,
          major: pdfMajor,
          subject: mappedSubject,
          topic: pdfTopic,
          subtopic: pdfSubtopic || '',
          explanation: item.explanation || '',
          source: mappedBankSource,
          sourceTagLabel: rawBadge,
          checked: true
        };
      });

      setExtractedPreview(prepared);
      setPdfUploadHistory((prev) =>
        prev.map((item, hIdx) =>
          hIdx === 0 && item.fileName === pdfFile.name
            ? {
                ...item,
                extractedCount: prepared.length,
                examDate:
                  aiAutoDetectExamDate && !item.examDate.trim()
                    ? String(aiDetectedDate).trim()
                    : item.examDate
              }
            : item
        )
      );
      showToast(`${prepared.length} سوال از فایل استخراج شد! منبع و درس هر سوال را بررسی و تایید کنید.`);
    } catch (error) {
      showToast(error?.message || 'خطا در استخراج سوالات از فایل.', 'error');
    } finally {
      setIsExtractingPDF(false);
    }
  };

  // تایید و انتقال سوالات استخراج شده از PDF به بانک اصلی
  const handleConfirmExtractedToBank = () => {
    const selectedFromPreview = extractedPreview.filter((q) => q.checked);
    if (selectedFromPreview.length === 0) {
      showToast('حداقل یک سوال را تیک بزنید.', 'error');
      return;
    }

    const cleanQuestions = selectedFromPreview.map(({ checked, ...rest }) => rest);
    setQuestions((prev) => [...cleanQuestions, ...prev]);
    setSelectedQuestionIds((prev) => [
      ...cleanQuestions.map((q) => q.id),
      ...prev
    ]);

    const countsBySource = {};
    cleanQuestions.forEach((cq) => {
      const srcKey = cq.source || pdfDefaultSource || 'آزمون قلمچی';
      countsBySource[srcKey] = (countsBySource[srcKey] || 0) + 1;
    });
    if (Object.keys(countsBySource).length > 0) {
      setSourceTemplateMemory((prev) => {
        const nextMem = { ...prev };
        Object.entries(countsBySource).forEach(([srcKey, qCount]) => {
          const existing = nextMem[srcKey] || {
            sampleCount: 0,
            layoutPatterns: []
          };
          const newPattern = `در استخراج اخیر (${qCount} سوال)، پاسخنامه تشریحی هر سوال با شماره متناظر تطبیق و به صورت کامل ثبت شد.`;
          const updatedPatterns = existing.layoutPatterns.includes(newPattern)
            ? existing.layoutPatterns
            : [...existing.layoutPatterns.slice(-4), newPattern];
          nextMem[srcKey] = {
            sampleCount: existing.sampleCount + 1,
            layoutPatterns: updatedPatterns
          };
        });
        return nextMem;
      });
    }

    const uniqueSubjectsToEnsure = [
      ...new Set(cleanQuestions.map((q) => q.subject || pdfSubject))
    ];
    uniqueSubjectsToEnsure.forEach((subj) => {
      ensureTopicExists(pdfGrade, pdfMajor, subj, pdfTopic, pdfSubtopic);
    });
    setExtractedPreview([]);
    setPdfFile(null);
    setPdfUploadedBase64('');
    setPdfFileUploadProgress(0);
    showToast(`${cleanQuestions.length} سوال به بانک تست اضافه و برای آزمون انتخاب شدند.`);
    setActiveTab('bank');
  };

  const filterAvailableSubjects =
    filterGrade !== 'همه' && filterMajor !== 'همه'
      ? getSubjectsFor(filterGrade, filterMajor)
      : filterMajor === 'انسانی'
      ? ['ریاضی', 'ادبیات', 'دینی', 'عربی', 'زبان']
      : ALL_SUBJECTS_ORDER;

  const filteredQuestions = questions.filter((q) => {
    if (
      filterBankSourceMode === 'custom' &&
      filterSelectedBankSources.length > 0 &&
      !filterSelectedBankSources.includes(q.source || 'آزمون قلمچی')
    ) {
      return false;
    }
    if (filterGrade !== 'همه' && q.grade !== filterGrade) return false;
    if (filterMajor !== 'همه' && q.major !== filterMajor) return false;
    if (filterSubject !== 'همه' && q.subject !== filterSubject) return false;
    if (filterQuestionType !== 'همه' && (q.questionType || 'تستی') !== filterQuestionType) {
      return false;
    }
    if (filterDifficulty !== 'همه' && q.difficulty !== filterDifficulty) return false;

    if (filterSelectedTopics.length > 0) {
      const matchesTopic = filterSelectedTopics.some((selKey) => {
        if (selKey.includes('||')) {
          const [chapName, subName] = selKey.split('||');
          return q.topic === chapName && q.subtopic === subName;
        }
        return q.topic === selKey;
      });
      if (!matchesTopic) return false;
    }

    if (searchQuery.trim()) {
      const term = searchQuery.trim();
      const inText = (q.text || '').includes(term);
      const inTopic = (q.topic || '').includes(term);
      const inSubtopic = (q.subtopic || '').includes(term);
      const inSubject = (q.subject || '').includes(term);
      if (!inText && !inTopic && !inSubtopic && !inSubject) return false;
    }

    return true;
  });

  const getSubjectAccentStyles = (subjectName) => {
    switch (subjectName) {
      case 'زیست':
        return { border: 'border-emerald-300', dot: 'bg-emerald-500' };
      case 'ریاضی':
        return { border: 'border-sky-300', dot: 'bg-sky-500' };
      case 'شیمی':
        return { border: 'border-purple-300', dot: 'bg-purple-500' };
      case 'فیزیک':
        return { border: 'border-amber-300', dot: 'bg-amber-500' };
      case 'ادبیات':
        return { border: 'border-pink-300', dot: 'bg-pink-500' };
      case 'دینی':
        return { border: 'border-teal-300', dot: 'bg-teal-500' };
      case 'عربی':
        return { border: 'border-cyan-300', dot: 'bg-cyan-500' };
      default:
        return { border: 'border-fuchsia-300', dot: 'bg-fuchsia-500' };
    }
  };

  const getDifficultyBadge = (diff) => {
    if (diff === 'آسان') {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
    if (diff === 'سخت') {
      return 'bg-rose-50 text-rose-700 border-rose-200';
    }
    return 'bg-amber-50 text-amber-800 border-amber-200';
  };

  // توابع مدیریت کارت‌های آزمون
  const openNewExamModal = () => {
    setEditingExamId(null);
    setNewExamForm({
      title: '',
      examType: 'آزمون مبحثی',
      questionFormat: 'تستی',
      grade: 'دهم',
      major: 'تجربی',
      subjects: ['زیست']
    });
    setShowCreateExamModal(true);
  };

  const handleEditExamCard = (e, examItem) => {
    e.stopPropagation();
    setEditingExamId(examItem.id);
    setNewExamForm({
      title: examItem.title || '',
      examType: examItem.examType || 'آزمون مبحثی',
      questionFormat: examItem.questionFormat || 'تستی',
      grade: examItem.grade || 'دهم',
      major: examItem.major || 'تجربی',
      subjects:
        Array.isArray(examItem.subjects) && examItem.subjects.length > 0
          ? [...examItem.subjects]
          : examItem.subject
          ? [examItem.subject]
          : ['زیست']
    });
    setShowCreateExamModal(true);
  };

  const handleDeleteExamCard = (e, examId) => {
    e.stopPropagation();
    setSavedExams((prev) => prev.filter((item) => item.id !== examId));
    if (activeExamId === examId) {
      setActiveExamId(null);
      setDraftExamQuestionIds([]);
      setActiveTab('build_exam_cards');
    }
    showToast('کارت آزمون حذف شد.', 'info');
  };

  const handleCreateExamCard = (e) => {
    e.preventDefault();
    const trimmedTitle = newExamForm.title.trim();
    if (!trimmedTitle) {
      showToast('لطفاً عنوان آزمون را وارد کنید.', 'error');
      return;
    }
    const chosenSubjects =
      newExamForm.subjects.length > 0
        ? newExamForm.subjects
        : getSubjectsFor(newExamForm.grade, newExamForm.major).slice(0, 1);

    if (editingExamId) {
      setSavedExams((prev) =>
        prev.map((item) =>
          item.id === editingExamId
            ? {
                ...item,
                title: trimmedTitle,
                examType: newExamForm.examType,
                questionFormat: newExamForm.questionFormat || 'تستی',
                grade: newExamForm.grade,
                major: newExamForm.major,
                subjects: chosenSubjects,
                subject: chosenSubjects[0] || ''
              }
            : item
        )
      );
      setShowCreateExamModal(false);
      setEditingExamId(null);
      showToast('تغییرات کارت آزمون ذخیره شد.');
      return;
    }

    const newCard = {
      id: 'exam_' + Date.now(),
      title: trimmedTitle,
      createdAt: new Date().toLocaleDateString('fa-IR'),
      examType: newExamForm.examType,
      questionFormat: newExamForm.questionFormat || 'تستی',
      grade: newExamForm.grade,
      major: newExamForm.major,
      subjects: chosenSubjects,
      subject: chosenSubjects[0] || '',
      topicsSummary: 'انتخاب نشده',
      questionIds: []
    };

    setSavedExams((prev) => [newCard, ...prev]);
    setShowCreateExamModal(false);
    setActiveExamId(newCard.id);
    setDraftExamQuestionIds([]);
    setExamPickerSubjectFilter('همه سوالات');
    setExamPickerDifficultyFilter('همه');
    setExamPickerSelectedTopics([]);
    setActiveTab('build_exam');
    showToast('کارت آزمون ایجاد شد؛ اکنون سوالات را انتخاب کنید.');
  };

  const handleOpenExamQuestionPicker = (examItem) => {
    setActiveExamId(examItem.id);
    setDraftExamQuestionIds([...(examItem.questionIds || [])]);
    setExamPickerSubjectFilter('همه سوالات');
    setExamPickerDifficultyFilter('همه');
    setExamPickerSelectedTopics([]);
    setActiveTab('build_exam');
  };

  const handleSaveExamQuestions = () => {
    if (!activeExamId) return;
    const chosenQuestions = draftExamQuestionIds
      .map((id) => questions.find((q) => q.id === id))
      .filter(Boolean);
    const uniqueTopics = [...new Set(chosenQuestions.map((q) => q.topic).filter(Boolean))];
    const summaryText =
      uniqueTopics.length > 0 ? uniqueTopics.join(' ، ') : 'بدون مبحث انتخاب‌شده';

    setSavedExams((prev) =>
      prev.map((item) =>
        item.id === activeExamId
          ? {
              ...item,
              questionIds: [...draftExamQuestionIds],
              topicsSummary: summaryText
            }
          : item
      )
    );
    setSelectedQuestionIds([...draftExamQuestionIds]);
    setSelectedExportExamId(activeExamId);
    showToast(`${draftExamQuestionIds.length} سوال در کارت آزمون ذخیره شد.`);
    setActiveTab('build_exam_cards');
  };

  const accentButtonClass =
    accentTheme === 'emerald'
      ? 'bg-emerald-600 hover:bg-emerald-700'
      : accentTheme === 'violet'
      ? 'bg-violet-600 hover:bg-violet-700'
      : accentTheme === 'rose'
      ? 'bg-rose-600 hover:bg-rose-700'
      : 'bg-indigo-600 hover:bg-indigo-700';

  return (
    <div
      dir="rtl"
      className={`min-h-screen font-sans transition-colors ${
        isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      } ${uiFontScale === 'large' ? 'text-[15px]' : 'text-sm'}`}
    >
      <style>{`
        .dark, .dark body {
          background-color: #020617 !important;
          color: #f1f5f9 !important;
          color-scheme: dark;
        }
        .dark header,
        .dark aside,
        .dark main,
        .dark .bg-white {
          background-color: #0b1120 !important;
          color: #f1f5f9 !important;
          border-color: #1e293b !important;
        }
        .dark .bg-slate-50,
        .dark .bg-slate-100,
        .dark .bg-indigo-50,
        .dark .bg-emerald-50,
        .dark .bg-amber-50,
        .dark .bg-rose-50,
        .dark .bg-cyan-50,
        .dark .bg-violet-50 {
          background-color: #111827 !important;
          color: #e2e8f0 !important;
          border-color: #1e293b !important;
        }
        .dark input,
        .dark select,
        .dark textarea {
          background-color: #020617 !important;
          color: #f8fafc !important;
          border-color: #334155 !important;
        }
        .dark .text-slate-900,
        .dark .text-slate-800,
        .dark .text-indigo-900,
        .dark .text-indigo-800,
        .dark .text-emerald-900,
        .dark .text-emerald-800,
        .dark .text-amber-800,
        .dark .text-cyan-800 {
          color: #f8fafc !important;
        }
        .dark .text-slate-700,
        .dark .text-slate-600 {
          color: #cbd5e1 !important;
        }
        .dark .text-slate-500,
        .dark .text-slate-400 {
          color: #94a3b8 !important;
        }
        .dark .border-slate-200,
        .dark .border-slate-200\\/90,
        .dark .border-slate-200\\/80,
        .dark .border-slate-100 {
          border-color: #1e293b !important;
        }
      `}</style>

      {/* اعلان شناور (Toast) */}
      {toast && (
        <div className="fixed top-5 left-5 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl shadow-lg border bg-white text-slate-900 border-slate-200 text-xs sm:text-sm font-bold no-print">
          <CheckCircle2
            className={`w-4 h-4 shrink-0 ${
              toast.type === 'error'
                ? 'text-rose-600'
                : toast.type === 'info'
                ? 'text-sky-600'
                : 'text-emerald-600'
            }`}
          />
          <span>{toast.message}</span>
        </div>
      )}

      {/* هدر اصلی برنامه */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/90 px-4 sm:px-6 py-3 no-print">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsSidebarOpen((prev) => !prev)}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              title="باز و بسته کردن منوی کناری"
            >
              {isSidebarOpen ? (
                <PanelRightClose className="w-4 h-4" />
              ) : (
                <PanelRightOpen className="w-4 h-4" />
              )}
            </button>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-xs">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-sm sm:text-base font-extrabold text-slate-900">
                  سامانه مشاور هوشمند و بانک سوال
                </h1>
                <p className="text-[11px] text-slate-500 hidden sm:block">
                  مدیریت سوالات، ساخت آزمون، استخراج PDF و تیپ تست‌ها
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {selectedQuestionIds.length >= 2 && (
              <button
                type="button"
                onClick={handleDeleteSelectedQuestions}
                className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold flex items-center gap-1 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>حذف {selectedQuestionIds.length} سوال انتخاب‌شده</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowAddQuestionModal(true)}
              className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Plus className="w-4 h-4" />
              <span>افزودن دستی تست</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTipSelectedSubject(null);
                setTipSelectedSubtopicKey(null);
                setActiveTab('tip_tests');
              }}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition"
            >
              TP
            </button>

            <button
              type="button"
              onClick={handleUndo}
              disabled={historyStack.past.length === 0}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 transition"
              title="بازگرداندن تغییر (Undo)"
            >
              <Undo2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleRedo}
              disabled={historyStack.future.length === 0}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 transition"
              title="اعمال مجدد تغییر (Redo)"
            >
              <Redo2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsDarkMode((prev) => !prev)}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              title="تغییر حالت روز و شب"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* بدنه اصلی با سایدبار راست و محتوای مرکزی */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 ${uiDensity === 'compact' ? 'py-4' : 'py-6'}`}>
        <div className={`flex flex-col lg:flex-row ${uiDensity === 'compact' ? 'gap-4' : 'gap-6'} items-start`}>
          {/* منوی ناوبری سمت راست */}
          {isSidebarOpen && (
            <aside className="w-full lg:w-64 shrink-0 bg-white rounded-2xl border border-slate-200/90 shadow-xs p-3 space-y-1.5 no-print">
              <button
                type="button"
                onClick={() => setActiveTab('bank')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  activeTab === 'bank'
                    ? `${accentButtonClass} text-white shadow-xs`
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <BookOpen className="w-4 h-4" />
                  <span>بانک سوال</span>
                </span>
                {showSidebarBadges && (
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-extrabold ${
                      activeTab === 'bank'
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {questions.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('build_exam_cards')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  activeTab === 'build_exam_cards' || activeTab === 'build_exam'
                    ? `${accentButtonClass} text-white shadow-xs`
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4" />
                  <span>ساخت آزمون</span>
                </span>
                {showSidebarBadges && (
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-extrabold ${
                      activeTab === 'build_exam_cards' || activeTab === 'build_exam'
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {savedExams.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setTipSelectedSubject(null);
                  setTipSelectedSubtopicKey(null);
                  setActiveTab('tip_tests');
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  activeTab === 'tip_tests'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-emerald-800 bg-emerald-50/70 hover:bg-emerald-100/80 border border-emerald-200/80'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Award className="w-4 h-4" />
                  <span>تیپ تست</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('pdf')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  activeTab === 'pdf'
                    ? `${accentButtonClass} text-white shadow-xs`
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Upload className="w-4 h-4" />
                  <span>استخراج با هوش مصنوعی</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('standalone_pdf')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  activeTab === 'standalone_pdf'
                    ? `${accentButtonClass} text-white shadow-xs`
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4" />
                  <span>استخراج سوال</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('ai')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  activeTab === 'ai'
                    ? `${accentButtonClass} text-white shadow-xs`
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4" />
                  <span>طراحی آزمون با AI</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('topics')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  activeTab === 'topics'
                    ? `${accentButtonClass} text-white shadow-xs`
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <ListTree className="w-4 h-4" />
                  <span>مدیریت مباحث</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('export')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  activeTab === 'export'
                    ? `${accentButtonClass} text-white shadow-xs`
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <FileDown className="w-4 h-4" />
                  <span>خروجی Word و PDF</span>
                </span>
              </button>

              <div className="pt-2 mt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                    activeTab === 'settings'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Settings className="w-4 h-4" />
                    <span>تنظیمات</span>
                  </span>
                  {showSidebarBadges && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                        activeTab === 'settings'
                          ? 'bg-white/15 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      AI & UI
                    </span>
                  )}
                </button>
              </div>
            </aside>
          )}

          {/* ناحیه اصلی نمایش تب‌ها */}
          <main className="flex-1 min-w-0 w-full">
            {/* ================= تب ۱: بانک سوال ================= */}
            {activeTab === 'bank' && (
              <div className="space-y-5 no-print">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                        بانک سوال ({filteredQuestions.length} سوال)
                      </h2>
                      <p className="text-xs text-slate-500">
                        سوالات را فیلتر کنید، برای هر سوال گزینه «تیپ تست» یا «پاسخ تشریحی» را بزنید و سوالات دلخواه را انتخاب نمایید.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setFilterBankSourceMode('all');
                          setFilterSelectedBankSources([]);
                          setShowBankSourcePicker(false);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                          filterBankSourceMode === 'all'
                            ? `${accentButtonClass} text-white border-transparent`
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        همه آزمون‌ها
                      </button>

                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            setDraftBankSources([...filterSelectedBankSources]);
                            setShowBankSourcePicker((prev) => !prev);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border flex items-center gap-1.5 transition ${
                            filterBankSourceMode === 'custom'
                              ? 'bg-violet-600 text-white border-violet-600'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <Filter className="w-3.5 h-3.5" />
                          <span>
                            {filterBankSourceMode === 'custom' &&
                            filterSelectedBankSources.length > 0
                              ? `نوع آزمون (${filterSelectedBankSources.length})`
                              : 'انتخاب نوع آزمون'}
                          </span>
                        </button>

                        {showBankSourcePicker && (
                          <div className="absolute left-0 mt-1.5 z-30 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 space-y-2.5">
                            <div className="text-xs font-extrabold text-slate-800 border-b border-slate-100 pb-1.5">
                              انتخاب نوع آزمون / منبع
                            </div>
                            <div className="space-y-1.5 max-h-52 overflow-y-auto">
                              {QUESTION_BANK_SOURCES.filter(
                                (s) => s !== 'همه منابع (قاطی)'
                              ).map((src) => {
                                const checked = draftBankSources.includes(src);
                                return (
                                  <label
                                    key={src}
                                    className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer px-1.5 py-1 rounded-lg hover:bg-slate-50"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() =>
                                        setDraftBankSources((prev) =>
                                          prev.includes(src)
                                            ? prev.filter((item) => item !== src)
                                            : [...prev, src]
                                        )
                                      }
                                      className="w-4 h-4 text-emerald-600 rounded"
                                    />
                                    <span>{src}</span>
                                  </label>
                                );
                              })}
                            </div>
                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                              <button
                                type="button"
                                onClick={() => setShowBankSourcePicker(false)}
                                className="px-2.5 py-1 rounded-lg text-xs font-bold text-slate-600 bg-slate-100"
                              >
                                بستن
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setFilterSelectedBankSources([...draftBankSources]);
                                  setFilterBankSourceMode(
                                    draftBankSources.length > 0 ? 'custom' : 'all'
                                  );
                                  setShowBankSourcePicker(false);
                                }}
                                className="px-3 py-1 rounded-lg text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700"
                              >
                                تایید
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* ردیف فیلترهای پایه، رشته، درس، نوع سوال و سطح */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    <select
                      value={filterGrade}
                      onChange={(e) => {
                        setFilterGrade(e.target.value);
                        setFilterSubject('همه');
                        setFilterSelectedTopics([]);
                      }}
                      className="px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                    >
                      <option value="همه">همه پایه‌ها</option>
                      {GRADES_LIST.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>

                    <select
                      value={filterMajor}
                      onChange={(e) => {
                        setFilterMajor(e.target.value);
                        setFilterSubject('همه');
                        setFilterSelectedTopics([]);
                      }}
                      className="px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                    >
                      <option value="همه">همه رشته‌ها</option>
                      {MAJORS_LIST.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>

                    <select
                      value={filterSubject}
                      onChange={(e) => {
                        setFilterSubject(e.target.value);
                        setFilterSelectedTopics([]);
                      }}
                      className="px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                    >
                      <option value="همه">همه دروس</option>
                      {filterAvailableSubjects.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>

                    <select
                      value={filterQuestionType}
                      onChange={(e) => setFilterQuestionType(e.target.value)}
                      className="px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                    >
                      <option value="همه">تستی و تشریحی</option>
                      <option value="تستی">فقط تستی</option>
                      <option value="تشریحی">فقط تشریحی</option>
                    </select>

                    <select
                      value={filterDifficulty}
                      onChange={(e) => setFilterDifficulty(e.target.value)}
                      className="px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                    >
                      <option value="همه">همه سطوح سختی</option>
                      <option value="آسان">آسان</option>
                      <option value="متوسط">متوسط</option>
                      <option value="سخت">سخت</option>
                    </select>
                  </div>

                  {/* فیلتر فصل/زیرموضوع و جستجو */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowTopicPickerDropdown((prev) => !prev)}
                        className="w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 flex items-center justify-between"
                      >
                        <span className="truncate">
                          {filterSelectedTopics.length > 0
                            ? `${filterSelectedTopics.length} فصل/زیرموضوع انتخاب‌شده`
                            : 'فیلتر فصل و زیرموضوع'}
                        </span>
                        <ChevronDown className="w-4 h-4 text-slate-500" />
                      </button>

                      {showTopicPickerDropdown && (
                        <div className="absolute right-0 left-0 mt-1.5 z-30 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 max-h-64 overflow-y-auto space-y-2">
                          {getChapterObjectsFor(
                            filterGrade,
                            filterMajor,
                            filterSubject
                          ).map((chapObj) => {
                            const isChapChecked = filterSelectedTopics.includes(
                              chapObj.topic
                            );
                            const isExpanded =
                              expandedFilterChapters[chapObj.topic] ?? true;
                            return (
                              <div
                                key={`${chapObj.grade}-${chapObj.major}-${chapObj.subject}-${chapObj.topic}`}
                                className="p-2 rounded-xl bg-slate-50 border border-slate-100 space-y-1"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <label className="flex items-center gap-2 text-xs font-extrabold text-slate-800 cursor-pointer flex-1">
                                    <input
                                      type="checkbox"
                                      checked={isChapChecked}
                                      onChange={() =>
                                        setFilterSelectedTopics((prev) =>
                                          toggleHierarchicalSelection(prev, chapObj)
                                        )
                                      }
                                      className="w-4 h-4 text-indigo-600 rounded"
                                    />
                                    <span>{chapObj.topic}</span>
                                  </label>
                                  {(chapObj.subtopics || []).length > 0 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedFilterChapters((prev) => ({
                                          ...prev,
                                          [chapObj.topic]: !isExpanded
                                        }))
                                      }
                                      className="p-1 text-slate-400 hover:text-indigo-600"
                                    >
                                      {isExpanded ? (
                                        <ChevronDown className="w-4 h-4" />
                                      ) : (
                                        <ChevronLeft className="w-4 h-4" />
                                      )}
                                    </button>
                                  )}
                                </div>

                                {isExpanded &&
                                  (chapObj.subtopics || []).map((sub) => {
                                    const subKey = `${chapObj.topic}||${sub}`;
                                    return (
                                      <label
                                        key={subKey}
                                        className="flex items-center gap-2 text-xs text-slate-700 pr-5 cursor-pointer"
                                      >
                                        <input
                                          type="checkbox"
                                          checked={filterSelectedTopics.includes(
                                            subKey
                                          )}
                                          onChange={() =>
                                            setFilterSelectedTopics((prev) =>
                                              toggleHierarchicalSelection(
                                                prev,
                                                chapObj,
                                                sub
                                              )
                                            )
                                          }
                                          className="w-3.5 h-3.5 text-indigo-600 rounded"
                                        />
                                        <span>{sub}</span>
                                      </label>
                                    );
                                  })}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="جستجو در متن سوال، درس، فصل یا زیرموضوع..."
                        className="w-full pr-10 pl-3.5 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                </div>

                {/* فهرست سوالات بانک سوال */}
                {filteredQuestions.length === 0 ? (
                  <div className="bg-white p-10 rounded-2xl border border-slate-200 text-center text-xs sm:text-sm text-slate-500">
                    هیچ سوالی با این فیلترها یافت نشد.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredQuestions.map((q, qIdx) => {
                      const isSelected = selectedQuestionIds.includes(q.id);
                      const isDescriptive = (q.questionType || 'تستی') === 'تشریحی';
                      const isExplanationOpen = openExplanationIds.includes(q.id);

                      return (
                        <div
                          key={q.id}
                          className={`bg-white p-5 rounded-2xl border transition space-y-3 ${
                            isSelected
                              ? 'border-indigo-400 ring-2 ring-indigo-500/10'
                              : 'border-slate-200/90 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => toggleSelectQuestion(q.id)}
                                className={`px-2.5 py-1 rounded-xl font-extrabold flex items-center gap-1.5 transition ${
                                  isSelected
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                                }`}
                              >
                                {isSelected ? (
                                  <CheckSquare className="w-3.5 h-3.5" />
                                ) : (
                                  <Square className="w-3.5 h-3.5" />
                                )}
                                <span>سوال {qIdx + 1}</span>
                              </button>

                              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold">
                                {q.subject}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-bold">
                                {q.grade} • {q.major}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                                {q.questionType || 'تستی'}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200 font-bold">
                                {q.source || 'آزمون قلمچی'}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <select
                                value={q.difficulty}
                                onChange={(e) =>
                                  handleChangeDifficulty(q.id, e.target.value)
                                }
                                className={`px-2.5 py-1 rounded-xl text-xs font-extrabold border cursor-pointer ${getDifficultyBadge(
                                  q.difficulty
                                )}`}
                              >
                                <option value="آسان">آسان</option>
                                <option value="متوسط">متوسط</option>
                                <option value="سخت">سخت</option>
                              </select>

                              <button
                                type="button"
                                onClick={() => openQuickTipForQuestion(q)}
                                className="px-3 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold transition"
                              >
                                تیپ تست
                              </button>

                              <button
                                type="button"
                                onClick={() => toggleExplanationVisibility(q.id)}
                                className={`px-3 py-1 rounded-xl text-xs font-extrabold border transition ${
                                  isExplanationOpen
                                    ? 'bg-indigo-600 text-white border-indigo-600'
                                    : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border-indigo-200'
                                }`}
                              >
                                پاسخ تشریحی
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteQuestion(q.id)}
                                className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                                title="حذف سوال"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <p className="text-sm font-bold text-slate-900 leading-relaxed">
                            {q.text}
                          </p>

                          {!isDescriptive && Array.isArray(q.options) && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pr-2 text-xs sm:text-sm text-slate-800">
                              {q.options.map((opt, oIdx) => {
                                const isCorrect = Number(q.correctOption) === oIdx;
                                return (
                                  <div
                                    key={oIdx}
                                    className={`px-3 py-2 rounded-xl border ${
                                      isCorrect && isExplanationOpen
                                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold'
                                        : 'bg-slate-50 border-slate-200/80'
                                    }`}
                                  >
                                    {oIdx + 1}) {opt}
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {isExplanationOpen && (
                            <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-200 text-xs sm:text-sm text-slate-800 leading-relaxed space-y-1">
                              {!isDescriptive && (
                                <div className="font-extrabold text-indigo-900">
                                  گزینه صحیح: گزینه {Number(q.correctOption) + 1}
                                </div>
                              )}
                              <div>
                                {q.explanation || 'پاسخ تشریحی برای این سوال ثبت نشده است.'}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ================= نمای تمام‌صفحه اختصاصی TP (تیپ تست‌ها) ================= */}
            {activeTab === 'tip_tests' && (() => {
              const tpSubjects = getSubjectsFor(tipGrade, tipMajor);
              const tipChapters = tipSelectedSubject
                ? getChapterObjectsFor(tipGrade, tipMajor, tipSelectedSubject)
                : [];

              const getLessonKeyForSub = (chapName, subName) =>
                `${tipGrade}||${tipMajor}||${tipSelectedSubject}||${chapName}||${subName}`;

              const getTipListForLesson = (chapName, subName) => {
                const key = getLessonKeyForSub(chapName, subName);
                if (
                  Object.prototype.hasOwnProperty.call(tipSubtopicsMap, key) &&
                  Array.isArray(tipSubtopicsMap[key])
                ) {
                  return tipSubtopicsMap[key];
                }
                return [`تیپ تست عمومی ${subName}`];
              };

              const handleAddTipSubtopic = (chapName, subName) => {
                const title = tipNewSubtopicTitle.trim();
                if (!title) return;
                const key = getLessonKeyForSub(chapName, subName);
                const currentList = getTipListForLesson(chapName, subName);
                if (!currentList.includes(title)) {
                  setTipSubtopicsMap((prev) => ({
                    ...prev,
                    [key]: [...currentList, title]
                  }));
                }
                setTipNewSubtopicTitle('');
                setTipAddingForKey(null);
                showToast('زیرموضوع تیپ تست اضافه شد.');
              };

              const handleRemoveTipSubtopic = (chapName, subName, tipTitle) => {
                const key = getLessonKeyForSub(chapName, subName);
                const fullKey = `${key}||${tipTitle}`;
                const currentList = getTipListForLesson(chapName, subName);
                const nextList = currentList.filter((t) => t !== tipTitle);
                setTipSubtopicsMap((prev) => ({
                  ...prev,
                  [key]: nextList
                }));
                setTipAssignedQuestions((prev) => {
                  const copy = { ...prev };
                  delete copy[fullKey];
                  return copy;
                });
                if (tipSelectedSubtopicKey === fullKey) {
                  setTipSelectedSubtopicKey(null);
                }
                showToast('زیرموضوع حذف شد.', 'info');
              };

              const selectedTipQuestionIds = tipSelectedSubtopicKey
                ? tipAssignedQuestions[tipSelectedSubtopicKey] || []
                : [];
              const selectedTipQuestions = selectedTipQuestionIds
                .map((qid) => questions.find((q) => q.id === qid))
                .filter(Boolean);

              const pickerCandidates = questions.filter((q) => {
                if (!tipBankPickerSearch.trim()) return true;
                const term = tipBankPickerSearch.trim();
                return (
                  (q.text || '').includes(term) ||
                  (q.subject || '').includes(term) ||
                  (q.topic || '').includes(term)
                );
              });

              return (
                <div className="space-y-6 no-print">
                  <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {tipSelectedSubject && (
                        <button
                          type="button"
                          onClick={() => {
                            setTipSelectedSubject(null);
                            setTipSelectedSubtopicKey(null);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1 transition"
                        >
                          <ChevronLeft className="w-4 h-4 rotate-180" />
                          <span>بازگشت به دروس</span>
                        </button>
                      )}
                      <div>
                        <h2 className="text-base sm:text-lg font-extrabold text-emerald-900">
                          {tipSelectedSubject
                            ? `تیپ تست درس ${tipSelectedSubject} (${tipGrade} • ${tipMajor})`
                            : 'تیپ تست — انتخاب درس'}
                        </h2>
                        <p className="text-xs text-slate-500">
                          {tipSelectedSubject
                            ? 'فصل‌ها، گفتار/درس‌ها و زیرمجموعه‌ها را باز کنید؛ زیرمجموعه بسازید، حذف کنید و روی هر زیرمجموعه بزنید تا سوالاتش بیایند.'
                            : 'یک درس را انتخاب کنید تا فصل‌ها، گفتار/درس‌ها و زیرمجموعه‌های تیپ تست آن نمایش داده شوند.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={tipGrade}
                        onChange={(e) => {
                          setTipGrade(e.target.value);
                          setTipSelectedSubject(null);
                          setTipSelectedSubtopicKey(null);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800"
                      >
                        {GRADES_LIST.map((g) => (
                          <option key={g} value={g}>
                            پایه {g}
                          </option>
                        ))}
                      </select>

                      <select
                        value={tipMajor}
                        onChange={(e) => {
                          setTipMajor(e.target.value);
                          setTipSelectedSubject(null);
                          setTipSelectedSubtopicKey(null);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800"
                      >
                        {MAJORS_LIST.map((m) => (
                          <option key={m} value={m}>
                            رشته {m}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {!tipSelectedSubject ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                      {tpSubjects.map((subj) => {
                        const st = getSubjectAccentStyles(subj);
                        return (
                          <button
                            key={subj}
                            type="button"
                            onClick={() => {
                              setTipSelectedSubject(subj);
                              setTipSelectedSubtopicKey(null);
                            }}
                            className={`p-5 rounded-2xl bg-white border-2 ${st.border} hover:shadow-md transition flex flex-col items-start justify-between gap-4 text-right`}
                          >
                            <span className={`w-4 h-4 rounded-md ${st.dot}`} />
                            <span className="text-base font-extrabold text-slate-900">
                              {subj}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                        <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-2.5">
                          فصل‌ها، درس‌ها و زیرمجموعه‌های {tipSelectedSubject}
                        </h3>

                        {tipChapters.map((chapObj) => {
                          const isChapOpen = tipExpandedChapters[chapObj.topic] ?? true;
                          return (
                            <div
                              key={chapObj.topic}
                              className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3.5 space-y-2.5"
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setTipExpandedChapters((prev) => ({
                                    ...prev,
                                    [chapObj.topic]: !isChapOpen
                                  }))
                                }
                                className="w-full flex items-center justify-between text-right font-extrabold text-xs sm:text-sm text-slate-900"
                              >
                                <span>{chapObj.topic}</span>
                                {isChapOpen ? (
                                  <ChevronDown className="w-4 h-4 text-slate-500" />
                                ) : (
                                  <ChevronLeft className="w-4 h-4 text-slate-500" />
                                )}
                              </button>

                              {isChapOpen && (
                                <div className="space-y-3 pr-2 border-r-2 border-emerald-200">
                                  {(chapObj.subtopics || []).map((subName) => {
                                    const lessonKey = getLessonKeyForSub(
                                      chapObj.topic,
                                      subName
                                    );
                                    const tipList = getTipListForLesson(
                                      chapObj.topic,
                                      subName
                                    );
                                    const isAddingHere = tipAddingForKey === lessonKey;

                                    return (
                                      <div
                                        key={subName}
                                        className="bg-white rounded-xl border border-slate-200/80 p-3 space-y-2"
                                      >
                                        <div className="flex items-center justify-between gap-2">
                                          <span className="text-xs font-extrabold text-indigo-900">
                                            {subName}
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setTipAddingForKey(
                                                isAddingHere ? null : lessonKey
                                              );
                                              setTipNewSubtopicTitle('');
                                            }}
                                            className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[11px] font-bold flex items-center gap-1"
                                          >
                                            <Plus className="w-3 h-3" />
                                            <span>افزودن زیرمجموعه</span>
                                          </button>
                                        </div>

                                        {isAddingHere && (
                                          <div className="flex items-center gap-2">
                                            <input
                                              type="text"
                                              value={tipNewSubtopicTitle}
                                              onChange={(e) =>
                                                setTipNewSubtopicTitle(e.target.value)
                                              }
                                              placeholder="عنوان زیرمجموعه تیپ تست..."
                                              className="flex-1 px-2.5 py-1.5 text-xs bg-slate-50 border border-emerald-300 rounded-lg focus:outline-none"
                                            />
                                            <button
                                              type="button"
                                              onClick={() =>
                                                handleAddTipSubtopic(
                                                  chapObj.topic,
                                                  subName
                                                )
                                              }
                                              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                                            >
                                              ثبت
                                            </button>
                                          </div>
                                        )}

                                        <div className="space-y-1.5">
                                          {tipList.map((tipTitle) => {
                                            const fullSubKey = `${lessonKey}||${tipTitle}`;
                                            const isSelectedTip =
                                              tipSelectedSubtopicKey === fullSubKey;
                                            const qCount = (
                                              tipAssignedQuestions[fullSubKey] || []
                                            ).length;

                                            return (
                                              <div
                                                key={tipTitle}
                                                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs transition ${
                                                  isSelectedTip
                                                    ? 'bg-emerald-600 text-white border-emerald-700 font-extrabold'
                                                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-emerald-300 font-semibold'
                                                }`}
                                              >
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    setTipSelectedSubtopicKey(fullSubKey)
                                                  }
                                                  className="flex-1 text-right flex items-center justify-between gap-2"
                                                >
                                                  <span>• {tipTitle}</span>
                                                  <span
                                                    className={`text-[11px] px-2 py-0.5 rounded-full ${
                                                      isSelectedTip
                                                        ? 'bg-white/20 text-white'
                                                        : 'bg-white text-slate-700 border border-slate-200'
                                                    }`}
                                                  >
                                                    {qCount} سوال
                                                  </span>
                                                </button>

                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    handleRemoveTipSubtopic(
                                                      chapObj.topic,
                                                      subName,
                                                      tipTitle
                                                    )
                                                  }
                                                  className={`p-1 rounded-lg transition ${
                                                    isSelectedTip
                                                      ? 'hover:bg-white/20 text-white'
                                                      : 'hover:bg-rose-50 text-slate-400 hover:text-rose-600'
                                                  }`}
                                                  title="حذف زیرمجموعه"
                                                >
                                                  <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                              </div>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                          <div>
                            <h3 className="text-sm font-extrabold text-slate-900">
                              {tipSelectedSubtopicKey
                                ? `سوالات تیپ: ${tipSelectedSubtopicKey.split('||').pop()}`
                                : 'سوالات تیپ تست'}
                            </h3>
                            <p className="text-[11px] text-slate-500">
                              {tipSelectedSubtopicKey
                                ? 'می‌توانید از بانک سوال به این زیرمجموعه سوال اضافه کنید.'
                                : 'ابتدا یک زیرمجموعه را در ستون کناری کلیک کنید.'}
                            </p>
                          </div>

                          {tipSelectedSubtopicKey && (
                            <button
                              type="button"
                              onClick={() => setShowTipBankPickerModal(true)}
                              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-xs transition"
                            >
                              <Plus className="w-4 h-4" />
                              <span>افزودن از بانک سوال</span>
                            </button>
                          )}
                        </div>

                        {!tipSelectedSubtopicKey ? (
                          <div className="text-center py-10 text-xs text-slate-500">
                            روی هر زیرمجموعه کلیک کنید تا سوالات همان تیپ تست نمایش داده شوند.
                          </div>
                        ) : selectedTipQuestions.length === 0 ? (
                          <div className="text-center py-10 text-xs text-slate-500 space-y-2">
                            <p className="font-bold text-slate-700">
                              هنوز سوالی به این زیرمجموعه اضافه نشده است.
                            </p>
                            <p>از دکمه «افزودن از بانک سوال» سوال انتخاب کنید.</p>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            {selectedTipQuestions.map((q, qIdx) => (
                              <div
                                key={q.id}
                                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2"
                              >
                                <div className="flex items-center justify-between gap-2 text-xs">
                                  <span className="font-extrabold text-indigo-800">
                                    سوال #{qIdx + 1} • {q.subject}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setTipAssignedQuestions((prev) => ({
                                        ...prev,
                                        [tipSelectedSubtopicKey]: (
                                          prev[tipSelectedSubtopicKey] || []
                                        ).filter((id) => id !== q.id)
                                      }))
                                    }
                                    className="text-rose-600 hover:text-rose-800 text-xs font-bold"
                                  >
                                    حذف از تیپ
                                  </button>
                                </div>
                                <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                                  {q.text}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {showTipBankPickerModal && tipSelectedSubtopicKey && (
                    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
                      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col p-5 shadow-xl space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                          <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                            انتخاب سوال از بانک سوال برای تیپ تست
                          </h4>
                          <button
                            type="button"
                            onClick={() => setShowTipBankPickerModal(false)}
                            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>

                        <input
                          type="text"
                          value={tipBankPickerSearch}
                          onChange={(e) => setTipBankPickerSearch(e.target.value)}
                          placeholder="جستجو در سوالات بانک سوال..."
                          className="w-full px-3.5 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        />

                        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                          {pickerCandidates.map((q) => {
                            const alreadyInTip = (
                              tipAssignedQuestions[tipSelectedSubtopicKey] || []
                            ).includes(q.id);
                            return (
                              <div
                                key={q.id}
                                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3"
                              >
                                <div className="space-y-1">
                                  <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200">
                                    {q.subject} • {q.topic}
                                  </span>
                                  <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                                    {q.text}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setTipAssignedQuestions((prev) => {
                                      const cur = prev[tipSelectedSubtopicKey] || [];
                                      const next = alreadyInTip
                                        ? cur.filter((id) => id !== q.id)
                                        : [...cur, q.id];
                                      return {
                                        ...prev,
                                        [tipSelectedSubtopicKey]: next
                                      };
                                    });
                                  }}
                                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold shrink-0 transition ${
                                    alreadyInTip
                                      ? 'bg-emerald-600 text-white'
                                      : 'bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-300'
                                  }`}
                                >
                                  {alreadyInTip ? 'اضافه شد ✓' : 'افزودن'}
                                </button>
                              </div>
                            );
                          })}
                        </div>

                        <div className="flex justify-end pt-2 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => setShowTipBankPickerModal(false)}
                            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold"
                          >
                            بستن
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* ================= تب ۲ الف: ساخت آزمون (کارت‌های آزمون من) ================= */}
            {activeTab === 'build_exam_cards' && (
              <div className="space-y-6 no-print">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                      ساخت آزمون و مدیریت کارت‌های آزمون
                    </h2>
                    <p className="text-xs text-slate-500">
                      یک کارت آزمون بسازید یا روی هر کارت بزنید تا سوالات تستی، تشریحی یا ترکیبی را با اولویت تیک زدن انتخاب کنید.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={openNewExamModal}
                    className={`px-4 py-2.5 rounded-xl ${accentButtonClass} text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 shadow-xs transition`}
                  >
                    <Plus className="w-4 h-4" />
                    <span>ایجاد کارت آزمون جدید</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {savedExams.map((examItem) => {
                    const exSubjects =
                      Array.isArray(examItem.subjects) && examItem.subjects.length > 0
                        ? examItem.subjects
                        : examItem.subject
                        ? [examItem.subject]
                        : [];
                    return (
                      <div
                        key={examItem.id}
                        onClick={() => handleOpenExamQuestionPicker(examItem)}
                        className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-400 shadow-xs transition cursor-pointer flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-1.5">
                              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold">
                                {examItem.examType}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                                حالت: {examItem.questionFormat || 'تستی'}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-500">
                              {examItem.createdAt}
                            </span>
                          </div>

                          <h3 className="text-base font-extrabold text-slate-900">
                            {examItem.title}
                          </h3>

                          <p className="text-xs text-slate-600 font-medium">
                            پایه {examItem.grade} • رشته {examItem.major} • دروس:{' '}
                            {exSubjects.join('، ')}
                          </p>

                          <p className="text-xs text-slate-500 line-clamp-1">
                            مباحث: {examItem.topicsSummary || 'انتخاب نشده'}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                            {(examItem.questionIds || []).length} سوال انتخاب‌شده
                          </span>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={(e) => handleEditExamCard(e, examItem)}
                              className="p-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 transition"
                              title="ویرایش کارت آزمون"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => handleDeleteExamCard(e, examItem.id)}
                              className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 transition"
                              title="حذف کارت آزمون"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ================= تب ۲ ب: انتخاب سوالات کارت آزمون با اولویت تیک زدن ================= */}
            {activeTab === 'build_exam' && (() => {
              const currentExam =
                savedExams.find((ex) => ex.id === activeExamId) || savedExams[0] || null;
              const currentFormat = currentExam?.questionFormat || 'تستی';
              const examSubjects = currentExam
                ? Array.isArray(currentExam.subjects) && currentExam.subjects.length > 0
                  ? currentExam.subjects
                  : currentExam.subject
                  ? [currentExam.subject]
                  : []
                : [];

              const availablePickerChapters = currentExam
                ? examSubjects.flatMap((subj) =>
                    getChapterObjectsFor(currentExam.grade, currentExam.major, subj).map(
                      (ch) => ({ ...ch, subject: subj })
                    )
                  )
                : [];

              const candidateQuestions = questions.filter((q) => {
                const qType = q.questionType || 'تستی';
                if (currentFormat === 'تستی' && qType !== 'تستی') return false;
                if (currentFormat === 'تشریحی' && qType !== 'تشریحی') return false;

                if (
                  examPickerSubjectFilter !== 'همه سوالات' &&
                  q.subject !== examPickerSubjectFilter
                ) {
                  return false;
                }

                if (
                  examPickerDifficultyFilter !== 'همه' &&
                  q.difficulty !== examPickerDifficultyFilter
                ) {
                  return false;
                }

                if (examPickerSelectedTopics.length > 0) {
                  const matched = examPickerSelectedTopics.some((selKey) => {
                    if (selKey.includes('||')) {
                      const [chapName, subName] = selKey.split('||');
                      return q.topic === chapName && q.subtopic === subName;
                    }
                    return q.topic === selKey;
                  });
                  if (!matched) return false;
                }

                return true;
              });

              const toggleDraftQuestionPriority = (qid) => {
                setDraftExamQuestionIds((prev) =>
                  prev.includes(qid) ? prev.filter((id) => id !== qid) : [...prev, qid]
                );
              };

              return (
                <div className="space-y-6 no-print">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveTab('build_exam_cards')}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1 transition"
                        >
                          <ChevronLeft className="w-4 h-4 rotate-180" />
                          <span>بازگشت به کارت‌ها</span>
                        </button>
                        <div>
                          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                            {currentExam ? currentExam.title : 'انتخاب سوالات آزمون'}
                          </h2>
                          <p className="text-xs text-slate-500">
                            حالت آزمون: <strong className="text-indigo-700">{currentFormat}</strong> • ترتیب تیک زدن به‌عنوان اولویت شماره سوال ذخیره می‌شود.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {['تستی', 'تشریحی', 'تستی و تشریحی'].map((fmt) => (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() => {
                              if (!currentExam) return;
                              setSavedExams((prev) =>
                                prev.map((ex) =>
                                  ex.id === currentExam.id
                                    ? { ...ex, questionFormat: fmt }
                                    : ex
                                )
                              );
                            }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                              currentFormat === fmt
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {fmt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <select
                        value={examPickerSubjectFilter}
                        onChange={(e) => setExamPickerSubjectFilter(e.target.value)}
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                      >
                        <option value="همه سوالات">همه دروس</option>
                        {examSubjects.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>

                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setShowExamPickerTopicDropdown((prev) => !prev)}
                          className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 flex items-center justify-between"
                        >
                          <span className="truncate">
                            {examPickerSelectedTopics.length > 0
                              ? `${examPickerSelectedTopics.length} فصل/زیرموضوع انتخاب‌شده`
                              : 'فیلتر فصل و زیرموضوع'}
                          </span>
                          <ChevronDown className="w-4 h-4 text-slate-500" />
                        </button>

                        {showExamPickerTopicDropdown && (
                          <div className="absolute right-0 left-0 mt-1.5 z-30 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 max-h-64 overflow-y-auto space-y-2">
                            {availablePickerChapters.map((chapObj) => {
                              const isChapChecked = examPickerSelectedTopics.includes(
                                chapObj.topic
                              );
                              return (
                                <div
                                  key={`${chapObj.subject}-${chapObj.topic}`}
                                  className="p-2 rounded-xl bg-slate-50 border border-slate-100 space-y-1"
                                >
                                  <label className="flex items-center gap-2 text-xs font-extrabold text-slate-800 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={isChapChecked}
                                      onChange={() =>
                                        setExamPickerSelectedTopics((prev) =>
                                          toggleHierarchicalSelection(prev, chapObj)
                                        )
                                      }
                                      className="w-4 h-4 text-indigo-600 rounded"
                                    />
                                    <span>
                                      [{chapObj.subject}] {chapObj.topic}
                                    </span>
                                  </label>
                                  {(chapObj.subtopics || []).map((sub) => {
                                    const subKey = `${chapObj.topic}||${sub}`;
                                    return (
                                      <label
                                        key={subKey}
                                        className="flex items-center gap-2 text-xs text-slate-700 pr-5 cursor-pointer"
                                      >
                                        <input
                                          type="checkbox"
                                          checked={examPickerSelectedTopics.includes(
                                            subKey
                                          )}
                                          onChange={() =>
                                            setExamPickerSelectedTopics((prev) =>
                                              toggleHierarchicalSelection(
                                                prev,
                                                chapObj,
                                                sub
                                              )
                                            )
                                          }
                                          className="w-3.5 h-3.5 text-indigo-600 rounded"
                                        />
                                        <span>{sub}</span>
                                      </label>
                                    );
                                  })}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <select
                        value={examPickerDifficultyFilter}
                        onChange={(e) => setExamPickerDifficultyFilter(e.target.value)}
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                      >
                        <option value="همه">همه سطوح سختی</option>
                        <option value="آسان">آسان</option>
                        <option value="متوسط">متوسط</option>
                        <option value="سخت">سخت</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {candidateQuestions.map((q) => {
                      const priorityIndex = draftExamQuestionIds.indexOf(q.id);
                      const isPicked = priorityIndex !== -1;
                      const isDescriptive = (q.questionType || 'تستی') === 'تشریحی';

                      return (
                        <div
                          key={q.id}
                          onClick={() => toggleDraftQuestionPriority(q.id)}
                          className={`bg-white p-5 rounded-2xl border transition cursor-pointer space-y-2.5 ${
                            isPicked
                              ? 'border-indigo-500 ring-2 ring-indigo-500/15'
                              : 'border-slate-200 hover:border-indigo-300'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`px-3 py-1 rounded-xl font-extrabold flex items-center gap-1.5 ${
                                  isPicked
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {isPicked ? (
                                  <CheckSquare className="w-3.5 h-3.5" />
                                ) : (
                                  <Square className="w-3.5 h-3.5" />
                                )}
                                <span>
                                  {isPicked
                                    ? `اولویت سوال ${priorityIndex + 1}`
                                    : 'انتخاب سوال'}
                                </span>
                              </span>

                              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold">
                                {q.subject}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                                {q.questionType || 'تستی'}
                              </span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full border font-bold ${getDifficultyBadge(
                                  q.difficulty
                                )}`}
                              >
                                {q.difficulty}
                              </span>
                            </div>
                          </div>

                          <p className="text-sm font-bold text-slate-900 leading-relaxed">
                            {q.text}
                          </p>

                          {!isDescriptive && Array.isArray(q.options) && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pr-2 text-xs sm:text-sm text-slate-700">
                              {q.options.map((opt, oIdx) => (
                                <div
                                  key={oIdx}
                                  className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80"
                                >
                                  {oIdx + 1}) {opt}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="sticky bottom-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-indigo-200 shadow-lg flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs sm:text-sm font-extrabold text-slate-800">
                      تعداد سوالات انتخاب‌شده به ترتیب اولویت:{' '}
                      <span className="text-indigo-700">
                        {draftExamQuestionIds.length} سوال
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveExamQuestions}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition"
                    >
                      ذخیره سوالات آزمون
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* ================= تب ۳: استخراج سوالات از فایل PDF یا تصویر با هوش مصنوعی ================= */}
            {activeTab === 'pdf' && (
              <div className="space-y-6 no-print">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                  <div className="space-y-1 border-b border-slate-100 pb-3">
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                      استخراج هوشمند سوال و تطبیق پاسخنامه از PDF یا تصویر با AI
                    </h2>
                    <p className="text-xs text-slate-500">
                      فایل را بارگذاری کنید تا پس از تکمیل نوار آپلود، هوش مصنوعی سوالات و پاسخنامه تشریحی آن‌ها را حتی در صفحات انتهایی فایل تطبیق و استخراج کند.
                    </p>
                  </div>

                  <form onSubmit={handleExtractFromPDF} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          پایه
                        </label>
                        <select
                          value={pdfGrade}
                          onChange={(e) => {
                            const nextG = e.target.value;
                            const subjs = getSubjectsFor(nextG, pdfMajor);
                            const nextS = subjs.includes(pdfSubject) ? pdfSubject : subjs[0];
                            const tops = getTopicsFor(nextG, pdfMajor, nextS);
                            setPdfGrade(nextG);
                            setPdfSubject(nextS);
                            setPdfTopic(tops[0] || '');
                            setPdfSubtopic('');
                          }}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          {GRADES_LIST.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          رشته
                        </label>
                        <select
                          value={pdfMajor}
                          onChange={(e) => {
                            const nextM = e.target.value;
                            const subjs = getSubjectsFor(pdfGrade, nextM);
                            const nextS = subjs.includes(pdfSubject) ? pdfSubject : subjs[0];
                            const tops = getTopicsFor(pdfGrade, nextM, nextS);
                            setPdfMajor(nextM);
                            setPdfSubject(nextS);
                            setPdfTopic(tops[0] || '');
                            setPdfSubtopic('');
                          }}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          {MAJORS_LIST.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          حالت تشخیص درس
                        </label>
                        <select
                          value={pdfSubjectMode}
                          onChange={(e) => setPdfSubjectMode(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          <option value="تک‌درس">تک‌درس</option>
                          <option value="چنددرس">چنددرس</option>
                          <option value="تشخیص خودکار">تشخیص خودکار</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          منبع / آزمون پیش‌فرض
                        </label>
                        <select
                          value={pdfDefaultSource}
                          onChange={(e) => setPdfDefaultSource(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          {QUESTION_BANK_SOURCES.filter(
                            (s) => s !== 'همه منابع (قاطی)'
                          ).map((src) => (
                            <option key={src} value={src}>
                              {src}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {pdfSubjectMode === 'تک‌درس' && (
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            درس
                          </label>
                          <select
                            value={pdfSubject}
                            onChange={(e) => {
                              const nextS = e.target.value;
                              const tops = getTopicsFor(pdfGrade, pdfMajor, nextS);
                              setPdfSubject(nextS);
                              setPdfTopic(tops[0] || '');
                              setPdfSubtopic('');
                            }}
                            className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                          >
                            {getSubjectsFor(pdfGrade, pdfMajor).map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          فصل پیش‌فرض
                        </label>
                        <select
                          value={pdfTopic}
                          onChange={(e) => {
                            setPdfTopic(e.target.value);
                            setPdfSubtopic('');
                          }}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          {getTopicsFor(pdfGrade, pdfMajor, pdfSubject).map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          حالت تشخیص منبع
                        </label>
                        <select
                          value={pdfSourceMode}
                          onChange={(e) => setPdfSourceMode(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          <option value="تشخیص خودکار از متن سوال (با منبع پیش‌فرض)">
                            تشخیص خودکار از متن سوال (با منبع پیش‌فرض)
                          </option>
                          <option value="یک منبع ثابت برای کل فایل">
                            یک منبع ثابت برای کل فایل
                          </option>
                        </select>
                      </div>
                    </div>

                    {pdfSubjectMode === 'چنددرس' && (
                      <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
                        {getSubjectsFor(pdfGrade, pdfMajor).map((subj) => {
                          const active = pdfSelectedSubjects.includes(subj);
                          return (
                            <button
                              key={subj}
                              type="button"
                              onClick={() =>
                                setPdfSelectedSubjects((prev) =>
                                  prev.includes(subj)
                                    ? prev.filter((item) => item !== subj)
                                    : [...prev, subj]
                                )
                              }
                              className={`px-3 py-1 rounded-xl text-xs font-bold border transition ${
                                active
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : 'bg-white text-slate-700 border-slate-200'
                              }`}
                            >
                              {subj}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,image/*"
                        onChange={handleSelectPdfFile}
                        className="text-xs text-slate-700 file:ml-3 file:px-4 file:py-2 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                      />

                      <button
                        type="submit"
                        disabled={
                          isExtractingPDF ||
                          isUploadingPdfFile ||
                          !pdfFile ||
                          pdfFileUploadProgress < 100
                        }
                        className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold transition"
                      >
                        {isUploadingPdfFile
                          ? `در حال آپلود (${pdfFileUploadProgress}٪)...`
                          : isExtractingPDF
                          ? 'در حال استخراج با AI...'
                          : 'استخراج سوالات با AI'}
                      </button>
                    </div>

                    {pdfFile && (
                      <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-slate-800 truncate">{pdfFile.name}</span>
                          <span className="text-indigo-700 font-extrabold">
                            {pdfFileUploadProgress === 100
                              ? 'آپلود کامل شد (۱۰۰٪)'
                              : `در حال آپلود: ${pdfFileUploadProgress}٪`}
                          </span>
                        </div>
                        <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-slate-200">
                          <div
                            className={`h-full transition-all duration-200 rounded-full ${
                              pdfFileUploadProgress === 100
                                ? 'bg-emerald-500'
                                : 'bg-gradient-to-l from-indigo-600 to-violet-600'
                            }`}
                            style={{ width: `${pdfFileUploadProgress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </form>

                  {extractedPreview.length > 0 && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-extrabold text-slate-900">
                          پیش‌نمایش سوالات استخراج‌شده ({extractedPreview.length} سوال)
                        </h3>
                        <button
                          type="button"
                          onClick={handleConfirmExtractedToBank}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold transition"
                        >
                          تایید و افزودن به بانک سوال
                        </button>
                      </div>

                      {extractedPreview.map((item, idx) => (
                        <div
                          key={item.id}
                          className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <label className="flex items-center gap-2 font-bold text-slate-900 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={item.checked}
                                onChange={() =>
                                  setExtractedPreview((prev) =>
                                    prev.map((row) =>
                                      row.id === item.id
                                        ? { ...row, checked: !row.checked }
                                        : row
                                    )
                                  )
                                }
                                className="w-4 h-4 text-indigo-600 rounded"
                              />
                              <span>سوال #{idx + 1}</span>
                            </label>

                            <div className="flex items-center gap-2">
                              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold">
                                {item.subject}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200 font-bold">
                                {item.source}
                              </span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full border font-bold ${getDifficultyBadge(
                                  item.difficulty
                                )}`}
                              >
                                {item.difficulty}
                              </span>
                            </div>
                          </div>

                          <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                            {item.text}
                          </p>

                          {Array.isArray(item.options) && item.options.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pr-2 text-xs text-slate-800">
                              {item.options.map((opt, oIdx) => (
                                <div
                                  key={oIdx}
                                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200"
                                >
                                  {oIdx + 1}) {opt}
                                </div>
                              ))}
                            </div>
                          )}

                          {item.explanation && (
                            <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-slate-800 leading-relaxed">
                              <span className="font-extrabold text-emerald-900">
                                پاسخنامه تطبیق‌داده‌شده:{' '}
                              </span>
                              {item.explanation}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    تاریخچه فایل‌های آپلودشده و تاریخ آزمون
                  </h3>
                  <div className="space-y-2.5">
                    {pdfUploadHistory.map((hItem) => (
                      <div
                        key={hItem.id}
                        className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3 text-xs"
                      >
                        <div className="space-y-0.5">
                          <div className="font-extrabold text-slate-900">
                            {hItem.fileName}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            آپلود: {hItem.uploadedAt} • منبع: {hItem.source} •{' '}
                            {hItem.extractedCount} سوال
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <label className="text-xs font-bold text-slate-700">
                            تاریخ آزمون:
                          </label>
                          <input
                            type="text"
                            value={hItem.examDate || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setPdfUploadHistory((prev) =>
                                prev.map((row) =>
                                  row.id === hItem.id ? { ...row, examDate: val } : row
                                )
                              );
                            }}
                            placeholder="تاریخ آزمون را بنویسید..."
                            className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ================= تب استخراج سوال ================= */}
            {activeTab === 'standalone_pdf' && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 no-print">
                <div className="space-y-1 border-b border-slate-100 pb-3">
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    استخراج سوال
                  </h2>
                  <p className="text-xs text-slate-500">
                    یک فایل PDF بارگذاری کنید؛ پس از تکمیل نوار پیشرفت آپلود، دکمه «استخراج سوالات» را بزنید تا سوالات استخراج شوند، سوالات دلخواه را انتخاب کنید و به بانک سوال اضافه نمایید.
                  </p>
                </div>

                <form onSubmit={handleExtractStandaloneQuestions} className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      ref={standalonePdfInputRef}
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handleSelectStandalonePdf}
                      className="text-xs text-slate-700 file:ml-3 file:px-4 file:py-2 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />

                    <button
                      type="submit"
                      disabled={
                        isExtractingStandalone ||
                        isStandaloneUploading ||
                        !standalonePdfFile ||
                        standaloneUploadProgress < 100
                      }
                      className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs sm:text-sm font-bold transition"
                    >
                      {isStandaloneUploading
                        ? `در حال آپلود (${standaloneUploadProgress}٪)...`
                        : isExtractingStandalone
                        ? 'در حال استخراج سوالات...'
                        : 'استخراج سوالات'}
                    </button>
                  </div>

                  {standalonePdfFile && (
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                        <span className="text-slate-800 truncate max-w-md">
                          {standalonePdfFile.name}
                        </span>
                        <span
                          className={
                            standaloneUploadProgress === 100
                              ? 'text-emerald-700 font-extrabold'
                              : 'text-indigo-700 font-extrabold'
                          }
                        >
                          {standaloneUploadProgress === 100
                            ? 'آپلود کامل شد (۱۰۰٪)'
                            : `در حال آپلود: ${standaloneUploadProgress}٪`}
                        </span>
                      </div>
                      <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-slate-200">
                        <div
                          className={`h-full transition-all duration-200 rounded-full ${
                            standaloneUploadProgress === 100
                              ? 'bg-emerald-500'
                              : 'bg-gradient-to-l from-indigo-600 to-violet-600'
                          }`}
                          style={{ width: `${standaloneUploadProgress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </form>

                {standaloneQuestions.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="text-sm font-extrabold text-slate-800">
                        سوالات استخراج‌شده ({standaloneQuestions.length} سوال)
                      </div>

                      {selectedStandaloneIds.length > 1 && (
                        <button
                          type="button"
                          onClick={handleAddSelectedStandaloneQuestions}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition"
                        >
                          افزودن سوال‌ها ({selectedStandaloneIds.length})
                        </button>
                      )}
                    </div>

                    {standaloneQuestions.map((item, idx) => {
                      const isAlreadyAdded = addedStandaloneIds.includes(item.id);
                      const isChecked = selectedStandaloneIds.includes(item.id);
                      const isDesc = item.questionType === 'تشریحی';

                      return (
                        <div
                          key={item.id}
                          className={`p-4 rounded-2xl border transition space-y-2.5 ${
                            isChecked
                              ? 'border-indigo-400 bg-indigo-50/30 ring-2 ring-indigo-500/10'
                              : 'border-slate-200 bg-slate-50/70'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <button
                                type="button"
                                onClick={() => toggleSelectStandaloneQuestion(item.id)}
                                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-bold transition ${
                                  isChecked
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-indigo-50 hover:text-indigo-700'
                                }`}
                              >
                                {isChecked ? (
                                  <CheckSquare className="w-3.5 h-3.5" />
                                ) : (
                                  <Square className="w-3.5 h-3.5" />
                                )}
                                <span>سوال {idx + 1}</span>
                              </button>
                              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold">
                                نوع: {item.questionType}
                              </span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full font-bold border ${getDifficultyBadge(
                                  item.difficulty
                                )}`}
                              >
                                سطح: {item.difficulty}
                              </span>
                            </div>

                            <button
                              type="button"
                              disabled={isAlreadyAdded}
                              onClick={() => handleAddStandaloneQuestionToBank(item)}
                              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
                                isAlreadyAdded
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-default'
                                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                              }`}
                            >
                              {isAlreadyAdded
                                ? 'به بانک سوال اضافه شد ✓'
                                : 'افزودن به بانک سوال'}
                            </button>
                          </div>

                          <p className="text-sm font-bold text-slate-900 leading-relaxed">
                            {item.text}
                          </p>

                          {!isDesc && Array.isArray(item.options) && item.options.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pr-2 text-xs sm:text-sm text-slate-800">
                              {item.options.map((opt, oIdx) => (
                                <div
                                  key={oIdx}
                                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200"
                                >
                                  {oIdx + 1}) {opt}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ================= تب طراحی آزمون با هوش مصنوعی ================= */}
            {activeTab === 'ai' && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 no-print">
                <div className="space-y-1 border-b border-slate-100 pb-3">
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    طراحی آزمون با هوش مصنوعی (AI)
                  </h2>
                  <p className="text-xs text-slate-500">
                    پایه، رشته، درس و فصل‌ها/زیرموضوع‌های مورد نظر را انتخاب کنید تا سوالات استاندارد همراه با پاسخنامه ساخته شوند.
                  </p>
                </div>

                <form onSubmit={handleGenerateAIExam} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        پایه
                      </label>
                      <select
                        value={aiGrade}
                        onChange={(e) => {
                          const nextG = e.target.value;
                          const subjs = getSubjectsFor(nextG, aiMajor);
                          const nextS = subjs.includes(aiSubject) ? aiSubject : subjs[0];
                          const tops = getTopicsFor(nextG, aiMajor, nextS);
                          setAiGrade(nextG);
                          setAiSubject(nextS);
                          setAiSelectedTopics(tops[0] ? [tops[0]] : []);
                        }}
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                      >
                        {GRADES_LIST.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        رشته
                      </label>
                      <select
                        value={aiMajor}
                        onChange={(e) => {
                          const nextM = e.target.value;
                          const subjs = getSubjectsFor(aiGrade, nextM);
                          const nextS = subjs.includes(aiSubject) ? aiSubject : subjs[0];
                          const tops = getTopicsFor(aiGrade, nextM, nextS);
                          setAiMajor(nextM);
                          setAiSubject(nextS);
                          setAiSelectedTopics(tops[0] ? [tops[0]] : []);
                        }}
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                      >
                        {MAJORS_LIST.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        درس
                      </label>
                      <select
                        value={aiSubject}
                        onChange={(e) => {
                          const nextS = e.target.value;
                          const tops = getTopicsFor(aiGrade, aiMajor, nextS);
                          setAiSubject(nextS);
                          setAiSelectedTopics(tops[0] ? [tops[0]] : []);
                        }}
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                      >
                        {getSubjectsFor(aiGrade, aiMajor).map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700">
                      انتخاب فصل‌ها و زیرموضوع‌ها ({aiSelectedTopics.length} مورد انتخاب‌شده)
                    </label>
                    <div className="border border-slate-200 rounded-2xl p-3 bg-slate-50/70 max-h-60 overflow-y-auto space-y-2">
                      {getChapterObjectsFor(aiGrade, aiMajor, aiSubject).map((chapObj) => {
                        const isChapChecked = aiSelectedTopics.includes(chapObj.topic);
                        const isExpanded = expandedAiChapters[chapObj.topic] ?? true;
                        return (
                          <div
                            key={chapObj.topic}
                            className="bg-white border border-slate-200/80 rounded-xl p-2.5 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 cursor-pointer flex-1">
                                <input
                                  type="checkbox"
                                  checked={isChapChecked}
                                  onChange={() =>
                                    setAiSelectedTopics((prev) =>
                                      toggleHierarchicalSelection(prev, chapObj)
                                    )
                                  }
                                  className="w-4 h-4 text-indigo-600 rounded"
                                />
                                <span>{chapObj.topic}</span>
                              </label>
                              {chapObj.subtopics?.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedAiChapters((prev) => ({
                                      ...prev,
                                      [chapObj.topic]: !isExpanded
                                    }))
                                  }
                                  className="p-1 text-slate-400 hover:text-indigo-600"
                                >
                                  {isExpanded ? (
                                    <ChevronDown className="w-4 h-4" />
                                  ) : (
                                    <ChevronLeft className="w-4 h-4" />
                                  )}
                                </button>
                              )}
                            </div>

                            {isExpanded && chapObj.subtopics?.length > 0 && (
                              <div className="pr-5 space-y-1 border-r border-slate-200 mr-1.5">
                                {chapObj.subtopics.map((sub) => {
                                  const subKey = `${chapObj.topic}||${sub}`;
                                  return (
                                    <label
                                      key={sub}
                                      className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer"
                                    >
                                      <input
                                        type="checkbox"
                                        checked={aiSelectedTopics.includes(subKey)}
                                        onChange={() =>
                                          setAiSelectedTopics((prev) =>
                                            toggleHierarchicalSelection(prev, chapObj, sub)
                                          )
                                        }
                                        className="w-3.5 h-3.5 text-indigo-600 rounded"
                                      />
                                      <span>{sub}</span>
                                    </label>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        سطح دشواری
                      </label>
                      <select
                        value={aiDifficulty}
                        onChange={(e) => setAiDifficulty(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                      >
                        <option value="ترکیبی (آسان، متوسط، سخت)">
                          ترکیبی (آسان، متوسط، سخت)
                        </option>
                        <option value="آسان">آسان</option>
                        <option value="متوسط">متوسط</option>
                        <option value="سخت">سخت</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        تعداد سوالات
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={aiCount}
                        onChange={(e) => setAiCount(Number(e.target.value) || 3)}
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      توضیحات یا نکات تکمیلی (اختیاری)
                    </label>
                    <input
                      type="text"
                      value={aiNotes}
                      onChange={(e) => setAiNotes(e.target.value)}
                      placeholder="مثلاً: تأکید بر سوالات ترکیبی و مفهومی..."
                      className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isGeneratingAI}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 disabled:opacity-60 text-white text-sm font-bold shadow-sm transition"
                  >
                    {isGeneratingAI ? 'در حال طراحی آزمون...' : 'طراحی آزمون با هوش مصنوعی'}
                  </button>
                </form>
              </div>
            )}

            {/* مودال افزودن دستی سوال */}
            {showAddQuestionModal && (
              <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 no-print">
                <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="font-bold text-slate-900 text-base">
                      افزودن دستی سوال به بانک تست
                    </h3>
                    <button
                      onClick={() => setShowAddQuestionModal(false)}
                      className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleAddManualQuestion} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          نوع سوال
                        </label>
                        <select
                          value={newQ.questionType}
                          onChange={(e) =>
                            setNewQ({ ...newQ, questionType: e.target.value })
                          }
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          <option value="تستی">تستی</option>
                          <option value="تشریحی">تشریحی</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          منبع سوال
                        </label>
                        <select
                          value={newQ.source}
                          onChange={(e) => setNewQ({ ...newQ, source: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          {QUESTION_BANK_SOURCES.filter(
                            (s) => s !== 'همه منابع (قاطی)'
                          ).map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          پایه
                        </label>
                        <select
                          value={newQ.grade}
                          onChange={(e) => {
                            const nextG = e.target.value;
                            const subjs = getSubjectsFor(nextG, newQ.major);
                            const nextS = subjs.includes(newQ.subject) ? newQ.subject : subjs[0];
                            const tops = getTopicsFor(nextG, newQ.major, nextS);
                            const nextT = tops[0] || '';
                            const subs = getSubtopicsFor(nextG, newQ.major, nextS, nextT);
                            setNewQ({
                              ...newQ,
                              grade: nextG,
                              subject: nextS,
                              topic: nextT,
                              subtopic: subs[0] || ''
                            });
                          }}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          {GRADES_LIST.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          رشته
                        </label>
                        <select
                          value={newQ.major}
                          onChange={(e) => {
                            const nextM = e.target.value;
                            const subjs = getSubjectsFor(newQ.grade, nextM);
                            const nextS = subjs.includes(newQ.subject) ? newQ.subject : subjs[0];
                            const tops = getTopicsFor(newQ.grade, nextM, nextS);
                            const nextT = tops[0] || '';
                            const subs = getSubtopicsFor(newQ.grade, nextM, nextS, nextT);
                            setNewQ({
                              ...newQ,
                              major: nextM,
                              subject: nextS,
                              topic: nextT,
                              subtopic: subs[0] || ''
                            });
                          }}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          {MAJORS_LIST.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          درس
                        </label>
                        <select
                          value={newQ.subject}
                          onChange={(e) => {
                            const nextS = e.target.value;
                            const tops = getTopicsFor(newQ.grade, newQ.major, nextS);
                            const nextT = tops[0] || '';
                            const subs = getSubtopicsFor(newQ.grade, newQ.major, nextS, nextT);
                            setNewQ({
                              ...newQ,
                              subject: nextS,
                              topic: nextT,
                              subtopic: subs[0] || ''
                            });
                          }}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          {getSubjectsFor(newQ.grade, newQ.major).map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          فصل / مبحث
                        </label>
                        <select
                          value={newQ.topic}
                          onChange={(e) => {
                            const nextT = e.target.value;
                            const subs = getSubtopicsFor(
                              newQ.grade,
                              newQ.major,
                              newQ.subject,
                              nextT
                            );
                            setNewQ({
                              ...newQ,
                              topic: nextT,
                              subtopic: subs[0] || ''
                            });
                          }}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          {getTopicsFor(newQ.grade, newQ.major, newQ.subject).map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          سطح سختی
                        </label>
                        <select
                          value={newQ.difficulty}
                          onChange={(e) => setNewQ({ ...newQ, difficulty: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          <option value="آسان">آسان</option>
                          <option value="متوسط">متوسط</option>
                          <option value="سخت">سخت</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        صورت سوال
                      </label>
                      <textarea
                        rows={3}
                        value={newQ.text}
                        onChange={(e) => setNewQ({ ...newQ, text: e.target.value })}
                        placeholder="متن کامل سوال را وارد کنید..."
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        required
                      />
                    </div>

                    {newQ.questionType === 'تستی' && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={newQ.opt0}
                            onChange={(e) => setNewQ({ ...newQ, opt0: e.target.value })}
                            placeholder="گزینه ۱"
                            className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                          />
                          <input
                            type="text"
                            value={newQ.opt1}
                            onChange={(e) => setNewQ({ ...newQ, opt1: e.target.value })}
                            placeholder="گزینه ۲"
                            className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                          />
                          <input
                            type="text"
                            value={newQ.opt2}
                            onChange={(e) => setNewQ({ ...newQ, opt2: e.target.value })}
                            placeholder="گزینه ۳"
                            className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                          />
                          <input
                            type="text"
                            value={newQ.opt3}
                            onChange={(e) => setNewQ({ ...newQ, opt3: e.target.value })}
                            placeholder="گزینه ۴"
                            className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            گزینه صحیح
                          </label>
                          <select
                            value={newQ.correctOption}
                            onChange={(e) =>
                              setNewQ({ ...newQ, correctOption: Number(e.target.value) })
                            }
                            className="w-full sm:w-48 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                          >
                            <option value={0}>گزینه ۱</option>
                            <option value={1}>گزینه ۲</option>
                            <option value={2}>گزینه ۳</option>
                            <option value={3}>گزینه ۴</option>
                          </select>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        پاسخ تشریحی
                      </label>
                      <textarea
                        rows={2}
                        value={newQ.explanation}
                        onChange={(e) => setNewQ({ ...newQ, explanation: e.target.value })}
                        placeholder="توضیح پاسخ تشریحی..."
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAddQuestionModal(false)}
                        className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-xl"
                      >
                        انصراف
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl"
                      >
                        ثبت سوال
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* ================= تب ۴: مدیریت پایه‌ها، دروس و مباحث ================= */}
            {activeTab === 'topics' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 no-print">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm h-fit space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-base border-b border-slate-100 pb-3">
                    <FolderPlus className="w-5 h-5 text-indigo-600" />
                    <span>افزودن فصل و زیرموضوع جدید</span>
                  </div>

                  <form onSubmit={handleAddTopic} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        پایه تحصیلی
                      </label>
                      <select
                        value={newTopicGrade}
                        onChange={(e) => {
                          const nextG = e.target.value;
                          const subjs = getSubjectsFor(nextG, newTopicMajor);
                          setNewTopicGrade(nextG);
                          setNewTopicSubject(
                            subjs.includes(newTopicSubject) ? newTopicSubject : subjs[0]
                          );
                        }}
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                      >
                        {GRADES_LIST.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        رشته تحصیلی
                      </label>
                      <select
                        value={newTopicMajor}
                        onChange={(e) => {
                          const nextM = e.target.value;
                          const subjs = getSubjectsFor(newTopicGrade, nextM);
                          setNewTopicMajor(nextM);
                          setNewTopicSubject(
                            subjs.includes(newTopicSubject) ? newTopicSubject : subjs[0]
                          );
                        }}
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                      >
                        {MAJORS_LIST.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        نام درس
                      </label>
                      <select
                        value={newTopicSubject}
                        onChange={(e) => setNewTopicSubject(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                      >
                        {getSubjectsFor(newTopicGrade, newTopicMajor).map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        نام فصل جدید
                      </label>
                      <input
                        type="text"
                        value={newTopicName}
                        onChange={(e) => setNewTopicName(e.target.value)}
                        placeholder="مثلاً: فصل ۸: جمع‌بندی"
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        اولین زیرموضوع / گفتار (اختیاری)
                      </label>
                      <input
                        type="text"
                        value={newSubtopicInitial}
                        onChange={(e) => setNewSubtopicInitial(e.target.value)}
                        placeholder="مثلاً: گفتار ۱: مفاهیم پایه"
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition"
                    >
                      افزودن به ساختار مباحث
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <h2 className="font-bold text-slate-900 text-base">
                      ساختار درختی فصل‌ها و زیرموضوع‌ها
                    </h2>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={manageGradeFilter}
                        onChange={(e) => {
                          const nextG = e.target.value;
                          const subjs = getSubjectsFor(nextG, manageMajorFilter);
                          setManageGradeFilter(nextG);
                          setManageSubjectFilter(
                            subjs.includes(manageSubjectFilter)
                              ? manageSubjectFilter
                              : subjs[0]
                          );
                        }}
                        className="px-2.5 py-1.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-lg"
                      >
                        {GRADES_LIST.map((g) => (
                          <option key={g} value={g}>
                            پایه {g}
                          </option>
                        ))}
                      </select>

                      <select
                        value={manageMajorFilter}
                        onChange={(e) => {
                          const nextM = e.target.value;
                          const subjs = getSubjectsFor(manageGradeFilter, nextM);
                          setManageMajorFilter(nextM);
                          setManageSubjectFilter(
                            subjs.includes(manageSubjectFilter)
                              ? manageSubjectFilter
                              : subjs[0]
                          );
                        }}
                        className="px-2.5 py-1.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-lg"
                      >
                        {MAJORS_LIST.map((m) => (
                          <option key={m} value={m}>
                            رشته {m}
                          </option>
                        ))}
                      </select>

                      <select
                        value={manageSubjectFilter}
                        onChange={(e) => setManageSubjectFilter(e.target.value)}
                        className="px-2.5 py-1.5 text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 rounded-lg"
                      >
                        {getSubjectsFor(manageGradeFilter, manageMajorFilter).map((s) => (
                          <option key={s} value={s}>
                            درس {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {(() => {
                    const visibleTopics = topics.filter(
                      (t) =>
                        t.grade === manageGradeFilter &&
                        t.major === manageMajorFilter &&
                        t.subject === manageSubjectFilter
                    );
                    return visibleTopics.length === 0 ? (
                      <p className="text-sm text-slate-400 text-center py-8">
                        مبحثی برای این انتخاب ثبت نشده است.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {visibleTopics.map((t) => {
                          const countInBank = questions.filter(
                            (q) =>
                              q.grade === t.grade &&
                              q.major === t.major &&
                              q.subject === t.subject &&
                              q.topic === t.topic
                          ).length;
                          const isExpanded = expandedManageChapters[t.id] ?? true;

                          return (
                            <div
                              key={t.id}
                              className="rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-indigo-200 transition p-4 space-y-3"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2 text-sm">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setExpandedManageChapters((prev) => ({
                                        ...prev,
                                        [t.id]: !isExpanded
                                      }))
                                    }
                                    className="p-1 rounded-lg hover:bg-slate-200 text-slate-600"
                                  >
                                    {isExpanded ? (
                                      <ChevronDown className="w-4 h-4" />
                                    ) : (
                                      <ChevronLeft className="w-4 h-4" />
                                    )}
                                  </button>
                                  <span className="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800 font-bold text-xs">
                                    {t.grade} • {t.major} • {t.subject}
                                  </span>
                                  <span className="text-slate-900 font-extrabold">
                                    {t.topic}
                                  </span>
                                </div>

                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setAddingSubtopicToId(
                                        addingSubtopicToId === t.id ? null : t.id
                                      );
                                      setNewSubtopicText('');
                                    }}
                                    className="text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>زیرموضوع</span>
                                  </button>
                                  <button
                                    onClick={() => {
                                      setFilterGrade(t.grade);
                                      setFilterMajor(t.major);
                                      setFilterSubject(t.subject);
                                      setFilterSelectedTopics([t.topic]);
                                      setActiveTab('bank');
                                    }}
                                    className="text-xs bg-white border border-slate-200 hover:border-indigo-400 px-2.5 py-1 rounded-lg text-slate-600 font-medium"
                                  >
                                    {countInBank} تست
                                  </button>
                                  <button
                                    onClick={() => handleDeleteTopic(t.id)}
                                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                                    title="حذف فصل"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              {addingSubtopicToId === t.id && (
                                <div className="flex items-center gap-2 pr-6">
                                  <input
                                    type="text"
                                    value={newSubtopicText}
                                    onChange={(e) => setNewSubtopicText(e.target.value)}
                                    placeholder="نام زیرموضوع یا گفتار جدید..."
                                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-indigo-300 rounded-xl focus:outline-none"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleAddSubtopicToChapter(t.id)}
                                    className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-xl"
                                  >
                                    ثبت
                                  </button>
                                </div>
                              )}

                              {isExpanded && (t.subtopics || []).length > 0 && (
                                <div className="pr-7 space-y-1.5 border-r-2 border-indigo-200 mr-2">
                                  {t.subtopics.map((sub) => (
                                    <div
                                      key={sub}
                                      className="flex items-center justify-between bg-white px-3 py-1.5 rounded-xl border border-slate-200/70 text-xs"
                                    >
                                      <span className="text-slate-700 font-medium">
                                        • {sub}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteSubtopic(t.id, sub)}
                                        className="text-slate-400 hover:text-rose-600 p-1"
                                        title="حذف زیرموضوع"
                                      >
                                        <X className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}

            {/* ================= تب ۵: خروجی Word و PDF ================= */}
            {activeTab === 'export' && (() => {
              const activeExportExam =
                savedExams.find((ex) => ex.id === selectedExportExamId) || null;
              const previewQuestionsList = activeExportExam
                ? (activeExportExam.questionIds || [])
                    .map((id) => questions.find((q) => q.id === id))
                    .filter(Boolean)
                : selectedQuestionIds
                    .map((id) => questions.find((q) => q.id === id))
                    .filter(Boolean);
              const activePreviewTitle = activeExportExam
                ? activeExportExam.title
                : examTitle;

              return (
                <div className="space-y-6">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 no-print">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                        بانک آزمون‌های من (کلیک کنید تا پیش‌نمایش و گزینه‌های خروجی بالا بیایند)
                      </h2>
                      <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                        {savedExams.length} آزمون
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {savedExams.map((ex) => {
                        const isChosen = ex.id === selectedExportExamId;
                        const exSubjects =
                          Array.isArray(ex.subjects) && ex.subjects.length > 0
                            ? ex.subjects
                            : ex.subject
                            ? [ex.subject]
                            : [];
                        return (
                          <button
                            key={ex.id}
                            type="button"
                            onClick={() => setSelectedExportExamId(ex.id)}
                            className={`p-3.5 rounded-xl border text-right transition flex flex-col justify-between gap-2 ${
                              isChosen
                                ? 'bg-indigo-50/70 border-indigo-500 ring-2 ring-indigo-500/15'
                                : 'bg-slate-50/60 border-slate-200 hover:border-indigo-300'
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center justify-between gap-2 text-[11px]">
                                <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 font-bold">
                                  {ex.examType}
                                </span>
                                <span className="font-bold text-emerald-700">
                                  {(ex.questionIds || []).length} سوال
                                </span>
                              </div>
                              <div className="text-sm font-extrabold text-slate-900 line-clamp-1">
                                {ex.title}
                              </div>
                              <div className="text-[11px] text-slate-600">
                                {ex.grade} • {ex.major} • {exSubjects.join('، ')}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 no-print">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setExportSection('answer_sheet')}
                          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                            exportSection === 'answer_sheet'
                              ? 'bg-indigo-600 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          پاسخنامه
                        </button>

                        <button
                          type="button"
                          onClick={() => setExportSection('key')}
                          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                            exportSection === 'key'
                              ? 'bg-indigo-600 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          کلید
                        </button>

                        <button
                          type="button"
                          onClick={() => setExportSection('exam')}
                          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                            exportSection === 'exam'
                              ? 'bg-indigo-600 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          آزمون
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handlePrintPDF}
                          className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 transition"
                        >
                          <Printer className="w-4 h-4" />
                          <span>چاپ / PDF</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleExportWord(exportSection)}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 transition"
                        >
                          <Download className="w-4 h-4" />
                          <span>خروجی Word</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          عنوان سربرگ آزمون
                        </label>
                        <input
                          type="text"
                          value={activePreviewTitle}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (activeExportExam) {
                              setSavedExams((prev) =>
                                prev.map((ex) =>
                                  ex.id === activeExportExam.id
                                    ? { ...ex, title: val }
                                    : ex
                                )
                              );
                            } else {
                              setExamTitle(val);
                            }
                          }}
                          className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          توضیحات زیرعنوان
                        </label>
                        <input
                          type="text"
                          value={examSubtitle}
                          onChange={(e) => setExamSubtitle(e.target.value)}
                          className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    id="printable-exam-area"
                    className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5"
                  >
                    <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
                      <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                        {activePreviewTitle}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600">{examSubtitle}</p>
                    </div>

                    {previewQuestionsList.length === 0 ? (
                      <p className="text-sm text-slate-500 text-center py-8">
                        سوالی در این آزمون انتخاب نشده است.
                      </p>
                    ) : exportSection === 'exam' ? (
                      <div className="space-y-4">
                        {previewQuestionsList.map((q, idx) => {
                          const isDescriptive = (q.questionType || 'تستی') === 'تشریحی';
                          return (
                            <div
                              key={q.id}
                              className="pb-4 border-b border-slate-200/80 space-y-2"
                            >
                              <p className="text-sm font-bold text-slate-900">
                                {idx + 1}- {q.text}
                              </p>
                              {isDescriptive ? (
                                <div className="h-16 border-b border-dashed border-slate-300 mx-3" />
                              ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pr-3 text-xs sm:text-sm text-slate-800">
                                  {(q.options || []).map((opt, oIdx) => (
                                    <div key={oIdx}>
                                      {oIdx + 1}) {opt}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : exportSection === 'key' ? (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {previewQuestionsList.map((q, idx) => {
                          const isDescriptive = (q.questionType || 'تستی') === 'تشریحی';
                          return (
                            <div
                              key={q.id}
                              className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between text-xs sm:text-sm"
                            >
                              <span className="font-bold text-slate-700">
                                سوال {idx + 1}
                              </span>
                              <span className="font-extrabold text-indigo-700">
                                {isDescriptive ? 'تشریحی' : `گزینه ${q.correctOption + 1}`}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {previewQuestionsList.map((q, idx) => {
                          const isDescriptive = (q.questionType || 'تستی') === 'تشریحی';
                          return (
                            <div
                              key={q.id}
                              className="pb-3 border-b border-slate-200/80 space-y-1"
                            >
                              <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                                سوال {idx + 1}:{' '}
                                {isDescriptive
                                  ? 'پاسخ تشریحی'
                                  : `گزینه ${q.correctOption + 1}`}
                              </div>
                              {q.explanation && (
                                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                  {q.explanation}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* ================= تب ۶: تنظیمات (API، هوش مصنوعی و ظاهر سایت) ================= */}
            {activeTab === 'settings' && (
              <div className="space-y-6 no-print">
                <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                        تنظیمات سامانه، API و هوش مصنوعی
                      </h2>
                    </div>
                    <p className="text-xs text-slate-500">
                      مدیریت کلید API، تنظیمات مدل هوش مصنوعی و شخصی‌سازی بصری محیط کار
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200/80">
                    <button
                      type="button"
                      onClick={() => setSettingsSubTab('api')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition ${
                        settingsSubTab === 'api'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>API و اتصال</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSettingsSubTab('ai')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition ${
                        settingsSubTab === 'ai'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Cpu className="w-3.5 h-3.5" />
                      <span>هوش مصنوعی</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSettingsSubTab('appearance')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition ${
                        settingsSubTab === 'appearance'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Palette className="w-3.5 h-3.5" />
                      <span>ظاهر و بصری</span>
                    </button>
                  </div>
                </div>

                {settingsSubTab === 'api' && (
                  <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                          کلید API و پیکربندی سرویس
                        </h3>
                        <p className="text-xs text-slate-500">
                          در صورت خالی گذاشتن، از کلید پیش‌فرض محیط استفاده می‌شود؛ یا کلید API اختصاصی خود را وارد و ذخیره کنید.
                        </p>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-extrabold border ${
                          apiConnectionStatus === 'connected'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : apiConnectionStatus === 'error'
                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {apiConnectionStatus === 'connected'
                          ? 'متصل و فعال ✓'
                          : apiConnectionStatus === 'error'
                          ? 'خطا در اتصال'
                          : savedCustomApiKey
                          ? 'کلید سفارشی ذخیره شده'
                          : 'حالت کلید محیطی'}
                      </span>
                    </div>

                    <form onSubmit={handleSaveApiSettings} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          کلید API (اختیاری)
                        </label>
                        <div className="flex items-center gap-2">
                          <div className="relative flex-1">
                            <input
                              type={showApiKeyValue ? 'text' : 'password'}
                              value={customApiKeyInput}
                              onChange={(e) => setCustomApiKeyInput(e.target.value)}
                              placeholder="AIza... کلید API خود را وارد کنید"
                              className="w-full px-3.5 py-2.5 pl-10 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <button
                              type="button"
                              onClick={() => setShowApiKeyValue((prev) => !prev)}
                              className="p-1.5 text-slate-400 hover:text-slate-700 absolute left-2 top-1/2 -translate-y-1/2"
                              title="نمایش / مخفی کردن کلید"
                            >
                              {showApiKeyValue ? (
                                <EyeOff className="w-4 h-4" />
                              ) : (
                                <Eye className="w-4 h-4" />
                              )}
                            </button>
                          </div>

                          {savedCustomApiKey && (
                            <button
                              type="button"
                              onClick={() => {
                                setCustomApiKeyInput('');
                                setSavedCustomApiKey('');
                                setApiConnectionStatus('idle');
                                showToast('کلید سفارشی پاک شد و به حالت پیش‌فرض برگشت.', 'info');
                              }}
                              className="px-3.5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold"
                            >
                              حذف کلید
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="submit"
                          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition"
                        >
                          ذخیره کلید API
                        </button>

                        <button
                          type="button"
                          onClick={handleTestApiConnection}
                          disabled={isTestingApi}
                          className="px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition disabled:opacity-50"
                        >
                          <Wifi className="w-4 h-4" />
                          <span>{isTestingApi ? 'در حال تست اتصال...' : 'تست اتصال API'}</span>
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {settingsSubTab === 'ai' && (
                  <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-5">
                    <div className="border-b border-slate-100 pb-3">
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                        تنظیمات کامل هوش مصنوعی
                      </h3>
                      <p className="text-xs text-slate-500">
                        مدل پردازشی، میزان خلاقیت/دقت، تعداد تلاش مجدد و شیوه استخراج پاسخنامه را تنظیم کنید.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          مدل هوش مصنوعی
                        </label>
                        <select
                          value={aiModel}
                          onChange={(e) => setAiModel(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                        >
                          <option value="gemini-3-flash-preview">
                            gemini-3-flash-preview (جمنای ۳ فلش — سریع و دقیق)
                          </option>
                          <option value="gemini-3.1-pro-preview">
                            gemini-3.1-pro-preview (جمنای ۳.۱ پرو — استدلال پیشرفته)
                          </option>
                          <option value="gemini-2.5-flash">
                            gemini-2.5-flash (جمنای ۲.۵ فلش)
                          </option>
                          <option value="gemini-2.5-pro">
                            gemini-2.5-pro (جمنای ۲.۵ پرو)
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          سبک پاسخ تشریحی
                        </label>
                        <select
                          value={aiExplanationStyle}
                          onChange={(e) => setAiExplanationStyle(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                        >
                          <option value="جامع و مرحله‌به‌مرحله">جامع و مرحله‌به‌مرحله</option>
                          <option value="کلمه‌به‌کلمه مطابق پاسخنامه PDF">
                            کلمه‌به‌کلمه مطابق پاسخنامه PDF
                          </option>
                          <option value="نکته‌محور و کنکوری">نکته‌محور و کنکوری</option>
                        </select>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-bold text-slate-700">
                            دما / خلاقیت مدل (Temperature)
                          </label>
                          <span className="text-xs font-extrabold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
                            {aiTemperature}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.05"
                          value={aiTemperature}
                          onChange={(e) => setAiTemperature(Number(e.target.value))}
                          className="w-full accent-indigo-600 cursor-pointer"
                        />
                        <div className="flex justify-between text-[11px] text-slate-400 mt-0.5">
                          <span>دقت و تطبیق بالا (۰)</span>
                          <span>تنوع و خلاقیت بیشتر (۱)</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          حداکثر تلاش مجدد در صورت قطعی شبکه
                        </label>
                        <select
                          value={aiMaxRetries}
                          onChange={(e) => setAiMaxRetries(Number(e.target.value) || 3)}
                          className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                        >
                          <option value={2}>۲ بار تلاش مجدد</option>
                          <option value={3}>۳ بار تلاش مجدد (پیشنهادی)</option>
                          <option value={5}>۵ بار تلاش مجدد</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                      <label className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3 cursor-pointer">
                        <div>
                          <div className="text-xs font-extrabold text-slate-900">
                            استخراج کامل پاسخنامه بدون افتادن کلمه
                          </div>
                          <div className="text-[11px] text-slate-500">
                            تطبیق دقیق شماره سوال با پاسخنامه تا صفحات پایانی فایل
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={aiStrictAnswerSheetMode}
                          onChange={(e) => setAiStrictAnswerSheetMode(e.target.checked)}
                          className="w-4 h-4 text-indigo-600 rounded"
                        />
                      </label>

                      <label className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3 cursor-pointer">
                        <div>
                          <div className="text-xs font-extrabold text-slate-900">
                            تشخیص خودکار تاریخ آزمون از فایل
                          </div>
                          <div className="text-[11px] text-slate-500">
                            پر کردن خودکار کادر تاریخ آزمون در تاریخچه فایل‌ها
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={aiAutoDetectExamDate}
                          onChange={(e) => setAiAutoDetectExamDate(e.target.checked)}
                          className="w-4 h-4 text-indigo-600 rounded"
                        />
                      </label>
                    </div>
                  </div>
                )}

                {settingsSubTab === 'appearance' && (
                  <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                          تنظیمات بصری و ظاهری سایت
                        </h3>
                        <p className="text-xs text-slate-500">
                          الهام‌گرفته از رابط کاربری مینیمال و شفاف Notion ، Linear و Vercel
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleResetVisualSettings}
                        className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>بازنشانی ظاهر</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 space-y-2.5">
                        <div className="text-xs font-extrabold text-slate-800">
                          حالت روشنایی محیط (Theme Mode)
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setIsDarkMode(false)}
                            className={`px-3 py-2 rounded-xl text-xs font-extrabold border flex items-center justify-center gap-1.5 transition ${
                              !isDarkMode
                                ? 'bg-white text-slate-900 border-indigo-500 shadow-xs'
                                : 'bg-slate-100 text-slate-600 border-slate-200'
                            }`}
                          >
                            <Sun className="w-4 h-4 text-amber-500" />
                            <span>روز (روشن)</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setIsDarkMode(true)}
                            className={`px-3 py-2 rounded-xl text-xs font-extrabold border flex items-center justify-center gap-1.5 transition ${
                              isDarkMode
                                ? 'bg-slate-900 text-white border-indigo-500 shadow-xs'
                                : 'bg-slate-100 text-slate-600 border-slate-200'
                            }`}
                          >
                            <Moon className="w-4 h-4 text-indigo-400" />
                            <span>شب (تیره)</span>
                          </button>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 space-y-2.5">
                        <div className="text-xs font-extrabold text-slate-800">
                          رنگ تاکیدی برند (Accent Color)
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {[
                            { id: 'indigo', label: 'نیلی', dot: 'bg-indigo-600' },
                            { id: 'emerald', label: 'زمردی', dot: 'bg-emerald-600' },
                            { id: 'violet', label: 'بنفش', dot: 'bg-violet-600' },
                            { id: 'rose', label: 'مرجانی', dot: 'bg-rose-600' }
                          ].map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => setAccentTheme(c.id)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition ${
                                accentTheme === c.id
                                  ? 'bg-white text-slate-900 border-slate-900 shadow-xs'
                                  : 'bg-white/70 text-slate-600 border-slate-200'
                              }`}
                            >
                              <span className={`w-2.5 h-2.5 rounded-full ${c.dot}`} />
                              <span>{c.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 space-y-2.5">
                        <div className="text-xs font-extrabold text-slate-800">
                          تراکم فضا و فاصله کارت‌ها
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setUiDensity('comfortable')}
                            className={`px-3 py-2 rounded-xl text-xs font-bold border transition ${
                              uiDensity === 'comfortable'
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-white text-slate-700 border-slate-200'
                            }`}
                          >
                            راحت و باز
                          </button>
                          <button
                            type="button"
                            onClick={() => setUiDensity('compact')}
                            className={`px-3 py-2 rounded-xl text-xs font-bold border transition ${
                              uiDensity === 'compact'
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-white text-slate-700 border-slate-200'
                            }`}
                          >
                            فشرده و حرفه‌ای
                          </button>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 space-y-2.5">
                        <div className="text-xs font-extrabold text-slate-800">
                          اندازه قلم و نشانگرهای منو
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setUiFontScale('normal')}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                uiFontScale === 'normal'
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-white text-slate-700 border-slate-200'
                              }`}
                            >
                              استاندارد
                            </button>
                            <button
                              type="button"
                              onClick={() => setUiFontScale('large')}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                uiFontScale === 'large'
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-white text-slate-700 border-slate-200'
                              }`}
                            >
                              بزرگ‌تر
                            </button>
                          </div>

                          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={showSidebarBadges}
                              onChange={(e) => setShowSidebarBadges(e.target.checked)}
                              className="w-4 h-4 text-indigo-600 rounded"
                            />
                            <span>نشانگر شمارنده منو</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* مودال ثبت سوال در تیپ تست */}
            {quickTipModalQuestion && (() => {
              const qtSubjects = getSubjectsFor(quickTipGrade, quickTipMajor);
              const qtChapters = getChapterObjectsFor(
                quickTipGrade,
                quickTipMajor,
                quickTipSubject
              );
              const currentChapObj = qtChapters.find((c) => c.topic === quickTipChapter);
              const qtSubchapters = currentChapObj?.subtopics || [];
              const qtTopicsList = getQuickTipTopicsList();

              const handleCreateQuickTipTopic = () => {
                const trimmed = quickTipNewTopicInput.trim();
                if (!trimmed || !quickTipChapter || !quickTipSubchapter) return;
                const lessonKey = `${quickTipGrade}||${quickTipMajor}||${quickTipSubject}||${quickTipChapter}||${quickTipSubchapter}`;
                const nextList = qtTopicsList.includes(trimmed)
                  ? qtTopicsList
                  : [...qtTopicsList, trimmed];
                setTipSubtopicsMap((prev) => ({
                  ...prev,
                  [lessonKey]: nextList
                }));
                setQuickTipTopic(trimmed);
                setQuickTipNewTopicInput('');
                setShowQuickTipAddTopic(false);
                showToast('موضوع جدید به تیپ تست اضافه شد.');
              };

              const handleSaveQuickTipAssignment = (e) => {
                e.preventDefault();
                if (!quickTipModalQuestion || !quickTipChapter || !quickTipSubchapter) {
                  return;
                }
                const targetTopic = quickTipTopic || `تیپ تست عمومی ${quickTipSubchapter}`;
                const lessonKey = `${quickTipGrade}||${quickTipMajor}||${quickTipSubject}||${quickTipChapter}||${quickTipSubchapter}`;
                if (!qtTopicsList.includes(targetTopic)) {
                  setTipSubtopicsMap((prev) => ({
                    ...prev,
                    [lessonKey]: [...qtTopicsList, targetTopic]
                  }));
                }
                const fullKey = `${lessonKey}||${targetTopic}`;
                setTipAssignedQuestions((prev) => {
                  const existing = prev[fullKey] || [];
                  if (existing.includes(quickTipModalQuestion.id)) return prev;
                  return {
                    ...prev,
                    [fullKey]: [...existing, quickTipModalQuestion.id]
                  };
                });
                setQuickTipModalQuestion(null);
                showToast(`سوال به تیپ «${targetTopic}» اضافه شد.`);
              };

              return (
                <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <h3 className="font-extrabold text-slate-900 text-base">
                        افزودن سوال به تیپ تست
                      </h3>
                      <button
                        type="button"
                        onClick={() => setQuickTipModalQuestion(null)}
                        className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleSaveQuickTipAssignment} className="space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            پایه
                          </label>
                          <select
                            value={quickTipGrade}
                            onChange={(e) => {
                              const nextG = e.target.value;
                              const subjs = getSubjectsFor(nextG, quickTipMajor);
                              const nextS = subjs.includes(quickTipSubject)
                                ? quickTipSubject
                                : subjs[0];
                              const chaps = getChapterObjectsFor(nextG, quickTipMajor, nextS);
                              const nextC = chaps[0]?.topic || '';
                              const nextSub = chaps[0]?.subtopics?.[0] || '';
                              setQuickTipGrade(nextG);
                              setQuickTipSubject(nextS);
                              setQuickTipChapter(nextC);
                              setQuickTipSubchapter(nextSub);
                            }}
                            className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl"
                          >
                            {GRADES_LIST.map((g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            درس
                          </label>
                          <select
                            value={quickTipSubject}
                            onChange={(e) => {
                              const nextS = e.target.value;
                              const chaps = getChapterObjectsFor(
                                quickTipGrade,
                                quickTipMajor,
                                nextS
                              );
                              const nextC = chaps[0]?.topic || '';
                              const nextSub = chaps[0]?.subtopics?.[0] || '';
                              setQuickTipSubject(nextS);
                              setQuickTipChapter(nextC);
                              setQuickTipSubchapter(nextSub);
                            }}
                            className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl"
                          >
                            {qtSubjects.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            فصل
                          </label>
                          <select
                            value={quickTipChapter}
                            onChange={(e) => {
                              const nextC = e.target.value;
                              const cObj = qtChapters.find((c) => c.topic === nextC);
                              setQuickTipChapter(nextC);
                              setQuickTipSubchapter(cObj?.subtopics?.[0] || '');
                            }}
                            className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl"
                          >
                            {qtChapters.map((c) => (
                              <option key={c.topic} value={c.topic}>
                                {c.topic}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            زیرفصل / گفتار
                          </label>
                          <select
                            value={quickTipSubchapter}
                            onChange={(e) => setQuickTipSubchapter(e.target.value)}
                            className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl"
                          >
                            {qtSubchapters.map((sub) => (
                              <option key={sub} value={sub}>
                                {sub}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-slate-700">
                            موضوع تیپ تست
                          </label>
                          <button
                            type="button"
                            onClick={() => setShowQuickTipAddTopic((prev) => !prev)}
                            className="text-xs font-extrabold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>موضوع جدید</span>
                          </button>
                        </div>

                        <select
                          value={quickTipTopic}
                          onChange={(e) => setQuickTipTopic(e.target.value)}
                          className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl"
                        >
                          {qtTopicsList.map((tp) => (
                            <option key={tp} value={tp}>
                              {tp}
                            </option>
                          ))}
                        </select>

                        {showQuickTipAddTopic && (
                          <div className="flex items-center gap-2 pt-1">
                            <input
                              type="text"
                              value={quickTipNewTopicInput}
                              onChange={(e) => setQuickTipNewTopicInput(e.target.value)}
                              placeholder="عنوان موضوع جدید تیپ تست..."
                              className="flex-1 px-3 py-1.5 text-xs bg-white border border-emerald-300 rounded-xl"
                            />
                            <button
                              type="button"
                              onClick={handleCreateQuickTipTopic}
                              className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                            >
                              افزودن
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setQuickTipModalQuestion(null)}
                          className="px-4 py-2 text-xs sm:text-sm font-bold text-slate-600 bg-slate-100 rounded-xl"
                        >
                          انصراف
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 text-xs sm:text-sm font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl"
                        >
                          ثبت در تیپ تست
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              );
            })()}
          </main>
        </div>
      </div>

      {/* مودال ایجاد یا ویرایش کارت آزمون */}
      {showCreateExamModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-base">
                {editingExamId ? 'ویرایش کارت آزمون' : 'ایجاد کارت آزمون جدید'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowCreateExamModal(false);
                  setEditingExamId(null);
                }}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateExamCard} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  عنوان آزمون
                </label>
                <input
                  type="text"
                  value={newExamForm.title}
                  onChange={(e) =>
                    setNewExamForm({ ...newExamForm, title: e.target.value })
                  }
                  placeholder="مثلاً: آزمون جامع فصل اول"
                  className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    پایه
                  </label>
                  <select
                    value={newExamForm.grade}
                    onChange={(e) => {
                      const nextG = e.target.value;
                      const subjs = getSubjectsFor(nextG, newExamForm.major);
                      setNewExamForm({
                        ...newExamForm,
                        grade: nextG,
                        subjects: subjs.slice(0, 1)
                      });
                    }}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {GRADES_LIST.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    رشته
                  </label>
                  <select
                    value={newExamForm.major}
                    onChange={(e) => {
                      const nextM = e.target.value;
                      const subjs = getSubjectsFor(newExamForm.grade, nextM);
                      setNewExamForm({
                        ...newExamForm,
                        major: nextM,
                        subjects: subjs.slice(0, 1)
                      });
                    }}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {MAJORS_LIST.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    نوع آزمون
                  </label>
                  <select
                    value={newExamForm.examType}
                    onChange={(e) =>
                      setNewExamForm({ ...newExamForm, examType: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="آزمون مبحثی">آزمون مبحثی</option>
                    <option value="تشخیصی و تمرینی">تشخیصی و تمرینی</option>
                    <option value="شبیه‌ساز کنکور">شبیه‌ساز کنکور</option>
                    <option value="امتحان نهایی">امتحان نهایی</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    حالت سوالات
                  </label>
                  <select
                    value={newExamForm.questionFormat}
                    onChange={(e) =>
                      setNewExamForm({
                        ...newExamForm,
                        questionFormat: e.target.value
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="تستی">تستی</option>
                    <option value="تشریحی">تشریحی</option>
                    <option value="تستی و تشریحی">تستی و تشریحی</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  دروس آزمون
                </label>
                <div className="flex flex-wrap gap-2">
                  {getSubjectsFor(newExamForm.grade, newExamForm.major).map((subj) => {
                    const checked = newExamForm.subjects.includes(subj);
                    return (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => {
                          setNewExamForm((prev) => {
                            const exists = prev.subjects.includes(subj);
                            const next = exists
                              ? prev.subjects.filter((s) => s !== subj)
                              : [...prev.subjects, subj];
                            return {
                              ...prev,
                              subjects: next.length > 0 ? next : [subj]
                            };
                          });
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                          checked
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {subj}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateExamModal(false);
                    setEditingExamId(null);
                  }}
                  className="px-4 py-2 text-sm font-bold text-slate-600 bg-slate-100 rounded-xl"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-extrabold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl"
                >
                  {editingExamId ? 'ذخیره تغییرات' : 'ساخت و انتخاب سوال'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}