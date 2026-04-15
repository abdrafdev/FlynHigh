import { motion } from "framer-motion";

export default function BrandStory() {
  return (
    <section id="story" className="noise-bg relative overflow-hidden py-24 md:py-32">
      {/* Background glows */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-neon-blue/5 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-neon-blue">
            Our Philosophy
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
            NOT A SHOP.{" "}
            <span className="text-glow-blue text-neon-blue">A PORTAL.</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
            FlyNHigh isn't just a store — it's a movement. We curate the finest tools, accessories,
            and experiences for conscious explorers who refuse to settle for ordinary. Every product
            is hand-selected for quality, aesthetics, and intention.
          </p>

          <div className="mx-auto grid max-w-3xl gap-8 pt-8 sm:grid-cols-3">
            {[
              { value: "5K+", label: "Happy Explorers" },
              { value: "200+", label: "Curated Products" },
              { value: "NL", label: "Based in Amsterdam" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="glass rounded-2xl p-6"
              >
                <div className="font-display text-3xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
