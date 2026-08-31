// Simple JSON-based store for prototype.
// WARNING: Not for production. Replace by DB (Postgres, SQLite...) for production.
import fs from "fs";
import path from "path";
import { nanoid } from "nanoid";

const filePath = path.join(process.cwd(), "data", "db.json");

type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  images?: string[];
};

type Order = {
  id: string;
  productId: string;
  buyerName: string;
  phone: string;
  provider: "airtel" | "orange" | "vodacom";
  amount: number;
  status: "pending" | "paid" | "failed";
  createdAt: string;
  paymentRef?: string;
};

function readDB(): { products: Product[]; orders: Order[] } {
  if (!fs.existsSync(filePath)) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify({ products: [], orders: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function writeDB(db: any) {
  fs.writeFileSync(filePath, JSON.stringify(db, null, 2));
}

export function getProducts() {
  return readDB().products;
}

export function getProduct(id: string) {
  return readDB().products.find((p: any) => p.id === id);
}

export function createOrder(payload: Partial<Order>) {
  const db = readDB();
  const order: Order = {
    id: nanoid(),
    productId: payload.productId!,
    buyerName: payload.buyerName || "Anonyme",
    phone: payload.phone || "",
    provider: payload.provider as any,
    amount: payload.amount || 0,
    status: "pending",
    createdAt: new Date().toISOString(),
    paymentRef: payload.paymentRef
  };
  db.orders.push(order);
  writeDB(db);
  return order;
}

export function updateOrderStatus(id: string, status: Order["status"], paymentRef?: string) {
  const db = readDB();
  const ord = db.orders.find((o: any) => o.id === id);
  if (ord) {
    ord.status = status;
    if (paymentRef) ord.paymentRef = paymentRef;
    writeDB(db);
  }
  return ord;
}

export function listOrders() {
  return readDB().orders;
}
