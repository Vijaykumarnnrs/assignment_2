import "dotenv/config";
import { readOrders, saveOrders } from "./orders.js";
import { fetchWeather } from "./weather.js";
import { generateApology } from "./apology.js";

async function processOrder(order) {
  try {
    const weather = await fetchWeather(order.city);

    if (weather.isDelayed) {
      const message = await generateApology(order.customer, order.city, weather.description);
      return { ...order, status: "Delayed", apology: message };
    }

    return { ...order, weather: weather.condition };
  } catch (err) {
    // log and move on — one bad city shouldn't block the rest
    console.error(`[Error] Order ${order.order_id} (${order.city}): ${err.message}`);
    return order;
  }
}

async function main() {
  const orders = await readOrders();

  const results = await Promise.all(orders.map(processOrder));

  await saveOrders(results);

  results.forEach((order) => {
    if (order.status === "Delayed") {
      console.log(`\n[Delayed] Order ${order.order_id} — ${order.customer} (${order.city})`);
      console.log(`  → ${order.apology}`);
    } else {
      console.log(`[OK] Order ${order.order_id} — ${order.customer} (${order.city}): ${order.weather ?? order.status}`);
    }
  });
}

main();
