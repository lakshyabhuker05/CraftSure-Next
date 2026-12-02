import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Cpu,
  FileCheck2,
  MapPin,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Users,
} from 'lucide-react';
import { ensureDatabaseSeeded } from '@/lib/services/seedService';
import { readCollection } from '@/lib/storage/jsonDb';
import { computePlatformAnalytics } from '@/lib/services/analyticsService';

export const dynamic = 'force-dynamic';

export default function LandingPage() {
  ensureDatabaseSeeded();
  const analytics = computePlatformAnalytics();
  const products = readCollection('products')
    .filter((p) => p.verificationStatus === 'verified')
    .slice(0, 6);
  const artisans = readCollection('artisans').slice(0, 4);
  const giRecords = readCollection('giRecords').slice(0, 4);

  return (
    <div className="bg-ivory-50">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-navy-950 text-ivory-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.16),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(13,148,136,0.16),transparent_45%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-24">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-navy-900/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-300">
              <Sparkles className="h-3.5 w-3.5 text-gold-400" />
              Supporting India&apos;s One District One Product (ODOP) Mission
            </div>
            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-ivory-50 sm:text-5xl lg:text-[3.35rem]">
              Visual AI Intelligence for{' '}
              <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-terracotta-400 bg-clip-text text-transparent">
                Indian Handicraft Authenticity
              </span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ivory-200/90 sm:text-lg">
              Upload any handicraft photograph to extract motif, color, and texture
              signatures, compare against verified ODOP regional craft records, explore
              Geographical Indication (GI) metadata, and generate transparent analysis reports.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/analyze"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-3.5 text-sm font-bold text-navy-950 shadow-goldGlow transition hover:brightness-105"
              >
                <UploadCloud className="h-5 w-5" />
                Upload & Analyze Craft Image
              </Link>
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 rounded-xl border border-ivory-300/30 bg-navy-900/70 px-6 py-3.5 text-sm font-semibold text-ivory-100 transition hover:bg-navy-800"
              >
                <Compass className="h-4 w-4 text-gold-300" />
                Explore ODOP Crafts
              </Link>
              <Link
                href="/map"
                className="inline-flex items-center gap-2 rounded-xl border border-teal-400/30 bg-teal-500/10 px-5 py-3.5 text-sm font-semibold text-teal-400 transition hover:bg-teal-500/20"
              >
                <MapPin className="h-4 w-4" />
                India Craft Map
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-ivory-300/80">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-teal-400" />
                Explainable Local CV Scoring
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-teal-400" />
                Distinguishes Visual Match vs Official GI
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-teal-400" />
                PDF Verification Reports
              </span>
            </div>
          </div>

          {/* Right Hero Preview Mosaic */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gold-400/25 bg-navy-900/80 p-4 shadow-premium backdrop-blur">
              <div className="grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-xl border border-navy-700">
                  <img
                    src="/images/crafts/banarasi-saree.jpg"
                    alt="Banarasi Saree"
                    className="h-40 w-full object-cover"
                  />
                  <div className="bg-navy-950/90 px-3 py-2">
                    <p className="text-xs font-semibold text-gold-300">Banarasi Saree</p>
                    <p className="text-[11px] text-ivory-300/75">Varanasi, UP</p>
                  </div>
                </div>
                <div className="overflow-hidden rounded-xl border border-navy-700">
                  <img
                    src="/images/crafts/blue-pottery.jpg"
                    alt="Jaipur Blue Pottery"
                    className="h-40 w-full object-cover"
                  />
                  <div className="bg-navy-950/90 px-3 py-2">
                    <p className="text-xs font-semibold text-gold-300">Blue Pottery</p>
                    <p className="text-[11px] text-ivory-300/75">Jaipur, Rajasthan</p>
                  </div>
                </div>
                <div className="overflow-hidden rounded-xl border border-navy-700">
                  <img
                    src="/images/crafts/madhubani-painting.jpg"
                    alt="Madhubani Painting"
                    className="h-40 w-full object-cover"
                  />
                  <div className="bg-navy-950/90 px-3 py-2">
                    <p className="text-xs font-semibold text-gold-300">Madhubani Art</p>
                    <p className="text-[11px] text-ivory-300/75">Madhubani, Bihar</p>
                  </div>
                </div>
                <div className="overflow-hidden rounded-xl border border-navy-700">
                  <img
                    src="/images/crafts/channapatna-toys.jpg"
                    alt="Channapatna Toys"
                    className="h-40 w-full object-cover"
                  />
                  <div className="bg-navy-950/90 px-3 py-2">
                    <p className="text-xs font-semibold text-gold-300">Channapatna Toys</p>
                    <p className="text-[11px] text-ivory-300/75">Ramanagara, Karnataka</p>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl border border-teal-400/25 bg-teal-500/10 px-4 py-2.5 text-xs">
                <span className="font-medium text-teal-400">
                  Local CV Engine Ready • 10+ ODOP Reference Signatures
                </span>
                <Link href="/analyze" className="font-semibold text-gold-300 hover:underline">
                  Test Now →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORM STATISTICS */}
      <section className="border-b border-ivory-300 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          <div className="rounded-2xl border border-ivory-200 bg-ivory-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-navy-700/70">
              AI Image Analyses
            </p>
            <p className="mt-2 font-serif text-3xl font-bold text-navy-900">
              {analytics.summary.totalAnalyses}
            </p>
            <p className="mt-1 text-xs text-teal-600 font-medium">
              {analytics.summary.strongMatches} strong visual matches
            </p>
          </div>
          <div className="rounded-2xl border border-ivory-200 bg-ivory-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-navy-700/70">
              ODOP Reference Crafts
            </p>
            <p className="mt-2 font-serif text-3xl font-bold text-navy-900">
              {analytics.summary.referenceProducts}
            </p>
            <p className="mt-1 text-xs text-navy-700/70">
              Across {analytics.summary.odopDistrictsCount} Indian districts
            </p>
          </div>
          <div className="rounded-2xl border border-ivory-200 bg-ivory-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-navy-700/70">
              GI Reference Records
            </p>
            <p className="mt-2 font-serif text-3xl font-bold text-navy-900">
              {analytics.summary.giReferenceCount}
            </p>
            <p className="mt-1 text-xs text-gold-600 font-medium">
              Sample reference registry
            </p>
          </div>
          <div className="rounded-2xl border border-ivory-200 bg-ivory-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-navy-700/70">
              Registered Artisans
            </p>
            <p className="mt-2 font-serif text-3xl font-bold text-navy-900">
              {analytics.summary.registeredArtisans}
            </p>
            <p className="mt-1 text-xs text-terracotta-600 font-medium">
              Verified regional craft clusters
            </p>
          </div>
        </div>
      </section>

      {/* HOW AI ANALYSIS WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta-500">
            Explainable Computer Vision Workflow
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900">
            How CraftSure AI Evaluates Visual Similarity
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-700/80">
            Every uploaded photograph undergoes transparent multi-feature visual analysis—never
            a black-box claim of definitive certification.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {[
            {
              step: '01',
              title: 'Upload & Validate',
              desc: 'Securely validates JPG, PNG, or WebP signatures, image dimensions, and surface clarity.',
              icon: UploadCloud,
            },
            {
              step: '02',
              title: 'Feature Extraction',
              desc: 'Computes 12-bin hue histograms, dominant swatches, Sobel edge density, and texture entropy.',
              icon: Cpu,
            },
            {
              step: '03',
              title: 'ODOP Matching',
              desc: 'Compares extracted color, weave/carving texture, and geometry against verified ODOP records.',
              icon: ScanSearch,
            },
            {
              step: '04',
              title: 'Explainable Report',
              desc: 'Outputs Strong, Possible, or Insufficient status plus GI context and downloadable PDF.',
              icon: FileCheck2,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-premium"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-serif text-2xl font-bold text-ivory-300">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700/80">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SAMPLE CRAFT SHOWCASE / ODOP DISCOVERY */}
      <section className="border-y border-ivory-300 bg-ivory-100/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                ODOP Discovery Showcase
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900">
                Explore District Heritage Crafts
              </h2>
            </div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-terracotta-600"
            >
              View All ODOP Crafts <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/explore/${product.slug}`}
                className="group overflow-hidden rounded-2xl border border-ivory-300 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-premium"
              >
                <div className="relative h-52 overflow-hidden bg-navy-950">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 text-[11px] font-semibold text-gold-300 backdrop-blur">
                    {product.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl font-bold text-navy-900 group-hover:text-terracotta-600">
                    {product.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-navy-700/75">
                    <MapPin className="h-3.5 w-3.5 text-terracotta-500" />
                    {product.district}, {product.state}
                  </p>
                  <p className="mt-3 line-clamp-2 text-sm text-navy-700/80">
                    {product.culturalSignificance}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-ivory-200 pt-3 text-xs">
                    <span className="font-medium text-teal-600">{product.giStatus}</span>
                    <span className="font-semibold text-navy-900">Inspect →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GI INFORMATION SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-ivory-300 bg-navy-900 p-8 text-ivory-100 md:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-gold-400/15 px-3.5 py-1 text-xs font-semibold text-gold-300">
                <Award className="h-4 w-4" />
                Geographical Indication (GI) Awareness
              </div>
              <h2 className="font-serif text-3xl font-bold text-ivory-50">
                Visual Similarity vs. Official GI Certification
              </h2>
              <p className="text-sm leading-relaxed text-ivory-200/85">
                CraftSure AI clearly separates algorithmic visual resemblance from legal
                GI protection. Our sample GI reference repository educates buyers on
                registered craft regions while linking directly to the official IP India
                GI Registry for legal verification.
              </p>
              <div className="rounded-xl border border-terracotta-400/40 bg-terracotta-500/10 p-3.5 text-xs text-ivory-200 flex gap-2.5">
                <ShieldAlert className="h-5 w-5 shrink-0 text-terracotta-400" />
                <span>
                  Sample demonstration GI records are provided for reference. Always check
                  Authorized User details on IP India before asserting legal GI status.
                </span>
              </div>
            </div>
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {giRecords.map((gi) => (
                <div
                  key={gi.id}
                  className="rounded-2xl border border-navy-700 bg-navy-800/80 p-4"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                    {gi.giClass}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-bold text-ivory-50">
                    {gi.giName}
                  </h3>
                  <p className="mt-1 text-xs text-ivory-300/80">{gi.region}</p>
                  <p className="mt-2.5 inline-block rounded bg-teal-500/15 px-2 py-0.5 text-[11px] font-medium text-teal-400">
                    {gi.giTagStatus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED ARTISANS */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              Master Craftspeople
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900">
              Featured Regional Artisans
            </h2>
          </div>
          <Link
            href="/artisans"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-terracotta-600"
          >
            Browse Artisan Directory <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {artisans.map((art) => (
            <div
              key={art.id}
              className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 font-serif text-lg font-bold text-gold-400">
                  {art.name.charAt(0)}
                </div>
                {art.verifiedArtisan && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-teal-600">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-serif text-lg font-bold text-navy-900">
                {art.name}
              </h3>
              <p className="text-xs font-semibold text-terracotta-600">
                {art.workshopName}
              </p>
              <p className="mt-1 text-xs text-navy-700/75">
                {art.district}, {art.state} • {art.experienceYears} yrs exp.
              </p>
              <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-navy-700/80">
                {art.bio}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
