"use client"

import { Card } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"

const newsItems = [
  {
    date: "July 2025",
    category: "Exit",
    title: "LEGALA Acquired by German stp.one",
    description:
      "Our portfolio company LEGALA has been successfully acquired by stp.one, one of Europe's leading legal tech platforms, marking our first successful exit.",
    image: "/legala-ceo-announcement.jpg",
    link: "https://www.shifter.no/nyheter/norsk-advokat-tech-solgt-til-tysk-selskap/411430",
  },
  {
    date: "May 2025",
    category: "Portfolio Update",
    title: "LEGALA Acquires Datalex Software",
    description:
      "LEGALA strengthens its position as the Nordic region's leading legal tech provider by acquiring Datalex Software, expanding its market presence.",
    image: "/legala-datalex-acquisition.jpg",
    link: "https://www.finansavisen.no/jus/2025/05/17/8264428/legala-kjopte-datalex-software-og-er-nordens-ledende-legal-tech-aktor",
  },
  {
    date: "June 2024",
    category: "Achievement",
    title: "INFRASPACE Wins €100K EU Award",
    description:
      "INFRASPACE awarded 'Best Product' at EUSPA's Cassini Challenges in Prague for their AI-powered infrastructure planning software.",
    image: "/infraspace-award-ceremony-prague.jpg",
    link: "https://www.shifter.no/nyheter/ai-startup-vant-en-million-for-beste-produkt/332275",
  },
  {
    date: "2024",
    category: "Portfolio Update",
    title: "INFRASPACE Partners with Nye Veier",
    description:
      "INFRASPACE signs commercial agreements with leading engineering firms including Norconsult, following successful pilot projects with Nye Veier and Statens Vegvesen.",
    image: "/infrastructure-technology-norway-construction-mode.jpg",
  },
  {
    date: "2024",
    category: "Recognition",
    title: "INFRASPACE Named Top 50 Global Construction Tech",
    description:
      "Cemex Ventures recognizes INFRASPACE as one of the 50 most promising technology companies in the global construction industry.",
    image: "/infrastructure-technology-norway-construction-mode.jpg",
  },
]

export function News() {
  return (
    <section id="news" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Latest News</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Stay updated with our latest investments, portfolio company achievements, and ecosystem developments across
            the Nordic region.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <Card
              key={index}
              className="overflow-hidden group hover:shadow-lg transition-shadow duration-300 cursor-pointer"
              onClick={() => item.link && window.open(item.link, "_blank")}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                    {item.category}
                  </span>
                </div>
                {item.link && (
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div className="p-6">
                <p className="text-sm text-muted-foreground mb-2">{item.date}</p>
                <h3 className="text-xl font-semibold mb-3 text-balance">{item.title}</h3>
                <p className="text-muted-foreground text-pretty">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
