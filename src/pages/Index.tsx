import { Link } from "react-router-dom";
import { ArrowRight, Star, Truck, Shield, RotateCcw, Gem } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import heroImage from "@/assets/hero-image.jpg";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const Index = () => {
  const featuredProducts = products.filter((p) => p.featured);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const categoryImages: Record<string, number> = {
    Watches: 0,
    Eyewear: 1,
    Accessories: 2,
    Bags: 3,
  };

  return (
    <main>
      <section ref={heroRef} className="relative h-screen flex items-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <img src={heroImage} alt="LUXE premium lifestyle collection" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="relative container mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <motion.div initial={{ width: 0 }} animate={{ width: "3rem" }} transition={{ duration: 0.6, delay: 0.3 }} className="h-[1px] bg-primary mb-8" />
            <p className="text-primary font-body text-sm uppercase tracking-[0.3em] mb-6">Collection 2026</p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] text-foreground">
              Redefine<br /><span className="text-gradient italic">Luxury</span>
            </h1>
            <p className="text-muted-foreground mt-8 text-lg max-w-md leading-relaxed font-light">
              Meticulously crafted essentials for those who appreciate the art of refined living.
            </p>
            <div className="flex gap-4 mt-10 flex-wrap">
              <Link to="/products" className="btn-primary inline-flex items-center gap-3">Discover <ArrowRight size={16} /></Link>
              <Link to="/about" className="btn-dark inline-flex items-center gap-3">Our Craft</Link>
            </div>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-muted-foreground text-xs tracking-[0.2em] uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-[1px] h-8 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      <section className="border-y border-border overflow-hidden py-4">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(3)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 mx-4">
              {["Free Shipping Over $100", "Handcrafted Quality", "30-Day Returns", "Secure Payments", "Worldwide Delivery"].map((text) => (
                <span key={text + idx} className="flex items-center gap-3 text-sm text-muted-foreground tracking-widest uppercase">
                  <Gem size={12} className="text-primary" />{text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-primary text-xs uppercase tracking-[0.4em] mb-4">Curated For You</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Featured <span className="italic text-gradient">Collection</span></h2>
            <div className="gold-line w-24 mx-auto mt-6" />
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products" className="btn-dark inline-flex items-center gap-3">View All Products <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-primary text-xs uppercase tracking-[0.4em] mb-4">Browse By</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Shop <span className="italic text-gradient">Categories</span></h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(categoryImages).map(([cat, productIdx], i) => (
              <motion.div key={cat} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Link to="/products" className="group relative block aspect-[3/4] overflow-hidden card-shine">
                  <img src={products[productIdx].image} alt={cat} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-xl font-bold text-foreground">{cat}</h3>
                    <p className="text-primary text-xs uppercase tracking-widest mt-1 flex items-center gap-2 group-hover:gap-3 transition-all">Explore <ArrowRight size={12} /></p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border">
        <div className="container mx-auto px-4 md:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {[
              { icon: Truck, title: "Free Shipping", desc: "Complimentary shipping on orders over $100" },
              { icon: Shield, title: "Secure Payment", desc: "Your transactions are 100% encrypted & protected" },
              { icon: RotateCcw, title: "Easy Returns", desc: "Hassle-free 30-day return policy guaranteed" },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="w-14 h-14 border border-primary/30 rounded-none flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="font-display font-semibold text-sm tracking-wider uppercase mb-2">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-primary text-xs uppercase tracking-[0.4em] mb-4">What They Say</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Client <span className="italic text-gradient">Testimonials</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Alexander M.", text: "The quality of the leather goods is unmatched. My wallet has aged beautifully over the past year.", rating: 5 },
              { name: "Sophia R.", text: "I've been wearing the Classic Watch daily — it's become my signature piece. Absolutely love it.", rating: 5 },
              { name: "James L.", text: "The messenger bag is both stylish and functional. Perfect for my daily commute.", rating: 4 },
            ].map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="border border-border p-8 card-shine">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} fill={j < t.rating ? "currentColor" : "none"} className={j < t.rating ? "text-primary" : "text-border"} />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed italic mb-6">"{t.text}"</p>
                <p className="text-xs font-body font-semibold uppercase tracking-wider">{t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Join the <span className="italic text-gradient">LUXE</span> Community</h2>
          <p className="text-muted-foreground text-sm mb-8">Subscribe for exclusive early access, style tips, and member-only offers.</p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input type="email" placeholder="Your email address" className="flex-1 px-4 py-3 bg-card border border-border text-sm text-foreground focus:outline-none focus:border-primary transition-colors" />
            <button className="btn-primary">Subscribe</button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
