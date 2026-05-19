import type { BuyerInfo, CartItem, SiteSettings } from './types'
import { formatCOP } from './format'

export function buildWhatsAppMessage(items: CartItem[], buyer: BuyerInfo, settings: SiteSettings) {
  const total = items.reduce((acc, item) => acc + item.product.priceCOP * item.quantity, 0)
  const productLines = items
    .map((item, index) => {
      const subtotal = item.product.priceCOP * item.quantity
      const categories = item.product.categories?.map((category) => category.title).join(', ')
      return `${index + 1}. ${item.quantity}x ${item.product.name}\n   Precio unitario: ${formatCOP(item.product.priceCOP)}\n   Subtotal: ${formatCOP(subtotal)}${categories ? `\n   Categoría: ${categories}` : ''}`
    })
    .join('\n\n')

  return `Hola ${settings.storeName || 'Nubo Pets'} 🐶☁️\n\nQuiero hacer este pedido:\n\n${productLines}\n\nTotal aproximado: ${formatCOP(total)}\n\nMis datos son:\nNombre: ${buyer.name}\nCiudad: ${buyer.city}\nDirección: ${buyer.address}\nNúmero de contacto: ${buyer.phone}\n\nQuedo atento/a para confirmar disponibilidad, envío y pago. Gracias.`
}

export function buildWhatsAppUrl(phoneNumber: string, message: string) {
  const cleanPhone = phoneNumber.replace(/\D/g, '')
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
}
