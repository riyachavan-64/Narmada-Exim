import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Search, X, ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type Product } from '../data/catalogue';
import { SafeImage } from '../components/SafeImage';
import { RiverDivider } from '../components/RiverDivider';

interface ProductsPageProps {
  initialCategory: string;
  initialQuery: string;
  onSyncParams: (category: string, query: string) => void;
  onNavigate: (hash: string) => void;
}

export function ProductsPage({
  initialCategory,
  initialQuery,
  onSyncParams,
  onNavigate,
}: ProductsPageProps) {
  const validCategoryIds = useMemo(() => new Set(CATEGORIES.map((c) => c.id)), []);
  const normalizedInitial = validCategoryIds.has(initialCategory) ? initialCategory : 'all';

  const [category, setCategory] = useState<string>(normalizedInitial);
  const [query, setQuery] = useState<string>(initialQuery);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    CATEGORIES.forEach((c) => {
      map[c.id] = normalizedInitial !== 'all' || initialQuery.trim().length > 0;
    });
    return map;
  });

  useEffect(() => {
    const nextCat = validCategoryIds.has(initialCategory) ? initialCategory : 'all';
    setCategory(nextCat);
    setQuery(initialQuery);
    if (nextCat !== 'all' || initialQuery.trim().length > 0) {
      setExpandedCategories((prev) => {
        const next = { ...prev };
        CATEGORIES.forEach((c) => {
          next[c.id] = nextCat === 'all' ? true : c.id === nextCat;
        });
        return next;
      });
    }
  }, [initialCategory, initialQuery, validCategoryIds]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    CATEGORIES.forEach((cat) => {
      counts[cat.id] = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo<Product[]>(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = category === 'all' || p.categoryId === category;
      if (!catMatch) return false;
      if (!q) return true;
      const cat = CATEGORIES.find((c) => c.id === p.categoryId);
      const haystack = [
        p.name,
        p.description,
        p.variants || '',
        p.applications.join(' '),
        p.characteristics.join(' '),
        cat ? cat.name : '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  const visibleCategories = useMemo(() => {
    return CATEGORIES.filter((cat) => {
      if (category !== 'all' && cat.id !== category) return false;
      return filteredProducts.some((p) => p.categoryId === cat.id);
    });
  }, [category, filteredProducts]);

  function handleSelectCategory(catId: string) {
    setCategory(catId);
    onSyncParams(catId, query);
    if (catId !== 'all') {
      setExpandedCategories((prev) => ({ ...prev, [catId]: true }));
    } else if (!query.trim()) {
      const collapsed: Record<string, boolean> = {};
      CATEGORIES.forEach((c) => {
        collapsed[c.id] = false;
      });
      setExpandedCategories(collapsed);
    }
  }

  function handleQueryChange(nextQuery: string) {
    setQuery(nextQuery);
    onSyncParams(category, nextQuery);
    if (nextQuery.trim().length > 0) {
      const allOpen: Record<string, boolean> = {};
      CATEGORIES.forEach((c) => {
        allOpen[c.id] = true;
      });
      setExpandedCategories(allOpen);
    }
  }

  function handleResetFilters() {
    setCategory('all');
    setQuery('');
    onSyncParams('all', '');
    const collapsed: Record<string, boolean> = {};
    CATEGORIES.forEach((c) => {
      collapsed[c.id] = false;
    });
    setExpandedCategories(collapsed);
  }

  function toggleCategoryAccordion(catId: string) {
    setExpandedCategories((prev) => ({ ...prev, [catId]: !prev[catId] }));
  }

  const activeCategoryObj = CATEGORIES.find((c) => c.id === category);
  const scopeLabel = activeCategoryObj ? activeCategoryObj.name : 'All Categories';
  const hasFilters = category !== 'all' || query.trim().length > 0;

  return (
    <>
      <section className="relative bg-[#0f3a42] text-white py-12 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 pb-4">
          <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#e27a3f] mb-2">
            Ingredient Portfolio
          </p>
          <h1 className="text-[clamp(1.75rem,3vw,2.375rem)] font-bold text-white m-0">
            Product Catalogue
          </h1>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <RiverDivider fill="#f4fafa" variant="banner" />
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#f4fafa]">
        <div className="max-w-[1200px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Desktop Sticky Sidebar */}
          <aside
            aria-label="Product categories"
            className="hidden lg:block sticky top-[116px] bg-white border border-[#d8e6e8] rounded-[10px] p-4"
          >
            <h2 className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#567379] px-2 mb-3">
              Categories
            </h2>
            <ul className="flex flex-col gap-1 list-none m-0 p-0">
              <li>
                <button
                  type="button"
                  onClick={() => handleSelectCategory('all')}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-[6px] text-left text-[14.5px] transition-colors cursor-pointer ${
                    category === 'all'
                      ? 'bg-[#e6f4f6] text-[#0f3a42] font-semibold border border-[#bbe0e5]'
                      : 'text-[#0f3a42] font-medium border border-transparent hover:bg-[#f4fafa] hover:text-[#118a99]'
                  }`}
                >
                  <span>All Products</span>
                  <span
                    className={`tabular-nums text-[12px] font-semibold shrink-0 ${
                      category === 'all' ? 'text-[#118a99]' : 'text-[#567379]'
                    }`}
                  >
                    {PRODUCTS.length}
                  </span>
                </button>
              </li>

              {CATEGORIES.map((cat) => {
                const isActive = category === cat.id;
                return (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectCategory(cat.id)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-[6px] text-left text-[14px] leading-snug transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#e6f4f6] text-[#0f3a42] font-semibold border border-[#bbe0e5]'
                          : 'text-[#0f3a42] font-medium border border-transparent hover:bg-[#f4fafa] hover:text-[#118a99]'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span
                        className={`tabular-nums text-[12px] font-semibold shrink-0 ${
                          isActive ? 'text-[#118a99]' : 'text-[#567379]'
                        }`}
                      >
                        {categoryCounts[cat.id]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Main Catalogue Column */}
          <div>
            {/* Search & Mobile Filter Controls */}
            <div className="bg-white border border-[#d8e6e8] rounded-[10px] p-4 mb-6 flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="relative flex-1">
                  <label htmlFor="product-search" className="sr-only">
                    Search products
                  </label>
                  <Search
                    className="w-[18px] h-[18px] text-[#567379] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="product-search"
                    type="search"
                    value={query}
                    onChange={(e) => handleQueryChange(e.target.value)}
                    placeholder="Search ingredients, grades or applications (e.g., Creatine, WPC 80, Cocoa)..."
                    autoComplete="off"
                    className="w-full min-h-[44px] pl-10 pr-10 rounded-[6px] bg-[#f4fafa] border border-[#b9d1d5] text-[15px] text-[#0f3a42] placeholder:text-[#567379] focus:outline-none focus:border-[#118a99] focus:bg-white focus:ring-3 focus:ring-[#118a99]/15 transition-colors"
                  />
                  {query.length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleQueryChange('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[6px] flex items-center justify-center text-[#567379] hover:text-[#0f3a42] hover:bg-[#d8e6e8] transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="lg:hidden sm:min-w-[240px]">
                  <label htmlFor="mobile-category-select" className="sr-only">
                    Filter by category
                  </label>
                  <select
                    id="mobile-category-select"
                    value={category}
                    onChange={(e) => handleSelectCategory(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-[6px] bg-[#f4fafa] border border-[#b9d1d5] text-[15px] text-[#0f3a42] focus:outline-none focus:border-[#118a99] focus:bg-white"
                  >
                    <option value="all">All Products ({PRODUCTS.length})</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name} ({categoryCounts[cat.id]})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-[14px] text-[#3d5a60]">
                <span aria-live="polite" className="tabular-nums">
                  {query.trim()
                    ? `Showing ${filteredProducts.length} ${
                        filteredProducts.length === 1 ? 'product' : 'products'
                      } in ${scopeLabel} matching "${query.trim()}"`
                    : `Showing ${filteredProducts.length} ${
                        filteredProducts.length === 1 ? 'product' : 'products'
                      } in ${scopeLabel}`}
                </span>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="font-heading text-[14px] font-semibold text-[#118a99] hover:text-[#b3561f] underline underline-offset-2 cursor-pointer"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            {/* Results */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#d8e6e8] rounded-[10px] py-12 px-6 text-center">
                <h3 className="text-[20px] font-bold text-[#0f3a42] mb-2">
                  No matching ingredients found
                </h3>
                <p className="text-[#3d5a60] max-w-[460px] mx-auto mb-5 text-[15px]">
                  No products matched your current search or category filter. Clear your filters to browse all {PRODUCTS.length} ingredients, or contact us directly if you are looking for a specific grade.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center justify-center font-heading text-[15px] font-semibold min-h-[44px] px-5.5 rounded-[6px] bg-[#b3561f] hover:bg-[#994718] text-white whitespace-nowrap cursor-pointer transition-colors"
                >
                  Show All Products
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {visibleCategories.map((cat) => {
                  const catProducts = filteredProducts.filter((p) => p.categoryId === cat.id);
                  const isExpanded = Boolean(expandedCategories[cat.id]);
                  const listId = `cat-products-${cat.id}`;

                  return (
                    <section key={cat.id} aria-labelledby={`cat-heading-${cat.id}`}>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={listId}
                        onClick={() => toggleCategoryAccordion(cat.id)}
                        className="w-full flex flex-col sm:flex-row sm:items-center gap-4 bg-white border border-[#d8e6e8] border-t-[3px] border-t-[#118a99] rounded-[10px] p-5 text-left hover:border-[#b9d1d5] hover:shadow-[0_1px_3px_rgba(15,58,66,0.06)] transition-all cursor-pointer"
                      >
                        <div className="w-[84px] h-[84px] sm:w-[96px] sm:h-[96px] aspect-square rounded-[6px] overflow-hidden shrink-0 border border-[#d8e6e8] bg-[#f4fafa]">
                          <SafeImage
                            src={cat.image}
                            alt={cat.imageAlt}
                            width={96}
                            height={96}
                            loading="lazy"
                            className="w-full h-full object-contain"
                            fallbackLabel={cat.name}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mb-1">
                            <h2
                              id={`cat-heading-${cat.id}`}
                              className="text-[20px] font-bold text-[#0f3a42] m-0"
                            >
                              {cat.name}
                            </h2>
                            <span className="text-[13px] text-[#567379] tabular-nums whitespace-nowrap">
                              {catProducts.length}{' '}
                              {catProducts.length === 1 ? 'product' : 'products'}
                            </span>
                          </div>
                          <p className="text-[15px] text-[#3d5a60] m-0">{cat.description}</p>
                        </div>

                        <span
                          className={`self-end sm:self-center w-9 h-9 rounded-[6px] inline-flex items-center justify-center shrink-0 transition-all duration-150 ${
                            isExpanded
                              ? 'bg-[#e6f4f6] text-[#0f3a42] rotate-180'
                              : 'bg-[#f4fafa] text-[#118a99]'
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown className="w-5 h-5" />
                        </span>
                      </button>

                      {isExpanded && (
                        <div id={listId} className="flex flex-col gap-3 mt-3">
                          {catProducts.map((product) => (
                            <article
                              key={product.id}
                              className="bg-white border border-[#d8e6e8] rounded-[10px] hover:border-[#118a99] hover:shadow-[0_1px_3px_rgba(15,58,66,0.06)] transition-all"
                            >
                              <a
                                href={`#/products/${product.id}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onNavigate(`#/products/${product.id}`);
                                }}
                                className="group flex items-center gap-4 px-5 py-4 text-inherit no-underline"
                              >
                                <div className="w-[72px] h-[72px] sm:w-[80px] sm:h-[80px] aspect-square rounded-[8px] overflow-hidden shrink-0 border border-[#d8e6e8] bg-[#f4fafa]">
                                  <SafeImage
                                    src={product.image}
                                    alt={product.imageAlt}
                                    width={80}
                                    height={80}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
                                    fallbackLabel={product.name}
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h3 className="font-heading text-[16.5px] font-bold text-[#0f3a42] group-hover:text-[#118a99] transition-colors mb-1">
                                    {product.name}
                                  </h3>
                                  <p className="text-[14.5px] text-[#3d5a60] m-0">
                                    {product.description}
                                  </p>
                                </div>
                                <ArrowRight
                                  className="w-4 h-4 text-[#118a99] shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                                  aria-hidden="true"
                                />
                              </a>
                            </article>
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
