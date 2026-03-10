import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Layout from "@/components/layout/Layout";

const DISCOUNT_CODES: Record<string, number> = {
  SAVE10: 10,
  SAVE20: 20,
  WELCOME: 15,
};

const Cart = () => {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent: number } | null>(null);
  const [discountError, setDiscountError] = useState("");

  const handleApplyDiscount = () => {
    const code = discountCode.trim().toUpperCase();
    if (DISCOUNT_CODES[code]) {
      setAppliedDiscount({ code, percent: DISCOUNT_CODES[code] });
      setDiscountError("");
    } else {
      setDiscountError("Invalid discount code");
      setAppliedDiscount(null);
    }
  };

  const handleRemoveDiscount = () => {
    setAppliedDiscount(null);
    setDiscountCode("");
    setDiscountError("");
  };

  const discountAmount = appliedDiscount ? (totalPrice * appliedDiscount.percent) / 100 : 0;
  const finalTotal = totalPrice - discountAmount;

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container-shop py-20 text-center">
          <ShoppingBag size={48} className="mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">Looks like you haven't added anything yet.</p>
          <Link
            to="/shop"
            className="inline-block rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Continue Shopping
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container-shop py-6 sm:py-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-5 sm:mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            {items.map(({ product, quantity, size, color }) => (
              <div
                key={product.id}
                className="flex gap-3 sm:gap-4 rounded-lg border bg-card p-3 sm:p-4"
              >
                <Link to={`/product/${product.id}`} className="h-20 w-20 sm:h-24 sm:w-24 flex-shrink-0 overflow-hidden rounded-md bg-secondary">
                  <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div>
                    <Link to={`/product/${product.id}`} className="text-xs sm:text-sm font-medium text-foreground hover:text-accent transition-colors line-clamp-1">
                      {product.name}
                    </Link>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1">
                      {size && (
                        <p className="text-[10px] sm:text-xs text-muted-foreground">
                          Size: <span className="text-foreground font-medium">{size}</span>
                        </p>
                      )}
                      {color && (
                        <p className="text-[10px] sm:text-xs text-muted-foreground">
                          Color: <span className="text-foreground font-medium">{color}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-2">
                    <div className="flex items-center border rounded-md">
                      <button onClick={() => updateQuantity(product.id, quantity - 1)} className="p-1 sm:p-1.5 text-foreground hover:bg-secondary">
                        <Minus size={12} />
                      </button>
                      <span className="px-2 sm:px-3 text-[11px] sm:text-xs font-medium text-foreground">{quantity}</span>
                      <button onClick={() => updateQuantity(product.id, quantity + 1)} className="p-1 sm:p-1.5 text-foreground hover:bg-secondary">
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-foreground">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                    <button onClick={() => removeItem(product.id)} className="p-1 sm:p-1.5 text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="rounded-lg border bg-card p-4 sm:p-6 h-fit lg:sticky lg:top-24">
            <h2 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4">Order Summary</h2>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              {appliedDiscount && (
                <div className="flex justify-between text-green-600">
                  <span className="flex items-center gap-1">
                    <Tag size={12} />
                    {appliedDiscount.code} (-{appliedDiscount.percent}%)
                  </span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="border-t pt-2 flex justify-between font-semibold text-foreground">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Discount code input */}
            <div className="mt-4 sm:mt-5">
              {appliedDiscount ? (
                <div className="flex items-center justify-between rounded-md border border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/30 px-3 py-2">
                  <span className="text-xs font-medium text-green-700 dark:text-green-400 flex items-center gap-1.5">
                    <Tag size={12} />
                    {appliedDiscount.code} applied
                  </span>
                  <button
                    onClick={handleRemoveDiscount}
                    className="text-xs text-muted-foreground hover:text-destructive transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={discountCode}
                      onChange={(e) => {
                        setDiscountCode(e.target.value);
                        setDiscountError("");
                      }}
                      placeholder="Discount code"
                      className="flex-1 rounded-md border bg-background px-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-ring"
                    />
                    <button
                      onClick={handleApplyDiscount}
                      disabled={!discountCode.trim()}
                      className="rounded-md bg-secondary px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors disabled:opacity-50"
                    >
                      Apply
                    </button>
                  </div>
                  {discountError && (
                    <p className="mt-1.5 text-[10px] sm:text-xs text-destructive">{discountError}</p>
                  )}
                </div>
              )}
            </div>

            <Link
              to="/checkout"
              className="mt-4 sm:mt-6 block w-full rounded-md bg-primary py-2.5 sm:py-3 text-center text-xs sm:text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Proceed to Checkout
            </Link>
            <Link to="/shop" className="mt-2 sm:mt-3 block text-center text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
