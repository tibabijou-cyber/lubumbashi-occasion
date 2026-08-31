import type { NextApiRequest, NextApiResponse } from "next";
import { updateOrderStatus } from "../../../lib/data";

/*
  Endpoint mock:
  - Reçoit: { orderId, provider, amount, phone }
  - Simule l'initiation du paiement (par ex. en renvoyant un USSD ou instruction)
  - Dans un vrai déploiement, ici on appellerait l'API de l'opérateur mobile money.
  - Pour le prototype, on renvoie des instructions et on simule un callback webook à /api/payments/webhook.
*/

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const { orderId, provider, amount, phone } = req.body;
  if (!orderId || !provider || !phone) return res.status(400).json({ error: "missing" });

  // Simulated response
  const paymentRef = `MOCK-${provider.toUpperCase()}-${Date.now()}`;

  // In real life: call operator API here. For prototype: mark order pending and return steps for buyer.
  updateOrderStatus(orderId, "pending", paymentRef);

  // Example instruction: USSD code or push to wallet.
  const instructions = {
    airtel: `Pour payer ${amount}$ via Airtel Money, envoyez le code USSD *150*12*${phone}*${paymentRef}# (exemple).`,
    orange: `Pour payer ${amount}$ via Orange Money, ouvrez l'app Orange ou composez *300*... (instruction mock).`,
    vodacom: `Pour payer ${amount}$ via Vodacom, suivez l'instruction de paiement mobile.`
  };

  // Return instruction + paymentRef
  res.json({ paymentRef, instruction: instructions[provider as keyof typeof instructions] || "Suivez instructions opérateur" });
}
