import { motion } from "framer-motion";
import { useRef } from "react";
import categoryElevate from "@/assets/category-elevate.jpg";
import categoryRelax from "@/assets/category-relax.jpg";
import categoryExplore from "@/assets/category-explore.jpg";
import categoryAccessories from "@/assets/category-accessories.jpg";

const categories = [
  {
    title: "Elevate",
    description: "Expand your perception with premium grow kits and botanicals",
    image: categoryElevate,
    glow: "glow-purple",
    color: "text-primary",
  },
  {
    title: "Relax",
    description: "Unwind with artisan smoking accessories and herbal blends",
    image: categoryRelax,
    glow: "glow-green",
    color: "text-accent",
  },
  {
    title: "Explore",
    description: "Discover psychedelic art, books, and mind-expanding tools",
    image: categoryExplore,
    glow: "glow-blue",
    color: "text-neon-blue",
  },
  {
    title: "Accessories",
    description: "Complete your ritual with precision-crafted essentials",
    image: categoryAccessories,
    glow: "glow-green",
    color: "text-neon-green",
  },
];

function CategoryCard({ cat, index }: { cat: typeof categories[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ scale: 1.03 }}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl ${cat.glow}`}
      style={{ transition: "box-shadow 0.4s" }}
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={cat.image}
          alt={cat.title}
          loading="lazy"
          width={640}
          height={800}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className={`font-display text-2xl font-bold tracking-wide ${cat.color}`}>
          {cat.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {cat.description}
        </p>
        <div className="mt-3 flex items-center gap-2 text-sm font-medium text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Discover
          <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export default function CategoryExperience() {
  return (
    <section id="categories" className="noise-bg relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Choose Your Vibe
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            EXPLORE BY MOOD
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.title} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
