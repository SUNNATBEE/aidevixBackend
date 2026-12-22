import { SSR_API_BASE_URL } from '@/utils/constants';

/**
 * Kursni SSR'da yuklaydi. `null` — faqat backend "kurs yo'q" deb aniq javob berganda.
 *
 * Backend ishlamay qolganda (5xx, timeout yoki hosting platformasining o'z 404'i)
 * xato otiladi: ISR oxirgi yaxshi sahifani saqlab qoladi. Aks holda vaqtinchalik
 * uzilish barcha kurs sahifalarini "Kurs topilmadi" + noindex qilib qo'yardi.
 */
export async function fetchCourse(id: string): Promise<any | null> {
  const res = await fetch(`${SSR_API_BASE_URL}courses/${encodeURIComponent(id)}`, {
    next: { revalidate: 3600 },
  });
  const body = await res.json().catch(() => null);
  if (res.ok && body?.data?.course) return body.data.course;
  if (res.status === 404 && body?.success === false) return null;
  throw new Error(`Course API javobi yaroqsiz: HTTP ${res.status}`);
}
