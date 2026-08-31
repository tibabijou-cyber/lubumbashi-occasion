import type { NextApiRequest, NextApiResponse } from "next";
import { getProducts, getProduct } from "../../lib/data";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  if (id) {
    const p = getProduct(String(id));
    if (!p) return res.status(404).json({ error: "Produit non trouvé" });
    return res.json(p);
  }
  const products = getProducts();
  return res.json(products);
}
