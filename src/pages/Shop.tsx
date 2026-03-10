import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { ChevronUp, Check, SlidersHorizontal } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Layout from "@/components/layout/Layout";
import { useSearch } from "@/context/SearchContext";

type SortOption = "featured" | "best-selling" | "alpha-az" | "alpha-za" | "price-low" | "price-high" | "date-old" | "date-new";

const sortLabels: Record<SortOption, string> = {
  featured: "Featured",
  "best-selling": "Best selling",
  "alpha-az": "Alphabetically, A-Z",
  "alpha-za": "Alphabetically, Z-A",
  "price-low": "Price, low to high",
  "price-high": "Price, high to low",
  "date-old": "Date, old to new",
  "date-new": "Date, new to old",
};

const ITEMS_PER_PAGE = 8;

const Shop = () => {
  const [sort, setSort] = useState<SortOption>("featured");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const { query } = useSearch();
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) setSortOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case "alpha-az":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "alpha-za":
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "price-low":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        list.sort((a, b) => b.price - a.price);
        break;
      case "date-old":
        list.sort((a, b) => Number(a.id) - Number(b.id));
        break;
      case "date-new":
        list.sort((a, b) => Number(b.id) - Number(a.id));
        break;
      case "best-selling":
        list.sort((a, b) => b.reviews - a.reviews);
        break;
      case "featured":
      default:
        break;
    }
    return list;
  }, [sort, query]);

  const visibleProducts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + ITEMS_PER_PAGE, filtered.length));
  }, [filtered.length]);

  return (
    <Layout>
      <div className="container-shop py-6 sm:py-10">
        {/* Title */}
        <div className="mb-5 sm:mb-8">
          <h1 className="text-2xl sm:text-4xl font-bold text-foreground">Shop</h1>
          {query.trim() && (
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Searching for "<span className="font-medium text-foreground">{query.trim()}</span>"
            </p>
          )}
        </div>

        {/* Filter bar: item count + sort */}
        <div className="flex items-center justify-end gap-4 mb-6 sm:mb-8">
          <div ref={sortRef} className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <SlidersHorizontal size={14} />
              Sort
              <ChevronUp
                size={14}
                className={`transition-transform duration-200 ${sortOpen ? "" : "rotate-180"}`}
              />
            </button>
            {sortOpen && (
              <div className="absolute top-full right-0 mt-2 z-50 min-w-[220px] rounded-xl border border-border bg-background shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="py-2">
                  {(Object.entries(sortLabels) as [SortOption, string][]).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => {
                        setSort(key);
                        setVisibleCount(ITEMS_PER_PAGE);
                        setSortOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm transition-colors hover:bg-secondary/60 flex items-center gap-3"
                    >
                      <span className="w-4 flex-shrink-0">
                        {sort === key && <Check size={14} className="text-foreground" />}
                      </span>
                      <span className={sort === key ? "font-medium text-foreground" : "text-muted-foreground"}>
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 gap-y-6 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-8 sm:mt-12">
            <button
              onClick={loadMore}
              className="rounded-full bg-secondary px-6 py-2.5 text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors active:scale-95"
            >
              Load More ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg font-semibold text-foreground mb-1">No products found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Shop;
