import { Metadata } from 'next';
import Link from 'next/link';
import PageFaq from '@/components/common/PageFaq';
import CopyButton from '@/components/cli/CopyButton';
import TerminalHero from '@/components/cli/TerminalHero';
import { safeJsonLd } from '@/utils/jsonLd';
import { AGENT_COUNT, AGENT_GROUPS } from '@/data/cliAgents';
import { CHECK_COMMANDS, CLI_COMMANDS, CLI_RELEASES, CLI_REPO, CLI_UPDATED, CLI_URL, INSTALL_BLOCKS, UNINSTALL_COMMANDS } from '@/data/cli';

const TITLE = 'Aidevix CLI: terminalda AI CLI agentlar menyusi';
const DESCRIPTION =
  "Aidevix CLI — Claude Code, Codex, Gemini CLI va boshqa AI CLI agentlarini terminaldagi bitta menyudan o'rnatib, ishga tushiradi. O'rnatish qo'llanmasi.";
const OG_IMAGE = { url: '/cli/og.png', width: 1200, height: 630, alt: 'Aidevix CLI logosi va terminal menyusi' };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['Aidevix CLI', 'AI CLI', 'terminal AI agent', "Claude Code o'rnatish", 'Gemini CLI', 'Codex CLI', 'AI agent terminal'],
  alternates: { canonical: CLI_URL },
  openGraph: { type: 'website', url: CLI_URL, siteName: 'Aidevix', locale: 'uz_UZ', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${CLI_URL}#software`,
  name: 'Aidevix CLI',
  description: DESCRIPTION,
  url: CLI_URL,
  operatingSystem: 'Linux, macOS, Windows (Git Bash)',
  applicationCategory: 'DeveloperApplication',
  license: `${CLI_REPO}/blob/main/LICENSE`,
  sameAs: CLI_REPO,
  downloadUrl: CLI_RELEASES,
  author: { '@type': 'Person', '@id': 'https://sunnatbekyusupov.uz/#person', name: 'Sunnatbek Yusupov', url: 'https://sunnatbekyusupov.uz' },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  dateModified: CLI_UPDATED,
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${CLI_URL}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Bosh sahifa', item: 'https://aidevix.uz' },
    { '@type': 'ListItem', position: 2, name: 'Aidevix CLI', item: CLI_URL },
  ],
};

const FAQ = [
  {
    q: 'Aidevix CLI nima qiladi?',
    a: `Terminaldagi ${AGENT_COUNT} ta AI CLI agentni bitta interaktiv menyuda ko'rsatadi, tanlanganini ishga tushiradi. Agent o'rnatilmagan bo'lsa, ruxsat so'rab o'rnatadi.`,
  },
  {
    q: 'Aidevix CLI savollarga javob beradimi yoki API kalit beradimi?',
    a: "Yo'q. Aidevix faqat ishga tushirgich: u savollarga javob bermaydi va API kalit yoki token bermaydi. Kalit yoki login kerak bo'lsa, uni tegishli xizmatdan o'zingiz olasiz.",
  },
  {
    q: 'Menyudagi agentlardan foydalanish shartlari qanday?',
    a: "Agentlar boshqa kompaniyalarga tegishli (Anthropic, Google, OpenAI va boshqalar) va har birining o'z shartlari bor. Ularni o'sha xizmatning rasmiy sahifasidan tekshiring. Aidevix CLI'ning o'zi MIT litsenziyasida.",
  },
  {
    q: "Aidevix CLI Windows'da ishlaydimi?",
    a: "Ha, Git Bash ichida. O'rnatgach PowerShell yoki cmd'da ham ishlatish uchun %USERPROFILE%\\.local\\bin papkasini PATH'ga qo'shing. Cursor Agent hozircha Windows'da ishlamaydi.",
  },
  {
    q: "Ro'yxatda kerakli agent bo'lmasa nima qilaman?",
    a: "aidevix --add buyrug'i bilan o'zingiz qo'shasiz. Agentlar ro'yxati oddiy matnli faylda saqlanadi, kod yozish shart emas.",
  },
  {
    q: "Aidevix CLI qanday o'chiriladi?",
    a: "bash ~/.ai-cli/uninstall.sh buyrug'i shell sozlamasidagi blokni zaxira olib o'chiradi va aidevix buyrug'ini olib tashlaydi. Sozlamalarni xohlasangiz qo'lda o'chirasiz.",
  },
];

const h2 = 'font-display text-2xl sm:text-3xl font-black tracking-[-0.02em] mb-4';
const prose = 'text-base-content/75 leading-relaxed';
const link = 'text-primary hover:underline';

function Command({ code, label }: { code: string; label: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-[#0d1117] p-3">
      <pre tabIndex={0} className="min-w-0 flex-1 overflow-x-auto py-1 font-mono text-[13px] leading-relaxed text-[#c9d1d9]"><code>{code}</code></pre>
      <CopyButton text={code} label={label} />
    </div>
  );
}

// Haqiqiy kadr: AIDEVIX_UI_DUMP / --list / --help chiqishidan yasalgan SVG.
function Shot({ name, width, height, alt, narrow, fit }: { name: string; width: number; height: number; alt: string; narrow?: [number, number]; fit?: boolean }) {
  return (
    <div className="min-w-0 overflow-x-auto rounded-xl" tabIndex={0} role="group" aria-label={alt}>
      <picture>
        {narrow && <source media="(max-width: 639px)" srcSet={`/cli/${name}-narrow.svg`} width={narrow[0]} height={narrow[1]} />}
        <img src={`/cli/${name}.svg`} width={width} height={height} alt={alt} loading="lazy" className={`h-auto w-full ${narrow || fit ? '' : 'min-w-[560px]'}`} />
      </picture>
    </div>
  );
}

export default function CliPage() {
  return (
    <div className="min-h-screen bg-base-100 font-sans text-base-content pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <nav className="text-xs text-base-content/50 mb-6 flex flex-wrap gap-1.5" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-primary">Bosh sahifa</Link>
          <span>/</span>
          <span className="text-base-content/70">Aidevix CLI</span>
        </nav>

        <header className="mb-8 max-w-3xl">
          <h1 className="font-display text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-tight mb-5">
            Aidevix CLI: terminalda AI CLI agentlari uchun bitta menyu
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-base-content/75">
            Aidevix CLI — terminaldagi AI CLI agentlarini (Claude Code, Codex, Gemini CLI, Aider, Ollama va boshqalar) bitta menyudan
            tanlab ishga tushiradigan ochiq kodli vosita. <code className="font-mono">aidevix</code> deb yozasiz va agentni tanlaysiz;
            u o&apos;rnatilmagan bo&apos;lsa, Aidevix ruxsat so&apos;rab o&apos;rnatadi. Linux, macOS va Windows Git Bash&apos;da ishlaydi.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#ornatish" className="rounded-xl border border-[#4f46e5] bg-[#4f46e5] px-6 py-3 text-sm font-bold text-[#ffffff] hover:opacity-90">O&apos;rnatish</a>
            <a href={CLI_REPO} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-base-content/20 px-6 py-3 text-sm font-bold hover:border-primary">GitHub&apos;da ko&apos;rish</a>
          </div>
        </header>

        <TerminalHero count={AGENT_COUNT} />

        <section className="mt-16">
          <h2 className={h2}>Aidevix CLI nima va nima emas?</h2>
          <div className={`${prose} max-w-3xl space-y-3 mb-6`}>
            <p>
              Aidevix faqat ishga tushirgich (launcher): AI CLI&apos;larni o&apos;rnatib, ochib beradi. U savollarga javob bermaydi va
              API kalit yoki token bermaydi. Menyudagi CLI&apos;lar boshqa kompaniyalarning dasturlari, har birining o&apos;z shartlari bor.
            </p>
            <p>
              Menyuda chapda qidiriladigan agentlar ro&apos;yxati, o&apos;ngda tanlangan agentning holati, buyrug&apos;i, login talabi va
              o&apos;rnatish usuli ko&apos;rinadi. 84 ustundan tor terminalda ikki qism ustma-ust joylashadi.
            </p>
          </div>
          <Shot name="menu" width={872} height={470} narrow={[502, 584]} alt="Aidevix CLI menyusi: chapda AI agentlar ro'yxati, o'ngda Claude Code tafsiloti va o'rnatish buyrug'i" />
        </section>

        <section id="ornatish" className="mt-16 scroll-mt-24">
          <h2 className={h2}>Aidevix CLI qanday o&apos;rnatiladi?</h2>
          <p className={`${prose} max-w-3xl mb-6`}>
            Terminalingizga mos buyruqni nusxalang va Enter bosing. <code className="font-mono">fzf</code>&apos;ni o&apos;rnatuvchi o&apos;zi
            yuklab oladi; Node.js yoki Python faqat ularni talab qiladigan agentlar uchun kerak.
          </p>
          <div className="space-y-5">
            {INSTALL_BLOCKS.map((b) => (
              <div key={b.title}>
                <h3 className="font-bold mb-1">{b.title}</h3>
                {b.note && <p className="text-sm text-base-content/65 mb-2">{b.note}</p>}
                <Command code={b.code} label={b.title} />
              </div>
            ))}
            <div>
              <h3 className="font-bold mb-1">Tekshirish va ishga tushirish</h3>
              <p className="text-sm text-base-content/65 mb-2">
                Birinchi buyruq muhitni tekshiradi, ikkinchisi menyuni ochadi. Birinchi ishga tushishda interfeys tili (o&apos;zbekcha yoki inglizcha) so&apos;raladi.
              </p>
              <Command code={CHECK_COMMANDS} label="tekshirish va ishga tushirish" />
            </div>
          </div>
        </section>

        <section className="mt-16">
          <h2 className={h2}>Aidevix CLI qanday ishlatiladi?</h2>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <dl className="space-y-4">
              {CLI_COMMANDS.map(([command, what]) => (
                <div key={command}>
                  <dt><code className="font-mono font-bold text-primary">{command}</code></dt>
                  <dd className={prose}>{what}</dd>
                </div>
              ))}
              <div>
                <dt className="font-bold">Qidiruv</dt>
                <dd className={prose}>Menyuda agent nomini yozing, ↑ va ↓ bilan tanlang, Enter bosing.</dd>
              </div>
            </dl>
            <Shot name="search-narrow" width={502} height={508} fit alt="Aidevix CLI menyusida claude deb qidirilganda bitta natija: Claude Code" />
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
            <p className={prose}>
              Barcha tanlovlarni <code className="font-mono">aidevix --help</code> ko&apos;rsatadi: tilni almashtirish, ikonka uslubi,
              o&apos;z agentingizni qo&apos;shish va modellar menyusi.
            </p>
            <Shot name="help" width={804} height={603} alt="aidevix --help chiqishining boshi: foydalanish tartibi va buyruq tanlovlari" />
          </div>
        </section>

        <section className="mt-16">
          <h2 className={h2}>Qaysi AI CLI agentlar qo&apos;llab-quvvatlanadi?</h2>
          <p className={`${prose} max-w-3xl mb-6`}>
            Konfiguratsiyada {AGENT_COUNT} ta agent bor. Ular uchinchi tomon dasturlari, har birining o&apos;z shartlari bor.
            Antigravity va Amazon Q qo&apos;lda o&apos;rnatiladi, Cursor Agent hozircha Windows&apos;da ishlamaydi.
          </p>
          <Shot name="list" width={872} height={394} alt="aidevix --list chiqishining boshi: agent nomi, o'rnatilgan holati, guruhi va izohi" />
          <div className="mt-8 space-y-8">
            {AGENT_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="font-bold mb-3">{group.title} <span className="font-normal text-base-content/50">({group.agents.length})</span></h3>
                <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                  {group.agents.map(([name, command]) => (
                    <li key={name} className="flex items-baseline justify-between gap-3 border-b border-base-content/10 pb-1 text-sm">
                      <span>{name}</span>
                      <code className="font-mono text-xs text-base-content/60">{command}</code>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className={h2}>Kalitlar va ma&apos;lumotlar bilan nima bo&apos;ladi?</h2>
          <ul className={`${prose} max-w-3xl list-disc space-y-2 pl-5 marker:text-primary`}>
            <li>Aidevix parol va API kalitlaringizni saqlamaydi; ularni agentning o&apos;z ko&apos;rsatmasi bo&apos;yicha o&apos;zingiz kiritasiz.</li>
            <li>Modellar rejimi (<code className="font-mono">aidevix --models</code>) kerakli API kalitni muhit o&apos;zgaruvchisidan o&apos;qiydi.</li>
            <li>Uchinchi tomon o&apos;rnatuvchilari (npm, pip, curl) faqat ruxsatingiz bilan ishga tushiriladi.</li>
            <li>Shell sozlama faylini (<code className="font-mono">.bashrc</code>, <code className="font-mono">.zshrc</code> va boshqalar) o&apos;zgartirishdan oldin zaxiralaydi.</li>
            <li>Har agent necha marta ishlatilgani lokal sanaladi va shu kompyuterda qoladi.</li>
            <li>Global statistika ixtiyoriy va standart holatda o&apos;chiq. Yoqsangiz, faqat agent nomi va hodisa turi yuboriladi, shaxsiy ma&apos;lumotsiz.</li>
            <li>
              curl yoki git orqali o&apos;rnatilgan Aidevix o&apos;zini avtomatik yangilaydi; npm o&apos;rnatmasi yangi versiya haqida eslatadi.
              O&apos;rnatilgan agent ishga tushishidan oldin ham vaqti-vaqti bilan yangilanadi. O&apos;chirish:{' '}
              <code className="font-mono break-all">export AIDEVIX_NO_AUTOUPDATE=1</code>.
            </li>
          </ul>
          <h3 className="font-bold mt-6 mb-2">O&apos;chirib tashlash (curl yoki git o&apos;rnatmasi)</h3>
          <Command code={UNINSTALL_COMMANDS} label="o'chirish buyrug'i" />
        </section>
      </div>

      <div className="mt-16">
        <PageFaq title="Ko'p so'raladigan savollar" url={CLI_URL} items={FAQ} />
      </div>

      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
        <h2 className="font-display text-lg font-bold mb-4">Tegishli sahifalar</h2>
        <ul className="space-y-2 text-sm font-medium">
          <li><a href={CLI_REPO} target="_blank" rel="noopener noreferrer" className={link}>Manba kodi GitHub&apos;da</a></li>
          <li><a href={CLI_RELEASES} target="_blank" rel="noopener noreferrer" className={link}>Eng so&apos;nggi reliz</a></li>
          <li><Link href="/blog/claude-code-nima-qollanma" className={link}>Claude Code nima va qanday ishlatiladi</Link></li>
          <li><Link href="/blog/eng-yaxshi-ai-dasturlash-vositalari" className={link}>Eng yaxshi AI dasturlash vositalari</Link></li>
          <li><Link href="/courses/category/ai" className={link}>AI va Agentlar kurslari</Link></li>
        </ul>
      </section>
    </div>
  );
}
