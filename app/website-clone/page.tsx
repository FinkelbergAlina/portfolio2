import Link from "next/link"
import { ArrowLeft, Globe, ExternalLink } from "lucide-react"

const websites = [
  {
    id: 1,
    title: "Оригинал сайта",
    description: "Исходный сайт для сравнения",
    href: "https://graffio.co/?ref=onepagelove", // ← ЗАМЕНИТЕ НА ВАШУ ССЫЛКУ
  },
  {
    id: 2,
    title: "Повтор сайта",
    description: "Мой вариант воссозданного дизайна",
    href: "https://finkelbergalina.github.io/site/", // ← ЗАМЕНИТЕ НА ВАШУ ССЫЛКУ
  },
]

export default function WebsiteClonePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-16 md:py-24">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Назад</span>
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-secondary rounded-md">
              <Globe className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground">Повтор сайта</h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-xl">Сравнение оригинального сайта и моего повтора</p>
        </header>

        {/* Websites Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {websites.map((website) => (
            <a
              key={website.id}
              href={website.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-card border border-border rounded-lg p-8 hover:border-accent/50 hover:bg-card/80 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-6xl font-bold text-accent/20 group-hover:text-accent/40 transition-colors">
                  0{website.id}
                </span>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">{website.title}</h2>
              <p className="text-muted-foreground">{website.description}</p>
            </a>
          ))}
        </div>
      </div>
    </main>
  )
}
