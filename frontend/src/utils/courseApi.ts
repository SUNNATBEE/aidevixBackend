// Course data for server rendering, with a saved copy for backend outages.
// When the backend is down, pages built or revalidated without it would lose
// every course (noindex pages, empty catalogue, shorter sitemap). The copy in
// data/courseSnapshot.json is used only then: a real 404 from the API still
// means "no such course".
import { SSR_API_BASE_URL } from '@/utils/constants';
import snapshot from '@/data/courseSnapshot.json';

export type ApiCourse = { _id: string; slug?: string; title?: string; [key: string]: any };
type ListQuery = { category?: string; search?: string; limit?: number };
export type CourseList = { courses: ApiCourse[]; total: number; pages: number };

const SNAPSHOT = snapshot as unknown as ApiCourse[];

// Railway answers 404 for a stopped app, but marks it with this header.
const isOutage = (res: Response) => res.status >= 500 || res.headers.has('x-railway-fallback');

/** Returns `data` of the API answer, null for a real error, 'down' for an outage. */
async function getData(path: string, revalidate: number): Promise<any | null | 'down'> {
  if (!SSR_API_BASE_URL.startsWith('http')) return 'down';
  try {
    const res = await fetch(`${SSR_API_BASE_URL}${path}`, { next: { revalidate } });
    if (res.ok) return (await res.json())?.data ?? null;
    return isOutage(res) ? 'down' : null;
  } catch {
    return 'down';
  }
}

export async function getCourse(id: string): Promise<ApiCourse | null> {
  const data = await getData(`courses/${id}`, 3600);
  if (data === 'down') return SNAPSHOT.find((c) => c.slug === id || c._id === id) ?? null;
  return data?.course ?? null;
}

export async function getTopCourses(limit: number): Promise<ApiCourse[]> {
  const data = await getData(`courses/top?limit=${limit}`, 1800);
  if (data === 'down') {
    return [...SNAPSHOT].sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0)).slice(0, limit);
  }
  return data?.courses ?? [];
}

export async function getCourseList(path: string, query: ListQuery = {}, revalidate = 1800): Promise<CourseList> {
  const data = await getData(path, revalidate);
  if (data === 'down') {
    const needle = query.search?.trim().toLowerCase();
    const courses = SNAPSHOT.filter(
      (c) =>
        (!query.category || query.category === 'all' || c.category === query.category) &&
        (!needle || `${c.title} ${c.description}`.toLowerCase().includes(needle)),
    );
    // One page: the next pages would be requested from the same backend.
    return { courses, total: courses.length, pages: courses.length ? 1 : 0 };
  }
  const courses: ApiCourse[] = data?.courses ?? [];
  return {
    courses,
    total: data?.pagination?.total ?? data?.total ?? courses.length,
    pages: data?.pagination?.pages ?? 0,
  };
}
