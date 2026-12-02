import Link from 'next/link';
import { Award, Cpu, Layers, ShieldAlert, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="rounded-3xl bg-navy-950 p-8 text-ivory-50 sm:p-12">
        <span className="inline-flex items-center gap-2 rounded-full bg-gold-400/15 px-3 py-1 text-xs font-semibold text-gold-300">
          <ShieldCheck className="h-4 w-4" />
          Cultural Preservation & Visual AI
        </span>
        <h1 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
          About CraftSure AI – ODOP Handicraft Assistant
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ivory-200/90 sm:text-base">
          CraftSure AI supports India&apos;s One District One Product (ODOP) initiative by
          combining local computer-vision feature extraction with structured geographical,
          material, and Geographical Indication (GI) reference records. Our goal is to help
          buyers, researchers, artisans, and administrators evaluate visual craft cues
          transparently.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-ivory-300 bg-white p-6">
          <Cpu className="h-7 w-7 text-gold-500" />
          <h2 className="mt-3 font-serif text-xl font-bold text-navy-900">
            Modular Vision Architecture
          </h2>
          <p className="mt-2 text-sm text-navy-700/80 leading-relaxed">
            Our local CV engine extracts 12-bin hue histograms, dominant color swatches,
            Sobel edge density, texture entropy, and 16×16 structural correlation via Sharp,
            with a clean adapter hook for future deep-learning CV endpoints.
          </p>
        </div>

        <div className="rounded-2xl border border-ivory-300 bg-white p-6">
          <Award className="h-7 w-7 text-teal-600" />
          <h2 className="mt-3 font-serif text-xl font-bold text-navy-900">
            Honest GI Distinction
          </h2>
          <p className="mt-2 text-sm text-navy-700/80 leading-relaxed">
            We explicitly distinguish algorithmic visual similarity from legal GI
            certification, Silk/Handloom Marks, and human cluster verification so buyers
            are never misled by automated scores.
          </p>
        </div>

        <div className="rounded-2xl border border-ivory-300 bg-white p-6">
          <Layers className="h-7 w-7 text-terracotta-500" />
          <h2 className="mt-3 font-serif text-xl font-bold text-navy-900">
            Three-Role Ecosystem
          </h2>
          <p className="mt-2 text-sm text-navy-700/80 leading-relaxed">
            Buyers analyze products and export PDF reports; Artisans register regional
            crafts and track submissions; Administrators curate ODOP, GI, and flagged
            analysis queues.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-terracotta-400/40 bg-terracotta-500/10 p-6 flex gap-3">
        <ShieldAlert className="h-6 w-6 shrink-0 text-terracotta-600" />
        <div className="text-sm text-navy-900 space-y-1">
          <p className="font-bold">Scientific & Legal Scope Notice</p>
          <p className="text-navy-700/85">
            CraftSure AI uses a synthetic demonstration dataset for ODOP & GI reference
            records. Visual scores reflect pixel-level similarity only and cannot replace
            tactile fiber testing or IP India GI Authorized User verification.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/analyze"
          className="rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-gold-300"
        >
          Try AI Image Analysis
        </Link>
        <Link
          href="/faq"
          className="rounded-xl border border-ivory-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900"
        >
          Read Help & FAQ
        </Link>
      </div>
    </div>
  );
}
