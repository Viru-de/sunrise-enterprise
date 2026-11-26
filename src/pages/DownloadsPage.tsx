import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ExternalLink,
  Eye,
  FileDown,
  FileText,
  Search,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import {
  DOWNLOAD_DOCUMENTS,
  type DownloadCategory,
  type DownloadDocument,
} from '../data/company';

const ORDERED_CATEGORIES: DownloadCategory[] = [
  'Product Catalogues',
  'Technical Specifications',
  'Reference Guides',
];

export function DownloadsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategoryParam = searchParams.get('category') || 'All';

  const availableCategories = useMemo(
    () =>
      ORDERED_CATEGORIES.filter((category) =>
        DOWNLOAD_DOCUMENTS.some((doc) => doc.category === category)
      ),
    []
  );

  const normalizedInitialCategory = availableCategories.includes(
    initialCategoryParam as DownloadCategory
  )
    ? initialCategoryParam
    : 'All';

  const [selectedCategory, setSelectedCategory] = useState<string>(normalizedInitialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [previewDoc, setPreviewDoc] = useState<DownloadDocument | null>(null);

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && availableCategories.includes(param as DownloadCategory)) {
      setSelectedCategory(param);
    } else if (!param) {
      setSelectedCategory('All');
    }
  }, [searchParams, availableCategories]);

  useEffect(() => {
    if (!previewDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewDoc]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const filteredDocs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DOWNLOAD_DOCUMENTS.filter((doc) => {
      const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.brandOrTopic.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Downloads & Catalogues', url: '/downloads/' },
  ];

  return (
    <>
      <SeoHead
        title="Downloads, Product Catalogues & Engineering Charts | Sunrise Enterprises Bengaluru"
        description="Download genuine Sunrise Enterprises PDF product catalogues (Yamayo, Eclatorq, CP Grat-Ex, Ultra, AIM Gauges, Kristeel), ISO tolerance tables, torque charts, and engineering guides."
        canonicalPath="/downloads/"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Technical Library · Verified Company PDFs"
        title="Technical Downloads & Product Catalogues"
        description="Access product catalogues, dimensional tolerance specifications, torque conversion tables, and engineering reference PDFs published by Sunrise Enterprises, Bengaluru."
        breadcrumbs={breadcrumbs}
        backgroundImage="/assets/sunrise/SUNRISE-ENTERPRISES-CATALOGUE-COVER-PAGE-scaled.webp"
        imageAlt="Sunrise Enterprises official industrial product catalogue cover"
        objectPosition="right center"
      />

      {/* Search & Filter Controls */}
      <section className="bg-[#F3F7FB] border-b border-[#DCE5EF] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Filter Tabs (only categories with available documents) */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter documents by category">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => handleCategoryChange('All')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#07192E] text-white'
                  : 'bg-white text-[#231F20] border border-[#DCE5EF] hover:border-[#0065B3]'
              }`}
            >
              All Documents ({DOWNLOAD_DOCUMENTS.length})
            </button>
            {availableCategories.map((category) => {
              const count = DOWNLOAD_DOCUMENTS.filter((d) => d.category === category).length;
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0065B3] text-white'
                      : 'bg-white text-[#231F20] border border-[#DCE5EF] hover:border-[#0065B3]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-[#647080] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search catalogues, torque, ISO, Yamayo..."
              aria-label="Search downloadable PDF documents"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#DCE5EF] rounded-lg text-[#231F20] placeholder:text-[#647080] focus:border-[#0065B3] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Documents List */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#4A5565] tabular-nums">
              Showing <strong className="text-[#231F20]">{filteredDocs.length}</strong>{' '}
              {filteredDocs.length === 1 ? 'document' : 'documents'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </p>
            <Link
              to="/authorizations/"
              className="text-xs font-semibold text-[#0065B3] hover:text-[#004E8C]"
            >
              View Dealership Certificates &rarr;
            </Link>
          </div>

          {filteredDocs.length === 0 ? (
            <div className="rounded-xl border border-[#DCE5EF] bg-[#F3F7FB] p-10 text-center space-y-3">
              <p className="text-base font-semibold text-[#231F20]">
                No documents matched &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('All');
                }}
                className="btn-brand-primary px-4 py-2 text-xs cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDocs.map((doc) => (
                <article
                  key={doc.id}
                  className="rounded-xl border border-[#DCE5EF] bg-white hover:border-[#0065B3] hover:shadow-[0_10px_28px_rgba(0,101,179,0.08)] transition-all flex flex-col overflow-hidden"
                >
                  {doc.coverImage && (
                    <div className="aspect-[16/9] bg-[#F3F7FB] border-b border-[#DCE5EF] p-3 flex items-center justify-center overflow-hidden">
                      <SafeImage
                        src={doc.coverImage}
                        alt={`${doc.title} cover`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#EBF4FC] text-[#0065B3] shrink-0">
                          <FileText className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-medium text-[#647080] tabular-nums pt-1">
                          PDF · {doc.fileSizeLabel}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-[#0065B3]">
                          {doc.category} · {doc.brandOrTopic}
                        </p>
                        <h2 className="text-base font-semibold text-[#231F20] leading-snug">
                          {doc.title}
                        </h2>
                      </div>

                      <p className="text-sm text-[#4A5565] leading-relaxed">{doc.description}</p>
                    </div>

                    <div className="pt-3 border-t border-[#DCE5EF] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(doc)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#231F20] hover:text-[#0065B3] cursor-pointer transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Preview PDF</span>
                      </button>

                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download={doc.fileName}
                        className="btn-brand-primary px-3 py-1.5 text-xs"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PDF Preview Modal */}
      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewDoc.title}`}
          className="fixed inset-0 z-50 bg-[#07192E]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="max-w-5xl w-full h-[88vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#DCE5EF] bg-[#F3F7FB] flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0065B3] tabular-nums">
                  {previewDoc.category} · {previewDoc.brandOrTopic} · {previewDoc.fileSizeLabel}
                </p>
                <h2 className="text-base font-bold text-[#231F20] truncate">
                  {previewDoc.title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={previewDoc.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-secondary px-3 py-1.5 text-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open in Tab</span>
                </a>
                <a
                  href={previewDoc.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={previewDoc.fileName}
                  className="btn-brand-primary px-3.5 py-1.5 text-xs"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Close PDF preview"
                  className="p-2 rounded-lg border border-[#DCE5EF] bg-white text-[#231F20] hover:bg-[#F3F7FB] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#F3F7FB] relative">
              <iframe
                src={previewDoc.fileUrl}
                title={previewDoc.title}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
