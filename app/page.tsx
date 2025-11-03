import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { PortfolioCompanies } from "@/components/portfolio-companies"
import { News } from "@/components/news"
import { Team } from "@/components/team"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <PortfolioCompanies />
        <News />
        <Team />
      </main>
      <Footer />
    </div>
  )
}
