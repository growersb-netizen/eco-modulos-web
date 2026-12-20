import { NextResponse } from 'next/server'
import { ofertasWoodFrame } from '@/lib/wood-frame'

export const revalidate = 600

/** Cuotas iniciales vigentes de las viviendas Wood Frame (36, 45 y 60 m²; 60 o 120 cuotas). */
export async function GET() {
  return NextResponse.json(await ofertasWoodFrame())
}
