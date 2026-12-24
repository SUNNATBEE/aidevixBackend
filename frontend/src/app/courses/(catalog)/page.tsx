import { getCourseList, type CourseList } from '@/utils/courseApi'
import CoursesClient from './CoursesClient'

// Server-rendered so the courses list is real HTML for crawlers (the page used
// to be fully client-rendered — `useSearchParams` pushed everything into a
// client-only Suspense boundary, leaving the SSR HTML empty). Reading
// `searchParams` already makes the route render per request; we deliberately do
// NOT use `dynamic = 'force-dynamic'` (P-F04) because that also forces every
// fetch to no-store — this way the backend calls below (and the layout's
// /courses/top) are served from the Data Cache and revalidated every 30 min.

import { Metadata } from 'next'

export const metadata: Metadata = {
  // ≤60 belgi (template " | Aidevix" bilan) — SERP'da kesilmaydi
  title: 'Dasturlash kurslari — onlayn IT kurslar katalogi',
  description: "O'zbek tilidagi onlayn dasturlash kurslari katalogi: Frontend, Backend, Python, AI va kiberxavfsizlik. Boshlang'ichdan professional darajagacha.",
  keywords: ['onlayn dasturlash kurslari', 'dasturlash kurslari', 'frontend kurslari', 'barcha it kurslar', 'backend kurslari']
}

function getInitialCourses(category?: string, search?: string): Promise<CourseList> {
  const qs = new URLSearchParams({ sort: 'newest', page: '1', limit: '12' })
  if (category && category !== 'all') qs.set('category', category)
  if (search) qs.set('search', search)
  return getCourseList(`courses?${qs.toString()}`, { category, search })
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = await searchParams
  const category = typeof query?.category === 'string' ? query.category : undefined
  const search   = typeof query?.search === 'string' ? query.search : undefined

  const { courses, total, pages } = await getInitialCourses(category, search)

  return (
    <CoursesClient
      initialCourses={courses}
      initialTotal={total}
      initialPages={pages}
      initialCategory={category ?? 'all'}
      initialSearch={search ?? ''}
    />
  )
}
