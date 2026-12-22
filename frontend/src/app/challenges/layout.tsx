import type { Metadata } from 'next';
import PageFaq from '@/components/common/PageFaq';

const FAQ = [
  {
    q: 'Kunlik challenge nima?',
    a: "Kunlik challenge — Aidevix platformasida har bir kun uchun belgilanadigan qisqa vazifa: masalan, video dars ko'rish, test yechish, kursga yozilish yoki AI vositadan foydalanish. Vazifani bajargan o'quvchi qo'shimcha XP oladi, XP esa uning darajasi va reytingdagi o'rnini oshiradi.",
  },
  {
    q: 'Kunlik challengeda qanday qatnashish mumkin?',
    a: "Aidevix'da ro'yxatdan o'ting va tizimga kiring, shundan keyin bugungi vazifa ochiladi. Vazifada nechta amal bajarish kerakligi va buning uchun qancha XP berilishi ko'rsatiladi. Kerakli miqdor to'lganda challenge yakunlanadi va XP hisobingizga qo'shiladi.",
  },
];

export const metadata: Metadata = {
  title: 'Kunlik Challenges',
  description:
    "Har kuni yangi dasturlash va AI vazifalari. Streak quring, XP yig'ing, badge'lar oling — Claude, Cursor va boshqa AI vositalar bilan tajriba orting.",
  alternates: {
    canonical: 'https://aidevix.uz/challenges',
    languages: {
      'uz-UZ': 'https://aidevix.uz/challenges',
      'x-default': 'https://aidevix.uz/challenges',
    },
  },
  openGraph: {
    type: 'website',
    url: 'https://aidevix.uz/challenges',
    title: 'Kunlik Challenges — Aidevix',
    description: "Har kun yangi vazifa — react, python, AI prompts. Streak va XP bilan o'sing.",
    siteName: 'Aidevix',
    locale: 'uz_UZ',
    images: [{ url: 'https://aidevix.uz/og-image.png', width: 1200, height: 630, alt: 'Aidevix Challenges' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kunlik Challenges — Aidevix',
    description: "Har kun yangi dasturlash vazifasi. +80 / +150 / +250 XP.",
    images: ['https://aidevix.uz/og-image.png'],
  },
};

export default function ChallengesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <PageFaq title="Kunlik challenge haqida" url="https://aidevix.uz/challenges" items={FAQ} />
    </>
  );
}
