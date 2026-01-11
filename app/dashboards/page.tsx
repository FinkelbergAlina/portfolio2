import Link from "next/link"
import { ArrowLeft, LayoutDashboard, ExternalLink } from "lucide-react"

const dashboards = [
  {
    id: 1,
    title: "Дашборд 1",
    description: "Первая интерактивная панель управления",
    href: "https://finkelbergalina.github.io/web22/", // ← ЗАМЕНИТЕ НА ВАШУ ССЫЛКУ
  },
  {
    id: 2,
    title: "Дашборд 2",
    description: "Вторая интерактивная панель управления",
    href: "https://finkelbergalina.github.io/web2/", // ← ЗАМЕНИТЕ НА ВАШУ ССЫЛКУ
  },
]

export default function DashboardsPage() {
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
              <LayoutDashboard className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground">Дашборды</h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-xl">Мои проекты интерактивных панелей управления</p>
        </header>

        {/* Dashboards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {dashboards.map((dashboard) => (
            <a
              key={dashboard.id}
              href={dashboard.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-card border border-border rounded-lg p-8 hover:border-accent/50 hover:bg-card/80 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-6xl font-bold text-accent/20 group-hover:text-accent/40 transition-colors">
                  0{dashboard.id}
                </span>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">{dashboard.title}</h2>
              <p className="text-muted-foreground">{dashboard.description}</p>
            </a>
          ))}
        </div>
      </div>
    </main>
  )
}
