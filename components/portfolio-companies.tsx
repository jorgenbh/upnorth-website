import { Card } from "@/components/ui/card"
import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const currentCompanies = [
  {
    name: "infraspace",
    description: "AI-powered infrastructure planning platform for roads, railways, and power lines",
    category: "Infrastructure",
    year: "2021",
    image: "/artificial-intelligence-data-visualization.jpg",
  },
  {
    name: "PTPRO",
    description: "All-in-one platform for personal trainers managing clients, training, nutrition, and payments",
    category: "FitnessTech",
    year: "2024",
    image: "/cloud-computing-servers-data-center.jpg",
  },
  {
    name: "evaksine / digilege",
    description: "Dual healthcare platforms for vaccine distribution and digital patient care",
    category: "HealthTech",
    year: "2023",
    image: "/medical-technology-healthcare-innovation.jpg",
  },
  {
    name: "kontofy",
    description: "Smart accounting software automating tasks with AI and open banking",
    category: "FinTech",
    year: "2021",
    image: "/cloud-computing-servers-data-center.jpg",
  },
]

const exitedCompanies = [
  {
    name: "LEGALA",
    description: "Legal technology platform streamlining Nordic legal services",
    category: "LegalTech",
    year: "2023",
    exitYear: "2024",
    image: "/renewable-energy-solar-panels-wind-turbines.jpg",
  },
]

export function PortfolioCompanies() {
  return (
    <section id="portfolio" className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-balance">Current Portfolio</h2>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            We invest in visionary companies across multiple sectors, from deep tech to sustainable infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {currentCompanies.map((company) => (
            <Card
              key={company.name}
              className="group overflow-hidden border-border hover:border-accent transition-all duration-300"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                <img
                  src={company.image || "/placeholder.svg"}
                  alt={company.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-muted-foreground">{company.category}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs font-mono text-muted-foreground">{company.year}</span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight">{company.name}</h3>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{company.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-balance">Successful Exits</h2>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Companies we've successfully supported through growth and exit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exitedCompanies.map((company) => (
            <Card
              key={company.name}
              className="group overflow-hidden border-border/50 hover:border-accent/50 transition-all duration-300 opacity-90"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                <img
                  src={company.image || "/placeholder.svg"}
                  alt={company.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
                    Exited {company.exitYear}
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-muted-foreground">{company.category}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs font-mono text-muted-foreground">{company.year}</span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight">{company.name}</h3>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{company.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
