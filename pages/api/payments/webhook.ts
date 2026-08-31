import type { NextApiRequest, NextApiResponse } from "next";
import { updateOrderStatus } from "../../../lib/data";

/*
  Webhook pour recevoir confirmation de paiement depuis l'opérateur.
  Exemple body: { paymentRef: "MOCK-AIRTEL-...", status: "success" | "failed", orderId: "..." }
  En production, sécuriser ce point (signature, token) et ne l'exposer qu'au provider.
*/

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const { paymentRef, status, orderId } = req.body;
  if (!paymentRef || !status || !orderId) return res.status(400).json({ error: "missing" });

  if (status === "success") {
    updateOrderStatus(orderId, "paid", paymentRef);
  } else {
    updateOrderStatus(orderId, "failed", paymentRef);
  }
  return res.json({ ok: true });
}
