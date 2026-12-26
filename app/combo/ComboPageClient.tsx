'use client'

import Image from 'next/image'
import SectionTitle from '@/components/shared/SectionTitle'
import { MessageCircle, CheckCircle, Flame, Video, CalendarCheck, ShieldCheck, Recycle } from 'lucide-react'
import { formatPeso } from '@/lib/utils'

// Combos EcoFiver × Nueva Tierra — propuesta del propietario del 15/12/2026, precios de diciembre 2026.
// Mismos números que los robots de venta (eco-multiagente/tools/politica_comercial.py) y los flyers del CRM.
const WA = '5491168733406'
const wa = (msg: string) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`

const r100 = (x: number) => Math.round(x / 100) * 100
const cuota = (total: number, n: number) => r100(total / n)
const mitad = (total: number) => r100(total / 2)
const cuotaPileta = (total: number, n: number) => {
  const c = total / n
  let k = 1
  while (k * c + 1 < total / 2) k++
  return k
}
const cuotaQuincho = (n: number) => (n === 24 ? 5 : 4)
const PLAZOS = [12, 18, 24]

const COMBOS = [
  {
    nombre: 'Ombú', sub: 'Para empezar',
    incluye: [
      ['Pileta Arco Romano Chico', '4,60 × 2,35 m, con instalación'],
      ['Quincho Ombú 12 m²', '3,60 × 3,35 m, kit para armar'],
      ['Mesa de picnic Ribera', '1,80 m, para 8 personas'],
    ],
    lista: 8018000, combo: 7220000, contado: 5345000,
  },
  {
    nombre: 'Tala', sub: 'El más pedido',
    incluye: [
      ['Pileta Arco Romano Mediano', '6,40 × 2,94 m, con instalación'],
      ['Quincho Tala 18 m²', '4,80 × 3,75 m, kit para armar'],
      ['Mesa de picnic Ribera', '1,80 m, para 8 personas'],
      ['Banco Médanos + 2 maceteros Brote', 'banco de 1,60 m'],
    ],
    lista: 10065000, combo: 9060000, contado: 6710000,
  },
  {
    nombre: 'Algarrobo', sub: 'Patio completo',
    incluye: [
      ['Pileta Arco Romano Grande', '8,10 × 3,35 m, con instalación'],
      ['Quincho Algarrobo 24 m²', '6,00 × 4,00 m, kit para armar'],
      ['Mesa de picnic Ribera', '1,80 m, para 8 personas'],
      ['2 bancos Médanos + 4 maceteros Brote', 'bancos de 1,60 m'],
    ],
    lista: 13264000, combo: 11940000, contado: 8843000,
  },
]

const QUINCHOS = [
  { n: 'Ombú', m2: '12 m²', med: '3,60 × 3,35 m', techo: '3,80 × 4,07 m', postes: 8, gente: '8 personas', kg: 576, armado: '1 día' },
  { n: 'Tala', m2: '18 m²', med: '4,80 × 3,75 m', techo: '5,00 × 4,46 m', postes: 10, gente: '12 personas', kg: 747, armado: '1 día y medio' },
  { n: 'Algarrobo', m2: '24 m²', med: '6,00 × 4,00 m', techo: '6,20 × 4,71 m', postes: 12, gente: '16 personas', kg: 963, armado: '2 días' },
]

const FAQ = [
  ['¿Las cuotas son fijas?', 'En 12 cuotas, sí: son fijas. En 18 y 24 cuotas la primera es la que figura y se ajustan cada mes por el índice de la construcción (CAC).'],
  ['¿Cuándo recibo cada cosa?', 'El quincho y los muebles se entregan juntos en la cuota 4 (en 24 cuotas, en la 5). La pileta se instala al completar el 50 % del precio combo: desde ese momento tenés pileta, quincho y muebles en tu casa y seguís con tus cuotas.'],
  ['¿Puedo recibir todo antes?', 'Sí. Con la mitad del precio combo al firmar, coordinamos la entrega del quincho, los muebles y la instalación de la pileta, y el resto lo abonás en 12 cuotas fijas. Si un mes adelantás, se descuenta del final y las entregas llegan antes.'],
  ['¿Qué incluye el quincho?', 'Es un kit de madera plástica reciclada: incluye todas las piezas cortadas a medida, numeradas y agujereadas, los herrajes, los anclajes metálicos de los postes y el manual de armado. Se arma entre dos personas con taladro y llave, y el techo se completa con chapa y perfiles de acero de cualquier corralón.'],
  ['¿Dónde va la parrilla?', 'Afuera, a 1,5 m o más del quincho y de sus postes: la madera plástica es plástico y se cuida lejos del fuego.'],
  ['¿Cómo se calcula el traslado?', 'La pileta incluye la instalación. El traslado sale de nuestra planta de Zárate o de nuestro centro de distribución de Lules (Tucumán), el que te quede más cerca; tu asesor te lo confirma con tu localidad.'],
  ['¿Qué piden para entrar al plan?', 'Hacemos una videollamada de Admisión por WhatsApp: repasamos lo que hablaste con tu asesor, verificamos tu identidad con el DNI y revisamos tu perfil crediticio. Admisión te confirma si podés acceder al plan. No pedimos fotos de documentos por chat.'],
  ['¿Puedo cambiar algo del combo?', 'Sí: otro tamaño de quincho, otra pileta o más muebles. Tu asesor arma el combo a medida y te confirma el precio.'],
]

const PASOS: [typeof Video, string, string][] = [
  [CalendarCheck, 'Agendamos el día y la hora', 'Tu asesor te ofrece los turnos disponibles.'],
  [MessageCircle, 'Repasamos tu plan', 'Combo, plazo, cuotas y entregas que hablaste con tu asesor.'],
  [Video, 'Verificamos tu identidad', 'Con tu DNI a mano, por la cámara.'],
  [ShieldCheck, 'Revisamos tu perfil crediticio', 'Admisión te confirma si podés acceder al plan.'],
]

export default function ComboPageClient() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-eco-bg border-b border-eco-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="badge-promo-oct mb-5">EcoFiver × Nueva Tierra</span>
          <h1
            className="text-5xl sm:text-7xl font-extrabold text-eco-text uppercase leading-[0.92] mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Tu patio completo<br />
            <span className="text-eco-teal">en cuotas</span>
          </h1>
          <p className="text-eco-text-muted text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Pileta de fibra EcoFiver con instalación, quincho y muebles de madera plástica reciclada de Nueva Tierra.
            Plan propio de fábrica: elegís el plazo, pagás en cuotas y recibís por etapas. Con el 50 % abonado, el combo completo queda instalado en tu casa.
          </p>
          <a
            href={wa('Hola! Quiero info de los combos EcoFiver × Nueva Tierra (pileta + quincho + muebles).')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-eco-green hover:bg-eco-green-light text-white font-bold px-8 py-4 rounded-xl transition-all btn-glow-navy"
          >
            <MessageCircle className="w-5 h-5" />Consultar por WhatsApp
          </a>
        </div>
        <div className="max-w-6xl mx-auto px-4 mt-12">
          <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden">
            <Image
              src="/hero-piscinas-instalada.jpg"
              alt="Pileta de fibra EcoFiver instalada en un patio"
              fill
              className="object-cover"
              sizes="(max-width: 1152px) 100vw, 1152px"
            />
          </div>
        </div>
      </section>

      {/* Los 3 combos */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <SectionTitle
          titulo="Tres combos para empezar"
          subtitulo="El combo tiene 10 % menos que el precio de lista de cada cosa. De contado, todavía menos."
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMBOS.map((c) => (
            <div key={c.nombre} className={`card-premium p-6 flex flex-col gap-4 relative ${c.nombre === 'Tala' ? 'card-accent-gold' : ''}`}>
              <div>
                <p className="text-eco-teal text-xs uppercase tracking-widest mb-1">{c.sub}</p>
                <h3 className="text-2xl font-extrabold text-eco-text leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
                  Combo {c.nombre}
                </h3>
              </div>
              <ul className="space-y-2">
                {c.incluye.map(([t1, t2]) => (
                  <li key={t1} className="flex gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-eco-green flex-shrink-0 mt-0.5" />
                    <span><span className="text-eco-text font-semibold">{t1}</span><br /><span className="text-eco-text-muted text-xs">{t2}</span></span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-eco-border pt-4">
                <p className="text-eco-text-muted text-xs">Precio de lista <span className="line-through">{formatPeso(c.lista)}</span></p>
                <p className="text-eco-text-muted text-xs mt-2">Precio combo, 10 % menos</p>
                <p className="text-3xl font-extrabold text-eco-text" style={{ fontFamily: 'var(--font-display)' }}>{formatPeso(c.combo)}</p>
                <p className="text-eco-text-muted text-sm mt-1">De contado: <span className="text-eco-text font-semibold">{formatPeso(c.contado)}</span></p>
              </div>
              <div className="bg-eco-bg-surface rounded-xl p-4">
                {PLAZOS.map((n) => (
                  <div key={n} className="flex items-baseline justify-between py-1">
                    <span className="text-eco-text-muted text-xs">{n} cuotas {n === 12 ? 'fijas' : '(CAC)'}</span>
                    <span className={`font-extrabold ${n === 12 ? 'text-eco-teal text-xl' : 'text-eco-text'}`} style={{ fontFamily: 'var(--font-display)' }}>
                      {formatPeso(cuota(c.combo, n))}
                    </span>
                  </div>
                ))}
                <p className="text-eco-text-muted text-xs mt-2">Con el 50 % ({formatPeso(mitad(c.combo))}), el combo completo queda instalado en tu casa.</p>
              </div>
              <a
                href={wa(`Hola! Me interesa el Combo ${c.nombre} (pileta + quincho + muebles). Precio combo ${formatPeso(c.combo)}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-eco-green hover:bg-eco-green-light text-white font-bold px-4 py-3 rounded-xl transition-all btn-glow-navy mt-auto"
              >
                <MessageCircle className="w-4 h-4" />Consultar el Combo {c.nombre}
              </a>
            </div>
          ))}
        </div>
        <p className="text-eco-text-muted text-xs text-center mt-6">
          Precios de diciembre de 2026, sujetos a cambios. Traslado de la pileta desde Zárate o Lules (Tucumán), el más cercano a tu localidad. Quincho en kit:
          estructura de madera plástica con herrajes y manual de armado. Plan sujeto a la evaluación de Admisión.
        </p>
      </section>

      {/* Cuándo recibís cada cosa */}
      <section className="py-16 bg-eco-bg-surface border-y border-eco-border">
        <div className="max-w-5xl mx-auto px-4">
          <SectionTitle titulo="Pagás en cuotas y recibís por etapas" subtitulo="Quincho y muebles en la cuota 4 (en 24 cuotas, en la 5), y la pileta instalada al completar el 50 %." />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-eco-text-muted text-xs uppercase tracking-widest">
                  <th className="text-left py-2 pr-4">Combo</th>
                  {PLAZOS.map((n) => <th key={n} className="text-left py-2 px-3">{n} cuotas</th>)}
                </tr>
              </thead>
              <tbody>
                {COMBOS.map((c) => (
                  <tr key={c.nombre} className="border-t border-eco-border align-top">
                    <td className="py-3 pr-4 font-semibold text-eco-text">Combo {c.nombre}</td>
                    {PLAZOS.map((n) => (
                      <td key={n} className="py-3 px-3 text-eco-text-muted">
                        <span className="text-eco-text font-bold">{formatPeso(cuota(c.combo, n))}</span>
                        <br />Quincho y muebles: cuota {cuotaQuincho(n)}
                        <br />Pileta: cuota {cuotaPileta(c.combo, n)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {COMBOS.map((c) => (
              <div key={c.nombre} className="card-premium p-5 text-center">
                <p className="text-eco-text-muted text-xs uppercase tracking-widest">Combo {c.nombre} · la mitad al firmar</p>
                <p className="text-2xl font-extrabold text-eco-teal mt-1" style={{ fontFamily: 'var(--font-display)' }}>{formatPeso(mitad(c.combo))}</p>
                <p className="text-eco-text-muted text-sm">y coordinamos la entrega del combo completo; el resto en 12 cuotas fijas de {formatPeso(cuota(mitad(c.combo), 12))}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quincho */}
      <section className="py-16 max-w-5xl mx-auto px-4">
        <SectionTitle titulo="Quincho Rústico en madera plástica" subtitulo="Resiste el agua, la humedad y las termitas, y conserva su color. Lo fabricamos con plástico reciclado en Zárate." />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {QUINCHOS.map((q) => (
            <div key={q.n} className="card-premium p-5">
              <h3 className="text-lg font-extrabold text-eco-text" style={{ fontFamily: 'var(--font-display)' }}>{q.n} · {q.m2}</h3>
              <ul className="text-eco-text-muted text-sm mt-3 space-y-1">
                <li>{q.med} entre postes</li>
                <li>Techo con aleros {q.techo}</li>
                <li>{q.postes} postes de 10 × 10 cm</li>
                <li>Ideal para {q.gente}</li>
                <li>Se arma en {q.armado} entre dos</li>
                <li className="flex items-center gap-1"><Recycle className="w-3.5 h-3.5 text-eco-green" />{q.kg} kg de plástico reciclado</li>
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-premium p-6">
            <h3 className="font-bold text-eco-text mb-3" style={{ fontFamily: 'var(--font-display)' }}>Qué trae el kit</h3>
            {['Postes, vigas, correas y refuerzos cortados a medida', 'Piezas numeradas y agujereadas, con los herrajes', 'Anclajes metálicos para los postes', 'Manual de armado paso a paso'].map((t) => (
              <p key={t} className="flex gap-2 text-sm text-eco-text-muted py-0.5"><CheckCircle className="w-4 h-4 text-eco-green flex-shrink-0 mt-0.5" />{t}</p>
            ))}
          </div>
          <div className="card-premium p-6">
            <h3 className="font-bold text-eco-text mb-3" style={{ fontFamily: 'var(--font-display)' }}>Cómo se arma</h3>
            {['Entre dos personas, con taladro y llave', 'Postes sobre anclaje metálico y dado de hormigón', 'Techo a una caída, con aleros de 40 y 30 cm'].map((t) => (
              <p key={t} className="flex gap-2 text-sm text-eco-text-muted py-0.5"><CheckCircle className="w-4 h-4 text-eco-green flex-shrink-0 mt-0.5" />{t}</p>
            ))}
            <p className="flex gap-2 text-sm text-eco-text mt-3"><Flame className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />Ubicá la parrilla afuera, a 1,5 m o más del quincho.</p>
          </div>
        </div>
      </section>

      {/* Admisión */}
      <section className="py-16 bg-eco-bg-surface border-y border-eco-border">
        <div className="max-w-4xl mx-auto px-4">
          <SectionTitle titulo="Tu videollamada de Admisión" subtitulo="El paso para entrar al plan. Por WhatsApp, en el horario que te quede cómodo." />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PASOS.map(([I, t, d]) => (
              <div key={t} className="card-premium p-5 flex gap-3">
                <I className="w-6 h-6 text-eco-teal flex-shrink-0" />
                <div><p className="font-bold text-eco-text">{t}</p><p className="text-eco-text-muted text-sm">{d}</p></div>
              </div>
            ))}
          </div>
          <p className="text-eco-text-muted text-sm text-center mt-6">Conviene que estén los que deciden en casa. No pedimos fotos de documentos por chat.</p>
        </div>
      </section>

      {/* Preguntas */}
      <section className="py-16 max-w-3xl mx-auto px-4">
        <SectionTitle titulo="Preguntas frecuentes" subtitulo="Lo que más nos preguntan de los combos." />
        <div className="mt-8 space-y-4">
          {FAQ.map(([q, r]) => (
            <details key={q} className="card-premium p-5">
              <summary className="font-bold text-eco-text cursor-pointer">{q}</summary>
              <p className="text-eco-text-muted text-sm mt-3">{r}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="py-24 bg-eco-green-dark relative overflow-hidden">
        <div className="absolute inset-0 hero-grid-pattern opacity-60" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 uppercase" style={{ fontFamily: 'var(--font-display)' }}>
            Armá tu patio<br />por etapas.
          </h2>
          <p className="text-white/60 mb-10 text-lg">
            Contanos qué espacio tenés y en cuánto tiempo lo querés. Te armamos el combo, las cuotas y las fechas de entrega.
          </p>
          <a
            href={wa('Hola! Quiero armar mi combo de pileta + quincho + muebles en cuotas.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-eco-green-dark font-bold px-8 py-4 rounded-xl hover:bg-green-50 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.18)] hover:shadow-[0_8px_36px_rgba(0,0,0,0.28)] hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" />Consultar por WhatsApp 11 6873-3406
          </a>
        </div>
      </section>
    </>
  )
}
