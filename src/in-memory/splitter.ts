import { CHANNELS } from "./channels.ts";
import { createMessage, type Message } from "./message.ts";
import { type Order } from "./order.interface.ts";

export function splitter(message: Message) {
  const order: Order = JSON.parse(message.payload);
  // console.debug("Splitando pedido %o em itens", order);

  for (const item of order.items) {
    const newOrderItemMessage = createMessage({
      payload: item,
      header: {
        orderId: order.id,
      },
    });

    CHANNELS.NEW_ORDER_ITEMS.send(newOrderItemMessage);
  }
}

CHANNELS.NEW_ORDERS.subscribe(splitter);
