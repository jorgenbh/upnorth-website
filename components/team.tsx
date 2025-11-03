import { Card } from "@/components/ui/card"
import { Linkedin } from "lucide-react"

const team = [
  {
    name: "Jørgen Breiland",
    role: "CEO",
    location: "Oslo",
    bio: "Leading upnorth ventures with a focus on building profitable B2B SaaS companies from scratch using a bootstrap mentality.",
    image: "/nordic-professional-man-portrait.jpg",
    linkedin: "https://www.linkedin.com/in/jorgenharsem/",
  },
  {
    name: "Andreas Eraker",
    role: "CTO",
    location: "Oslo",
    bio: "Technical leader driving innovation and product development across the portfolio, with deep expertise in scalable software architecture.",
    image: "/nordic-professional-man-glasses-portrait.jpg",
    linkedin: "https://www.linkedin.com/in/aeraker/",
  },
  {
    name: "Janet Breiland",
    role: "Office Management & Finance",
    location: "Oslo",
    bio: "Managing operations and financial strategy, ensuring efficient processes and sustainable growth across all portfolio companies.",
    image: "/nordic-professional-woman-portrait.jpg",
    linkedin: "#",
  },
]

export function Team() {
  return (
    <section id="team" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-balance">Our Team</h2>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            A dedicated group of Norwegian investors, operators, and advisors committed to supporting founders across
            the Nordics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member) => (
            <Card
              key={member.name}
              className="overflow-hidden border-border hover:border-accent transition-all duration-300"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-3">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{member.name}</h3>
                  <p className="text-sm text-accent font-medium">
                    {member.role} • {member.location}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={member.linkedin}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
