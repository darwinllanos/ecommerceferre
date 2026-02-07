"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

const filters = ["Todos", "Herramientas", "Medicion", "Electricas"]

const products = [
  {
    name: "Taladro Inalambrico Profesional",
    category: "Electricas",
    brand: "DeWalt",
    image: "/images/prod-taladro.jpg",
  },
  {
    name: "Sierra Circular de 7-1/4\"",
    category: "Electricas",
    brand: "Bosch",
    image: "/images/prod-sierra.jpg",
  },
  {
    name: "Martillo de Una",
    category: "Herramientas",
    brand: "Stanley",
    image: "/images/prod-martillo.jpg",
  },
  {
    name: "Juego de Llaves Combinadas",
    category: "Herramientas",
    brand: "Truper",
    image: "/images/prod-llaves.jpg",
  },
  {
    name: "Cinta Metrica 8m",
    category: "Medicion",
    brand: "Stanley",
    image: "/images/prod-cinta.jpg",
  },
  {
    name: "Nivel de Aluminio 60cm",
    category: "Medicion",
    brand: "Stabila",
    image: "/images/prod-nivel.jpg",
  },
  {
    name: "Amoladora Angular 4-1/2\"",
    category: "Electricas",
    brand: "Makita",
    image: "/images/prod-amoladora.jpg",
  },
  {
    name: "Set de Destornilladores 12 pzas",
    category: "Herramientas",
    brand: "Knipex",
    image: "/images/prod-destornilladores.jpg",
  },
]

export function ProductsSection() {
  const [activeFilter, setActiveFilter] = useState("Todos")

  const filtered =
    activeFilter === "Todos"
      ? products
      : products.filter((p) => p.category === activeFilter)

  return (
    <section id="productos" className="bg-card py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
              Nuestros Productos
            </p>
            <h2 className="font-serif text-4xl text-foreground md:text-5xl text-balance">
              Calidad profesional para cada necesidad
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFilter(f)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-colors",
                  activeFilter === f
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <div
              key={product.name}
              className="group overflow-hidden rounded-2xl bg-background transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {product.brand}
                </p>
                <h3 className="mt-1 text-base font-semibold leading-snug text-foreground">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{product.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
