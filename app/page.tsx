import Link from "next/link"
import { ArrowRight, Briefcase, LayoutDashboard, Globe, Gamepad2, Rocket } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Портфолио",
    description: "Коллекция моих лучших работ",
    icon: Briefcase,
    href: "https://finkelbergalina.github.io/portfolio/", // ← ЗАМЕНИТЕ НА ВАШУ ССЫЛКУ
    hasSubpage: false,
  },
  {
    id: 2,
    title: "Дашборд",
    description: "Интерактивные панели управления",
    icon: LayoutDashboard,
    href: "/dashboards",
    hasSubpage: true,
  },
  {
    id: 3,
    title: "Повтор сайта",
    description: "Воссоздание существующего дизайна",
    icon: Globe,
    href: "/website-clone",
    hasSubpage: true,
  },
  {
    id: 4,
    title: "Игра",
    description: "Интерактивный игровой проект",
    icon: Gamepad2,
    href: "https://v0-java-script-platformer-game-seven.vercel.app/", // ← ЗАМЕНИТЕ НА ВАШУ ССЫЛКУ
    hasSubpage: false,
  },
  {
    id: 5,
    title: "Финальный проект",
    description: "Главный итоговый проект",
    icon: Rocket,
    href: "https://v0-event-registration-platform-hazel.vercel.app/register?event=1", // ← ЗАМЕНИТЕ НА ВАШУ ССЫЛКУ
    hasSubpage: false,
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-16 md:py-24">
        {/* Header */}
        <header className="mb-16 md:mb-24">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 tracking-tight">Финкельберг Алина</h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-xl">
            Добро пожаловать в моё портфолио. Здесь собраны мои лучшие проекты и работы.
          </p>
        </header>

        {/* Projects Grid */}
        <section>
          <h2 className="text-sm uppercase tracking-widest text-muted-foreground mb-8">Проекты</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const Icon = project.icon
              const Component = project.hasSubpage ? Link : "a"

              return (
                <Component
                  key={project.id}
                  href={project.href}
                  target={!project.hasSubpage && project.href !== "#" ? "_blank" : undefined}
                  rel={!project.hasSubpage && project.href !== "#" ? "noopener noreferrer" : undefined}
                  className="group relative bg-card border border-border rounded-lg p-6 hover:border-accent/50 hover:bg-card/80 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-secondary rounded-md">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm">{project.description}</p>
                  {project.hasSubpage && (
                    <span className="inline-block mt-4 text-xs text-accent">Открыть раздел →</span>
                  )}
                </Component>
              )
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-border">
          <p className="text-muted-foreground text-sm">© 2025 Финкельберг Алина. Все права защищены.</p>
        </footer>
      </div>
    </main>
  )
}
