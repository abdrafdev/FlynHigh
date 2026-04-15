export default function SiteFooter() {
  return (
    <footer className="border-t border-border/30 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold tracking-wider text-foreground">
              FLYNH<span className="text-primary">IGH</span>
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Premium lifestyle tools for the modern explorer. Amsterdam-based, worldwide vibes.
            </p>
          </div>

          {/* Links */}
          {[
            { title: "Experience", links: ["Elevate", "Relax", "Explore", "Accessories"] },
            { title: "Company", links: ["Our Story", "Sustainability", "Careers", "Press"] },
            { title: "Support", links: ["FAQ", "Shipping", "Returns", "Contact"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-xs font-semibold uppercase tracking-widest text-foreground">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/30 pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} FlyNHigh. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-foreground">Privacy</a>
            <a href="#" className="transition-colors hover:text-foreground">Terms</a>
            <a href="#" className="transition-colors hover:text-foreground">18+ Only</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
