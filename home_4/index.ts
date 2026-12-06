type DeliveryMethod = 'pickup' | 'courier'

interface Order {
  productName: string
  unitPrice: number
  quantity: number
  deliveryMethod: DeliveryMethod
  urgent: boolean
}

interface OrderCalculation {
  subtotal: number
  deliveryCost: number
  urgencyFee: number
  total: number
}

function calculateOrder(order: Order): OrderCalculation {
  const subtotal = order.unitPrice * order.quantity
  const deliveryCost = order.deliveryMethod === 'courier' ? 300 : 0
  const urgencyFee = order.urgent ? 500 : 0

  return {
    subtotal,
    deliveryCost,
    urgencyFee,
    total: subtotal + deliveryCost + urgencyFee,
  }
}

function validateOrder(order: Order): string | null {
  if (order.productName.trim() === '') {
    return 'название не должно быть пустым'
  }

  if (!Number.isFinite(order.unitPrice) || order.unitPrice < 0) {
    return 'цена должна быть неотрицательным конечным числом'
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return 'количество должно быть целым числом больше 0'
  }

  return null
}

function printOrder(order: Order): void {
  const error = validateOrder(order)

  if (error !== null) {
    console.log(`Ошибка заказа «${order.productName}»: ${error}`)
    return
  }

  const result = calculateOrder(order)

  console.log(
    `${order.productName} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | срочность: ${result.urgencyFee} | итого: ${result.total}`
  )
}

const orders: Order[] = [
  {
    productName: 'Набор стикеров',
    unitPrice: 250,
    quantity: 4,
    deliveryMethod: 'pickup',
    urgent: false,
  },
  {
    productName: 'Футболка',
    unitPrice: 1200,
    quantity: 2,
    deliveryMethod: 'courier',
    urgent: true,
  },
  {
    productName: 'Значок',
    unitPrice: 150,
    quantity: 0,
    deliveryMethod: 'pickup',
    urgent: false,
  },
  {
    productName: 'Плакат',
    unitPrice: -100,
    quantity: 1,
    deliveryMethod: 'courier',
    urgent: false,
  },
]

orders.forEach((order) => printOrder(order))
