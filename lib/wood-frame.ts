/**
 * Oferta Wood Frame llave en mano: las cuotas salen del catálogo público del CRM,
 * la misma fuente que usan los asesores. Si el CRM no responde, se usan los valores
 * publicados del 13/11/2026 (eco-crm/utils/oferta_wood_frame.py).
 */
export type OfertaWoodFrame = { m2: number; cuotas: number; cuota: number }

export const WOOD_FRAME_RESPALDO: OfertaWoodFrame[] = [
  { m2: 36, cuotas: 60, cuota: 414000 },
  { m2: 36, cuotas: 120, cuota: 207000 },
  { m2: 45, cuotas: 60, cuota: 517500 },
  { m2: 45, cuotas: 120, cuota: 258750 },
  { m2: 60, cuotas: 60, cuota: 690000 },
  { m2: 60, cuotas: 120, cuota: 345000 },
]

export async function ofertasWoodFrame(): Promise<OfertaWoodFrame[]> {
  const base = process.env.CRM_API_URL
  if (!base) return WOOD_FRAME_RESPALDO
  try {
    const res = await fetch(`${base.replace(/\/$/, '')}/api/catalogo/publico`, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) return WOOD_FRAME_RESPALDO
    const data = await res.json()
    const ofertas = (data?.wood_frame?.ofertas ?? [])
      .map((o: { superficie_m2?: number; cuotas?: number; cuota_inicial?: number }) => ({
        m2: Number(o.superficie_m2),
        cuotas: Number(o.cuotas),
        cuota: Number(o.cuota_inicial),
      }))
      .filter((o: OfertaWoodFrame) => o.m2 > 0 && o.cuotas > 0 && o.cuota > 0)
    return ofertas.length ? ofertas : WOOD_FRAME_RESPALDO
  } catch {
    return WOOD_FRAME_RESPALDO
  }
}
