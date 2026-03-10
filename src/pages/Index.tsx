import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import heroBanner from "@/assets/hero-banner.png";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Layout from "@/components/layout/Layout";

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[40vh] sm:h-[55vh] min-h-[280px] max-h-[600px] overflow-hidden">
      <img
        src={heroBanner}
        alt="Featured collection of curated lifestyle products"
        className="h-full w-full object-cover"
      />
    </section>

    {/* Featured Products */}
    <section className="container-shop py-12 sm:py-20">
      <div className="flex items-end justify-between mb-6 sm:mb-10">
        <div>
          <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-1 sm:mb-2">
            Curated for You
          </p>
          <h2 className="text-xl sm:text-3xl font-bold text-foreground">
            Featured Products
          </h2>
        </div>
        <Link
          to="/shop"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-accent transition-colors"
        >
          View All
          <ArrowRight size={15} />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 gap-y-6 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-8 text-center sm:hidden">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-accent transition-colors"
        >
          View All Products
          <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  </Layout>
);

export default Index;
