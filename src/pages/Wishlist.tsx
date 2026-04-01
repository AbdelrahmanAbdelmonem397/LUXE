import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/ProductCard";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";

const Wishlist = () => {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <main className="pt-20 section-padding">
        <div className="container mx-auto text-center py-20">
          <Heart size={48} className="text-muted-foreground mx-auto mb-4" strokeWidth={1} />
          <h1 className="font-display text-3xl font-bold mb-4">Your Wishlist is Empty</h1>
          <p className="text-muted-foreground mb-8">Start adding items you love.</p>
          <Link to="/products" className="btn-primary inline-block">Browse Products</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-20 section-padding">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <p className="text-primary text-xs uppercase tracking-[0.4em] mb-4">Your Favorites</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            My <span className="italic text-gradient">Wishlist</span>
          </h1>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {wishlist.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Wishlist;
