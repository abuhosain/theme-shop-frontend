import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Minus, Plus, ChevronRight, ArrowRight } from "lucide-react";
import addToCartIcon from "@/assets/add-to-cart-2.png";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const isMobile = useIsMobile();
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  // Use real multiple images from product data
  const galleryImages = product ? product.images : [];

  useEffect(() => {
    if (!isMobile) return;
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  if (!product) {
    return (
      <Layout>
        <div className="container-shop py-20 text-center">
          <p className="text-muted-foreground">Product not found.</p>
          <Link to="/shop" className="text-accent hover:underline mt-4 inline-block">
            Back to Shop
          </Link>
        </div>
      </Layout>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    if (product.sizes && !selectedSize) {
      toast({ title: "Please select a size", variant: "destructive" });
      return;
    }
    addItem(product, quantity, selectedSize, selectedColor);
    toast({ title: `${product.name} added to cart` });
  };

  const handleBuyNow = () => {
    if (product.sizes && !selectedSize) {
      toast({ title: "Please select a size", variant: "destructive" });
      return;
    }
    addItem(product, quantity, selectedSize, selectedColor);
    navigate("/checkout");
  };

  return (
    <Layout>
      <div className="container-shop py-4 sm:py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6">
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight size={14} />
          <Link to="/shop" className="hover:text-foreground transition-colors">
            Shop
          </Link>
          <ChevronRight size={14} />
          <Link
            to={`/shop?category=${product.category}`}
            className="hover:text-foreground transition-colors"
          >
            {product.category}
          </Link>
          <ChevronRight size={14} />
          <span className="text-foreground font-medium truncate max-w-[150px] sm:max-w-none">
            {product.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="flex flex-col gap-3">
            <div className="aspect-square overflow-hidden rounded-xl sm:rounded-lg bg-secondary">
              <img
                src={galleryImages[selectedImage]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {galleryImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square overflow-hidden rounded-md sm:rounded-lg bg-secondary border-2 transition-colors ${
                    selectedImage === i
                      ? "border-accent"
                      : "border-transparent hover:border-border"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <h1 className="text-xl sm:text-3xl font-bold text-foreground mb-2 sm:mb-3">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <span className="text-xl sm:text-2xl font-bold text-foreground">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-sm sm:text-lg text-muted-foreground line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="text-[10px] sm:text-xs font-semibold bg-destructive/10 text-destructive px-2 py-0.5 rounded-full">
                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </span>
                </>
              )}
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4 sm:mb-6">
              {product.description}
            </p>

            {/* Colors */}
            {/* Colors */}
            {product.colors && (
              <div className="mb-5 sm:mb-6">
                <p className="text-xs sm:text-sm font-medium text-foreground mb-2.5">
                  Color{selectedColor ? ` — ${selectedColor}` : ""}
                </p>
                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 ${
                        selectedColor === color.name
                          ? "bg-foreground text-background ring-2 ring-foreground ring-offset-2 ring-offset-background"
                          : "bg-secondary text-foreground hover:ring-1 hover:ring-border hover:ring-offset-2 hover:ring-offset-background"
                      }`}
                    >
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && (
              <div className="mb-5 sm:mb-6">
                <p className="text-xs sm:text-sm font-medium text-foreground mb-2.5">
                  Size{selectedSize ? ` — ${selectedSize}` : ""}
                </p>
                <div className="flex flex-wrap gap-2.5 sm:gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`relative h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold transition-all duration-200 ${
                        selectedSize === size
                          ? "bg-foreground text-background ring-2 ring-foreground ring-offset-2 ring-offset-background scale-110"
                          : "bg-secondary text-foreground hover:scale-110 hover:ring-1 hover:ring-border hover:ring-offset-2 hover:ring-offset-background"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add + Buy Now */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex items-center border border-border rounded-full">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2.5 sm:p-3 text-foreground hover:bg-secondary transition-colors rounded-l-full"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-3 sm:px-4 text-xs sm:text-sm font-medium text-foreground min-w-[2rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2.5 sm:p-3 text-foreground hover:bg-secondary transition-colors rounded-r-full"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <button
                  onClick={handleAdd}
                  className="flex-1 flex items-center justify-center gap-2.5 rounded-full bg-foreground px-5 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-background hover:opacity-90 transition-all active:scale-[0.98]"
                >
                  <img src={addToCartIcon} alt="" className="h-[18px] w-[18px] invert dark:invert-0" />
                  Add to Cart
                </button>
              </div>
              <button
                onClick={handleBuyNow}
                className="w-full flex items-center justify-center gap-2.5 rounded-full bg-foreground px-5 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-background hover:opacity-90 transition-all active:scale-[0.98]"
              >
                Buy Now
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Accordion: Description & Details */}
            <Accordion
              type="multiple"
              defaultValue={["description"]}
              className="mt-6 sm:mt-8"
            >
              <AccordionItem value="description">
                <AccordionTrigger className="text-sm sm:text-base font-semibold text-foreground">
                  Product Description
                </AccordionTrigger>
                <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {product.description} Designed with meticulous attention to
                  detail, this product embodies quality craftsmanship and
                  thoughtful design. Every element has been carefully considered
                  to deliver a premium experience that stands the test of time.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="details">
                <AccordionTrigger className="text-sm sm:text-base font-semibold text-foreground">
                  Product Details
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    <li className="flex justify-between">
                      <span>Category</span>
                      <span className="text-foreground">{product.category}</span>
                    </li>
                    {product.sizes && (
                      <li className="flex justify-between">
                        <span>Available Sizes</span>
                        <span className="text-foreground">
                          {product.sizes.join(", ")}
                        </span>
                      </li>
                    )}
                    <li className="flex justify-between">
                      <span>SKU</span>
                      <span className="text-foreground">
                        ESS-{product.id.padStart(4, "0")}
                      </span>
                    </li>
                    <li className="flex justify-between">
                      <span>Availability</span>
                      <span className="text-foreground">In Stock</span>
                    </li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Upsell */}
        {(() => {
          const upsellProducts = products
            .filter((p) => p.id !== product.id)
            .slice(0, 4);
          if (upsellProducts.length === 0) return null;
          return (
            <section className="mt-10 sm:mt-16 pb-4">
              <h2 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">
                You May Also Like
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-4">
                {upsellProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          );
        })()}
        {isMobile && <div className="h-20" />}
      </div>

      {/* Sticky bottom Add to Cart bar — mobile only */}
      {isMobile && (
        <div
          className={`fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur-xl px-4 py-3 flex items-center gap-3 transition-transform duration-300 ${
            showStickyBar ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-bold text-foreground truncate">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-[10px] text-muted-foreground truncate">
              {product.name}
            </span>
          </div>
          <div className="flex items-center border border-border rounded-lg ml-auto">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 text-foreground"
            >
              <Minus size={14} />
            </button>
            <span className="px-2 text-xs font-medium text-foreground">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-2 text-foreground"
            >
              <Plus size={14} />
            </button>
          </div>
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-accent-foreground"
          >
            <img src={addToCartIcon} alt="" className="h-[14px] w-[14px] invert dark:invert-0" />
            Add
          </button>
        </div>
      )}
    </Layout>
  );
};

export default ProductDetail;
