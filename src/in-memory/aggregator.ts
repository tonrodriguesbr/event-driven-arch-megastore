import { CHANNELS } from "./channels.ts";
import { createMessage, type Message } from "./message.ts";
import type { OrderStatus } from "./order-status.ts";
import type { OrderItem } from "./order.interface.ts";
import type { OrderItemHeader } from "./splitter.ts";

const ORDER_ITEMS_MAP = new Map<string, { total: number; current: number }>();

export function aggregator(msg: Message) {
  const orderItem: OrderItem = JSON.parse(msg.payload);
  const { orderId, totalItems } = JSON.parse(msg.header) as OrderItemHeader;

  console.debug(
    `[Aggregator] (Pedido=${orderId}) - Item de pedido verificado: ${orderItem.name}`,
  );
  const order = ORDER_ITEMS_MAP.get(orderId);
  if (order) {
    order.current++;
    if (order.current >= order.total) {
      confirmOrderStatus(orderId);
    }
  } else {
    ORDER_ITEMS_MAP.set(orderId, {
      current: 1,
      total: totalItems,
    });
  }
}

function confirmOrderStatus(orderId: string) {
  const orderValidity: OrderStatus = {
    orderId,
    isAvailable: true,
    kind: "estoque",
  };
  const message = createMessage({
    payload: orderValidity,
  });
  CHANNELS.STATUS_ORDER.send(message);
}

CHANNELS.STATUS_ORDER_ITEM.subscribe(aggregator);
