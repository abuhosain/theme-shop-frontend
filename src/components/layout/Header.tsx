import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSearch } from "@/context/SearchContext";
import { products, categories } from "@/data/products";
import brandLogo from "@/assets/brand-logo.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [mobileShopExpanded, setMobileShopExpanded] = useState(false);
  const [mobileCategoryExpanded, setMobileCategoryExpanded] = useState(false);
  const { totalItems } = useCart();
  const { query, setQuery } = useSearch();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout>>();

  const shopCategories = categories.filter((c) => c !== "All");

  // Quick suggestions based on query
  const suggestions =
    query.trim().length > 0
      ? products
          .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
          .slice(0, 4)
      : [];

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [searchOpen]);

  const handleSearchChange = (value: string) => {
    setQuery(value);
    if (value.length > 0) {
      navigate("/shop");
    }
  };

  const handleSuggestionClick = (id: string) => {
    setSearchOpen(false);
    setQuery("");
    navigate(`/product/${id}`);
  };

  const closeSearch = () => {
    setSearchOpen(false);
  };

  const handleDropdownEnter = (setter: (v: boolean) => void) => {
    clearTimeout(dropdownTimeout.current);
    setter(true);
  };

  const handleDropdownLeave = (setter: (v: boolean) => void) => {
    dropdownTimeout.current = setTimeout(() => setter(false), 150);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container-shop flex h-14 sm:h-16 items-center justify-between relative">
          {/* Mobile menu toggle */}
          <button
            className="mr-2 lg:hidden text-foreground p-1 z-10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Logo - centered on mobile */}
          <Link
            to="/"
            className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 flex items-center"
          >
            <img src={brandLogo} alt="Obiram" className="h-8 sm:h-10 w-auto object-contain" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8 ml-10">
            <Link
              to="/"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Home
            </Link>

            {/* Shop with dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter(setShopDropdownOpen)}
              onMouseLeave={() => handleDropdownLeave(setShopDropdownOpen)}
            >
              <Link
                to="/shop"
                className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Shop
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${shopDropdownOpen ? "rotate-180" : ""}`}
                />
              </Link>
              {shopDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2">
                  <div className="w-56 rounded-xl border border-border bg-background shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-2">
                      <Link
                        to="/shop"
                        onClick={() => setShopDropdownOpen(false)}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
                      >
                        All Products
                      </Link>
                      <div className="h-px bg-border my-1" />
                      {shopCategories.map((cat) => (
                        <Link
                          key={cat}
                          to={`/shop?category=${cat}`}
                          onClick={() => setShopDropdownOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                        >
                          {cat}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Category dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter(setCategoryDropdownOpen)}
              onMouseLeave={() => handleDropdownLeave(setCategoryDropdownOpen)}
            >
              <button className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                Category
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${categoryDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>
              {categoryDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2">
                  <div className="w-56 rounded-xl border border-border bg-background shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-2">
                      {shopCategories.map((cat) => (
                        <Link
                          key={cat}
                          to={`/shop?category=${cat}`}
                          onClick={() => setCategoryDropdownOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                        >
                          {cat}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* About Us */}
            <Link
              to="/about"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              About Us
            </Link>
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-0.5 sm:gap-1 ml-auto">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 sm:p-2.5 rounded-full text-foreground hover:bg-secondary transition-colors"
              aria-label="Search"
            >
              <Search size={18} className="sm:hidden" />
              <Search size={20} className="hidden sm:block" />
            </button>

            <Link
              to="/cart"
              className="relative p-2 sm:p-2.5 rounded-full text-foreground hover:bg-secondary transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag size={18} className="sm:hidden" />
              <ShoppingBag size={20} className="hidden sm:block" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground shadow-md ring-2 ring-background">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav className="border-t bg-background lg:hidden">
            <div className="container-shop flex flex-col py-4 gap-1">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
              >
                Home
              </Link>

              {/* Mobile Shop accordion */}
              <div>
                <button
                  onClick={() => setMobileShopExpanded(!mobileShopExpanded)}
                  className="w-full flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  Shop
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${mobileShopExpanded ? "rotate-180" : ""}`}
                  />
                </button>
                {mobileShopExpanded && (
                  <div className="ml-3 border-l border-border pl-3 mt-1 mb-2 flex flex-col gap-0.5 animate-in slide-in-from-top-1 duration-150">
                    <Link
                      to="/shop"
                      onClick={() => setMobileOpen(false)}
                      className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                    >
                      All Products
                    </Link>
                    {shopCategories.map((cat) => (
                      <Link
                        key={cat}
                        to={`/shop?category=${cat}`}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Category accordion */}
              <div>
                <button
                  onClick={() => setMobileCategoryExpanded(!mobileCategoryExpanded)}
                  className="w-full flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  Category
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${mobileCategoryExpanded ? "rotate-180" : ""}`}
                  />
                </button>
                {mobileCategoryExpanded && (
                  <div className="ml-3 border-l border-border pl-3 mt-1 mb-2 flex flex-col gap-0.5 animate-in slide-in-from-top-1 duration-150">
                    {shopCategories.map((cat) => (
                      <Link
                        key={cat}
                        to={`/shop?category=${cat}`}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
              >
                About Us
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100]">
          <div
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={closeSearch}
          />
          <div className="relative mx-auto w-full max-w-2xl px-4 pt-[15vh] animate-in slide-in-from-top-4 fade-in duration-300">
            <div className="rounded-2xl border bg-card shadow-2xl overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4">
                <Search size={20} className="flex-shrink-0 text-muted-foreground" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search for products..."
                  className="flex-1 bg-transparent text-lg text-foreground placeholder:text-muted-foreground outline-none"
                />
                {query ? (
                  <button
                    onClick={() => setQuery("")}
                    className="flex-shrink-0 rounded-full p-1 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    <X size={18} />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-flex items-center rounded-md border bg-secondary px-2 py-0.5 text-[11px] font-mono text-muted-foreground">
                    ESC
                  </kbd>
                )}
              </div>

              {suggestions.length > 0 && (
                <div className="border-t">
                  <p className="px-5 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Products
                  </p>
                  {suggestions.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => handleSuggestionClick(product.id)}
                      className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-secondary/60 transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-10 w-10 rounded-lg object-cover bg-secondary flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {product.category}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-foreground">
                        ${product.price.toFixed(2)}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {query.trim().length > 0 && suggestions.length === 0 && (
                <div className="border-t px-5 py-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    No products found for "
                    <span className="font-medium text-foreground">{query}</span>"
                  </p>
                </div>
              )}

              {!query.trim() && (
                <div className="border-t px-5 py-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Popular Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Leather", "Watch", "Sneakers", "Candle"].map((term) => (
                      <button
                        key={term}
                        onClick={() => handleSearchChange(term)}
                        className="rounded-full border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
