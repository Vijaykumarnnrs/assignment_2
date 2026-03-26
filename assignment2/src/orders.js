import { readFile, writeFile } from "fs/promises";
import { resolve } from "path";

const ORDERS_PATH = resolve("orders.json");

export async function readOrders() {
  const raw = await readFile(ORDERS_PATH, "utf-8");
  return JSON.parse(raw);
}

export async function saveOrders(orders) {
  await writeFile(ORDERS_PATH, JSON.stringify(orders, null, 2), "utf-8");
}
