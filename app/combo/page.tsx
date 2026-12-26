import type { Metadata } from 'next'
import ComboPageClient from './ComboPageClient'

export const metadata: Metadata = {
  title: 'Combos Pileta + Quincho + Muebles en cuotas | EcoFiver × Nueva Tierra',
  description: 'Pileta de fibra EcoFiver con instalación, quincho de madera plástica reciclada y muebles Nueva Tierra. 12 cuotas fijas o 18 y 24 con ajuste CAC, en un plan propio de fábrica. Recibís por etapas: con el 50 % abonado, el combo completo queda instalado.',
  keywords: [
    'combo pileta quincho cuotas',
    'pileta de fibra en cuotas sin tarjeta',
    'quincho madera plástica reciclada',
    'muebles de exterior madera plástica',
    'pileta y quincho financiado',
  ],
  alternates: { canonical: 'https://ecomodulosypiscinas.com.ar/combo' },
  openGraph: {
    title: 'Tu patio completo en cuotas | EcoFiver × Nueva Tierra',
    description: 'Pileta + quincho + muebles. 12 cuotas fijas en un plan propio de fábrica. Recibís por etapas.',
    url: 'https://ecomodulosypiscinas.com.ar/combo',
  },
}

export default function ComboPage() {
  return <ComboPageClient />
}
