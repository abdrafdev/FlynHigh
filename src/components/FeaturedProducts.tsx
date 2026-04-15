import { motion } from "framer-motion";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

const products = [
  { name: "Nebula Glass", price: "€89.00", category: "Bongs", image: product1, glow: "hover:glow-purple" },
  { name: "Quantum Vaporizer", price: "€149.00", category: "Vaporizers", image: product2, glow: "hover:glow-blue" },
  { name: "Mandala Rolling Tray", price: "€34.00", category: "Accessories", image: product3, glow: "hover:glow-pink" },
  { name: "Mycelium Grow Kit", price: "€49.00", category: "Grow Kits", image: product4, glow: "hover:glow-green" },
];

export default function FeaturedProducts() {
  return (
    <section id="products" className="noise-bg relative py-24 md:py-32">
      {/* Background glow */}
      <div className="absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col items-center justify-between gap-4 sm:flex-row"
        >
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-neon-green">
              Curated Selection
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              FEATURED PIECES
            </h2>
          </div>
          <a
            href="#"
            className="glass animate-border-glow rounded-full border px-6 py-2.5 text-sm font-semibold tracking-wider text-foreground transition-all hover:scale-105"
          >
            VIEW ALL
          </a>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`glass group cursor-pointer overflow-hidden rounded-2xl border transition-all duration-400 ${product.glow}`}
            >
              <div className="relative aspect-square overflow-hidden bg-secondary/20">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  width={512}
                  height={640}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Quick view overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <span className="rounded-full bg-primary px-5 py-2 font-display text-xs font-semibold tracking-wider text-primary-foreground">
                    QUICK VIEW
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  {product.category}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-wide text-foreground">
                  {product.name}
                </h3>
                <p className="mt-2 text-lg font-bold text-primary">
                  {product.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
