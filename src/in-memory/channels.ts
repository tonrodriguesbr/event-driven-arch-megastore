import { createChannel } from "./channel.interface.ts";

export const CHANNELS = Object.freeze({
  NEW_ORDERS: createChannel("new_orders"),
  NEW_ORDER_ITEMS: createChannel("new_order_items"),
});
