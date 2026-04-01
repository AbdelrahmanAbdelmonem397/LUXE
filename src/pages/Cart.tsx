import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <main className="pt-20 section-padding">
        <div className="container mx-auto text-center py-20">
          <h1 className="font-display text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
          <Link to="/products" className="btn-primary inline-block">Browse Products</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-20 section-padding">
      <div className="container mx-auto max-w-4xl">
        <h1 className="font-display text-4xl font-bold text-foreground mb-10">
          Shopping <span className="italic text-gradient">Cart</span>
        </h1>

        <div className="space-y-4 mb-10">
          {items.map((item) => (
            <motion.div key={item.product.id} layout className="flex gap-4 md:gap-6 p-4 border border-border bg-card">
              <img src={item.product.image} alt={item.product.name} className="w-24 h-24 md:w-32 md:h-32 object-cover" />
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.product.id}`} className="font-display font-semibold text-foreground hover:text-primary transition-colors">{item.product.name}</Link>
                <p className="text-xs text-muted-foreground mt-1">{item.product.category}</p>
                <p className="font-display font-bold mt-2">${item.product.price.toFixed(2)}</p>
                <div className="flex items-center gap-3 mt-3">
                  <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} disabled={item.quantity <= 1}
                    className="w-8 h-8 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30">
                    <Minus size={14} />
                  </button>
                  <span className="text-sm font-medium">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="w-8 h-8 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground">
                    <Plus size={14} />
                  </button>
                  <button onClick={() => removeFromCart(item.product.id)} className="ml-auto text-muted-foreground hover:text-destructive transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display font-bold">${(item.product.price * item.quantity).toFixed(2)}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="border border-border p-6 bg-card">
          <div className="flex justify-between text-sm mb-3">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm mb-3">
            <span className="text-muted-foreground">Shipping</span>
            <span className="text-primary font-medium">{totalPrice >= 100 ? "Free" : "$9.99"}</span>
          </div>
          <div className="gold-line my-4" />
          <div className="flex justify-between font-display font-bold text-lg mb-6">
            <span>Total</span>
            <span className="text-primary">${(totalPrice >= 100 ? totalPrice : totalPrice + 9.99).toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn-primary block text-center w-full inline-flex items-center justify-center gap-2">
            Proceed to Checkout <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Cart;
