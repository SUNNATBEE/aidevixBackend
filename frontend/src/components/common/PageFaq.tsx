import { safeJsonLd } from '@/utils/jsonLd';

type Props = { title: string; url: string; items: { q: string; a: string }[] };

// Client-render sahifalar (reyting, challenge) uchun server HTML'dagi tushuntirish:
// savol — sarlavha, javob — keyingi paragraf, FAQPage JSON-LD shu matndan olinadi.
export default function PageFaq({ title, url, items }: Props) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <section className="mx-auto max-w-5xl px-4 pb-20 font-sans sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <h2 className="font-display text-2xl font-black tracking-[-0.02em] mb-8">{title}</h2>
      <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {items.map((f) => (
          <div key={f.q}>
            <h3 className="font-bold text-base sm:text-lg mb-2">{f.q}</h3>
            <p className="text-sm sm:text-base opacity-80 leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
