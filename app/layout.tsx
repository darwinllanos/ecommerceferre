import React from "react"
import type { Metadata } from 'next'
import { Inter, DM_Serif_Display } from 'next/font/google'

import './globals.css'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const _dmSerif = DM_Serif_Display({ weight: '400', subsets: ['latin'], variable: '--font-dm-serif' })

export const metadata: Metadata = {
  title: 'FerreMax - Tu Ferreteria de Confianza',
  description: 'Herramientas, materiales de construccion y soluciones industriales para profesionales y hogares.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${_inter.variable} ${_dmSerif.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
