'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Award, Filter, MapPin, Search, Sparkles } from 'lucide-react';

export default function ExplorePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [giOnly, setGiOnly] = useState(false);
  const [sort, setSort] = useState('popular');

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then((d) => setProducts(d.products || []))
      .finally(() => setLoading(false));
  }, []);

  const states = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.state))).sort()],
    [products]
  );
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.category))).sort()],
    [products]
  );

  const filtered = useMemo(() => {
    let list = [...products];
    if (q.trim()) {
      const term = q.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.district.toLowerCase().includes(term) ||
          p.state.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          (p.materials || []).some((m) => m.toLowerCase().includes(term))
      );
    }
    if (stateFilter !== 'All') list = list.filter((p) => p.state === stateFilter);
    if (categoryFilter !== 'All') list = list.filter((p) => p.category === categoryFilter);
    if (giOnly) list = list.filter((p) => Boolean(p.giRecordId));

    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'newest') {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else {
      list.sort((a, b) => (b.views || 0) - (a.views || 0));
    }
    return list;
  }, [products, q, stateFilter, categoryFilter, giOnly, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-600">
            <Sparkles className="h-3.5 w-3.5" />
            One District One Product Discovery
          </span>
          <h1 className="mt-1 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
            ODOP Handicraft Explorer
          </h1>
          <p className="mt-1.5 text-sm text-navy-700/80">
            Browse regional Indian handicrafts, traditional materials, production techniques,
            and GI reference metadata.
          </p>
        </div>
        <Link
          href="/map"
          className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-gold-300"
        >
          <MapPin className="h-4 w-4" />
          Open Interactive India Map
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="grid gap-3 rounded-2xl border border-ivory-300 bg-white p-4 shadow-sm md:grid-cols-12 md:items-center">
        <div className="relative md:col-span-4">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-navy-700/50" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search craft, district, state, material..."
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 pl-9 pr-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
          />
        </div>
        <div className="md:col-span-3">
          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm"
          >
            {states.map((st) => (
              <option key={st} value={st}>
                {st === 'All' ? 'All States / UTs' : st}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Craft Categories' : cat}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm"
          >
            <option value="popular">Most Viewed</option>
            <option value="name">Name (A–Z)</option>
            <option value="newest">Newest</option>
          </select>
        </div>
        <div className="md:col-span-12 flex flex-wrap items-center justify-between gap-3 border-t border-ivory-200 pt-3 text-xs">
          <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-navy-800">
            <input
              type="checkbox"
              checked={giOnly}
              onChange={(e) => setGiOnly(e.target.checked)}
              className="rounded border-ivory-300 text-gold-500 focus:ring-gold-500"
            />
            <Award className="h-3.5 w-3.5 text-gold-600" />
            Show GI-linked crafts only
          </label>
          <span className="flex items-center gap-1 text-navy-700/70">
            <Filter className="h-3.5 w-3.5" />
            Showing {filtered.length} of {products.length} reference crafts
          </span>
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-80 animate-pulse rounded-2xl bg-ivory-200" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-ivory-300 bg-white p-12 text-center">
          <p className="font-serif text-xl font-bold text-navy-900">No crafts matched your filters</p>
          <p className="mt-1 text-sm text-navy-700/75">
            Try clearing your search query or switching state/category filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <Link
              key={product.id}
              href={`/explore/${product.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-ivory-300 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-premium"
            >
              <div className="relative h-52 overflow-hidden bg-navy-950">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 text-[11px] font-semibold text-gold-300">
                  {product.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h2 className="font-serif text-xl font-bold text-navy-900 group-hover:text-terracotta-600">
                    {product.name}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-navy-700/75">
                    <MapPin className="h-3.5 w-3.5 text-terracotta-500" />
                    {product.district}, {product.state}
                  </p>
                  <p className="mt-3 line-clamp-2 text-sm text-navy-700/80">
                    {product.culturalSignificance}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(product.materials || []).slice(0, 2).map((mat) => (
                      <span
                        key={mat}
                        className="rounded-md bg-ivory-100 px-2 py-0.5 text-[11px] font-medium text-navy-800"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-ivory-200 pt-3 text-xs">
                  <span className="font-medium text-teal-600">{product.giStatus}</span>
                  <span className="font-semibold text-navy-900">View Details →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
