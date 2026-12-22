// Bosh sahifadagi savol-javoblar. Faktlar faqat saytning boshqa sahifalarida
// (services.ts, coursesFaq.ts, team) mavjud ma'lumotlardan olingan.
// Yagona manba: matn ham UI'da, ham FAQPage JSON-LD'da ishlatiladi.
import { COURSES_FAQ, type Faq } from './coursesFaq';
import { SERVICES } from './services';

const courseAnswer = (start: string): Faq[] => COURSES_FAQ.filter((f) => f.q.startsWith(start));

export const HOME_FAQ: Faq[] = [
  {
    q: 'Aidevix nima?',
    a: "Aidevix — Toshkentdagi AI kompaniyasi va o'zbek tilidagi onlayn ta'lim platformasi. Platformada frontend, backend, sun'iy intellekt, Telegram botlar va kiberxavfsizlik bo'yicha video kurslar bor. Kompaniyalar uchun Aidevix AI integratsiya, jarayonlarni avtomatlashtirish, AI agentlar va korporativ treninglar xizmatini ko'rsatadi. Asoschisi — Sunnatbek Yusupov.",
  },
  ...courseAnswer("Kurslar boshlang'ich"),
  ...courseAnswer('Kurslarni tugatgach'),
  {
    q: "Aidevix biznes uchun qanday AI xizmatlarini ko'rsatadi?",
    a: `Aidevix O'zbekistondagi kompaniyalar uchun to'rt yo'nalishda ishlaydi: ${SERVICES.map((s) => s.shortTitle).join(', ')}. ChatGPT, Claude va Gemini modellari CRM, sayt, Telegram bot va ichki tizimlarga ulanadi. Ish bepul konsultatsiya va auditdan boshlanadi, keyin bitta jarayonda pilot sinovdan o'tkaziladi.`,
  },
  {
    q: "Aidevix qayerda joylashgan va qanday bog'lanish mumkin?",
    a: "Aidevix Toshkentda, Yangishahar ko'chasi, 10-manzilda joylashgan. Bog'lanish uchun Telegram: t.me/aidevix, telefon: +998 90 971 21 60, email: support@aidevix.uz. Xizmatlar o'zbek, rus va ingliz tillarida ko'rsatiladi.",
  },
];
