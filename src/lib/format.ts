export function formatCOP(value: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(value)
}

export function cleanHandle(handle?: string) {
  return (handle || '').replace('@', '').trim()
}
