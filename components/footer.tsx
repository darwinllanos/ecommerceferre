import Link from "next/link"

const footerLinks = {
  Categorias: [
    { label: "Herramientas Electricas", href: "#categorias" },
    { label: "Materiales de Construccion", href: "#categorias" },
    { label: "Plomeria", href: "#categorias" },
    { label: "Electricidad", href: "#categorias" },
    { label: "Pinturas y Acabados", href: "#categorias" },
    { label: "Seguridad Industrial", href: "#categorias" },
  ],
  Empresa: [
    { label: "Quienes somos", href: "#nosotros" },
    { label: "Productos", href: "#productos" },
    { label: "Contacto", href: "#contacto" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">F</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                Ferre<span className="text-primary">Max</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Tu ferreteria de confianza con mas de 15 anos brindando las mejores
              herramientas y materiales de construccion.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                {title}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            {'FerreMax. Todos los derechos reservados.'}
          </p>
        </div>
      </div>
    </footer>
  )
}
