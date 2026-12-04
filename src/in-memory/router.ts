import { CHANNELS } from "./channels.ts";
import { createMessage, type Message } from "./message.ts";
import { type OrderItem } from "./order.interface.ts";

export function router(message: Message) {
  const orderItem: OrderItem = JSON.parse(message.payload);
  const inventoryType = orderItem.id.startsWith("C_")
    ? "computer"
    : "smartphone";

  const checkInventoryMessageJob = createMessage({
    payload: orderItem,
    header: message.header,
  });

  if (inventoryType === "computer") {
    CHANNELS.CHECK_COMPUTER_INVENTORY.send(checkInventoryMessageJob);
  } else {
    CHANNELS.CHECK_SMARTPHONE_INVENTORY.send(checkInventoryMessageJob);
  }
}

CHANNELS.NEW_ORDER_ITEMS.subscribe(router);
