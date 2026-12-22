import type { Metadata } from 'next';
import PageFaq from '@/components/common/PageFaq';
import { RANKS } from '@/utils/xpLevel';

const FAQ = [
  {
    q: 'Aidevix reytingi qanday ishlaydi?',
    a: "Reyting o'quvchilarni to'plagan XP ballari bo'yicha tartiblaydi. XP video darslar, testlar va kunlik challenge'lar uchun beriladi. Kim ko'proq o'rgansa va amaliyot qilsa, jadvalda yuqoriroq turadi. Reytingni ko'rish hamma uchun ochiq.",
  },
  {
    q: 'Aidevix darajalari uchun qancha XP kerak?',
    a: `Aidevix'da ${RANKS.length} ta daraja bor: ${RANKS.map((r) => `${r.title} — ${r.minXp} XP`).join(', ')}. Daraja yetarli XP to'planganda avtomatik oshadi va profil hamda reytingda ko'rinadi.`,
  },
];

export const metadata: Metadata = {
  title: "XP Leaderboard — O'zbek Dasturchilar",
  description:
    "Global va kategoriyalar bo'yicha XP reyting: JavaScript, React, Python, UI/UX. Top dasturchilar, level'lar, AI stack va badge'lar.",
  alternates: {
    canonical: 'https://aidevix.uz/leaderboard',
    languages: {
      'uz-UZ': 'https://aidevix.uz/leaderboard',
      'x-default': 'https://aidevix.uz/leaderboard',
    },
  },
  openGraph: {
    type: 'website',
    url: 'https://aidevix.uz/leaderboard',
    title: 'XP Leaderboard | Aidevix',
    description: "Eng faol o'zbek dasturchilar reytingi. AMATEUR'dan LEGEND'gacha.",
    siteName: 'Aidevix',
    locale: 'uz_UZ',
    images: [{ url: 'https://aidevix.uz/og-image.png', width: 1200, height: 630, alt: 'Aidevix Leaderboard' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'XP Leaderboard | Aidevix',
    description: "Top o'zbek dasturchilar. XP, streak, badge.",
    images: ['https://aidevix.uz/og-image.png'],
  },
};

export default function LeaderboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <PageFaq title="Reyting haqida" url="https://aidevix.uz/leaderboard" items={FAQ} />
    </>
  );
}
