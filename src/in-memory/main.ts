import { CHANNELS } from "./channels.ts";
import { createMessage } from "./message.ts";
import { type Order, type OrderItem } from "./order.interface.ts";

import "./splitter.ts";

const orderItem: OrderItem = {
  id: "C_001",
  name: "Monitor 4k",
  quantity: 2,
  unitPrice: 4000,
};

const orderItem2: OrderItem = {
  id: "C_002",
  name: "Teclado Mecânico",
  quantity: 1,
  unitPrice: 300,
};

const order: Order = {
  id: "O_001",
  clientId: "C_001",
  items: [orderItem, orderItem2],
};

const message = createMessage({
  payload: order,
});

CHANNELS.NEW_ORDERS.send(message);
