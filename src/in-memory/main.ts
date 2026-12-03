import { createChannel } from "./channel.interface.ts";
import { createMessage } from "./message.ts";
import { type Order, type OrderItem } from "./order.interface.ts";

const orderItem: OrderItem = {
  id: "C_001",
  name: "Monitor 4k",
  quantity: 2,
  unitPrice: 4000,
};

const order: Order = {
  id: "O_001",
  clientId: "C_001",
  items: [orderItem],
};

const message = createMessage({
  payload: order,
});

const channel = createChannel("new_orders");

channel.subscribe((message) => {
  console.log("Mensagem recebida no canal %o:", JSON.parse(message.payload));
});

channel.send(message);
