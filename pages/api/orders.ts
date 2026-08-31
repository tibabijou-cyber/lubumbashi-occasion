import type { NextApiRequest, NextApiResponse } from "next";
import { createOrder, listOrders } from "../../lib/data";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    return res.json(listOrders());
  }
  if (req.method === "POST") {
    const { productId, buyerName, phone, provider, amount } = req.body;
    if (!productId || !phone || !provider) return res.status(400).json({ error: "Données manquantes" });
    const order = createOrder({ productId, buyerName, phone, provider, amount });
    return res.status(201).json(order);
  }
  res.status(405).end();
}
