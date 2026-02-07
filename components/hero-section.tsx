import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Interior de ferreteria moderna"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-accent/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            Tu ferreteria de confianza
          </p>
          <h1 className="font-serif text-5xl leading-tight text-accent-foreground md:text-7xl md:leading-tight text-balance">
            Herramientas y materiales para cada proyecto
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-accent-foreground/80">
            Desde herramientas profesionales hasta materiales de construccion.
            Todo lo que necesitas para hacer realidad tus ideas, en un solo lugar.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button size="lg" className="gap-2 rounded-full px-8" asChild>
              <Link href="#productos">
                Ver productos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full border-accent-foreground/30 px-8 text-accent-foreground hover:bg-accent-foreground/10 bg-transparent"
              asChild
            >
              <Link href="#nosotros">Conocenos</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
