import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { useState } from "react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import addToCartIcon from "@/assets/add-to-cart-icon.png";

const ProductCard = ({ product }: { product: Product }) => {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative flex flex-col"
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl sm:rounded-2xl bg-[hsl(var(--card-image-bg))]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />

        {/* Badge */}
        {product.badge === "sale" && (
          <span
            className="absolute top-2 left-2 sm:top-3 sm:left-3 rounded-full px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest backdrop-blur-md bg-destructive/90 text-destructive-foreground"
          >
            Sale
          </span>
        )}

      </div>

      {/* Info */}
      <div className="mt-2.5 sm:mt-4 flex flex-col gap-0.5 sm:gap-1 px-0.5">
        <h3 className="text-[12px] sm:text-sm font-semibold text-foreground leading-snug line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5">
          <span className="text-[13px] sm:text-base font-bold text-foreground tracking-tight">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-[10px] sm:text-xs text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
