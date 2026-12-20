import React from 'react'
import { prisma } from '@/lib/db'
import SectionTitle from '@/components/shared/SectionTitle'
import ProductCard from '@/components/shared/ProductCard'
import FaqAccordion from '@/components/shared/FaqAccordion'
import StoreWelcomeModal from '@/components/shared/StoreWelcomeModal'
import LocationModal from '@/components/shared/LocationModal'
import PageHeroCarousel from '@/components/shared/PageHeroCarousel'
import type { PageSlide } from '@/components/shared/PageHeroCarousel'
import { MessageCircle, CheckCircle } from 'lucide-react'
import { esModuloVigente } from '@/lib/modulos-vigentes'
import { ofertasWoodFrame } from '@/lib/wood-frame'
import { formatPeso } from '@/lib/utils'
import type { Metadata } from 'next'

export const revalidate = 0

export const metadata: Metadata = {
  title: 'Módulos habitacionales y viviendas Wood Frame | EcoFiver',
  description: 'Módulos habitacionales de 6, 12 y 18 m² en Obra Blanca: instalados en el día y pagás en tu domicilio. Viviendas Wood Frame llave en mano de 36, 45 y 60 m² en 60 o 120 cuotas, sin banco.',
  keywords: ['módulos habitacionales', 'módulos en obra blanca', 'viviendas Wood Frame llave en mano', 'vivienda en cuotas sin banco'],
  alternates: { canonical: 'https://ecomodulosypiscinas.com.ar/modulos' },
  openGraph: {
    title: 'Módulos habitacionales y viviendas Wood Frame | EcoFiver',
    description: 'Módulos de 6, 12 y 18 m² de contado, instalados en el día. Viviendas Wood Frame llave en mano en 60 o 120 cuotas.',
    url: 'https://ecomodulosypiscinas.com.ar/modulos',
  },
}

const WA_MODULOS = 'https://wa.me/5491126036495?text=' + encodeURIComponent('Hola, quiero reservar un módulo. ¿Cuál es la disponibilidad para instalación?')

const SLIDES: PageSlide[] = [
  {
    badge: '🏠 TIENDA VIRTUAL · MÓDULOS',
    titulo: 'RESERVÁ TU MÓDULO HOY Y LO INSTALAMOS ESTA SEMANA',
    subtitulo: 'Stock disponible para entrega inmediata. Reservá tu fecha hoy — pagás cero hasta el día que el equipo lo instala en tu domicilio. Sin anticipos, sin riesgos.',
    imagen: '/hero-modulos.jpg',
    acento: 'teal',
    btns: [
      { label: 'Reservar mi módulo ahora', href: '#catalogo',    primary: true, icon: 'cart' },
      { label: 'Consultar por WhatsApp', href: WA_MODULOS,     external: true, icon: 'wa' },
    ],
  },
  {
    badge: '🔨 LLAVE EN MANO · HABITABLE DESDE EL DÍA 1',
    titulo: 'EL EQUIPO LLEGA, INSTALA Y SE VA. TU ESPACIO ESTÁ LISTO.',
    subtitulo: 'Sale de fábrica en Obra Blanca: interior blanqueado, instalaciones listas y exterior terminado. Montaje en seco, sin obra ni escombros. Vos solo elegís artefactos y griferías.',
    imagen: '/hero-modulos.jpg',
    acento: 'green',
    btns: [
      { label: 'Reservar mi módulo ahora', href: '#catalogo',    primary: true, icon: 'cart' },
      { label: 'Consultar por WhatsApp', href: WA_MODULOS,     external: true, icon: 'wa' },
    ],
  },
]

const TRUST: React.ReactNode[] = [
  <><strong>Stock disponible</strong> — entrega inmediata</>,
  <>Terminado en <strong>Obra Blanca</strong></>,
  <>Módulos hasta <strong>18 m²</strong> instalados <strong>en el día</strong></>,
  <>Pagás <strong>el día de la instalación</strong>, en el domicilio</>,
]

const FAQ = [
  {
    q: '¿Cuánto tarda la instalación?',
    r: 'Los módulos habitacionales de 6, 12 y 18 m² se entregan y se montan en el día. Se pueden pedir desde las 48 horas; lo habitual es alrededor de 5 días, y la fecha exacta la confirma logística.',
  },
  {
    q: '¿Cuándo y cómo pago?',
    r: 'Los módulos se venden de contado. Pagás el total el día de la instalación, en tu domicilio, en efectivo o transferencia, cuando el equipo termina. No te pedimos seña ni anticipo.',
  },
  {
    q: '¿Qué está incluido en el módulo?',
    r: 'El módulo sale de fábrica en Obra Blanca: interior blanqueado, instalaciones listas y exterior terminado. Vos elegís tus artefactos y griferías. Tu asesor te detalla qué incluye cada línea (ECO o FULL) antes de confirmar.',
  },
  {
    q: '¿Qué base necesita?',
    r: 'Para los módulos de 6, 12 y 18 m², una losa de baja densidad, blocks de hormigón o una plataforma de madera sobre suelo compactado es suficiente. Nuestro equipo te asesora.',
  },
  {
    q: '¿Se puede financiar?',
    r: 'Los módulos de 6, 12 y 18 m² se venden solo de contado. Si querés tu vivienda en cuotas, está la línea Wood Frame llave en mano de 36, 45 o 60 m², en 60 o 120 cuotas sin interés con ajuste por ICC, con traslado, instalación y platea de fundación incluidos y evaluación de Admisión por videollamada.',
  },
  {
    q: '¿Cuándo recibo una vivienda Wood Frame?',
    r: 'La entrega es desde los 6 meses. El plazo exacto depende del plan y de los metros cuadrados, y te lo precisa Admisión en la videollamada.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, r }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: r },
  })),
}

export default async function ModulosPage() {
  const modulos = (await prisma.modulo.findMany({ where: { activo: true }, orderBy: { orden: 'asc' } }))
    .filter((m) => esModuloVigente(m.medida))
  const wood = await ofertasWoodFrame()
  const superficiesWood = Array.from(new Set(wood.map((o) => o.m2))).sort((a, b) => a - b)
  const cuotaWF = (m2: number, n: number) => wood.find((o) => o.m2 === m2 && o.cuotas === n)?.cuota

  return (
    <>
      <StoreWelcomeModal />
      <LocationModal />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* CARRUSEL HERO */}
      <div className="pt-16">
        <PageHeroCarousel slides={SLIDES} />
      </div>

      {/* TRUST BAR */}
      <section className="trust-bar-glass border-b border-eco-border py-3">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-1.5">
            {TRUST.map((item, i) => (
              <div key={i} className="flex items-center gap-1.5 text-eco-text-muted text-xs py-0.5">
                <div className="trust-dot-gold flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section id="catalogo" className="py-16 bg-eco-bg scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle
            titulo="Módulos de contado"
            subtitulo="6, 12 y 18 m² en Obra Blanca. Elegí tu modelo y reservá la fecha de instalación: pagás el día que lo instalamos."
            centrado={false}
          />
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {modulos.map(m => (
              <ProductCard
                key={m.id}
                id={m.id}
                nombre={m.nombre}
                medida={m.medida}
                descripcion={m.descripcion}
                usos={JSON.parse(m.usos || '[]')}
                precio_contado={m.precio_contado}
                precio_lista={m.precio_lista}
                imagen={m.imagen}
                tipo="modulo"
              />
            ))}
          </div>
        </div>
      </section>

      {/* VIVIENDAS WOOD FRAME EN CUOTAS */}
      <section id="wood-frame" className="py-16 bg-eco-bg-surface border-t border-eco-border scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            titulo="Viviendas Wood Frame en cuotas"
            subtitulo="Tu vivienda llave en mano de 36, 45 o 60 m² con financiación propia de fábrica, sin banco ni garante."
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {superficiesWood.map((m2) => (
              <div key={m2} className="card-emboss shadow-3d p-6 flex flex-col gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-eco-text-muted">Llave en mano</p>
                  <h3 className="text-2xl font-extrabold text-eco-text" style={{ fontFamily: 'var(--font-display)' }}>
                    Vivienda {m2} m²
                  </h3>
                  {m2 === 45 && <p className="text-eco-text-muted text-xs mt-1">En dos versiones: 1 o 2 dormitorios, con baño y lavadero.</p>}
                </div>
                <div className="space-y-2">
                  {[120, 60].map((n) => {
                    const c = cuotaWF(m2, n)
                    return c ? (
                      <div key={n} className="flex items-baseline justify-between border-b border-eco-border pb-2">
                        <span className="text-eco-text-muted text-sm">{n} cuotas desde</span>
                        <span className="text-xl font-extrabold text-eco-green" style={{ fontFamily: 'var(--font-display)' }}>{formatPeso(c)}</span>
                      </div>
                    ) : null
                  })}
                </div>
                <ul className="space-y-2 text-sm text-eco-text-muted">
                  {['Traslado, instalación y platea de fundación incluidos', 'Ingreso: 2 cuotas del plan', 'Entrega desde los 6 meses'].map((b) => (
                    <li key={b} className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-eco-teal mt-0.5 flex-shrink-0" />{b}</li>
                  ))}
                </ul>
                <a
                  href={'https://wa.me/5491126036495?text=' + encodeURIComponent(`Hola, me interesa la vivienda Wood Frame de ${m2} m² en cuotas`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-2 bg-eco-green hover:bg-eco-green-light text-white font-bold px-4 py-3 rounded-xl transition-all"
                >
                  <MessageCircle className="w-4 h-4" />Consultar por WhatsApp
                </a>
              </div>
            ))}
          </div>
          <p className="text-eco-text-muted text-xs text-center mt-6 max-w-3xl mx-auto">
            Cuotas iniciales de referencia, sin interés con ajuste por ICC. El plazo exacto de entrega depende del plan y de los metros cuadrados. Sujeto a evaluación de identidad y crediticia de Admisión por videollamada. Las imágenes y fichas son ilustrativas.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-eco-bg-surface border-t border-eco-border">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle titulo="Preguntas frecuentes" />
          <div className="mt-8">
            <FaqAccordion items={FAQ} />
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-eco-green-dark relative overflow-hidden">
        <div className="absolute inset-0 hero-grid-pattern opacity-50" />
        <div className="light-orb orb-teal absolute" style={{ width: '420px', height: '420px', top: '-80px', left: '-60px', animationDelay: '0s' }} />
        <div className="light-orb orb-gold absolute" style={{ width: '280px', height: '280px', bottom: '-50px', right: '-30px', animationDelay: '2s' }} />
        <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-white mb-3 uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            ¿Querés reservar tu módulo?
          </h2>
          <p className="text-white/60 mb-8">
            Elegí el modelo, pactamos la fecha y listo. Pagás <strong className="text-white">el día de la instalación</strong>, en el domicilio. <strong className="text-white">Sin anticipos.</strong>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WA_MODULOS}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white text-eco-green-dark font-bold px-8 py-4 rounded-xl hover:bg-green-50 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.18)] hover:shadow-[0_8px_36px_rgba(0,0,0,0.28)] hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />Reservar por WhatsApp
            </a>
            <a
              href="#wood-frame"
              className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 hover:bg-white/18 text-white font-bold px-8 py-4 rounded-xl transition-all backdrop-blur-sm hover:-translate-y-0.5"
            >
              Ver viviendas en cuotas
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
