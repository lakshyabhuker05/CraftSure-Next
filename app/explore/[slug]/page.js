import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ExternalLink,
  Hammer,
  Layers,
  MapPin,
  ScanSearch,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { ensureDatabaseSeeded } from '@/lib/services/seedService';
import { readCollection } from '@/lib/storage/jsonDb';

export const dynamic = 'force-dynamic';

export default async function CraftDetailPage({ params }) {
  ensureDatabaseSeeded();
  const { slug } = await params;

  const products = readCollection('products');
  const product = products.find((p) => p.slug === slug || p.id === slug);
  if (!product) notFound();

  const artisans = readCollection('artisans');
  const giRecords = readCollection('giRecords');
  const artisan = artisans.find((a) => a.id === product.artisanId) || null;
  const giRecord = giRecords.find((g) => g.id === product.giRecordId) || null;

  const similar = products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.verificationStatus === 'verified' &&
        (p.category === product.category || p.state === product.state)
    )
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-700 hover:text-terracotta-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to ODOP Craft Explorer
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6 overflow-hidden rounded-3xl border border-ivory-300 bg-white shadow-premium">
          <img
            src={product.image}
            alt={product.name}
            className="h-[420px] w-full object-cover"
          />
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-gold-300">
              {product.category}
            </span>
            {product.odopDesignated && (
              <span className="rounded-full bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-600">
                ODOP Designated Cluster
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
            {product.name}
          </h1>

          <p className="flex items-center gap-2 text-sm font-medium text-navy-700/85">
            <MapPin className="h-4 w-4 text-terracotta-500" />
            {product.district} District, {product.state}
          </p>

          <p className="text-sm leading-relaxed text-navy-700/90">
            {product.culturalSignificance}
          </p>

          <div className="rounded-2xl border border-ivory-300 bg-white p-4 space-y-3">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-800">
                <Layers className="h-4 w-4 text-gold-500" />
                Traditional Materials
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(product.materials || []).map((m) => (
                  <span
                    key={m}
                    className="rounded-lg border border-ivory-300 bg-ivory-50 px-2.5 py-1 text-xs font-medium text-navy-900"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-800">
                <Hammer className="h-4 w-4 text-terracotta-500" />
                Production Techniques
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-navy-700/85">
                {(product.techniques || []).map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/analyze"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-gold-300 hover:bg-navy-800"
            >
              <ScanSearch className="h-4 w-4" />
              Compare Your Photo Against This Craft
            </Link>
            <Link
              href="/map"
              className="inline-flex items-center gap-2 rounded-xl border border-ivory-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-ivory-100"
            >
              <MapPin className="h-4 w-4 text-terracotta-500" />
              Locate on India Map
            </Link>
          </div>
        </div>
      </div>

      {/* GI Info + Artisan Info */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-ivory-300 bg-navy-900 p-6 text-ivory-100 space-y-3">
          <div className="flex items-center gap-2 text-gold-300">
            <Award className="h-5 w-5" />
            <h2 className="font-serif text-xl font-bold">
              Geographical Indication (GI) Reference
            </h2>
          </div>
          {giRecord ? (
            <>
              <p className="text-sm">
                <strong>GI Name:</strong> {giRecord.giName}
              </p>
              <p className="text-sm text-ivory-300">
                <strong>Class:</strong> {giRecord.giClass}
              </p>
              <p className="text-sm text-ivory-300">
                <strong>Protected Region:</strong> {giRecord.region}
              </p>
              <p className="text-xs text-ivory-300/85">{giRecord.registryReferenceNote}</p>
              <div className="rounded-xl border border-terracotta-400/35 bg-terracotta-500/10 p-3 text-xs flex gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-terracotta-400 mt-0.5" />
                <span>{giRecord.verificationDisclaimer}</span>
              </div>
              <a
                href={giRecord.officialRegistryUrl || 'https://search.ipindia.gov.in/GIRPublic/'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 hover:underline"
              >
                Verify on IP India GI Registry <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </>
          ) : (
            <p className="text-sm text-ivory-300/80">
              {product.giStatus} — No linked GI reference record yet.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-ivory-300 bg-white p-6 space-y-3">
          <div className="flex items-center gap-2 text-navy-900">
            <UserCheck className="h-5 w-5 text-teal-600" />
            <h2 className="font-serif text-xl font-bold">Artisan & Cluster Context</h2>
          </div>
          {artisan ? (
            <div className="space-y-2 text-sm text-navy-700/85">
              <p className="font-serif text-lg font-bold text-navy-900">{artisan.name}</p>
              <p className="font-semibold text-terracotta-600">{artisan.workshopName}</p>
              <p className="text-xs">
                {artisan.district}, {artisan.state} • {artisan.experienceYears} years experience
              </p>
              <p className="text-sm leading-relaxed pt-1">{artisan.bio}</p>
              <Link
                href="/artisans"
                className="inline-block pt-2 text-xs font-semibold text-navy-900 hover:text-terracotta-600"
              >
                Explore All Regional Artisans →
              </Link>
            </div>
          ) : (
            <p className="text-sm text-navy-700/80">
              Regional ODOP craft cluster record for {product.district}, {product.state}.
            </p>
          )}
        </div>
      </div>

      {/* Similar Handicrafts */}
      {similar.length > 0 && (
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy-900 mb-4">
            Similar Indian Handicrafts
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {similar.map((item) => (
              <Link
                key={item.id}
                href={`/explore/${item.slug}`}
                className="overflow-hidden rounded-2xl border border-ivory-300 bg-white shadow-sm hover:shadow-md transition"
              >
                <img src={item.image} alt={item.name} className="h-40 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-serif text-lg font-bold text-navy-900">{item.name}</h3>
                  <p className="text-xs text-navy-700/75">
                    {item.district}, {item.state}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
