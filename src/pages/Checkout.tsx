import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import Layout from "@/components/layout/Layout";
import { useToast } from "@/hooks/use-toast";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container-shop py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">No items in cart</h1>
          <Link to="/shop" className="text-accent hover:underline">Go to Shop</Link>
        </div>
      </Layout>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      clearCart();
      toast({ title: "Order placed successfully!" });
      navigate("/");
    }, 1500);
  };

  return (
    <Layout>
      <div className="container-shop py-10">
        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact */}
            <fieldset className="rounded-lg border bg-card p-6">
              <legend className="text-sm font-semibold text-foreground px-2">Contact Information</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <input required placeholder="First Name" className="rounded-md border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/30" />
                <input required placeholder="Last Name" className="rounded-md border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/30" />
                <input required type="email" placeholder="Email" className="sm:col-span-2 rounded-md border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/30" />
              </div>
            </fieldset>

            {/* Shipping */}
            <fieldset className="rounded-lg border bg-card p-6">
              <legend className="text-sm font-semibold text-foreground px-2">Shipping Address</legend>
              <div className="grid grid-cols-1 gap-4 mt-4">
                <input required placeholder="Address" className="rounded-md border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/30" />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <input required placeholder="City" className="rounded-md border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/30" />
                  <input required placeholder="State" className="rounded-md border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/30" />
                  <input required placeholder="ZIP Code" className="rounded-md border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/30" />
                </div>
              </div>
            </fieldset>

            {/* Payment */}
            <fieldset className="rounded-lg border bg-card p-6">
              <legend className="text-sm font-semibold text-foreground px-2">Payment</legend>
              <div className="grid grid-cols-1 gap-4 mt-4">
                <input required placeholder="Card Number" className="rounded-md border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/30" />
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="MM / YY" className="rounded-md border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/30" />
                  <input required placeholder="CVC" className="rounded-md border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/30" />
                </div>
              </div>
            </fieldset>
          </div>

          {/* Order Summary */}
          <div className="rounded-lg border bg-card p-6 h-fit sticky top-24">
            <h2 className="text-lg font-bold text-foreground mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{product.name} × {quantity}</span>
                  <span className="text-foreground font-medium">${(product.price * quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 flex justify-between font-semibold text-foreground">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-md bg-accent py-3 text-sm font-semibold text-accent-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? "Processing..." : `Pay $${totalPrice.toFixed(2)}`}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default Checkout;
