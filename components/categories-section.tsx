import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const categories = [
  {
    name: "Herramientas Electricas",
    description: "Taladros, sierras, amoladoras y mas",
    image: "/images/cat-herramientas.jpg",
  },
  {
    name: "Materiales de Construccion",
    description: "Cemento, ladrillos, acero y agregados",
    image: "/images/cat-construccion.jpg",
  },
  {
    name: "Plomeria",
    description: "Tuberias, valvulas y accesorios",
    image: "/images/cat-plomeria.jpg",
  },
  {
    name: "Electricidad",
    description: "Cables, interruptores y conectores",
    image: "/images/cat-electricidad.jpg",
  },
  {
    name: "Pinturas y Acabados",
    description: "Pinturas, brochas y rodillos",
    image: "/images/cat-pinturas.jpg",
  },
  {
    name: "Seguridad Industrial",
    description: "Cascos, guantes y proteccion",
    image: "/images/cat-seguridad.jpg",
  },
]

export function CategoriesSection() {
  return (
    <section id="categorias" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14 max-w-xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
          Categorias
        </p>
        <h2 className="font-serif text-4xl text-foreground md:text-5xl text-balance">
          Todo lo que necesitas, organizado para ti
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Explora nuestras categorias principales y encuentra exactamente lo que buscas para tu proyecto.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <a
            key={cat.name}
            href="#productos"
            className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-2xl p-6 transition-transform hover:scale-[1.02]"
          >
            <Image
              src={cat.image || "/placeholder.svg"}
              alt={cat.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-accent/60 transition-colors group-hover:bg-accent/70" />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-accent-foreground">{cat.name}</h3>
                <ArrowUpRight className="h-5 w-5 text-primary opacity-0 transition-all group-hover:opacity-100" />
              </div>
              <p className="mt-1 text-sm text-accent-foreground/70">{cat.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
