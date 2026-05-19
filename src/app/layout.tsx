import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nubo Pets | Juguetes y accesorios para mascotas',
  description: 'Juguetes para ansiedad, mordida, entrenamiento mental, energía y diversión. Envíos a toda Colombia desde Bogotá.',
  icons: {
    icon: '/brand/favicon.png',
    apple: '/brand/apple-touch-icon.png'
  },
  openGraph: {
    title: 'Nubo Pets | Juguetes y accesorios para mascotas',
    description: 'Juguetes seleccionados para cada necesidad de tu perro.',
    images: ['/brand/logo-nubo-pets.png']
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
