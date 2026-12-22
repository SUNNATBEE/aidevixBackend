// SEO-001: Server Component — kurs ma'lumotini SSR'da yuklaydi va
// CourseDetailClient'ga prop sifatida uzatadi. Shu tufayli h1 va description
// initial HTML'da bo'ladi (crawlerlar uchun) — `isMounted` gate'ini kutmaydi.
// layout.tsx ham xuddi shu URL bilan fetch qiladi — Next.js fetch deduplication
// orqali network call qayta ketmaydi (bir xil URL + revalidate parametr).

import { fetchCourse } from '@/utils/fetchCourse';
import { notFound, permanentRedirect } from 'next/navigation';
import CourseDetailClient from './CourseDetailClient';

const OBJECT_ID_RE = /^[a-f0-9]{24}$/i;

interface Props {
  params: Promise<{ id: string }>;
}

// ISR: sahifalar birinchi so'rovda generatsiya qilinadi va keshlanadi. Backend
// ishlamasa oxirgi yaxshi versiya beriladi; topilmagan kurs haqiqiy 404 qaytaradi.
export function generateStaticParams() {
  return [];
}

export default async function CourseDetailPage({ params }: Props) {
  const { id } = await params;
  // SSR fetch — layout.tsx bilan bir xil URL, Next.js cache'dan qaytadi
  const initialCourse = await fetchCourse(id);
  if (!initialCourse) notFound();

  // SEO-007: eski /courses/<ObjectId> URL'lari slug URL'ga 308 redirect —
  // Google'da bitta kurs uchun ikki xil URL indekslanmasin.
  if (OBJECT_ID_RE.test(id) && initialCourse.slug) {
    permanentRedirect(`/courses/${initialCourse.slug}`);
  }

  // Client'dagi progress/projects API'lari ObjectId kutadi — slug emas.
  return <CourseDetailClient id={initialCourse._id ?? id} initialCourse={initialCourse} />;
}
