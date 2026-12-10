import { createChannel } from "./channel.interface.ts";

export const CHANNELS = Object.freeze({
  NEW_ORDERS: createChannel("new_orders"),
  NEW_ORDER_ITEMS: createChannel("new_order_items"),
  CHECK_COMPUTER_INVENTORY: createChannel("check_computer_inventory"),
  CHECK_SMARTPHONE_INVENTORY: createChannel("check_smartphone_inventory"),
  STATUS_ORDER_ITEM: createChannel("status_order_item"),
  STATUS_ORDER: createChannel("status_order"),
});
