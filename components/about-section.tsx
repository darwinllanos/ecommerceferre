import Image from "next/image"
import { Shield, Truck, Users, Award } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Calidad Garantizada",
    description: "Trabajamos solo con marcas reconocidas y productos certificados.",
  },
  {
    icon: Truck,
    title: "Entrega Rapida",
    description: "Despachos a nivel local y nacional con tiempos de entrega optimos.",
  },
  {
    icon: Users,
    title: "Asesoria Experta",
    description: "Nuestro equipo te guia para elegir el producto ideal para tu proyecto.",
  },
  {
    icon: Award,
    title: "Experiencia",
    description: "Mas de 15 anos en el mercado respaldan nuestra trayectoria.",
  },
]

export function AboutSection() {
  return (
    <section id="nosotros" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/about.jpg"
              alt="Equipo de FerreMax"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 rounded-xl bg-primary px-8 py-6 text-primary-foreground shadow-xl md:-right-8">
            <p className="font-serif text-3xl">15+</p>
            <p className="text-sm">anos de experiencia</p>
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Quienes somos
          </p>
          <h2 className="font-serif text-4xl text-foreground md:text-5xl text-balance">
            Tu aliado en cada proyecto de construccion
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            En FerreMax nos dedicamos a proveer las mejores herramientas y materiales
            de construccion para profesionales y hogares. Nuestra mision es ser el socio
            confiable que acompana cada etapa de tu proyecto, ofreciendo productos de
            calidad y atencion personalizada.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {values.map((val) => (
              <div key={val.title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <val.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{val.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
