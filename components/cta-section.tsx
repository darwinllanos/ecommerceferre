import { Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section id="contacto" className="bg-accent py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Contactanos
          </p>
          <h2 className="font-serif text-4xl text-accent-foreground md:text-5xl text-balance">
            Estamos listos para ayudarte con tu proyecto
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-accent-foreground/70">
            Visitanos en nuestra tienda o contactanos por telefono. Nuestro equipo
            de expertos esta listo para asesorarte.
          </p>

          <div className="mt-10 flex justify-center">
            <Button size="lg" className="gap-2 rounded-full px-10" asChild>
              <a href="tel:+573001234567">
                <Phone className="h-4 w-4" />
                Llamar ahora
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Phone className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-accent-foreground">Telefono</h3>
            <p className="mt-1 text-sm text-accent-foreground/70">(+57) 300 123 4567</p>
            <p className="text-sm text-accent-foreground/70">(+57) 601 789 0123</p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-accent-foreground">Direccion</h3>
            <p className="mt-1 text-sm text-accent-foreground/70">Calle 45 #12-34</p>
            <p className="text-sm text-accent-foreground/70">Zona Industrial, Bogota</p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-accent-foreground">Horario</h3>
            <p className="mt-1 text-sm text-accent-foreground/70">Lunes a Viernes: 7:00 - 18:00</p>
            <p className="text-sm text-accent-foreground/70">Sabados: 8:00 - 14:00</p>
          </div>
        </div>
      </div>
    </section>
  )
}
