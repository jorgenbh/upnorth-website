export function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-balance leading-tight">
            We believe in building companies from scratch with a bootstrap mentality that makes them profitable early
            on.
          </h1>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
            <span className="text-sm font-medium text-accent">Focus area: SaaS B2B</span>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Are you an entrepreneur, investor or just curious? Let us know at{" "}
            <a href="mailto:hello@upnorth.vc" className="text-foreground hover:text-accent transition-colors underline">
              hello@upnorth.vc
            </a>
          </p>

          <div className="grid grid-cols-3 gap-8 pt-8 max-w-2xl">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-light text-foreground">5</div>
              <div className="text-sm text-muted-foreground">Companies built</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-light text-accent">1</div>
              <div className="text-sm text-muted-foreground">Successful exits</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-light text-foreground">0</div>
              <div className="text-sm text-muted-foreground">Failures/bankruptcies</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
