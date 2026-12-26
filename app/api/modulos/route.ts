import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { esModuloVigente } from '@/lib/modulos-vigentes'

export const revalidate = 0

export async function GET() {
  const modulos = await prisma.modulo.findMany({
    where: { activo: true },
    orderBy: { orden: 'asc' },
  })
  // Solo 6, 12 y 18 m²: los mismos módulos que ofrecen los asesores.
  return NextResponse.json(modulos.filter((m) => esModuloVigente(m.medida)))
}
