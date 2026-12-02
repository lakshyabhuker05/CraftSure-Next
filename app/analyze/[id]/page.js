import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ExternalLink,
  Layers,
  MapPin,
  Palette,
  ScanSearch,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { ensureDatabaseSeeded } from '@/lib/services/seedService';
import { findById } from '@/lib/storage/jsonDb';
import StatusBadge from '@/components/ui/StatusBadge';
import PdfDownloadButton from '@/components/analysis/PdfDownloadButton';

export const dynamic = 'force-dynamic';

export default async function AnalysisResultPage({ params }) {
  ensureDatabaseSeeded();
  const { id } = await params;
  const analysis = findById('imageAnalyses', id);

  if (!analysis) {
    notFound();
  }

  const features = analysis.extractedFeatures || {};

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/analyze"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-700 hover:text-terracotta-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Analyze Another Image
          </Link>
          <h1 className="mt-2 font-serif text-3xl font-bold text-navy-900">
            Visual Analysis Report
          </h1>
          <p className="text-xs text-navy-700/75">
            Analysis ID: <span className="font-mono font-semibold">{analysis.id}</span> •{' '}
            {new Date(analysis.createdAt).toLocaleString('en-IN')}
          </p>
        </div>

        <PdfDownloadButton analysis={analysis} />
      </div>

      {/* Explicit Indicative Distinction Banner */}
      <div className="rounded-2xl border border-terracotta-500/35 bg-terracotta-500/10 p-4 flex gap-3">
        <ShieldAlert className="h-5 w-5 shrink-0 text-terracotta-600 mt-0.5" />
        <div className="text-xs leading-relaxed text-navy-900">
          <strong>Indicative AI Visual Similarity Report Only:</strong> A high visual
          similarity score indicates appearance alignment with sample ODOP reference
          photographs. It does <strong>not</strong> constitute definitive authenticity,
          material purity verification, or official Geographical Indication (GI)
          certification.
        </div>
      </div>

      {/* Top Overview Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-ivory-300 bg-white p-4 shadow-sm">
          <div className="overflow-hidden rounded-xl bg-ivory-100 border border-ivory-200">
            <img
              src={analysis.imageUrl}
              alt={analysis.possibleCraftName}
              className="h-72 w-full object-contain"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-navy-700/75">
            <span className="truncate max-w-[210px]">{analysis.originalFileName}</span>
            <span>{features.dimensions || 'Image analyzed'}</span>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm flex flex-col justify-between space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gold-600">
                {analysis.predictedCategory}
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
                {analysis.possibleCraftName}
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-navy-700/80">
                <MapPin className="h-4 w-4 text-terracotta-500" />
                Possible Origin: {analysis.possibleDistrict}, {analysis.possibleState}
              </p>
            </div>
            <StatusBadge status={analysis.resultStatus} />
          </div>

          {/* Score + Confidence Meter */}
          <div className="grid gap-4 rounded-xl bg-ivory-50 p-4 border border-ivory-200 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold uppercase text-navy-700/70">
                Visual Similarity
              </p>
              <p className="mt-1 font-serif text-3xl font-bold text-navy-900">
                {analysis.visualSimilarityScore}%
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase text-navy-700/70">
                Confidence Level
              </p>
              <p className="mt-1 font-serif text-2xl font-bold text-teal-600">
                {analysis.confidenceLevel}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase text-navy-700/70">
                Edge / Texture
              </p>
              <p className="mt-1 text-sm font-semibold text-navy-900">
                {features.edgeDensityPct ?? 0}% Edge • {features.textureEntropyPct ?? 0}%
                Entropy
              </p>
              <p className="text-xs text-navy-700/70">
                Symmetry: {features.symmetryPct ?? 0}%
              </p>
            </div>
          </div>

          {/* Dominant Swatches */}
          {Array.isArray(features.dominantSwatches) && features.dominantSwatches.length > 0 && (
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-800 mb-2">
                <Palette className="h-3.5 w-3.5 text-gold-500" />
                Extracted Dominant Color Swatches
              </p>
              <div className="flex flex-wrap gap-2">
                {features.dominantSwatches.map((sw, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-lg border border-ivory-300 bg-ivory-50 px-2.5 py-1.5 text-xs"
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-navy-900/20"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <span className="font-medium text-navy-900">{sw.label}</span>
                    <span className="font-mono text-[11px] text-navy-700/70">
                      {Math.round(sw.ratio * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4-Way Distinction Card */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: '1. Visual Similarity',
            text: `${analysis.visualSimilarityScore}% feature match across color histogram, Sobel edge density, and structural layout.`,
            accent: 'border-teal-500/35 bg-teal-500/5',
          },
          {
            title: '2. AI Authenticity Indicator',
            text: `Classified as "${analysis.resultStatus}" (${analysis.confidenceLevel} confidence). Algorithmic indicator only.`,
            accent: 'border-gold-400/50 bg-gold-400/10',
          },
          {
            title: '3. GI Reference Info',
            text: analysis.giInformation
              ? `${analysis.giInformation.giName} (${analysis.giInformation.giTagStatus}). Confirm on IP India.`
              : 'No direct GI reference linked to this result.',
            accent: 'border-navy-700/25 bg-white',
          },
          {
            title: '4. Human Certification',
            text: 'Not human-certified. Obtain Silk/Handloom Mark or cluster inspection for official verification.',
            accent: 'border-terracotta-500/35 bg-terracotta-500/5',
          },
        ].map((card) => (
          <div key={card.title} className={`rounded-2xl border p-4 ${card.accent}`}>
            <p className="text-xs font-bold text-navy-900">{card.title}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-navy-700/85">{card.text}</p>
          </div>
        ))}
      </div>

      {/* Observations + Materials + Techniques */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-ivory-300 bg-white p-6">
          <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-navy-900">
            <ScanSearch className="h-5 w-5 text-gold-500" />
            Pattern & Motif Observations
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-navy-700/85">
            {(analysis.patternObservations || []).map((obs, idx) => (
              <li key={idx} className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600 mt-0.5" />
                <span>{obs}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-ivory-300 bg-white p-6">
          <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-navy-900">
            <Layers className="h-5 w-5 text-terracotta-500" />
            Material Indicators
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-navy-700/85">
            {(analysis.materialIndicators || []).map((obs, idx) => (
              <li key={idx} className="flex gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-gold-500 mt-0.5" />
                <span>{obs}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-ivory-300 bg-white p-6">
          <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-navy-900">
            <Award className="h-5 w-5 text-teal-600" />
            Technique Indicators
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-navy-700/85">
            {(analysis.techniqueIndicators || []).map((obs, idx) => (
              <li key={idx} className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600 mt-0.5" />
                <span>{obs}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Matching Reference Products */}
      <div className="rounded-2xl border border-ivory-300 bg-white p-6">
        <h3 className="font-serif text-xl font-bold text-navy-900">
          Closest Matching ODOP Reference Products
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(analysis.matchingReferences || []).map((ref) => (
            <Link
              key={ref.productId}
              href={`/explore/${ref.slug}`}
              className="group overflow-hidden rounded-xl border border-ivory-300 bg-ivory-50 transition hover:border-gold-400 hover:shadow-md"
            >
              <img
                src={ref.image}
                alt={ref.name}
                className="h-36 w-full object-cover"
              />
              <div className="p-3.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-serif text-base font-bold text-navy-900 group-hover:text-terracotta-600">
                    {ref.name}
                  </p>
                  <span className="rounded-full bg-navy-900 px-2 py-0.5 text-xs font-bold text-gold-300">
                    {ref.similarityScore}%
                  </span>
                </div>
                <p className="text-xs text-navy-700/75">
                  {ref.district}, {ref.state}
                </p>
                {ref.breakdown && (
                  <p className="text-[11px] text-navy-700/70">
                    Color {ref.breakdown.colorSimilarity}% • Texture{' '}
                    {ref.breakdown.textureSimilarity}% • Structure{' '}
                    {ref.breakdown.structuralSimilarity}%
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* GI Information & Limitations */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-ivory-300 bg-navy-900 p-6 text-ivory-100">
          <h3 className="font-serif text-xl font-bold text-gold-300">
            Geographical Indication (GI) Context
          </h3>
          {analysis.giInformation ? (
            <div className="mt-3 space-y-2.5 text-sm">
              <p>
                <span className="text-ivory-300/75">Reference Craft:</span>{' '}
                <strong>{analysis.giInformation.giName}</strong>
              </p>
              <p>
                <span className="text-ivory-300/75">GI Class:</span>{' '}
                {analysis.giInformation.giClass}
              </p>
              <p>
                <span className="text-ivory-300/75">Region:</span>{' '}
                {analysis.giInformation.region}
              </p>
              <p className="text-xs text-ivory-300/85 pt-1">
                {analysis.giInformation.registryReferenceNote}
              </p>
              <a
                href={analysis.giInformation.officialRegistryUrl || 'https://search.ipindia.gov.in/GIRPublic/'}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 hover:underline"
              >
                Verify on Official IP India GI Registry <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ) : (
            <p className="mt-3 text-sm text-ivory-300/80">
              No GI reference record was matched with sufficient confidence for this image.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-ivory-300 bg-white p-6">
          <h3 className="font-serif text-xl font-bold text-navy-900">
            Verification Limitations
          </h3>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-navy-700/85">
            {(analysis.verificationLimitations || []).map((lim, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-bold text-terracotta-500">•</span>
                <span>{lim}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
