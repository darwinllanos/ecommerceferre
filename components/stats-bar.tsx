const stats = [
  { value: "15+", label: "Anos de experiencia" },
  { value: "5,000+", label: "Productos disponibles" },
  { value: "10,000+", label: "Clientes satisfechos" },
  { value: "24h", label: "Entrega rapida" },
]

export function StatsBar() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-12 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-serif text-3xl text-primary md:text-4xl">{stat.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
