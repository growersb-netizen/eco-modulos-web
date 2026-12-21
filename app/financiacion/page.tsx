import Image from 'next/image'
import SectionTitle from '@/components/shared/SectionTitle'
import LoanSimulator from '@/components/shared/LoanSimulator'
import VideoCallButton from '@/components/shared/VideoCallButton'
import FaqAccordion from '@/components/shared/FaqAccordion'
import { MessageCircle, CheckCircle, Shield, Clock, AlertCircle } from 'lucide-react'
import type { Metadata } from 'next'

export const revalidate = 0

export const metadata: Metadata = {
  title: 'Financiación Directa Sin Banco | EcoFiver',
  description: 'Piscinas de fibra de 24 a 120 cuotas, viviendas Wood Frame llave en mano en 60 o 120 cuotas y combos pileta + quincho + muebles en 12, 18 o 24 cuotas. Financiación propia, sin banco ni garante, con evaluación por videollamada. Piscinas también en 6 cuotas sin interés con tarjeta. Todo el país.',
  keywords: [
    'financiación sin banco vivienda modular',
    'piscina en cuotas sin banco argentina',
    'cuotas sin garante',
    'vivienda modular financiada',
    'piscinas a plazo sin banco',
    'financiación directa fábrica cooperativa',
    'módulos en cuotas sin recibo de sueldo',
  ],
  alternates: { canonical: 'https://ecomodulosypiscinas.com.ar/financiacion' },
  openGraph: {
    title: 'Financiación Directa Sin Banco | EcoFiver',
    description: 'Tu vivienda, tu piscina o tu patio completo en cuotas. Sin banco y sin garante. Evaluación por videollamada. Todo el país.',
    url: 'https://ecomodulosypiscinas.com.ar/financiacion',
  },
}

const FAQ = [
  { q: '¿Qué formas de pago tienen para las piscinas?', r: 'Tres: contado, que pagás el día de la instalación en tu domicilio; tarjeta de crédito en 6 cuotas sin interés sobre el precio de lista, con el traslado según tu localidad; o financiación propia de fábrica de 24 a 120 cuotas, con evaluación de Admisión por videollamada.' },
  { q: '¿Qué se requiere para acceder a la financiación propia?', r: 'Una videollamada de Admisión por WhatsApp: repasamos lo que hablaste con tu asesor, verificamos tu identidad con tu DNI y revisamos tu perfil crediticio. Admisión te confirma si podés acceder al plan. No pedimos garante ni pasamos por un banco, y no pedimos fotos de documentos por chat.' },
  { q: '¿Las cuotas son fijas o se ajustan?', r: 'La financiación propia de piscinas y de viviendas Wood Frame es sin interés, con ajuste por ICC (el índice oficial del costo de la construcción): la cuota que te informamos es la inicial de referencia y se actualiza con ese índice, nunca por dólar. En los combos pileta + quincho + muebles, el plan de 12 cuotas es fijo y los de 18 y 24 se ajustan por el índice de la construcción (CAC). Las 6 cuotas con tarjeta no llevan ajuste.' },
  { q: '¿Cuánto es el ingreso para empezar?', r: 'En la financiación propia de piscinas y viviendas Wood Frame el ingreso equivale a 2 cuotas del plan que elegís y se paga al inicio. En los combos, pagás 2 cuotas al firmar.' },
  { q: '¿Cuándo recibo mi piscina financiada?', r: 'Desde la cuota 3 podés pedir la entrega. El plazo y las condiciones de tu caso te los confirma Admisión en la videollamada, según tu plan.' },
  { q: '¿Cuándo recibo mi vivienda Wood Frame?', r: 'La entrega es desde los 6 meses. El plazo exacto depende del plan y de los metros cuadrados, y te lo precisa Admisión en la videollamada.' },
  { q: '¿El traslado y la instalación están incluidos?', r: 'En la financiación propia de piscinas y de viviendas Wood Frame, sí: el traslado y la instalación están incluidos en el valor, y en Wood Frame también la platea de fundación. De contado y con tarjeta, el traslado se calcula según la distancia desde nuestra planta en Zárate.' },
  { q: '¿Se pueden financiar los módulos habitacionales?', r: 'No. Los módulos NCE de 6, 12 y 18 m² se venden de contado, con pago el día de la instalación. Si buscás una vivienda en cuotas, la opción es la línea Wood Frame llave en mano de 36, 45 o 60 m².' },
  { q: '¿Cómo funcionan los combos pileta + quincho + muebles?', r: 'Son los combos EcoFiver × Nueva Tierra: 12 cuotas fijas, o 18 y 24 cuotas con ajuste mensual por el índice de la construcción (CAC), en un plan propio de fábrica. El quincho y los muebles llegan en la cuota 4 (en 24 cuotas, en la 5) y la pileta se instala al completar el 50 % del precio combo. Mirá los precios en la página de combos.' },
]

const PLANES = [
  {
    nombre: 'Plan Piscinas',
    cuotas: '24 a 120',
    desc: (
      <>
        Financiación <strong>propia de fábrica</strong>, sin banco ni garante. <strong>Sin interés, con ajuste por ICC</strong>. Ingresás con 2 cuotas y el <strong>traslado y la instalación van incluidos</strong>. ¿Preferís tarjeta? <strong>6 cuotas sin interés</strong> sobre el precio de lista.
      </>
    ),
    icono: '🏊',
    beneficios: ['Planes de 24 a 120 cuotas', 'Traslado e instalación incluidos', 'Podés pedir la entrega desde la cuota 3'],
  },
  {
    nombre: 'Plan Viviendas Wood Frame',
    cuotas: '60 o 120',
    desc: (
      <>
        Tu <strong>vivienda llave en mano</strong> de 36, 45 o 60 m², sin depender del banco ni de un garante. <strong>Sin interés, con ajuste por ICC</strong> — el índice que acompaña el valor real de la construcción.
      </>
    ),
    icono: '🏡',
    beneficios: ['36, 45 o 60 m² llave en mano', 'Traslado, instalación y platea de fundación incluidos', 'Entrega desde los 6 meses'],
    badge: 'Más elegido',
  },
  {
    nombre: 'Plan Combo',
    cuotas: '12, 18 o 24',
    desc: (
      <>
        <strong>Pileta, quincho y muebles en un solo plan.</strong> Combos EcoFiver × Nueva Tierra con <strong>10 % menos</strong> que la lista. Recibís por etapas: con el 50 % abonado, el combo completo queda instalado en tu casa.
      </>
    ),
    icono: '🔗',
    badge: 'Nuevo',
    beneficios: ['3 combos: Ombú, Tala y Algarrobo', '12 cuotas fijas · 18 y 24 con ajuste CAC', 'Quincho y muebles en la cuota 4'],
  },
]

const BARRERAS = [
  {
    icono: <AlertCircle className="w-5 h-5 text-orange-400" />,
    objecion: 'Me rechazaron en el banco',
    respuesta: 'El banco no participa. La evaluación la hace nuestro equipo de Admisión en una videollamada, con tu identidad y tu perfil crediticio.',
  },
  {
    icono: <AlertCircle className="w-5 h-5 text-orange-400" />,
    objecion: 'No tengo garante ni recibo de sueldo',
    respuesta: 'No pedimos garante. Si trabajás de manera independiente o informal, contalo en la videollamada: Admisión evalúa cada caso.',
  },
  {
    icono: <AlertCircle className="w-5 h-5 text-orange-400" />,
    objecion: 'Tenía deudas o historial negativo',
    respuesta: 'Contalo en la videollamada. Admisión revisa tu perfil crediticio y cada situación, y te dice con claridad si podés acceder al plan.',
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

export default async function FinanciacionPage() {
  const waLink = 'https://wa.me/5491126036495?text=' + encodeURIComponent('Hola, me interesa conocer los planes de financiación')

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ═══════════════════════════════════════════
          HERO — imagen de fondo con overlay + 3D
      ════════════════════════════════════════════ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-eco-border">
        <Image
          src="/hero-financiacion.jpg"
          alt="Familia en su vivienda modular financiada — EcoFiver"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Overlay en capas para profundidad */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/58 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/20" />
        <div className="absolute inset-0 hero-grid-pattern opacity-20" />
        {/* Orbes de luz */}
        <div className="light-orb orb-teal absolute" style={{ width: '560px', height: '560px', top: '-120px', left: '-80px', animationDelay: '0s' }} />
        <div className="light-orb orb-gold absolute" style={{ width: '400px', height: '400px', bottom: '-80px', right: '-60px', animationDelay: '1.8s' }} />
        <div className="light-orb orb-white absolute" style={{ width: '300px', height: '300px', top: '30%', right: '12%', animationDelay: '3s' }} />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center pt-28 pb-16 w-full">
          <span className="badge-gold mb-6">
            ✦ Financiación directa de fábrica
          </span>
          <h1
            className="text-5xl sm:text-7xl font-extrabold text-white uppercase leading-[0.9] mb-6 text-3d"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Tu piscina o vivienda.<br />
            <span className="text-white/80">Sin banco.</span><br />
            <span className="text-eco-green" style={{ textShadow: '0 0 40px rgba(78,195,181,0.60), 0 2px 20px rgba(0,0,0,0.50)' }}>Desde hoy.</span>
          </h1>

          {/* Pain/solución — texto con énfasis */}
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-3 leading-relaxed">
            ¿El banco te rechazó? ¿No tenés garante o recibo de sueldo? <strong className="text-white">Lo evaluamos nosotros.</strong>
          </p>
          <p className="text-white/70 text-base max-w-xl mx-auto mb-10 leading-relaxed">
            Financiamos nosotros — directo desde la fábrica. <strong className="text-white">Sin banco y sin garante.</strong> Una <strong className="text-white">videollamada de Admisión</strong> y sabés si podés acceder.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-eco-green hover:bg-eco-green-light text-white font-bold px-8 py-4 rounded-xl transition-all btn-glow-navy"
            >
              <MessageCircle className="w-5 h-5" />Quiero mi plan ahora
            </a>
            <VideoCallButton variant="outline-white" label="Agendar videollamada" />
          </div>
        </div>
      </section>

      {/* ─── Trust bar ─────────────────────────── */}
      <section className="trust-bar-glass border-y border-eco-border py-5">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 lg:gap-12">
            {[
              { icon: Shield, text: 'Sin banco ni garante' },
              { icon: CheckCircle, text: 'Traslado e instalación incluidos' },
              { icon: Clock, text: 'Evaluación por videollamada' },
              { icon: CheckCircle, text: 'Garantía de fábrica 10 años' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-eco-text-muted text-sm">
                <Icon className="w-4 h-4 text-eco-green flex-shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Las 3 barreras ────────────────────── */}
      <section className="py-16 max-w-5xl mx-auto px-4">
        <SectionTitle
          titulo="Las barreras que creías tener"
          subtitulo="Si alguna de estas frases te suena conocida, este es exactamente el plan que estabas buscando."
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {BARRERAS.map(({ icono, objecion, respuesta }) => (
            <div key={objecion} className="card-emboss shadow-3d p-6 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                {icono}
                <p className="text-eco-text-muted text-sm italic leading-relaxed line-through decoration-orange-400/60">"{objecion}"</p>
              </div>
              <div className="border-t border-eco-border pt-4">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-eco-teal mt-0.5 flex-shrink-0" />
                  <p className="text-eco-text text-sm font-medium leading-relaxed">{respuesta}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="hr-metallic mx-8" />

      {/* ─── Qué se puede financiar ────────────── */}
      <section className="py-14 max-w-5xl mx-auto px-4">
        <SectionTitle titulo="¿Qué se puede financiar?" subtitulo="Piscina, vivienda Wood Frame o el combo completo con pileta, quincho y muebles — con financiación directa de fábrica, sin banco." />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icono: '🏊', titulo: 'Piscinas de fibra', detalle: 'Los 16 modelos, de 24 a 120 cuotas sin interés con ajuste por ICC. Traslado e instalación incluidos. Podés pedir la entrega desde la cuota 3.' },
            { icono: '🏡', titulo: 'Viviendas Wood Frame', detalle: 'Llave en mano de 36, 45 o 60 m², en 60 o 120 cuotas con ajuste por ICC. Traslado, instalación y platea incluidos. Entrega desde los 6 meses.' },
            { icono: '🔗', titulo: 'Combos pileta + quincho + muebles', detalle: 'Ombú, Tala y Algarrobo: 12 cuotas fijas, o 18 y 24 con ajuste CAC. Quincho y muebles en la cuota 4, pileta instalada al completar el 50 %.' },
            { icono: '💳', titulo: 'Piscinas con tarjeta', detalle: '6 cuotas sin interés sobre el precio de lista de la piscina, con tu tarjeta de crédito. El traslado se calcula según tu localidad.' },
          ].map(({ icono, titulo, detalle }) => (
            <div key={titulo} className="card-emboss shadow-3d p-5 flex flex-col gap-3">
              <span className="text-3xl">{icono}</span>
              <p className="font-bold text-eco-text text-sm" style={{ fontFamily: 'var(--font-display)' }}>{titulo}</p>
              <p className="text-eco-text-muted text-xs leading-relaxed">{detalle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Planes — fondo oscuro premium ────── */}
      <section className="py-20 bg-eco-green-dark border-y border-eco-border relative overflow-hidden">
        <div className="absolute inset-0 hero-grid-pattern opacity-15" />
        <div className="light-orb orb-teal absolute" style={{ width: '480px', height: '480px', top: '-100px', right: '-80px', animationDelay: '0.5s' }} />
        <div className="light-orb orb-gold absolute" style={{ width: '360px', height: '360px', bottom: '-80px', left: '-60px', animationDelay: '2.2s' }} />

        <div className="relative z-10 max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="badge-gold mb-5">Planes disponibles</span>
            <h2
              className="text-4xl sm:text-5xl font-extrabold text-white uppercase leading-tight text-3d mt-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Elegís el plan.<br />
              <span className="text-eco-green">Nosotros lo hacemos posible.</span>
            </h2>
            <p className="text-white/60 mt-4 max-w-xl mx-auto">
              Sin banco ni garante. El plazo que necesitás, la cuota que te cierra.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANES.map((plan) => (
              <div key={plan.nombre} className="plan-card p-7 flex flex-col gap-4 relative">
                {plan.badge && (
                  <span className={`absolute top-5 right-5 text-[10px] font-bold uppercase tracking-wider ${plan.badge === 'Nuevo' ? 'badge-promo-oct badge-promo-oct-sm' : 'badge-gold'}`}>
                    {plan.badge}
                  </span>
                )}
                <span className="text-4xl">{plan.icono}</span>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest mb-1">{plan.cuotas} cuotas</p>
                  <h3 className="text-2xl font-extrabold text-white" style={{ fontFamily: 'var(--font-display)' }}>{plan.nombre}</h3>
                </div>
                <p className="text-white/70 text-sm leading-relaxed flex-1">{plan.desc}</p>
                <ul className="space-y-2.5 pt-3 border-t border-white/10">
                  {plan.beneficios.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-white/80">
                      <CheckCircle className="w-4 h-4 text-eco-teal flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/18 border border-white/20 hover:border-eco-teal/50 text-white font-bold px-4 py-3 rounded-xl transition-all mt-auto hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" />Consultar este plan
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="hr-metallic mx-8" />

      {/* ─── Simulador ─────────────────────────── */}
      <section className="py-16 bg-eco-bg-card border-b border-eco-border">
        <div className="max-w-4xl mx-auto px-4">
          <SectionTitle titulo="Calculá tu cuota" subtitulo="Elegí piscina o vivienda Wood Frame y el plazo. Al toque ves tu cuota inicial — sin compromiso ni datos personales." />
          <div className="mt-10"><LoanSimulator /></div>
        </div>
      </section>

      {/* ─── Por qué diferente ─────────────────── */}
      <section className="py-16 max-w-5xl mx-auto px-4">
        <SectionTitle titulo="Por qué nuestra financiación es diferente" subtitulo="No pasás por banco ni necesitás garante: te evaluamos nosotros, en una videollamada." />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icono: '🏦',
              titulo: 'Sin banco ni garante',
              desc: 'No pasamos tu consulta por ningún banco y no pedimos garante. La evaluación es nuestra: la hace Admisión en una videollamada.',
            },
            {
              icono: '📄',
              titulo: 'Videollamada de Admisión',
              desc: 'Por WhatsApp, en el horario que te quede cómodo. Verificamos tu identidad con el DNI y tu perfil crediticio, y te confirmamos si podés acceder.',
            },
            {
              icono: '🔒',
              titulo: 'Cuota protegida',
              desc: 'Piscinas y viviendas Wood Frame: sin interés, con ajuste por ICC, el índice oficial del costo de la construcción. Combos: 12 cuotas fijas, 18 y 24 con ajuste CAC. Nunca por dólar.',
            },
            {
              icono: '🚀',
              titulo: 'Entrega por etapas',
              desc: 'Piscinas: desde la cuota 3 podés pedir la entrega; Admisión te confirma las condiciones de tu caso. Viviendas Wood Frame: entrega desde los 6 meses, según el plan y los metros. Combos: quincho y muebles en la cuota 4.',
            },
            {
              icono: '🏭',
              titulo: 'Directo de fábrica',
              desc: 'Sin intermediarios, sin gestores, sin comisiones. Financiamos lo que fabricamos — el trato es directo con la cooperativa, sin terceros en el medio.',
            },
            {
              icono: '🛡️',
              titulo: '10 años de garantía',
              desc: 'Garantía escrita de fábrica, 10 años. No la de un distribuidor — la nuestra. El respaldo de una cooperativa con más de 15 años de operación continua.',
            },
          ].map(({ icono, titulo, desc }) => (
            <div key={titulo} className="card-emboss shadow-3d p-5 flex gap-4">
              <span className="text-2xl flex-shrink-0">{icono}</span>
              <div>
                <p className="font-bold text-eco-text text-sm mb-1.5" style={{ fontFamily: 'var(--font-display)' }}>{titulo}</p>
                <p className="text-eco-text-muted text-xs leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FAQ ───────────────────────────────── */}
      <section className="py-20 bg-eco-bg-surface border-t border-eco-border">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle titulo="Preguntas frecuentes" />
          <div className="mt-10">
            <FaqAccordion items={FAQ} />
          </div>
        </div>
      </section>

      {/* ─── CTA final ─────────────────────────── */}
      <section className="py-24 bg-eco-green-dark relative overflow-hidden">
        <div className="absolute inset-0 hero-grid-pattern opacity-60" />
        <div className="light-orb orb-teal absolute" style={{ width: '500px', height: '500px', top: '-100px', left: '-80px', animationDelay: '0s' }} />
        <div className="light-orb orb-gold absolute" style={{ width: '320px', height: '320px', bottom: '-60px', right: '-40px', animationDelay: '2s' }} />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 uppercase text-3d" style={{ fontFamily: 'var(--font-display)' }}>
            Tu plan empieza<br />con una charla.
          </h2>
          <p className="text-white/60 mb-3 text-lg">
            Sin banco y sin garante. Una videollamada y sabés si podés acceder.
          </p>
          <p className="text-white/50 mb-10">
            Hablá con nuestro equipo y armamos tu plan hoy mismo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white text-eco-green-dark font-bold px-8 py-4 rounded-xl hover:bg-green-50 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.18)] hover:shadow-[0_8px_36px_rgba(0,0,0,0.28)] hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />Empezar por WhatsApp
            </a>
            <VideoCallButton variant="outline-white" />
          </div>
        </div>
      </section>
    </>
  )
}
