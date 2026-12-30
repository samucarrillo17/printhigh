export type EstadoPedido = "pendiente" | "enviado" | "error"

export type Pedido = {
  id: string
  nombre: string
  estado: EstadoPedido
  detalle: string | null
  creado: string
}

export type PanelData = {
  pedidos: Pedido[]
  conectado: boolean
}
