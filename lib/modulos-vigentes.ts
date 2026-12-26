/** Los módulos habitacionales vigentes son de 6, 12 y 18 m², solo de contado (igual que los asesores y el CRM). */
export const SUPERFICIES_MODULO = [6, 12, 18]

export function superficieM2(medida: string): number | null {
  const m = (medida || '').replace(',', '.').match(/(\d+(?:\.\d+)?)\s*m/i)
  return m ? Number(m[1]) : null
}

export function esModuloVigente(medida: string): boolean {
  const m2 = superficieM2(medida)
  return m2 !== null && SUPERFICIES_MODULO.includes(m2)
}
