import { waitRandomInMs } from "../utils/wait-random-in-ms.ts";
import { CHANNELS } from "./channels.ts";
import { type Message } from "./message.ts";
import { type OrderItem } from "./order.interface.ts";

export async function checkSmartphoneInventory(message: Message) {
  const orderItem: OrderItem = JSON.parse(message.payload);
  console.debug(
    "[CHECK_SMARTPHONE_INVENTORY] Verificando estoque do item de pedido %o",
    orderItem,
  );

  await waitRandomInMs(1000, 3000);
  const isInStock = Math.random() < 0.5;

  if (isInStock) {
    console.debug("Item de pedido %o está em estoque", orderItem);
  } else {
    console.debug("Item de pedido %o não está em estoque", orderItem);
  }

  CHANNELS.STATUS_ORDER_ITEM.send(message);
}

CHANNELS.CHECK_SMARTPHONE_INVENTORY.subscribe(checkSmartphoneInventory);
